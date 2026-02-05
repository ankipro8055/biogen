
import React from 'react';

interface LandingProps {
  onGetStarted: () => void;
  onExplorePresets: () => void;
  onLearnTechnique: () => void;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted, onExplorePresets, onLearnTechnique }) => {
  const socialIcons = [
    { name: 'Instagram', color: 'from-pink-500 to-orange-500', delay: '0s', pos: 'top-[15%] left-[10%]' },
    { name: 'X', color: 'from-slate-700 to-black', delay: '1.5s', pos: 'top-[25%] right-[15%]' },
    { name: 'LinkedIn', color: 'from-blue-600 to-blue-400', delay: '0.8s', pos: 'bottom-[30%] left-[15%]' },
    { name: 'TikTok', color: 'from-black via-slate-800 to-red-500', delay: '2.2s', pos: 'bottom-[20%] right-[10%]' },
    { name: 'Threads', color: 'from-slate-200 to-slate-400', delay: '3s', pos: 'top-[50%] right-[5%]' },
  ];

  return (
    <div className="overflow-hidden bg-custom-bg relative transition-colors duration-300">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-[10%] right-[-5%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[140px] animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute top-[30%] left-[20%] w-[30%] h-[30%] bg-purple-600/5 rounded-full blur-[100px] glow-orb" />
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />
      </div>

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-32 md:pt-40 md:pb-52 flex flex-col items-center text-center">
        {/* Floating Social Media Icons Animation */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          {socialIcons.map((icon, i) => (
            <div 
              key={i}
              className={`absolute ${icon.pos} animate-float flex items-center justify-center`}
              style={{ animationDelay: icon.delay, animationDuration: '7s' }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${icon.color} p-[1px] shadow-2xl premium-shadow group cursor-pointer pointer-events-auto`}>
                <div className="w-full h-full bg-custom-bg rounded-2xl flex items-center justify-center transition-colors group-hover:bg-transparent">
                  <span className="text-[10px] font-black text-custom-muted group-hover:text-white transition-colors">{icon.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Badge */}
        <div className="mb-10 animate-in fade-in slide-in-from-top-12 duration-1000 ease-out">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass border-custom-glass premium-shadow">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-purple-400 animate-ping opacity-30" />
              <div className="w-2.5 h-2.5 rounded-full premium-gradient shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
            </div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-custom-muted">Next-Gen Neural Edition</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-[9rem] font-black tracking-tighter leading-[0.85] mb-10 text-custom-text animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          REDEFINE<br />
          <span className="gradient-text italic font-medium tracking-tight">Your Digital Aura</span>
        </h1>

        {/* Subtext */}
        <p className="text-custom-muted text-lg md:text-2xl max-w-3xl mb-16 font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
          Stop blending in. Use cutting-edge AI to engineer social profiles that captivate, convert, and command attention across all platforms.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-20 duration-1000 delay-700">
          <button 
            onClick={onGetStarted}
            className="group relative px-12 py-6 rounded-2xl premium-gradient text-white font-black text-lg uppercase tracking-widest shadow-2xl transition-all hover:scale-105 active:scale-95 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            <span className="relative z-10">Start Crafting Free</span>
          </button>
          <button 
            onClick={onExplorePresets}
            className="px-12 py-6 rounded-2xl glass hover:bg-custom-surface border-custom-glass text-custom-text font-bold text-lg transition-all hover:scale-105 active:scale-95"
          >
            Explore Presets
          </button>
        </div>
      </section>

      {/* Social Media Platform Marquee */}
      <div className="w-full py-10 glass border-y border-custom-glass overflow-hidden">
        <div className="flex animate-[shine_20s_linear_infinite] whitespace-nowrap gap-20">
          {Array(10).fill(0).map((_, i) => (
            <div key={i} className="flex gap-20 items-center opacity-30 text-custom-muted hover:opacity-100 transition-all cursor-default">
              <span className="text-2xl font-black tracking-widest">INSTAGRAM</span>
              <span className="text-2xl font-black tracking-widest">TIKTOK</span>
              <span className="text-2xl font-black tracking-widest">LINKEDIN</span>
              <span className="text-2xl font-black tracking-widest">THREADS</span>
              <span className="text-2xl font-black tracking-widest">TWITTER</span>
            </div>
          ))}
        </div>
      </div>

      {/* Value Proposition */}
      <section className="py-40 px-6 max-w-7xl mx-auto relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
        
        <div className="text-center mb-32">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-custom-text">The BioGen Standard</h2>
          <p className="text-custom-muted font-medium text-lg">Unmatched intelligence for your digital footprint.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              title: "Neural Copywriting", 
              desc: "Engineered with advanced reasoning engines to mimic top-tier copywriting styles and emotional hooks.",
              icon: "💎",
              color: "from-blue-500/10 to-transparent"
            },
            { 
              title: "Trend Synchronized", 
              desc: "Always up-to-date with current internet culture, slang, and visual aesthetic trends.",
              icon: "⚡",
              color: "from-purple-500/10 to-transparent"
            },
            { 
              title: "Atomic Presets", 
              desc: "A massive library of modular presets that you can combine and refine in milliseconds.",
              icon: "🧩",
              color: "from-pink-500/10 to-transparent"
            }
          ].map((feature, i) => (
            <div key={i} className={`group glass p-12 rounded-[2.5rem] border-custom-glass hover:border-purple-500/30 transition-all duration-500 relative overflow-hidden bg-gradient-to-b ${feature.color}`}>
              <div className="text-5xl mb-8 group-hover:scale-125 transition-transform duration-500 inline-block">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight text-custom-text">{feature.title}</h3>
              <p className="text-custom-muted leading-relaxed font-medium">{feature.desc}</p>
              <button 
                onClick={onLearnTechnique}
                className="mt-8 pt-8 border-t border-custom-glass w-full flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-custom-muted group-hover:text-purple-400 transition-colors text-left"
              >
                <span>Learn Technique</span>
                <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured CTA */}
      <section className="pb-40 px-6">
        <div className="max-w-6xl mx-auto relative">
          <div className="absolute -inset-1 premium-gradient rounded-[4rem] blur-2xl opacity-20" />
          <div className="relative glass bg-custom-card rounded-[4rem] p-16 md:p-32 border-custom-glass text-center overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
             <div className="relative z-10 flex flex-col items-center">
               <h2 className="text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-tight text-custom-text">
                 YOUR NEW IDENTITY<br />
                 <span className="gradient-text">IS ONE CLICK AWAY.</span>
               </h2>
               <p className="text-custom-muted text-lg md:text-xl mb-16 max-w-2xl font-medium">Join the elite 1% of creators who prioritize their digital first impression.</p>
               <button 
                onClick={onGetStarted}
                className="group relative px-16 py-8 rounded-[2rem] premium-gradient text-white font-black text-2xl uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all"
               >
                 Get Unlimited Access
                 <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
               </button>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
