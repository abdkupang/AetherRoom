'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ZoomIn, ZoomOut, Grid, Sparkles, Save, Download, Share2,
  ArrowLeft, Box, Trash2, Copy, Lock, Unlock, ChevronRight, ChevronLeft,
  Maximize, X, Plus, Undo2, Redo2
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const FURNITURE_CATALOG = [
  { id: 'sofa-1', name: 'Nordic Sofa', category: 'Sofa', width: 120, height: 60, color: '#6b7280' },
  { id: 'sofa-2', name: 'L-Shape Sofa', category: 'Sofa', width: 140, height: 100, color: '#374151' },
  { id: 'table-1', name: 'Coffee Table', category: 'Table', width: 80, height: 50, color: '#92400e' },
  { id: 'table-2', name: 'Dining Table', category: 'Table', width: 120, height: 70, color: '#7c3aed' },
  { id: 'bed-1', name: 'King Bed', category: 'Bed', width: 100, height: 140, color: '#1e40af' },
  { id: 'bed-2', name: 'Twin Bed', category: 'Bed', width: 60, height: 120, color: '#0f766e' },
  { id: 'chair-1', name: 'Accent Chair', category: 'Chair', width: 50, height: 50, color: '#b45309' },
  { id: 'lamp-1', name: 'Floor Lamp', category: 'Lamp', width: 20, height: 20, color: '#fbbf24' },
  { id: 'desk-1', name: 'Office Desk', category: 'Office', width: 120, height: 60, color: '#374151' },
  { id: 'plant-1', name: 'Indoor Plant', category: 'Decoration', width: 30, height: 30, color: '#16a34a' },
];

type FurnitureItem = {
  id: string; catalogId: string; name: string;
  x: number; y: number; width: number; height: number;
  rotation: number; color: string; category: string;
  locked: boolean;
};

type ContextMenu = { x: number; y: number; itemId: string } | null;

