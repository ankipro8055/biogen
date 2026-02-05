
import React, { useState } from 'react';
import { Platform, Tone, User, SiteConfig } from '../types';
import { generateBios } from '../services/gemini';

interface GeneratorProps {
  user: User;
  config: SiteConfig;
  onUpdateCredits: (creditsUsed: number) => void;
  onUpgrade: () => void;
}

const Generator: React.FC<GeneratorProps> = ({ user, config, onUpdateCredits, onUpgrade }) => {
  const [platform, setPlatform] = useState<Platform>(Platform.INSTAGRAM);
  const [tone, setTone] = useState<Tone>(Tone.CREATIVE);
  const [description, setDescription] = useState('');
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState('');

  const remainingCredits = config.isFreeAccess ? Infinity : Math.max(0, config.maxFreeGenerations - user.creditsUsed);
  const isOutOfCredits = !user.isPremium && remainingCredits <= 0;

  const handleGenerate = async () => {
    if (isOutOfCredits) return;

    if (!description.trim()) {
      setError('Please provide some information about yourself.');
      return;
    }

    setIsGenerating(true);
    setError('');
    
    try {
      const bios = await generateBios({
        platform,
        tone,
        description,
        includeEmojis
      });
      setResults(bios);
      
      // Update credits only if not premium
      if (!user.isPremium && !config.isFreeAccess) {
        onUpdateCredits(user.creditsUsed + 1);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Bio copied to clipboard!');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 relative">
      {/* Credit Limit Overlay */}
      {isOutOfCredits && (
        <div className="fixed inset-0 z-[60] bg-custom-bg/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="glass max-w-2xl w-full p-12 rounded-[3rem] border border-purple-500/30 text-center shadow-[0_0_100px_rgba(168,85,247,0.2)]">
            <div className="w-20 h-20 premium-gradient rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-custom-text">Limit Reached</h2>
            <p className="text-custom-muted text-lg mb-10 max-w-md mx-auto">
              You've used all your {config.maxFreeGenerations} free generation credits for today. Upgrade to Premium for unlimited concepts.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="glass p-8 rounded-3xl border-custom-glass hover:border-purple-500/20 transition-all">
                <h4 className="text-xs font-black uppercase tracking-widest text-custom-muted mb-2">{config.plans.monthly.name}</h4>
                <div className="text-3xl font-black text-custom-text mb-4">${config.plans.monthly.price}<span className="text-sm font-medium text-custom-muted">/mo</span></div>
                <button onClick={onUpgrade} className="w-full py-3 rounded-xl bg-custom-surface hover:bg-custom-surface/50 text-xs font-black uppercase tracking-widest text-custom-text transition-all border border-custom-glass">Select Plan</button>
              </div>
              <div className="glass p-8 rounded-3xl border-purple-500/30 bg-purple-500/5 relative overflow-hidden">
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-purple-500 text-[8px] font-black uppercase text-white">Best Value</div>
                <h4 className="text-xs font-black uppercase tracking-widest text-purple-400 mb-2">{config.plans.yearly.name}</h4>
                <div className="text-3xl font-black text-custom-text mb-4">${config.plans.yearly.price}<span className="text-sm font-medium text-custom-muted">/yr</span></div>
                <button onClick={onUpgrade} className="w-full py-3 rounded-xl premium-gradient text-white text-xs font-black uppercase tracking-widest shadow-lg transition-all">Go Unlimited</button>
              </div>
            </div>
            
            <button className="text-xs font-bold text-custom-muted hover:text-custom-text uppercase tracking-widest">Maybe later</button>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-black mb-4 gradient-text">AI Bio Studio</h1>
          <p className="text-custom-muted max-w-2xl font-medium">
            Engineered with high-performance AI models to create high-engagement identities.
          </p>
        </div>
        
        {/* Credit Meter */}
        {!user.isPremium && !config.isFreeAccess && (
          <div className="glass px-6 py-4 rounded-2xl border-custom-glass flex items-center gap-6">
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Free Credits</p>
              <p className="text-xl font-black text-custom-text">{remainingCredits} <span className="text-xs text-custom-muted">/ {config.maxFreeGenerations}</span></p>
            </div>
            <div className="w-32 h-2 bg-custom-surface rounded-full overflow-hidden">
              <div 
                className="h-full premium-gradient transition-all duration-1000" 
                style={{ width: `${(remainingCredits / config.maxFreeGenerations) * 100}%` }}
              />
            </div>
          </div>
        )}

        {user.isPremium && (
          <div className="px-5 py-2.5 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-400">Premium Active</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass p-8 rounded-3xl border-custom-glass shadow-2xl space-y-6 bg-custom-card/50">
            <div className="space-y-2">
              <label className="text-sm font-bold text-custom-text">Select Platform</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Platform).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-4 py-3 rounded-xl text-xs font-semibold transition-all border ${
                      platform === p 
                        ? 'bg-purple-500/20 border-purple-500 text-custom-text shadow-lg shadow-purple-500/10' 
                        : 'bg-custom-surface border-custom-glass text-custom-muted hover:bg-custom-surface/50'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-custom-text">Tone of Voice</label>
              <select 
                value={tone}
                onChange={(e) => setTone(e.target.value as Tone)}
                className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none text-sm text-custom-text"
              >
                {Object.values(Tone).map((t) => (
                  <option key={t} value={t} className="bg-custom-bg">{t}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-custom-text">About You</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="e.g. A digital nomad who loves coffee, photography, and building tech startups. Based in Bali."
                className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm placeholder:text-custom-muted/50 transition-all text-custom-text"
              />
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIncludeEmojis(!includeEmojis)}
                className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${includeEmojis ? 'bg-purple-500' : 'bg-slate-700'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${includeEmojis ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
              <span className="text-sm font-medium text-custom-muted">Include Emojis</span>
            </div>

            <button 
              disabled={isGenerating || isOutOfCredits}
              onClick={handleGenerate}
              className={`w-full py-4 rounded-2xl font-bold text-white shadow-2xl transition-all flex items-center justify-center gap-3 ${
                isGenerating || isOutOfCredits
                  ? 'bg-purple-900/50 cursor-not-allowed text-white/50' 
                  : 'premium-gradient hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Working Magic...
                </>
              ) : isOutOfCredits ? 'Out of Credits' : 'Generate Bio Concepts'}
            </button>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-7 space-y-6">
          {results.length > 0 ? (
            results.map((bio, index) => (
              <div 
                key={index} 
                className="glass p-8 rounded-3xl border-custom-glass shadow-xl group hover:border-purple-500/30 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 bg-custom-card"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-purple-400">Concept #{index + 1}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-custom-surface text-custom-muted border border-custom-glass">{platform}</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(bio)}
                    className="p-2 rounded-lg bg-custom-surface hover:bg-custom-surface/50 text-custom-muted hover:text-custom-text transition-all active:scale-90"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                </div>
                <p className="text-lg font-medium leading-relaxed text-custom-text">
                  {bio}
                </p>
              </div>
            ))
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center glass rounded-3xl border-dashed border-2 border-custom-glass text-custom-muted p-12 text-center bg-custom-surface/20">
              <div className="w-20 h-20 rounded-full bg-custom-surface flex items-center justify-center mb-6">
                 <svg className="w-10 h-10 text-custom-muted/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.644.322a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-1.162 1.162a1 1 0 00.707 1.707h16.242a1 1 0 00.707-1.707l-1.162-1.162z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11V3m0 0L9 6m3-3l3 3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-custom-text mb-2">Ready to shine?</h3>
              <p className="text-sm max-w-sm">Enter your details on the left and click generate to see your custom bio concepts appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Generator;
