
import React from 'react';

const Community: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-black mb-6 text-custom-text">Creator <span className="gradient-text">Community</span></h1>
        <p className="text-custom-muted text-lg max-w-2xl mx-auto font-medium">Join 10,000+ creators sharing their growth strategies and bio experiments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {[
          { name: "Alex Rivers", role: "Digital Nomad", bio: "BioGen helped me triple my link-in-bio clicks in just two weeks.", img: "https://i.pravatar.cc/150?u=alex" },
          { name: "Sarah Chen", role: "SaaS Founder", bio: "Finally a tool that understands the professional yet witty balance needed for X.", img: "https://i.pravatar.cc/150?u=sarah" },
          { name: "Marcus Thorne", role: "Creative Director", bio: "The minimalist presets are elite. Perfectly captured my studio's vibe.", img: "https://i.pravatar.cc/150?u=marcus" }
        ].map((member, i) => (
          <div key={i} className="glass p-8 rounded-[2rem] border-custom-glass hover:border-purple-500/30 transition-all group bg-custom-card">
            <img src={member.img} alt={member.name} className="w-16 h-16 rounded-full mb-6 border-2 border-purple-500/20" />
            <h3 className="text-xl font-bold mb-1 text-custom-text">{member.name}</h3>
            <p className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-4">{member.role}</p>
            <p className="text-custom-muted leading-relaxed italic font-medium">"{member.bio}"</p>
          </div>
        ))}
      </div>

      <div className="glass rounded-[3rem] p-12 md:p-20 border-custom-glass text-center relative overflow-hidden bg-custom-card">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[100px] -z-10" />
        <h2 className="text-3xl md:text-5xl font-black mb-6 text-custom-text uppercase tracking-tighter">Join the Discord Inner Circle</h2>
        <p className="text-custom-muted mb-10 max-w-xl mx-auto text-lg font-medium">Weekly profile audits, exclusive prompts, and networking with the world's top digital creators.</p>
        <button className="px-12 py-5 rounded-2xl premium-gradient text-white font-black text-lg uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
          Enter Community
        </button>
      </div>
    </div>
  );
};

export default Community;
