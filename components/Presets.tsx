
import React, { useState } from 'react';
import { INITIAL_PRESETS, CATEGORIES } from '../constants';
import { BioPreset } from '../types';

interface PresetsProps {
  onReview: (preset: BioPreset) => void;
}

const ITEMS_PER_PAGE = 9;

const Presets: React.FC<PresetsProps> = ({ onReview }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [presets, setPresets] = useState<BioPreset[]>(INITIAL_PRESETS);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const filteredPresets = activeCategory === 'All' 
    ? presets 
    : presets.filter(p => p.category === activeCategory);

  const displayedPresets = filteredPresets.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    triggerToast('Bio copied to clipboard!');
  };

  const handleLike = (id: string) => {
    const newLiked = new Set(likedIds);
    if (newLiked.has(id)) {
      newLiked.delete(id);
      setPresets(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes - 1 } : p));
    } else {
      newLiked.add(id);
      setPresets(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
      triggerToast('Added to your favorites!');
    }
    setLikedIds(newLiked);
  };

  const handleShare = (id: string) => {
    setPresets(prev => prev.map(p => p.id === id ? { ...p, shares: p.shares + 1 } : p));
    triggerToast('Shared successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      {/* Toast Notification */}
      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 pointer-events-none ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="glass px-6 py-3 rounded-full border border-purple-500/30 text-custom-text text-sm font-bold shadow-2xl flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          {toastMsg}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-extrabold mb-3 text-custom-text">Premium Library</h2>
          <p className="text-custom-muted font-medium">Over {presets.length} hand-crafted templates for instant digital impact.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all border ${
                activeCategory === cat 
                  ? 'premium-gradient border-transparent text-white shadow-lg' 
                  : 'bg-custom-surface border-custom-glass text-custom-muted hover:text-custom-text hover:bg-custom-surface/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedPresets.map((preset, idx) => (
          <div 
            key={preset.id} 
            className="glass p-8 rounded-[2.5rem] border-custom-glass flex flex-col justify-between hover:scale-[1.02] hover:border-purple-500/30 transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4 bg-custom-card"
            style={{ animationDelay: `${(idx % ITEMS_PER_PAGE) * 100}ms` }}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20">
                    {preset.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-yellow-500 font-bold">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    {preset.rating} ({preset.reviewCount})
                  </div>
                </div>
                <button 
                  onClick={() => handleCopy(preset.content)}
                  className="p-2.5 rounded-xl bg-custom-surface hover:bg-custom-surface/50 text-custom-muted hover:text-custom-text transition-all"
                  title="Copy to Clipboard"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
              </div>
              <div className="text-custom-text font-medium mb-8 text-lg leading-relaxed whitespace-pre-wrap selection:bg-purple-500/30">
                {preset.content}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {preset.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-custom-muted uppercase tracking-tighter hover:text-purple-400 cursor-default">#{tag}</span>
                ))}
              </div>
              
              <div className="pt-6 border-t border-custom-glass flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleLike(preset.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-all ${likedIds.has(preset.id) ? 'text-red-500 scale-110' : 'text-custom-muted hover:text-red-400'}`}
                  >
                    <svg className={`w-4 h-4 ${likedIds.has(preset.id) ? 'fill-current' : 'fill-none stroke-current'}`} viewBox="0 0 24 24" strokeWidth="2.5">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {preset.likes}
                  </button>
                  <button 
                    onClick={() => handleShare(preset.id)}
                    className="flex items-center gap-1.5 text-xs font-bold text-custom-muted hover:text-blue-400 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                      <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    {preset.shares}
                  </button>
                </div>
                <button 
                  onClick={() => onReview(preset)}
                  className="px-4 py-1.5 rounded-lg bg-custom-surface hover:bg-custom-surface/50 text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text transition-all border border-custom-glass"
                >
                  Reviews
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredPresets.length && (
        <div className="mt-16 text-center">
          <button 
            onClick={handleLoadMore}
            className="group px-12 py-5 rounded-2xl glass border border-custom-glass hover:border-purple-500/30 text-custom-text font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="flex items-center gap-3 relative z-10">
              Load More Inspiration
              <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </button>
        </div>
      )}

      {filteredPresets.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-custom-muted italic text-xl">No presets found in this category yet. Stay tuned!</p>
        </div>
      )}
    </div>
  );
};

export default Presets;
