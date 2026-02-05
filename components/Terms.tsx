
import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-black mb-10 text-custom-text uppercase tracking-tighter">Terms of <span className="gradient-text">Service</span></h1>
      <div className="space-y-8 text-custom-muted leading-relaxed font-medium">
        <p className="text-xs font-bold text-custom-muted uppercase tracking-widest opacity-60">Last Updated: May 2024</p>
        
        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">1. Acceptance of Terms</h2>
          <p>By accessing and using BioGen, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">2. Use License</h2>
          <p>Permission is granted to use the AI-generated content for your personal or commercial social media profiles. You may not use the generator to create content that is harmful, illegal, or violates our Community Guidelines.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">3. AI-Generated Content</h2>
          <p>BioGen utilizes advanced Generative AI engines to create content. While we strive for high quality, we do not guarantee the accuracy or appropriateness of generated text. Users are responsible for reviewing and editing content before publication.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">4. Limitations</h2>
          <p>In no event shall BioGen or its suppliers be liable for any damages arising out of the use or inability to use the materials on BioGen's website.</p>
        </section>
      </div>
    </div>
  );
};

export default Terms;
