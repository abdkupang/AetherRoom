'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft, Search, Heart, Share2, Copy,
  Sparkles, Star, Grid, Layout, X, ArrowRight, Box
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const GALLERY_ITEMS = [
  { id: '1', title: 'Nordic Sanctuary', style: 'Scandinavian', designer: 'Sarah K.', likes: 342, rating: 4.9, tags: ['minimalist', 'natural', 'bright'], palette: ['#f5f0e8', '#d4c4a0', '#6b7280', '#4a5568'], featured: true },
  { id: '2', title: 'Urban Loft Retreat', style: 'Industrial', designer: 'Marcus T.', likes: 289, rating: 4.8, tags: ['industrial', 'urban', 'dark'], palette: ['#1f2937', '#374151', '#f59e0b', '#9ca3af'], featured: true },
  { id: '3', title: 'Japandi Zen Master', style: 'Japandi', designer: 'Yuki M.', likes: 521, rating: 5.0, tags: ['zen', 'natural', 'calm'], palette: ['#e8d5b7', '#92400e', '#16a34a', '#f5f0e8'], featured: true },
  { id: '4', title: 'Velvet Luxe Bedroom', style: 'Modern Luxury', designer: 'Aria F.', likes: 198, rating: 4.7, tags: ['luxury', 'velvet', 'gold'], palette: ['#1e1b2e', '#7c3aed', '#f6d860', '#e2e8f0'], featured: false },
  { id: '5', title: 'Coastal Morning Room', style: 'Contemporary', designer: 'Lena R.', likes: 276, rating: 4.8, tags: ['coastal', 'bright', 'airy'], palette: ['#eff6ff', '#bfdbfe', '#93c5fd', '#1d4ed8'], featured: false },
  { id: '6', title: 'Dark Academia Study', style: 'Industrial', designer: 'Noah P.', likes: 403, rating: 4.9, tags: ['dark', 'books', 'moody'], palette: ['#1c1917', '#44403c', '#78350f', '#d97706'], featured: false },
  { id: '7', title: 'Pastel Minimalist', style: 'Minimalist', designer: 'Emma L.', likes: 167, rating: 4.6, tags: ['pastel', 'minimal', 'soft'], palette: ['#fdf4ff', '#e9d5ff', '#c4b5fd', '#8b5cf6'], featured: false },
  { id: '8', title: 'Biophilic Living', style: 'Contemporary', designer: 'Diego M.', likes: 394, rating: 4.9, tags: ['plants', 'natural', 'green'], palette: ['#f0fdf4', '#86efac', '#16a34a', '#166534'], featured: true },
  { id: '9', title: 'Wabi-Sabi Bedroom', style: 'Japandi', designer: 'Hana S.', likes: 312, rating: 4.8, tags: ['wabi-sabi', 'linen', 'earthy'], palette: ['#faf7f2', '#e5ddd1', '#c4a882', '#8b6f47'], featured: false },
];

const STYLES = ['All', 'Scandinavian', 'Industrial', 'Japandi', 'Modern Luxury', 'Contemporary', 'Minimalist'];

