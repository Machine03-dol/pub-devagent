import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="bg-ai-terminal py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Privacy Policy</h1>
        <div className="space-y-8 text-gray-400 leading-relaxed font-medium">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">01. Data Collection</h2>
            <p>DevAgent collects source code metadata and execution logs primarily to facilitate autonomous engineering tasks. We do not sell your data to third parties.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">02. AI Training</h2>
            <p>Proprietary source code processed by DevAgent is strictly isolated. We do not use your private repository data to train our foundational models.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">03. Security</h2>
            <p>All data is encrypted in transit and at rest. Access to your environment is strictly controlled via industry-standard authentication protocols.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">04. Contact</h2>
            <p>For privacy-related inquiries, please contact our security team at security@devagent.ai.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
