
import React from 'react';
import { SiteConfig } from '../types';

interface AboutProps {
  config: SiteConfig;
  onContactClick: () => void;
}

const About: React.FC<AboutProps> = ({ config, onContactClick }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">The {config.siteName} Story</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-custom-text uppercase">WE CRAFT<br /><span className="gradient-text">DIGITAL SOULS.</span></h1>
          <p className="text-custom-muted text-xl mb-10 leading-relaxed font-medium">
            {config.siteName} was founded on a simple principle: your first digital impression should be as powerful as your real-world presence. We combine high-performance AI with world-class copywriting techniques.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">Our Vision</button>
            <button 
              onClick={onContactClick}
              className="px-10 py-5 rounded-2xl glass border-custom-glass text-custom-text font-bold hover:bg-custom-surface/50 transition-all bg-custom-card"
            >
              Contact Us
            </button>
          </div>
        </div>
        <div className="glass rounded-[4rem] p-4 border-custom-glass shadow-[0_0_100px_-20px_rgba(139,92,246,0.2)] relative group">
          <div className="bg-custom-bg rounded-[3.5rem] overflow-hidden aspect-square flex flex-col items-center justify-center border-custom-glass">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
             <div className="relative z-10 text-center p-12">
               <div className="w-24 h-24 premium-gradient rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-[0_20px_40px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-transform duration-500">
                 <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                 </svg>
               </div>
               <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter text-custom-text">The Team</h3>
               <p className="text-custom-muted text-xs font-black uppercase tracking-widest font-bold">Dreamers • Engineers • Designers</p>
               <div className="mt-10 pt-10 border-t border-custom-glass flex gap-4 justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-custom-surface" />
                  <div className="w-2 h-2 rounded-full bg-custom-surface" />
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: "💡", title: "Pure Innovation", desc: "We don't just use AI; we engineer prompts that understand the nuance of human emotion and platform trends." },
          { icon: "🔒", title: "Privacy First", desc: "Your data is your own. We process inputs securely and never sell your identity information to third parties." },
          { icon: "🌍", title: "Global Reach", desc: "Supporting multiple languages and cultural nuances to ensure your bio resonates anywhere in the world." }
        ].map((feat, i) => (
          <div key={i} className="group glass p-12 rounded-[3rem] border-custom-glass hover:border-purple-500/30 transition-all duration-500 bg-custom-card">
            <div className="text-4xl mb-8 group-hover:scale-125 transition-transform duration-500 inline-block">{feat.icon}</div>
            <h3 className="text-2xl font-black mb-4 tracking-tight text-custom-text">{feat.title}</h3>
            <p className="text-custom-muted text-sm leading-relaxed font-medium">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
