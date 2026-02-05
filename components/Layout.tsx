
import React, { useState, useEffect } from 'react';
import { User, SiteConfig } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  config: SiteConfig;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Layout: React.FC<LayoutProps> = ({ children, user, config, onLogout, onNavigate, currentPage }) => {
  const isHome = currentPage === 'home';
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-500/30">
      <header className="sticky top-0 z-50 glass border-b border-custom-glass px-6 py-4 flex items-center justify-between transition-colors duration-300" style={{ backgroundColor: 'var(--header-bg)' }}>
        <div className="flex items-center gap-6">
          {/* Back Button - Visible on non-home pages */}
          {!isHome && (
            <button 
              onClick={() => onNavigate('home')}
              className="p-2 rounded-full glass hover:bg-white/10 text-custom-muted hover:text-custom-text transition-all group"
              title="Back to Home"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Premium Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group select-none"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <div className="w-11 h-11 premium-gradient rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)] group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <svg className="w-7 h-7 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                </svg>
              </div>
              <div className="absolute -inset-1 premium-gradient opacity-20 blur-md group-hover:opacity-40 transition-opacity -z-10" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-extrabold tracking-tighter text-custom-text uppercase">
                {config.siteName.slice(0, 3)}<span className="gradient-text">{config.siteName.slice(3)}</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-custom-muted uppercase">{config.siteTagline}</span>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-[13px] font-bold uppercase tracking-widest text-custom-muted">
          <button 
            onClick={() => onNavigate('home')}
            className={`hover:text-custom-text transition-colors flex flex-col items-center gap-1 group ${currentPage === 'home' ? 'text-custom-text' : ''}`}
          >
            Home
            <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'home' ? 'opacity-100' : 'opacity-0'}`} />
          </button>
          <button 
            onClick={() => onNavigate('generator')}
            className={`hover:text-custom-text transition-colors flex flex-col items-center gap-1 group ${currentPage === 'generator' ? 'text-custom-text' : ''}`}
          >
            Generator
            <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'generator' ? 'opacity-100' : 'opacity-0'}`} />
          </button>
          <button 
            onClick={() => onNavigate('presets')}
            className={`hover:text-custom-text transition-colors flex flex-col items-center gap-1 group ${currentPage === 'presets' ? 'text-custom-text' : ''}`}
          >
            Presets
            <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'presets' ? 'opacity-100' : 'opacity-0'}`} />
          </button>
          <button 
            onClick={() => onNavigate('pricing')}
            className={`hover:text-custom-text transition-colors flex flex-col items-center gap-1 group ${currentPage === 'pricing' ? 'text-custom-text' : ''}`}
          >
            Pro Plan
            <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'pricing' ? 'opacity-100' : 'opacity-0'}`} />
          </button>
          {user?.role === 'admin' && (
            <button 
              onClick={() => onNavigate('admin')}
              className={`hover:text-purple-400 transition-colors flex flex-col items-center gap-1 group ${currentPage === 'admin' ? 'text-purple-400' : ''}`}
            >
              Admin
              <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'admin' ? 'opacity-100' : 'opacity-0'}`} />
            </button>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {/* Day/Night Toggle */}
          <button 
            onClick={() => setIsLightMode(!isLightMode)}
            className="p-2.5 rounded-xl glass text-custom-muted hover:text-custom-text transition-all hover:scale-110 active:scale-95 shadow-sm"
            title={isLightMode ? "Night Mode" : "Day Mode"}
          >
            {isLightMode ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-xs font-bold text-custom-text leading-none">{user.name}</span>
                <span className="text-[10px] text-custom-muted uppercase tracking-tighter">{user.role}</span>
              </div>
              <button 
                onClick={onLogout}
                className="px-4 py-2 rounded-lg glass hover:bg-white/10 text-xs font-bold text-custom-muted hover:text-custom-text transition-all active:scale-95"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className="px-6 py-2.5 rounded-xl premium-gradient text-white text-xs font-black uppercase tracking-widest shadow-[0_10px_20px_-10px_rgba(139,92,246,0.5)] hover:shadow-[0_15px_25px_-10px_rgba(139,92,246,0.6)] transition-all active:scale-95"
            >
              Login
            </button>
          )}
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="glass border-t border-custom-glass py-16 px-6 relative overflow-hidden mt-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-1">
             <div 
               className="flex items-center gap-3 mb-8 cursor-pointer group select-none"
               onClick={() => onNavigate('home')}
             >
               <div className="relative">
                 <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                   <svg className="w-6 h-6 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                   </svg>
                 </div>
               </div>
               <div className="flex flex-col leading-tight">
                 <span className="text-xl font-extrabold tracking-tighter text-custom-text uppercase">
                   {config.siteName.slice(0, 3)}<span className="gradient-text">{config.siteName.slice(3)}</span>
                 </span>
                 <span className="text-[9px] font-bold tracking-[0.2em] text-custom-muted uppercase">{config.siteTagline}</span>
               </div>
             </div>
            <p className="text-custom-muted text-sm leading-relaxed max-w-xs">
              {config.footerDescription}
            </p>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">Experience</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('generator')} className="hover:text-custom-text transition-colors">AI Studio</button></li>
              <li><button onClick={() => onNavigate('presets')} className="hover:text-custom-text transition-colors">Library</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-custom-text transition-colors">Pro Plans</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">Resources</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('community')} className="hover:text-custom-text transition-colors">Community</button></li>
              <li><button onClick={() => onNavigate('guidelines')} className="hover:text-custom-text transition-colors">Guidelines</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-custom-text transition-colors">About Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">Support</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('contact')} className="hover:text-custom-text transition-colors">Contact Us</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-custom-text transition-colors">Terms of Service</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-custom-text transition-colors">Privacy Policy</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-custom-glass flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-custom-muted">
          <div>© {new Date().getFullYear()} {config.siteName.toUpperCase()}. GLOBAL OPERATIONS.</div>
          <div className="flex gap-6 text-custom-muted">
             <span className="font-black uppercase tracking-widest">{config.rightsReservedText}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
