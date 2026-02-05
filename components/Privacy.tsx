
import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-black mb-10 text-custom-text uppercase tracking-tighter">Privacy <span className="gradient-text">Policy</span></h1>
      <div className="space-y-8 text-custom-muted leading-relaxed font-medium">
        <p className="text-xs font-bold text-custom-muted uppercase tracking-widest opacity-60">Last Updated: May 2024</p>
        
        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">1. Information We Collect</h2>
          <p>We collect information you provide directly to us when creating an account or using our bio generator, including your name, email address, and any bio-related input data.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">2. How We Use Data</h2>
          <p>The data you provide is used to generate custom bio suggestions via advanced AI processing. We do not sell your personal information to third parties. Input data may be used anonymously to improve our generation algorithms.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">3. Data Security</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your data.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">4. Third-Party Services</h2>
          <p>Our service utilizes high-performance Generative AI models. Your input data is processed by secure cloud systems in accordance with standard privacy policies for AI service usage.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