function GalleryCard({ item, onClick }: { item: typeof GALLERY_ITEMS[0]; onClick: () => void }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer border border-border hover:border-aether-500/40 transition-all duration-300 bg-surface-raised"
      onClick={onClick}
    >
      {/* Visual preview */}
      <div className="relative h-52 overflow-hidden">
        {/* Palette color strips */}
        <div className="absolute inset-0 flex">
          {item.palette.map((color, i) => (
            <div
              key={i}
              className="flex-1 opacity-70"
              style={{ background: color }}
            />
          ))}
        </div>
        {/* Blueprint overlay */}
        <div className="absolute inset-0 blueprint-grid opacity-50 opacity-10" />
        {/* Room preview icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-6 border border-white/20">
            <Box size={32} className="text-foreground/40" />
          </div>
        </div>
        {/* Featured badge */}
        {item.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-gradient-to-r from-aether-600 to-purple-600 rounded-full px-3 py-1">
            <Star size={10} className="fill-white text-foreground" />
            <span className="text-[10px] font-medium text-foreground">Featured</span>
          </div>
        )}
        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
            className="p-2 rounded-xl bg-surface/80 backdrop-blur-md shadow-sm border-border border border-white/20 hover:border-red-400/40 transition-all"
          >
            <Heart size={14} className={isLiked ? 'fill-red-400 text-red-400' : 'text-foreground/70'} />
          </button>
          <button
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-xl bg-surface/80 backdrop-blur-md shadow-sm border-border border border-white/20 hover:border-aether-400/40 transition-all"
          >
            <Share2 size={14} className="text-foreground/70" />
          </button>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <div className="w-full flex items-center gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-2 text-xs font-medium transition-colors">
              <Copy size={12} />
              Use This Layout
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-medium text-foreground text-sm leading-tight">{item.title}</h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star size={11} className="fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] text-muted-foreground">{item.rating}</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mb-3">by {item.designer} · {item.style}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {item.palette.slice(0, 4).map((c, i) => (
              <div key={i} className="w-4 h-4 rounded-full border border-border" style={{ background: c }} />
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Heart size={10} className={isLiked ? 'fill-red-400 text-red-400' : ''} />
            <span>{item.likes + (isLiked ? 1 : 0)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function GalleryModal({ item, onClose }: { item: typeof GALLERY_ITEMS[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-3xl bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-3xl overflow-hidden border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={16} />
        </button>

        {/* Preview */}
        <div className="h-72 relative">
          <div className="absolute inset-0 flex">
            {item.palette.map((color, i) => (
              <div key={i} className="flex-1 opacity-60" style={{ background: color }} />
            ))}
          </div>
          <div className="absolute inset-0 blueprint-grid opacity-50 opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1117] to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex gap-1 mb-3">
              {item.tags.map((tag) => (
                <span key={tag} className="text-[10px] bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-full px-2 py-0.5 text-foreground/70 border border-border">
                  #{tag}
                </span>
              ))}
            </div>
            <h2 className="font-serif text-3xl font-light text-foreground">{item.title}</h2>
            <p className="text-sm text-muted-foreground mt-1">by {item.designer} · {item.style}</p>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <Star size={14} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-foreground font-medium">{item.rating}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{item.likes} likes</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border hover:border-white/20 rounded-xl px-4 py-2 text-sm text-stone-600 dark:text-stone-300 hover:text-foreground transition-all">
                <Share2 size={14} />
                Share
              </button>
              <Link
                href="/editor/new"
                className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-4 py-2 text-sm font-medium transition-colors"
              >
                <Copy size={14} />
                Use Layout
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Color palette */}
          <div>
            <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Color Palette</p>
            <div className="flex gap-2">
              {item.palette.map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-xl border border-border" style={{ background: color }} />
                  <span className="text-[10px] text-slate-600 font-mono">{color}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI suggestion */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <Sparkles size={16} className="text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-purple-300 mb-1">AI Design Note</p>
              <p className="text-xs text-muted-foreground">
                This {item.style} design excels in balancing visual weight and negative space.
                The palette creates a sense of cohesion through analogous color relationships.
                Try adding a textured rug to ground the primary seating area.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [search, setSearch] = useState('');
  const [activeStyle, setActiveStyle] = useState('All');
  const [selectedItem, setSelectedItem] = useState<typeof GALLERY_ITEMS[0] | null>(null);
  const [viewMode, setViewMode] = useState<'masonry' | 'grid'>('grid');

  const filtered = GALLERY_ITEMS.filter((item) => {
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((t) => t.includes(search.toLowerCase()));
    const matchStyle = activeStyle === 'All' || item.style === activeStyle;
    return matchSearch && matchStyle;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border px-8 py-5 sticky top-0 z-40 bg-background/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link href="/dashboard" className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="font-serif text-2xl font-light text-foreground">Design Gallery</h1>
            <p className="text-xs text-muted-foreground">Inspiration from the AetherRoom community</p>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-1 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-xl p-1 border border-border">
            <button onClick={() => setViewMode('grid')} className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'grid' ? 'bg-aether-600/40 text-aether-300' : 'text-muted-foreground')}>
              <Grid size={14} />
            </button>
            <button onClick={() => setViewMode('masonry')} className={cn('p-1.5 rounded-lg transition-colors', viewMode === 'masonry' ? 'bg-aether-600/40 text-aether-300' : 'text-muted-foreground')}>
              <Layout size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Featured banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 relative rounded-2xl overflow-hidden h-32 border border-aether-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-aether-900/80 via-purple-900/60 to-aether-900/80" />
          <div className="absolute inset-0 blueprint-grid opacity-50 opacity-15" />
          <div className="relative flex items-center justify-between h-full px-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={12} className="text-aether-400" />
                <span className="text-xs text-aether-300 font-medium">AI CURATED</span>
              </div>
              <h2 className="font-serif text-2xl font-light text-foreground">This Week's Top Designs</h2>
              <p className="text-sm text-muted-foreground mt-1">Handpicked by AetherAI based on community engagement</p>
            </div>
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-5 py-2.5 text-sm font-medium transition-colors">
              Explore All
              <ArrowRight size={14} />
            </button>
          </div>
        </motion.div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by style, tag, designer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder-slate-500 focus:outline-none focus:border-aether-500/50 transition-colors"
            />
          </div>
        </div>

        {/* Style tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8">
          {STYLES.map((style) => (
            <button
              key={style}
              onClick={() => setActiveStyle(style)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0',
                activeStyle === style
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <GalleryCard key={item.id} item={item} onClick={() => setSelectedItem(item)} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24 flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-6">
              <Box size={32} className="text-muted-foreground" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-2">No designs found</h3>
            <p className="text-muted-foreground text-sm mb-6">
              {search ? `No results for "${search}" in ${activeStyle === 'All' ? 'any style' : activeStyle}` : 'No designs match this style yet.'}
            </p>
            <button
              onClick={() => { setSearch(''); setActiveStyle('All'); }}
              className="text-sm text-primary underline hover:no-underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selectedItem && (
          <GalleryModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
