'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search, Filter, Star, Plus, Box, ArrowLeft,
  Grid, List, Heart, ChevronDown, Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const CATEGORIES = ['All', 'Sofa', 'Table', 'Chair', 'Bed', 'Lamp', 'Kitchen', 'Office', 'Decoration', 'Storage'];
const STYLES = ['All Styles', 'Scandinavian', 'Minimalist', 'Industrial', 'Modern Luxury', 'Japandi', 'Contemporary'];

const FURNITURE_DATA = [
  { id: '1', name: 'Nordic 3-Seater Sofa', category: 'Sofa', style: 'Scandinavian', price: 'Premium', rating: 4.8, reviews: 142, color: '#6b7280', dimensions: '220×85×80cm', isFavorite: true, isNew: false, isAIPick: true },
  { id: '2', name: 'Marble Coffee Table', category: 'Table', style: 'Modern Luxury', price: 'Premium', rating: 4.9, reviews: 89, color: '#94a3b8', dimensions: '100×50×45cm', isFavorite: false, isNew: true, isAIPick: false },
  { id: '3', name: 'Wabi-Sabi Armchair', category: 'Chair', style: 'Japandi', price: 'Mid-range', rating: 4.7, reviews: 203, color: '#b45309', dimensions: '70×70×85cm', isFavorite: true, isNew: false, isAIPick: true },
  { id: '4', name: 'Platform King Bed', category: 'Bed', style: 'Minimalist', price: 'Premium', rating: 4.6, reviews: 315, color: '#1e40af', dimensions: '180×200cm', isFavorite: false, isNew: false, isAIPick: false },
  { id: '5', name: 'Arc Floor Lamp', category: 'Lamp', style: 'Contemporary', price: 'Affordable', rating: 4.5, reviews: 67, color: '#fbbf24', dimensions: '30×30×180cm', isFavorite: false, isNew: true, isAIPick: false },
  { id: '6', name: 'Loft Bookshelf', category: 'Storage', style: 'Industrial', price: 'Mid-range', rating: 4.8, reviews: 128, color: '#78350f', dimensions: '80×25×180cm', isFavorite: false, isNew: false, isAIPick: true },
  { id: '7', name: 'Zen Dining Table', category: 'Table', style: 'Japandi', price: 'Premium', rating: 4.7, reviews: 94, color: '#7c3aed', dimensions: '160×80×75cm', isFavorite: true, isNew: false, isAIPick: false },
  { id: '8', name: 'Studio Writing Desk', category: 'Office', style: 'Minimalist', price: 'Mid-range', rating: 4.6, reviews: 211, color: '#374151', dimensions: '120×60×75cm', isFavorite: false, isNew: false, isAIPick: false },
  { id: '9', name: 'Monstera Plant Pot', category: 'Decoration', style: 'Contemporary', price: 'Affordable', rating: 4.9, reviews: 445, color: '#16a34a', dimensions: '30×30×60cm', isFavorite: true, isNew: false, isAIPick: true },
  { id: '10', name: 'Velvet Accent Chair', category: 'Chair', style: 'Modern Luxury', price: 'Premium', rating: 4.8, reviews: 73, color: '#7c3aed', dimensions: '65×65×90cm', isFavorite: false, isNew: true, isAIPick: false },
  { id: '11', name: 'Twin Loft Bed', category: 'Bed', style: 'Industrial', price: 'Mid-range', rating: 4.5, reviews: 189, color: '#374151', dimensions: '100×200cm', isFavorite: false, isNew: false, isAIPick: false },
  { id: '12', name: 'Pendant Cluster Light', category: 'Lamp', style: 'Modern Luxury', price: 'Premium', rating: 4.7, reviews: 56, color: '#f59e0b', dimensions: '60×60×80cm', isFavorite: false, isNew: true, isAIPick: true },
];

const priceColors: Record<string, string> = {
  'Affordable': 'text-green-400 bg-green-400/10',
  'Mid-range': 'text-yellow-400 bg-yellow-400/10',
  'Premium': 'text-purple-400 bg-purple-400/10',
};

