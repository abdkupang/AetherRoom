'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Plus,
  Grid,
  List,
  Search,
  Box,
  Clock,
  Users,
  Sparkles,
  ArrowRight,
  MoreHorizontal,
  Edit2,
  Trash2,
  Copy,
  Share2,
  Star,
  TrendingUp,
  Palette,
  Layout,
  Menu,
  X,
  LogOut,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

// Mock data for demo
const mockRooms = [
  { id: '1', name: 'Living Room Redesign', style: 'Scandinavian', lastModified: '2 hours ago', thumbnail: null, collaborators: 3, isFavorite: true },
  { id: '2', name: 'Master Bedroom', style: 'Minimalist', lastModified: '1 day ago', thumbnail: null, collaborators: 1, isFavorite: false },
  { id: '3', name: 'Home Office Setup', style: 'Industrial', lastModified: '3 days ago', thumbnail: null, collaborators: 2, isFavorite: true },
  { id: '4', name: 'Open Kitchen Layout', style: 'Contemporary', lastModified: '1 week ago', thumbnail: null, collaborators: 0, isFavorite: false },
  { id: '5', name: 'Kids Playroom', style: 'Modern', lastModified: '2 weeks ago', thumbnail: null, collaborators: 1, isFavorite: false },
  { id: '6', name: 'Dining Room Concept', style: 'Japandi', lastModified: '1 month ago', thumbnail: null, collaborators: 0, isFavorite: false },
];

const styleColors: Record<string, string> = {
  'Scandinavian': 'from-blue-400/20 to-blue-600/10 border-blue-400/30',
  'Minimalist': 'from-slate-400/20 to-slate-600/10 border-slate-400/30',
  'Industrial': 'from-orange-400/20 to-orange-600/10 border-orange-400/30',
  'Contemporary': 'from-purple-400/20 to-purple-600/10 border-purple-400/30',
  'Modern': 'from-aether-400/20 to-aether-600/10 border-aether-400/30',
  'Japandi': 'from-green-400/20 to-green-600/10 border-green-400/30',
};

