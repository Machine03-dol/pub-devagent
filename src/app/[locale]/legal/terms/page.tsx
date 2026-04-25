import React from 'react';

export default function TermsPage() {
  return (
    <div className="bg-ai-terminal py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Terms of Service</h1>
        <div className="space-y-8 text-gray-400 leading-relaxed font-medium">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">01. Acceptance of Terms</h2>
            <p>By using DevAgent, you agree to comply with and be bound by these Terms of Service. If you do not agree, please do not use the service.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">02. Autonomous Agent Execution</h2>
            <p>DevAgent is an autonomous system. You acknowledge that the AI agent can perform actions on your behalf, including file modifications and deployments.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">03. Limitation of Liability</h2>
            <p>DevAgent is provided &ldquo;as is&rdquo;. We are not liable for any direct or indirect damages resulting from the use of autonomous engineering agents.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest text-xs">04. Termination</h2>
            <p>We reserve the right to terminate access to the platform for any violation of these terms or misuse of the autonomous capabilities.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
