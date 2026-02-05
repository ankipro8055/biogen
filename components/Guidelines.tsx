
import React from 'react';

const Guidelines: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="text-5xl font-black mb-6 text-custom-text uppercase tracking-tighter">Studio <span className="gradient-text">Guidelines</span></h1>
        <p className="text-custom-muted text-lg font-medium">Everything you need to know about crafting high-performance bios with BioGen.</p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-custom-text">
            <span className="w-8 h-8 rounded-lg premium-gradient flex items-center justify-center text-sm text-white font-black">1</span>
            Platform Character Limits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass p-6 rounded-2xl border-custom-glass bg-custom-card">
              <p className="text-xs font-black text-custom-muted uppercase mb-2">Instagram</p>
              <p className="text-custom-text font-black text-xl">150 Characters</p>
            </div>
            <div className="glass p-6 rounded-2xl border-custom-glass bg-custom-card">
              <p className="text-xs font-black text-custom-muted uppercase mb-2">X (Twitter)</p>
              <p className="text-custom-text font-black text-xl">160 Characters</p>
            </div>
            <div className="glass p-6 rounded-2xl border-custom-glass bg-custom-card">
              <p className="text-xs font-black text-custom-muted uppercase mb-2">LinkedIn</p>
              <p className="text-custom-text font-black text-xl">220 Characters</p>
            </div>
            <div className="glass p-6 rounded-2xl border-custom-glass bg-custom-card">
              <p className="text-xs font-black text-custom-muted uppercase mb-2">Threads</p>
              <p className="text-custom-text font-black text-xl">499 Characters</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-custom-text">
            <span className="w-8 h-8 rounded-lg premium-gradient flex items-center justify-center text-sm text-white font-black">2</span>
            Community Standards
          </h2>
          <div className="glass p-8 rounded-[2rem] border-custom-glass space-y-6 bg-custom-card">
            <div className="flex gap-4">
              <div className="text-green-500 text-xl font-black">✓</div>
              <div>
                <h4 className="font-bold text-custom-text mb-1 uppercase tracking-tight">Authenticity Matters</h4>
                <p className="text-custom-muted text-sm font-medium">Use BioGen as a foundation, then sprinkle in your unique voice and facts.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-green-500 text-xl font-black">✓</div>
              <div>
                <h4 className="font-bold text-custom-text mb-1 uppercase tracking-tight">Professionalism</h4>
                <p className="text-custom-muted text-sm font-medium">Maintain a respectful tone for professional platforms like LinkedIn.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-red-500 text-xl font-black">✕</div>
              <div>
                <h4 className="font-bold text-custom-text mb-1 uppercase tracking-tight">Misrepresentation</h4>
                <p className="text-custom-muted text-sm font-medium">Do not generate bios that claim false credentials or impersonate others.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Guidelines;