function FurnitureCard({ item, view }: { item: typeof FURNITURE_DATA[0]; view: 'grid' | 'list' }) {
  const [isFav, setIsFav] = useState(item.isFavorite);

  if (view === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-4 p-4 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-xl border border-border hover:border-aether-500/30 transition-all group"
      >
        <div
          className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center"
          style={{ background: item.color + '20', border: `1px solid ${item.color}40` }}
        >
          <Box size={20} style={{ color: item.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium text-foreground text-sm truncate">{item.name}</p>
            {item.isNew && <span className="text-[10px] bg-aether-500/20 text-aether-300 px-1.5 py-0.5 rounded-full flex-shrink-0">New</span>}
            {item.isAIPick && <span className="text-[10px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded-full flex-shrink-0 flex items-center gap-1"><Sparkles size={8} />AI Pick</span>}
          </div>
          <p className="text-xs text-muted-foreground">{item.category} · {item.style} · {item.dimensions}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star size={11} className="fill-yellow-400 text-yellow-400" />
          {item.rating}
        </div>
        <span className={cn('text-xs px-2 py-1 rounded-lg', priceColors[item.price])}>{item.price}</span>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setIsFav(!isFav)} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
            <Heart size={14} className={isFav ? 'fill-red-400 text-red-400' : 'text-muted-foreground'} />
          </button>
          <Link
            href="/editor/new"
            className="flex items-center gap-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-3 py-1.5 text-xs transition-colors"
          >
            <Plus size={12} />
            Add to Room
          </Link>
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
      className="group relative bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl overflow-hidden border border-border hover:border-aether-500/30 transition-all duration-300"
    >
      {/* Preview */}
      <div
        className="h-48 relative flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${item.color}20, ${item.color}08)` }}
      >
        <Box size={48} style={{ color: item.color, opacity: 0.4 }} />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {item.isNew && (
            <span className="text-[10px] bg-aether-500 text-foreground px-2 py-0.5 rounded-full font-medium">New</span>
          )}
          {item.isAIPick && (
            <span className="text-[10px] bg-purple-600/80 text-purple-100 px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
              <Sparkles size={8} />
              AI Pick
            </span>
          )}
        </div>
        {/* Fav */}
        <button
          onClick={() => setIsFav(!isFav)}
          className="absolute top-3 right-3 p-1.5 rounded-xl bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart size={14} className={isFav ? 'fill-red-400 text-red-400' : 'text-muted-foreground'} />
        </button>
        {/* Add to room */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            href="/editor/new"
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-2 text-xs font-medium transition-colors"
          >
            <Plus size={12} />
            Add to Room
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-sm font-medium text-foreground leading-tight">{item.name}</h3>
          <span className={cn('text-[10px] px-2 py-0.5 rounded-lg flex-shrink-0', priceColors[item.price])}>
            {item.price}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mb-3">{item.category} · {item.style}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star size={11} className="fill-yellow-400 text-yellow-400" />
            <span>{item.rating}</span>
            <span className="text-slate-600">({item.reviews})</span>
          </div>
          <span className="text-[10px] text-slate-600 font-mono">{item.dimensions}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStyle, setActiveStyle] = useState('All Styles');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = FURNITURE_DATA.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchStyle = activeStyle === 'All Styles' || item.style === activeStyle;
    return matchSearch && matchCat && matchStyle;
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
            <h1 className="font-serif text-2xl font-light text-foreground">Furniture Catalog</h1>
            <p className="text-xs text-muted-foreground">{filtered.length} items available</p>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-1 bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-xl p-1 border border-border">
            <button onClick={() => setView('grid')} className={cn('p-1.5 rounded-lg transition-colors', view === 'grid' ? 'bg-aether-600/40 text-aether-300' : 'text-muted-foreground')}>
              <Grid size={14} />
            </button>
            <button onClick={() => setView('list')} className={cn('p-1.5 rounded-lg transition-colors', view === 'list' ? 'bg-aether-600/40 text-aether-300' : 'text-muted-foreground')}>
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search furniture..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-secondary border border-border rounded-xl text-sm text-foreground placeholder-slate-500 focus:outline-none focus:border-aether-500/50 transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn('flex items-center gap-2 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border hover:border-white/20 rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-all', showFilters && 'border-aether-500/40 text-aether-300')}
          >
            <Filter size={14} />
            Filters
            <ChevronDown size={12} className={cn('transition-transform', showFilters && 'rotate-180')} />
          </button>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-2xl p-5 border border-border space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Style</p>
                  <div className="flex flex-wrap gap-2">
                    {STYLES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setActiveStyle(s)}
                        className={cn('px-3 py-1.5 rounded-xl text-xs font-medium transition-all', activeStyle === s ? 'bg-primary text-primary-foreground' : 'bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border text-muted-foreground hover:text-foreground')}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0',
                activeCategory === cat ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid/List */}
        <motion.div
          layout
          className={cn('gap-4', view === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'flex flex-col')}
        >
          {filtered.map((item) => (
            <FurnitureCard key={item.id} item={item} view={view} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Box size={40} className="text-slate-700 mx-auto mb-4" />
            <p className="text-muted-foreground">No furniture found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