function RoomCard({ room, view, onToggleFavorite, onDelete }: {
  room: typeof mockRooms[0];
  view: 'grid' | 'list';
  onToggleFavorite?: () => void;
  onDelete?: () => void;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [isFav, setIsFav] = useState(room.isFavorite);

  const handleFav = () => { setIsFav(f => !f); onToggleFavorite?.(); };
  const handleDelete = () => { onDelete?.(); };

  if (view === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 p-4 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-xl border border-border hover:border-aether-500/30 transition-all duration-200 group"
      >
        <div className={cn('w-12 h-12 rounded-xl bg-gradient-to-br flex-shrink-0 flex items-center justify-center', styleColors[room.style] || 'from-aether-400/20 to-aether-600/10 border-aether-400/30')}>
          <Box size={18} className="text-aether-300" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground text-sm truncate">{room.name}</p>
          <p className="text-xs text-muted-foreground">{room.style} · {room.lastModified}</p>
        </div>
        {room.collaborators > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users size={12} />
            <span>{room.collaborators}</span>
          </div>
        )}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/editor/${room.id}`} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <Edit2 size={14} />
          </Link>
          <button onClick={handleFav} className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <Star size={14} className={isFav ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'} />
          </button>
          <button onClick={handleDelete} className="p-2 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-500 transition-colors">
            <Trash2 size={14} />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl overflow-hidden border border-border hover:border-aether-500/30 transition-all duration-300 bg-surface-raised"
    >
      {/* Thumbnail */}
      <div className={cn('h-40 bg-gradient-to-br relative overflow-hidden', styleColors[room.style] || 'from-aether-400/20 to-aether-600/10')}>
        <div className="absolute inset-0 blueprint-grid opacity-50 opacity-30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Box size={36} className="text-foreground/20" />
        </div>
        {/* Style badge */}
        <div className="absolute top-3 left-3">
          <span className="text-[10px] bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-full px-2 py-1 text-foreground/70 border border-border">{room.style}</span>
        </div>
        {/* Fav button */}
        <button
          onClick={() => setIsFav(!isFav)}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Star size={12} className={isFav ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'} />
        </button>
        {/* Menu */}
        <div className="absolute bottom-3 right-3 relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 rounded-lg bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreHorizontal size={12} className="text-muted-foreground" />
          </button>
          {showMenu && (
            <div className="absolute bottom-full right-0 mb-2 w-36 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-xl border border-border py-1 z-10">
              {[
                { icon: Edit2, label: 'Edit' },
                { icon: Copy, label: 'Duplicate' },
                { icon: Share2, label: 'Share' },
                { icon: Trash2, label: 'Delete', danger: true },
              ].map(({ icon: Icon, label, danger }) => (
                <button
                  key={label}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-secondary transition-colors text-left',
                    danger ? 'text-red-400' : 'text-stone-600 dark:text-stone-300'
                  )}
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-medium text-foreground text-sm mb-1 truncate">{room.name}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock size={10} />
            <span>{room.lastModified}</span>
          </div>
          {room.collaborators > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users size={10} />
              <span>{room.collaborators}</span>
            </div>
          )}
        </div>
      </div>

      {/* Open button */}
      <Link
        href={`/editor/${room.id}`}
        className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
      >
        <div className="flex items-center gap-2 bg-primary text-primary-foreground rounded-xl px-5 py-2.5 text-sm font-medium shadow-sm">
          Open Editor
          <ArrowRight size={14} />
        </div>
      </Link>
    </motion.div>
  );
}

function StatCard({ icon: Icon, label, value, change, color }: { icon: React.ElementType; label: string; value: string; change: string; color: string }) {
  return (
    <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-5 border border-border">
      <div className="flex items-center justify-between mb-3">
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', color)}>
          <Icon size={16} className="text-foreground" />
        </div>
        <span className="text-xs text-green-400 flex items-center gap-1">
          <TrendingUp size={10} />
          {change}
        </span>
      </div>
      <div className="font-serif text-2xl font-semibold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export default function DashboardPage() {
  const [rooms, setRooms] = useState(mockRooms);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNewRoomModal, setShowNewRoomModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomStyle, setNewRoomStyle] = useState('Scandinavian');

  const createRoom = () => {
    if (!newRoomName.trim()) return;
    const id = `custom-${Date.now()}`;
    setRooms(r => [{ id, name: newRoomName.trim(), style: newRoomStyle, lastModified: 'Just now', thumbnail: null, collaborators: 0, isFavorite: false }, ...r]);
    setNewRoomName('');
    setShowNewRoomModal(false);
    window.location.href = `/editor/${id}`;
  };

  const toggleFavorite = (id: string) =>
    setRooms(r => r.map(room => room.id === id ? { ...room, isFavorite: !room.isFavorite } : room));

  const deleteRoom = (id: string) =>
    setRooms(r => r.filter(room => room.id !== id));

  const filteredRooms = rooms.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'favorites' && r.isFavorite) || (filter === 'shared' && r.collaborators > 0);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border px-8 py-5 relative z-50 bg-background">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-aether-400 to-aether-700 flex items-center justify-center">
              <Box size={16} className="text-foreground" />
            </div>
            <span className="font-serif text-xl font-semibold">AetherRoom</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Catalog', href: '/catalog' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'Collaborate', href: '/collaboration' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={cn(
                  'text-sm transition-colors',
                  label === 'Dashboard' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <Link href="/settings" className="p-2 rounded-full hover:bg-secondary transition-colors" title="Settings">
                <Settings size={16} className="text-muted-foreground" />
              </Link>
              <button
                onClick={() => { window.location.href = '/login'; }}
                className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                title="Sign Out"
              >
                <LogOut size={16} className="text-muted-foreground hover:text-red-500 transition-colors" />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-aether-500 to-purple-600 cursor-pointer" title="Profile" />
            </div>
            
            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-24 px-8 flex flex-col gap-6 md:hidden">
          <div className="flex flex-col gap-6 text-lg border-b border-border pb-6">
            {[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Catalog', href: '/catalog' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'Collaborate', href: '/collaboration' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'font-serif text-2xl tracking-wide',
                  label === 'Dashboard' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 py-4 border-b border-border">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aether-500 to-purple-600" />
            <div>
              <p className="font-medium text-foreground">Designer</p>
              <p className="text-xs text-muted-foreground">Pro Plan</p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/settings" onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 py-3 text-sm text-foreground">
              <Settings size={16} /> Settings
            </Link>
            <button
              onClick={() => { window.location.href = '/login'; }}
              className="flex items-center gap-3 py-3 text-sm text-red-500"
            >
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="font-serif text-4xl font-light text-foreground">
            Good morning, <span className="gradient-text font-semibold">Designer</span>
          </h1>
          <p className="mt-2 text-muted-foreground text-sm">You have 6 active projects and 2 pending collaborations.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Layout, label: 'Total Rooms', value: '6', change: '+2 this week', color: 'bg-aether-600/30' },
            { icon: Sparkles, label: 'AI Suggestions Used', value: '48', change: '+12 today', color: 'bg-purple-600/30' },
            { icon: Users, label: 'Collaborators', value: '7', change: '+1 new', color: 'bg-green-600/30' },
            { icon: Palette, label: 'Palettes Saved', value: '12', change: '+3 new', color: 'bg-orange-600/30' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        {/* AI Suggestion Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 relative rounded-2xl overflow-hidden border border-aether-500/30 p-6 bg-gradient-to-r from-aether-900/30 via-purple-900/20 to-aether-900/30"
        >
          <div className="absolute inset-0 blueprint-grid opacity-50 opacity-20" />
          <div className="relative flex items-center gap-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-aether-500 to-purple-600 flex items-center justify-center flex-shrink-0">
              <Sparkles size={20} className="text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">AI Design Tip</p>
              <p className="text-xs text-muted-foreground">Your "Living Room Redesign" could benefit from a Japandi touch. Try swapping the sofa color to warm taupe and adding a low-profile coffee table.</p>
            </div>
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-2 text-xs font-medium transition-colors flex-shrink-0">
              Apply Suggestion
              <ArrowRight size={12} />
            </button>
          </div>
        </motion.div>

        {/* Rooms Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-light text-foreground">My Rooms</h2>
            <button
              onClick={() => setShowNewRoomModal(true)}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-2 text-sm font-medium transition-colors"
            >
              <Plus size={14} />
              New Room
            </button>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder-slate-500 focus:outline-none focus:border-aether-500/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2">
              {['all', 'favorites', 'shared'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'px-3 py-2 rounded-xl text-xs font-medium capitalize transition-all',
                    filter === f
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border text-muted-foreground hover:text-foreground'
                  )}
                >
                  {f}
                </button>
              ))}
              <div className="flex items-center gap-1 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border rounded-xl p-1">
                <button
                  onClick={() => setView('grid')}
                  className={cn('p-1.5 rounded-lg transition-colors', view === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}
                >
                  <Grid size={14} />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={cn('p-1.5 rounded-lg transition-colors', view === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground')}
                >
                  <List size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Room cards */}
          <motion.div
            layout
            className={cn(
              'gap-4',
              view === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'flex flex-col'
            )}
          >
            {view === 'grid' && (
              <motion.div layout>
                <button
                  onClick={() => setShowNewRoomModal(true)}
                  className="group w-full rounded-2xl border-2 border-dashed border-border hover:border-aether-500/50 transition-all duration-300 h-[216px] flex flex-col items-center justify-center gap-3 hover:bg-aether-600/5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-aether-600/20 flex items-center justify-center group-hover:bg-aether-600/30 transition-colors">
                    <Plus size={20} className="text-aether-400" />
                  </div>
                  <p className="text-sm text-muted-foreground group-hover:text-stone-600 dark:text-stone-300 transition-colors">Create New Room</p>
                </button>
              </motion.div>
            )}
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} view={view}
                onToggleFavorite={() => toggleFavorite(room.id)}
                onDelete={() => deleteRoom(room.id)}
              />
            ))}
            {filteredRooms.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className={cn('flex flex-col items-center justify-center py-20 text-center col-span-full')}>
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                  <Box size={24} className="text-muted-foreground" />
                </div>
                <p className="font-serif text-xl text-foreground mb-2">No rooms found</p>
                <p className="text-muted-foreground text-sm mb-4">Try a different search term or filter.</p>
                <button onClick={() => { setSearch(''); setFilter('all'); }} className="text-sm text-primary underline">Clear filters</button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
      {/* New Room Modal */}
      {showNewRoomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-background rounded-2xl border border-border shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl text-foreground">Create New Room</h3>
              <button onClick={() => setShowNewRoomModal(false)} className="text-muted-foreground hover:text-foreground transition-colors"><X size={16}/></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground block mb-1.5">Room Name</label>
                <input
                  autoFocus
                  value={newRoomName}
                  onChange={e => setNewRoomName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && createRoom()}
                  placeholder="e.g. Living Room Redesign"
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-2">Design Style</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Scandinavian','Minimalist','Industrial','Contemporary','Japandi','Modern'].map(s => (
                    <button key={s} onClick={() => setNewRoomStyle(s)}
                      className={cn('py-2 px-3 rounded-xl text-xs font-medium border transition-all',
                        newRoomStyle === s ? 'bg-primary text-primary-foreground border-transparent' : 'border-border text-muted-foreground hover:text-foreground hover:border-primary/30')}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowNewRoomModal(false)}
                  className="flex-1 py-3 rounded-xl border border-border text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Cancel
                </button>
                <button onClick={createRoom} disabled={!newRoomName.trim()}
                  className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground text-sm font-medium transition-colors">
                  Create & Open Editor
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
