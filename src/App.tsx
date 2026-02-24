import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Search,
  ExternalLink,
  Star,
  Lock,
  Unlock,
  Tag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { tools, CATEGORIES, type Category, type Tool } from './data';

const CATEGORY_ICONS: Record<Category, string> = {
  Browser: '🌐',
  VPN: '🔒',
  Email: '✉️',
  Messaging: '💬',
  'Password Manager': '🗝️',
  'Search Engine': '🔍',
  'Operating System': '💻',
  DNS: '🛡️',
  'File Encryption': '📁',
  'Two-Factor Auth': '📱',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'}
        />
      ))}
    </div>
  );
}

function Badge({ label, variant = 'default' }: { label: string; variant?: 'green' | 'blue' | 'default' }) {
  const styles = {
    green: 'bg-emerald-900/40 text-emerald-400 border border-emerald-800/50',
    blue: 'bg-sky-900/40 text-sky-400 border border-sky-800/50',
    default: 'bg-zinc-800 text-zinc-400 border border-zinc-700/50',
  };
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${styles[variant]}`}>
      {label}
    </span>
  );
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <motion.a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      layout
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col bg-zinc-900 border border-zinc-800 hover:border-zinc-600 rounded-2xl p-5 gap-3 cursor-pointer transition-colors duration-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl leading-none">{CATEGORY_ICONS[tool.category]}</span>
          <div>
            <h3 className="font-semibold text-white text-sm leading-tight">{tool.name}</h3>
            <p className="text-zinc-500 text-[11px] mt-0.5">{tool.category}</p>
          </div>
        </div>
        <ExternalLink
          size={14}
          className="text-zinc-600 group-hover:text-zinc-400 transition-colors mt-0.5 shrink-0"
        />
      </div>

      {/* Description */}
      <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">{tool.description}</p>

      {/* Meta row */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="flex gap-1.5 flex-wrap">
          {tool.openSource && <Badge label="Open Source" variant="green" />}
          {tool.free && <Badge label="Free" variant="blue" />}
        </div>
        <StarRating rating={tool.rating} />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {tool.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="text-[10px] text-zinc-500 bg-zinc-800/60 px-1.5 py-0.5 rounded-md">
            #{tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlyOpenSource, setOnlyOpenSource] = useState(false);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return tools.filter((t) => {
      if (activeCategory && t.category !== activeCategory) return false;
      if (onlyFree && !t.free) return false;
      if (onlyOpenSource && !t.openSource) return false;
      if (q && !t.name.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q) && !t.tags.some((tag) => tag.includes(q))) return false;
      return true;
    });
  }, [search, activeCategory, onlyFree, onlyOpenSource]);

  const activeFilters = (onlyFree ? 1 : 0) + (onlyOpenSource ? 1 : 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Hero */}
      <header className="border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck size={22} className="text-emerald-400" />
            <span className="font-bold text-lg tracking-tight">Privacy Vault</span>
          </div>
          <p className="text-zinc-500 text-sm hidden sm:block">
            {tools.length} curated privacy & security tools
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-3 pb-2"
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Take back your{' '}
            <span className="text-emerald-400">privacy</span>
          </h1>
          <p className="text-zinc-400 text-base max-w-lg mx-auto">
            A curated directory of privacy-respecting tools and services — vetted, free where possible, and open-source where available.
          </p>
        </motion.div>

        {/* Search + Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search tools, categories, tags…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors">
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
              activeFilters > 0 || filterOpen
                ? 'bg-emerald-900/30 border-emerald-700 text-emerald-400'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white'
            }`}
          >
            <SlidersHorizontal size={15} />
            <span className="hidden sm:inline">Filters</span>
            {activeFilters > 0 && (
              <span className="bg-emerald-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </button>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-wrap gap-3">
                <button
                  onClick={() => setOnlyFree(!onlyFree)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    onlyFree
                      ? 'bg-sky-900/40 border-sky-700 text-sky-400'
                      : 'border-zinc-700 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Unlock size={12} />
                  Free only
                </button>
                <button
                  onClick={() => setOnlyOpenSource(!onlyOpenSource)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                    onlyOpenSource
                      ? 'bg-emerald-900/40 border-emerald-700 text-emerald-400'
                      : 'border-zinc-700 text-zinc-400 hover:text-white'
                  }`}
                >
                  <Lock size={12} />
                  Open Source only
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
              activeCategory === null
                ? 'bg-emerald-900/40 border-emerald-700 text-emerald-400'
                : 'border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-600'
            }`}
          >
            <Tag size={11} />
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-emerald-900/40 border-emerald-700 text-emerald-400'
                  : 'border-zinc-800 text-zinc-500 hover:text-white hover:border-zinc-600'
              }`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="text-zinc-500 text-xs">
          Showing <span className="text-zinc-300 font-medium">{filtered.length}</span> tool{filtered.length !== 1 ? 's' : ''}
          {activeCategory && <span> in <span className="text-zinc-300">{activeCategory}</span></span>}
          {search && <span> matching <span className="text-zinc-300">"{search}"</span></span>}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.length > 0 ? (
              filtered.map((tool) => <ToolCard key={tool.id} tool={tool} />)
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full text-center py-16 text-zinc-600"
              >
                <ShieldCheck size={32} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">No tools match your filters.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      <footer className="border-t border-zinc-800/60 mt-16 py-8 text-center text-zinc-600 text-xs space-y-1">
        <p>Privacy Vault — a curated directory of privacy & security tools.</p>
        <p>Developed by <span className="text-zinc-400 font-medium">M0kss</span></p>
      </footer>
    </div>
  );
}
