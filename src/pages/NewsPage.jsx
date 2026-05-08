import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ExternalLink } from 'lucide-react';
import { fetchNews } from '../services/api';

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [modal, setModal] = useState(null);

  const load = useCallback(async (p = 0, q = '') => {
    setLoading(true);
    try {
      const data = await fetchNews(p, q);
      setNews(data.results || []);
      setTotal(data.count || 0);
      setPage(p);
    } catch (e) { console.error(e); }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const t = setTimeout(() => load(0, search), 400);
    return () => clearTimeout(t);
  }, [search, load]);

  const totalPages = Math.ceil(total / 12);

  const timeAgo = (d) => {
    const s = Math.floor((Date.now() - new Date(d)) / 1000);
    if (s < 60) return `${s}s ago`;
    if (s < 3600) return `${Math.floor(s / 60)}m ago`;
    if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
    return `${Math.floor(s / 86400)}d ago`;
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Search */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-[240px] relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search space news..."
            className="w-full pl-11 pr-4 py-3 bg-space-800/60 border border-white/[0.06] rounded-xl text-slate-200 text-sm outline-none focus:border-accent-cyan/40 focus:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-space-800/60 border border-white/[0.06] rounded-2xl overflow-hidden">
              <div className="h-44 bg-gradient-to-r from-space-800 via-space-700/50 to-space-800 animate-pulse" />
              <div className="p-5 space-y-3">
                <div className="h-4 bg-space-700/50 rounded animate-pulse" />
                <div className="h-4 bg-space-700/50 rounded animate-pulse w-3/4" />
                <div className="h-3 bg-space-700/50 rounded animate-pulse w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : news.length === 0 ? (
        <div className="glass-card text-center py-16">
          <p className="text-4xl mb-4">🛸</p>
          <h3 className="text-lg font-semibold mb-2">No articles found</h3>
          <p className="text-slate-500 text-sm">Try a different search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {news.map((a, i) => (
            <motion.div
              key={a.id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setModal(a)}
              className="bg-space-800/60 backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-accent-purple/20 hover:shadow-[0_16px_48px_rgba(0,0,0,0.4),0_0_20px_rgba(168,85,247,0.15)]"
            >
              {a.image_url ? (
                <img src={a.image_url} alt="" className="w-full h-44 object-cover border-b border-white/[0.06]" loading="lazy" onError={(e) => { e.target.style.display = 'none'; }} />
              ) : (
                <div className="w-full h-44 bg-gradient-to-br from-accent-cyan/10 to-accent-purple/10 flex items-center justify-center text-4xl border-b border-white/[0.06]">🚀</div>
              )}
              <div className="p-5">
                <h3 className="font-semibold text-sm leading-snug mb-2 line-clamp-2">{a.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-3">{a.summary}</p>
                <div className="flex items-center justify-between text-[0.7rem] text-slate-500">
                  <span className="px-2.5 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 text-[0.68rem]">
                    {a.news_site || 'Space'}
                  </span>
                  <span>{a.published_at ? timeAgo(a.published_at) : ''}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {page > 0 && <button onClick={() => load(page - 1, search)} className="w-10 h-10 rounded-xl bg-space-800/60 border border-white/[0.06] text-slate-400 flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/20 transition-all">←</button>}
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const p = Math.max(0, page - 2) + i;
            if (p >= totalPages) return null;
            return <button key={p} onClick={() => load(p, search)} className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm transition-all ${p === page ? 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20' : 'bg-space-800/60 border-white/[0.06] text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/20'}`}>{p + 1}</button>;
          })}
          {page < totalPages - 1 && <button onClick={() => load(page + 1, search)} className="w-10 h-10 rounded-xl bg-space-800/60 border border-white/[0.06] text-slate-400 flex items-center justify-center hover:text-accent-cyan hover:border-accent-cyan/20 transition-all">→</button>}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[1000] flex items-center justify-center p-5"
            onClick={() => setModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-space-800 border border-white/[0.06] rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setModal(null)} className="float-right text-slate-500 hover:text-white transition-colors"><X size={20} /></button>
              <h2 className="text-xl font-bold mb-4 pr-8">{modal.title}</h2>
              {modal.image_url && <img src={modal.image_url} alt="" className="w-full rounded-xl mb-4" onError={(e) => { e.target.style.display = 'none'; }} />}
              <p className="text-slate-400 leading-relaxed mb-4 text-sm">{modal.summary}</p>
              <div className="flex justify-between items-center flex-wrap gap-3">
                <span className="text-xs text-slate-500">{modal.news_site} · {new Date(modal.published_at).toLocaleDateString()}</span>
                <a href={modal.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-purple text-white text-sm font-semibold hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all">
                  Read Full Article <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