export default function EditorClient({ params }: { params: { id: string } }) {
  const [items, setItems] = useState<FurnitureItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenu>(null);
  const [zoom, setZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showProps, setShowProps] = useState(true);
  const [showAI, setShowAI] = useState(false);
  const [roomName, setRoomName] = useState('New Room');
  const [isSaving, setIsSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiMessages, setAiMessages] = useState<{role:'user'|'ai'; content:string}[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [roomConfig, setRoomConfig] = useState({ width: 500, height: 400, wallColor: '#d6d3d1', floorColor: '#e7e5e4' });
  const [history, setHistory] = useState<FurnitureItem[][]>([[]]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const dragging = useRef<{id:string; startX:number; startY:number; origX:number; origY:number}|null>(null);
  const hasDragged = useRef(false);

  const pushHistory = (newItems: FurnitureItem[]) => {
    setHistory(h => { const next = h.slice(0, historyIdx + 1); next.push(newItems); return next; });
    setHistoryIdx(i => i + 1);
  };

  const undo = () => {
    if (historyIdx <= 0) return;
    const prev = history[historyIdx - 1];
    setItems(prev);
    setHistoryIdx(i => i - 1);
    setSelectedId(null);
  };

  const redo = () => {
    if (historyIdx >= history.length - 1) return;
    const next = history[historyIdx + 1];
    setItems(next);
    setHistoryIdx(i => i + 1);
    setSelectedId(null);
  };

  // Close context menu on outside click
  useEffect(() => {
    const handler = () => setContextMenu(null);
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); redo(); }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        setSelectedId(id => { if (id) { setItems(p => { const n = p.filter(i => i.id !== id); pushHistory(n); return n; }); } return null; });
      }
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [historyIdx, history]);

  const addItem = (cat: typeof FURNITURE_CATALOG[0]) => {
    const item: FurnitureItem = {
      id: `${Date.now()}`, catalogId: cat.id, name: cat.name,
      x: 60 + Math.random()*150, y: 60 + Math.random()*100,
      width: cat.width/3, height: cat.height/3,
      rotation: 0, color: cat.color, category: cat.category, locked: false,
    };
    setItems(p => { const n = [...p, item]; pushHistory(n); return n; });
    setSelectedId(item.id);
  };

  const updateItem = (id: string, changes: Partial<FurnitureItem>) =>
    setItems(p => p.map(i => i.id === id ? {...i, ...changes} : i));

  const removeItem = (id: string) => {
    setItems(p => { const n = p.filter(i => i.id !== id); pushHistory(n); return n; });
    setSelectedId(null);
  };

  const onMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (e.button !== 0) return; // only left click
    setContextMenu(null);
    const item = items.find(i => i.id === id);
    if (!item || item.locked) { setSelectedId(id); return; }
    setSelectedId(id);
    hasDragged.current = false;
    dragging.current = { id, startX: e.clientX, startY: e.clientY, origX: item.x, origY: item.y };
  };

  const onContextMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedId(id);
    setContextMenu({ x: e.clientX, y: e.clientY, itemId: id });
  };

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = (e.clientX - dragging.current.startX) / zoom;
    const dy = (e.clientY - dragging.current.startY) / zoom;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) hasDragged.current = true;
    updateItem(dragging.current.id, { x: dragging.current.origX + dx, y: dragging.current.origY + dy });
  }, [zoom]);

  const onMouseUp = () => { dragging.current = null; };

  const contextMenuAction = (action: 'duplicate' | 'lock' | 'delete') => {
    if (!contextMenu) return;
    const { itemId } = contextMenu;
    if (action === 'duplicate') {
      const src = items.find(i => i.id === itemId);
      if (src) { const c = {...src, id:`${Date.now()}`, x: src.x+20, y: src.y+20}; setItems(p=>[...p,c]); setSelectedId(c.id); }
    } else if (action === 'lock') {
      const item = items.find(i => i.id === itemId);
      updateItem(itemId, { locked: !item?.locked });
    } else if (action === 'delete') {
      removeItem(itemId);
    }
    setContextMenu(null);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setIsSaving(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  };

  const handleAIChat = async () => {
    if (!aiPrompt.trim()) return;
    setAiMessages(p => [...p, { role: 'user', content: aiPrompt }]);
    setAiPrompt('');
    setAiLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setAiMessages(p => [...p, { role: 'ai', content: `Based on your room (${roomConfig.width}×${roomConfig.height}cm) with ${items.length} items, I suggest: Position your largest piece against the north wall to create an anchor point, then build outward. Consider adding a floor lamp in the corner for warm ambient light.` }]);
    setAiLoading(false);
  };

  const selectedItem = items.find(i => i.id === selectedId);
  const filtered = FURNITURE_CATALOG.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fixed inset-0 flex flex-col bg-background overflow-hidden">
      {/* Toolbar */}
      <div className="z-40 flex items-center gap-3 px-4 py-2.5 flex-shrink-0 bg-surface/90 backdrop-blur-md border-b border-border">
        <Link href="/dashboard" className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} />
        </Link>
        <div className="w-px h-5 bg-border" />
        <input value={roomName} onChange={e => setRoomName(e.target.value)}
          className="bg-transparent text-sm font-medium text-foreground border-none outline-none w-40 hover:bg-secondary px-2 py-1 rounded-lg transition-colors" />
        <div className="flex-1" />
        <div className="flex items-center gap-1 bg-secondary rounded-xl p-1 border border-border">
          <button onClick={() => setZoom(z => Math.max(0.3, z-0.1))} className="p-2 rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors"><ZoomOut size={14}/></button>
          <span className="text-xs text-muted-foreground w-10 text-center font-mono">{Math.round(zoom*100)}%</span>
          <button onClick={() => setZoom(z => Math.min(3, z+0.1))} className="p-2 rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors"><ZoomIn size={14}/></button>
          <button onClick={() => setZoom(1)} className="p-2 rounded-lg hover:bg-background text-muted-foreground hover:text-foreground transition-colors"><Maximize size={14}/></button>
          <div className="w-px h-5 bg-border mx-1" />
          <button onClick={() => setShowGrid(s => !s)} className={cn('p-2 rounded-lg transition-colors', showGrid ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-background')}><Grid size={14}/></button>
        </div>
        <div className="flex-1" />
        <button onClick={undo} disabled={historyIdx <= 0}
          className="p-2 rounded-xl bg-secondary border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors" title="Undo (Ctrl+Z)">
          <Undo2 size={14}/>
        </button>
        <button onClick={redo} disabled={historyIdx >= history.length - 1}
          className="p-2 rounded-xl bg-secondary border border-border text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors" title="Redo (Ctrl+Y)">
          <Redo2 size={14}/>
        </button>
        <button onClick={() => setShowAI(s => !s)} className={cn('flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all border', showAI ? 'bg-violet-600 text-white border-violet-600' : 'bg-secondary border-border text-muted-foreground hover:text-foreground')}>
          <Sparkles size={14}/><span className="hidden sm:block">AI</span>
        </button>
        <button onClick={handleSave} disabled={isSaving} className={cn('flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all', savedMsg ? 'bg-green-600 text-white' : 'bg-primary hover:bg-primary/90 text-primary-foreground', isSaving && 'opacity-50')}>
          {isSaving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> : savedMsg ? '✓ Saved' : <><Save size={14}/><span className="hidden sm:block">Save</span></>}
        </button>
        <button className="p-2 rounded-xl bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors"><Share2 size={14}/></button>
        <button className="p-2 rounded-xl bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors"><Download size={14}/></button>
      </div>

      {/* Main */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Furniture Sidebar */}
        <AnimatePresence>
          {showSidebar && (
            <motion.div initial={{width:0,opacity:0}} animate={{width:260,opacity:1}} exit={{width:0,opacity:0}} transition={{duration:0.25}}
              className="flex flex-col overflow-hidden flex-shrink-0 z-30 border-r border-border bg-surface/90 backdrop-blur-md">
              <div className="p-4 border-b border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Furniture Catalog</p>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
                  className="w-full bg-secondary border border-border rounded-xl px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none" />
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                {filtered.map(item => (
                  <button key={item.id} onClick={() => addItem(item)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary border border-transparent hover:border-border transition-all group text-left">
                    <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
                      style={{background: item.color+'30', border:`1px solid ${item.color}50`}}>
                      <div style={{width:Math.min(20,item.width/6), height:Math.min(16,item.height/6), background:item.color+'80', borderRadius:2}}/>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item.category} · {item.width}×{item.height}</p>
                    </div>
                    <Plus size={12} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0"/>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle sidebar */}
        <button onClick={() => setShowSidebar(s => !s)}
          className="absolute top-1/2 -translate-y-1/2 z-40 p-1.5 rounded-r-xl bg-surface border border-l-0 border-border text-muted-foreground hover:text-foreground transition-colors"
          style={{left: showSidebar ? '260px' : '0'}}>
          {showSidebar ? <ChevronLeft size={14}/> : <ChevronRight size={14}/>}
        </button>

        {/* Canvas */}
        <div className="flex-1 overflow-hidden relative bg-stone-100 dark:bg-stone-950"
          onMouseMove={onMouseMove} onMouseUp={onMouseUp}
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedId(null); }}
          onContextMenu={e => e.preventDefault()}>
          {/* Grid */}
          {showGrid && (
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage:'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
              backgroundSize:'20px 20px'}}/>
          )}
          {/* Room boundary */}
          <div className="absolute" style={{
            left:'50%', top:'50%',
            transform:`translate(-50%,-50%) scale(${zoom})`,
            width: roomConfig.width, height: roomConfig.height,
            background: roomConfig.floorColor,
            border:'2px solid rgba(0,0,0,0.15)',
            boxShadow:'0 4px 40px rgba(0,0,0,0.08)'
          }}>
            {/* Furniture items */}
            {items.map(item => (
              <div key={item.id}
                onMouseDown={e => onMouseDown(e, item.id)}
                onContextMenu={e => onContextMenu(e, item.id)}
                onClick={e => e.stopPropagation()}
                style={{
                  position:'absolute', left:item.x, top:item.y,
                  width:item.width, height:item.height,
                  transform:`rotate(${item.rotation}deg)`,
                  background: item.color+'40',
                  border:`2px solid ${selectedId===item.id ? '#1c1917' : item.color+'80'}`,
                  borderRadius:4, cursor:item.locked?'not-allowed':'move',
                  userSelect:'none', display:'flex', alignItems:'center', justifyContent:'center',
                  boxShadow: selectedId===item.id ? '0 0 0 2px #1c1917, 0 4px 12px rgba(0,0,0,0.15)' : '0 2px 6px rgba(0,0,0,0.08)'
                }}>
                <span style={{fontSize:9, color:'#1c1917', fontWeight:500, textAlign:'center', padding:'0 4px'}}>{item.name}</span>
                {item.locked && <Lock size={8} style={{position:'absolute',top:3,right:3,color:'#78716c'}}/>}
              </div>
            ))}
            {/* Empty state */}
            {items.length === 0 && (
              <div style={{position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none'}}>
                <Box size={28} style={{color:'rgba(0,0,0,0.2)', marginBottom:8}}/>
                <p style={{fontSize:11, color:'rgba(0,0,0,0.3)', fontFamily:'serif'}}>Click a furniture item to add it here</p>
              </div>
            )}
          </div>

          {/* Right-click context menu */}
          {contextMenu && (
            <div
              className="fixed z-50 bg-background border border-border rounded-xl shadow-lg overflow-hidden py-1 min-w-[160px]"
              style={{ left: contextMenu.x, top: contextMenu.y }}
              onClick={e => e.stopPropagation()}
            >
              {(() => {
                const item = items.find(i => i.id === contextMenu.itemId);
                return (
                  <>
                    <div className="px-3 py-2 border-b border-border">
                      <p className="text-xs font-medium text-foreground truncate">{item?.name}</p>
                      <p className="text-[10px] text-muted-foreground">{item?.category}</p>
                    </div>
                    <button onClick={() => contextMenuAction('duplicate')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors">
                      <Copy size={12}/> Duplicate
                    </button>
                    <button onClick={() => contextMenuAction('lock')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-foreground hover:bg-secondary transition-colors">
                      {item?.locked ? <Unlock size={12}/> : <Lock size={12}/>}
                      {item?.locked ? 'Unlock' : 'Lock'}
                    </button>
                    <div className="border-t border-border my-1"/>
                    <button onClick={() => contextMenuAction('delete')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                      <Trash2 size={12}/> Delete
                    </button>
                  </>
                );
              })()}
            </div>
          )}

          {/* Status bar */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-md rounded-xl px-4 py-2 border border-border flex items-center gap-4 shadow-sm">
            <span className="text-xs text-muted-foreground">{items.length} items</span>
            <div className="w-px h-3 bg-border"/>
            <span className="text-xs text-muted-foreground font-mono">{roomConfig.width}×{roomConfig.height}cm</span>
            <div className="w-px h-3 bg-border"/>
            <span className="text-xs text-muted-foreground font-mono">{Math.round(zoom*100)}%</span>
          </div>
        </div>

        {/* Properties Panel */}
        <AnimatePresence>
          {showProps && (
            <motion.div initial={{width:0,opacity:0}} animate={{width:240,opacity:1}} exit={{width:0,opacity:0}} transition={{duration:0.25}}
              className="flex flex-col overflow-hidden flex-shrink-0 z-30 border-l border-border bg-surface/90 backdrop-blur-md">
              <div className="p-4 border-b border-border">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Properties</p>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Room Config */}
                <div className="pb-4 border-b border-border space-y-3">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Room</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[10px] text-muted-foreground mb-1">Width (cm)</p>
                      <input type="number" value={roomConfig.width}
                        onChange={e => setRoomConfig(c => ({...c, width: +e.target.value}))}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1.5 text-xs text-foreground font-mono focus:outline-none"/>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground mb-1">Height (cm)</p>
                      <input type="number" value={roomConfig.height}
                        onChange={e => setRoomConfig(c => ({...c, height: +e.target.value}))}
                        className="w-full bg-secondary border border-border rounded-lg px-2 py-1.5 text-xs text-foreground font-mono focus:outline-none"/>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground mb-1">Wall Color</p>
                      <input type="color" value={roomConfig.wallColor}
                        onChange={e => setRoomConfig(c => ({...c, wallColor: e.target.value}))}
                        className="w-full h-8 rounded-lg cursor-pointer border border-border"/>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground mb-1">Floor Color</p>
                      <input type="color" value={roomConfig.floorColor}
                        onChange={e => setRoomConfig(c => ({...c, floorColor: e.target.value}))}
                        className="w-full h-8 rounded-lg cursor-pointer border border-border"/>
                    </div>
                  </div>
                </div>
                {selectedItem ? (
                  <>
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-foreground font-serif">{selectedItem.name}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {[['W (cm)', 'width'], ['H (cm)', 'height'], ['X', 'x'], ['Y', 'y']].map(([label, key]) => (
                          <div key={key}>
                            <p className="text-[10px] text-muted-foreground mb-1">{label}</p>
                            <input type="number" value={Math.round((selectedItem as any)[key])}
                              onChange={e => updateItem(selectedItem.id, {[key]: +e.target.value} as any)}
                              className="w-full bg-secondary border border-border rounded-lg px-2 py-1.5 text-xs text-foreground font-mono focus:outline-none"/>
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground mb-1">Rotation (°)</p>
                        <input type="range" min="0" max="360" value={selectedItem.rotation}
                          onChange={e => updateItem(selectedItem.id, {rotation: +e.target.value})}
                          className="w-full"/>
                        <p className="text-[10px] text-muted-foreground mt-1 text-right font-mono">{selectedItem.rotation}°</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground mb-1">Color</p>
                        <div className="flex items-center gap-2">
                          <input type="color" value={selectedItem.color}
                            onChange={e => updateItem(selectedItem.id, {color: e.target.value})}
                            className="w-8 h-8 rounded-lg cursor-pointer border border-border flex-shrink-0"/>
                          <span className="text-xs text-muted-foreground font-mono">{selectedItem.color}</span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-border space-y-1.5">
                      <button onClick={() => { const c={...selectedItem,id:`${Date.now()}`}; setItems(p=>[...p,c]); setSelectedId(c.id); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors text-xs">
                        <Copy size={12}/> Duplicate
                      </button>
                      <button onClick={() => updateItem(selectedItem.id, {locked: !selectedItem.locked})}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors text-xs">
                        {selectedItem.locked ? <Unlock size={12}/> : <Lock size={12}/>}
                        {selectedItem.locked ? 'Unlock' : 'Lock'}
                      </button>
                      <button onClick={() => removeItem(selectedItem.id)}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors text-xs">
                        <Trash2 size={12}/> Delete
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 gap-3 text-center">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                      <Box size={16} className="text-muted-foreground"/>
                    </div>
                    <p className="text-xs text-muted-foreground">Select an item to edit</p>
                  </div>
                )}
                <div className="pt-4 border-t border-border">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-3">Layers</p>
                  <div className="space-y-1">
                    {[...items].reverse().map(item => (
                      <div key={item.id} onClick={() => setSelectedId(item.id)}
                        className={cn('flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition-colors',
                          selectedId===item.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-secondary border border-transparent')}>
                        <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{background:item.color+'80'}}/>
                        <span className="text-xs text-foreground truncate flex-1">{item.name}</span>
                        {item.locked && <Lock size={10} className="text-muted-foreground"/>}
                      </div>
                    ))}
                    {items.length===0 && <p className="text-[10px] text-muted-foreground text-center py-4">No items yet</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Panel */}
        <AnimatePresence>
          {showAI && (
            <motion.div initial={{width:0,opacity:0}} animate={{width:320,opacity:1}} exit={{width:0,opacity:0}} transition={{duration:0.25}}
              className="flex flex-col overflow-hidden flex-shrink-0 z-30 border-l border-violet-200 dark:border-violet-500/20 bg-surface/95 backdrop-blur-md">
              <div className="p-4 border-b border-violet-200 dark:border-violet-500/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Sparkles size={12} className="text-white"/>
                  </div>
                  <p className="text-xs font-medium text-foreground">AetherAI</p>
                </div>
                <button onClick={() => setShowAI(false)} className="text-muted-foreground hover:text-foreground transition-colors"><X size={14}/></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {aiMessages.length===0 && (
                  <div className="space-y-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Quick Actions</p>
                    {['Generate layout for this room','Suggest color palette','Optimize furniture placement'].map(action => (
                      <button key={action} onClick={() => setAiPrompt(action)}
                        className="w-full text-left px-3 py-2.5 rounded-xl border border-violet-200 dark:border-violet-500/20 hover:border-violet-400 dark:hover:border-violet-500/40 bg-violet-50 dark:bg-violet-500/5 text-xs text-muted-foreground hover:text-foreground transition-all">
                        {action}
                      </button>
                    ))}
                  </div>
                )}
                {aiMessages.map((msg, i) => (
                  <div key={i} className={cn('flex', msg.role==='user' ? 'justify-end' : 'justify-start')}>
                    <div className={cn('max-w-[85%] rounded-xl px-3 py-2.5 text-xs leading-relaxed',
                      msg.role==='user' ? 'bg-primary text-primary-foreground' : 'bg-violet-50 dark:bg-violet-500/10 text-foreground border border-violet-200 dark:border-violet-500/20')}>
                      {msg.role==='ai' && <div className="flex items-center gap-1 mb-1.5"><Sparkles size={9} className="text-violet-500"/><span className="text-[10px] text-violet-500 font-medium">AetherAI</span></div>}
                      {msg.content}
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 rounded-xl px-4 py-3 flex items-center gap-2">
                      {[0, 0.2, 0.4].map(d => <div key={d} className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce" style={{animationDelay:`${d}s`}}/>)}
                    </div>
                  </div>
                )}
              </div>
              <div className="p-4 border-t border-violet-200 dark:border-violet-500/20">
                <div className="flex gap-2">
                  <input value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} onKeyDown={e => e.key==='Enter' && handleAIChat()}
                    placeholder="Ask AI about your room..." className="flex-1 bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 rounded-xl px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"/>
                  <button onClick={handleAIChat} disabled={!aiPrompt.trim()||aiLoading}
                    className="px-3 py-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white rounded-xl text-xs font-medium transition-colors flex-shrink-0">
                    <Sparkles size={12}/>
                  </button>
                </div>
                <p className="mt-2 text-[10px] text-muted-foreground text-center">Powered by Gemini AI</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
