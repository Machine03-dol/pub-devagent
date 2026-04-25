import React from 'react';
import { ShieldCheck, Lock, EyeOff, UserCheck } from 'lucide-react';

const pillars = [
  {
    title: 'Isolated Execution',
    desc: 'Every task runs in its own ephemeral DevAgent sandbox. No code is ever executed on our main servers or shared across users.',
    icon: ShieldCheck
  },
  {
    title: 'Data Privacy',
    desc: 'We do not use your source code for training our base models. Your proprietary logic remains your property, forever.',
    icon: EyeOff
  },
  {
    title: 'Encrypted at Rest & Transit',
    desc: 'All data is encrypted using AES-256 at rest and TLS 1.3 in transit. We follow industry best practices for key management.',
    icon: Lock
  },
  {
    title: 'Audit Logging',
    desc: 'Every action taken by the agent is logged in an immutable audit trail, providing full visibility into what the AI did and why.',
    icon: UserCheck
  }
];

export default function SecurityPage() {
  return (
    <div className="bg-black py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-brand-400">Trust & Security</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">Your Code, Protected.</p>
          <p className="mt-6 text-lg leading-8 text-gray-400">
            We build with a security-first mindset. From the way our agents think to the way they execute, safety is our top priority.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-brand-500/50 transition-colors">
              <pillar.icon className="h-8 w-8 text-brand-400 mb-6" />
              <h3 className="text-lg font-bold mb-4">{pillar.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 rounded-3xl bg-brand-500/10 border border-brand-500/20 p-12 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-xl">
             <h2 className="text-3xl font-bold">Ready for Enterprise?</h2>
             <p className="mt-4 text-gray-400 italic">
               Download our comprehensive Security Whitepaper to see exactly how we manage isolation, orchestration, and compliance at scale.
             </p>
          </div>
          <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
             <a href="#" className="rounded-md bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-400">
               Download Whitepaper
             </a>
          </div>
        </div>
      </div>
    </div>
  );
}
