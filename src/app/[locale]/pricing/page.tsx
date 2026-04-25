'use client';

import React from 'react';
import { Cpu, Globe, Server, Terminal } from 'lucide-react';
import Link from 'next/link';
const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Experiment with autonomous primitives.',
    engineering: { tokens: '50,000 / mo', constraints: 'Maximum (1 task)', reasoning: 'Standard Engine' },
    deployment: { nodes: 'Shared vCPU', ram: '512MB RAM', uptime: 'Best effort' },
    cta: 'Start Building',
    popular: false,
  },
  {
    name: 'Developer',
    price: '$24',
    description: 'High-performance engineering for individuals.',
    engineering: { tokens: '2,000,000 / mo', constraints: 'Moderate (2 tasks)', reasoning: 'Advanced Engine' },
    deployment: { nodes: 'Dedicated vCPU', ram: '2GB RAM', uptime: '99.9% SLA' },
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Team',
    price: '$149',
    description: 'Collaborative scaling for software teams.',
    engineering: { tokens: '20,000,000 / mo', constraints: 'Low (5 tasks)', reasoning: 'Bespoke Logic' },
    deployment: { nodes: '4x Optimized vCPU', ram: '8GB RAM', uptime: '99.95% SLA' },
    cta: 'Initialize Team',
    popular: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Zero-constraint infrastructure at scale.',
    engineering: { tokens: 'Unlimited / Bespoke', constraints: 'Zero (None)', reasoning: 'Custom Personas' },
    deployment: { nodes: 'Bare-metal / Private', ram: 'Up to 64GB RAM', uptime: '99.99% SLA' },
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-black py-24 text-white selection:bg-brand-500/30 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-20 max-w-3xl lg:text-center">
          <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-brand-400">Service Plans</h2>
          <p className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Engineering & Deployment</p>
          <p className="mt-6 text-xl text-gray-400">
            A unified subscription covering two distinct world-class services. Build with our autonomous engine and deploy on our hardened runtime.
          </p>
        </div>

        <div className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-4 lg:gap-x-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-3xl p-1 ring-1 transition-all duration-300 ${
                tier.popular
                  ? 'z-10 scale-105 bg-gradient-to-b from-brand-500/50 to-transparent shadow-2xl shadow-brand-500/10 ring-brand-500'
                  : 'bg-white/5 ring-white/10'
              }`}
            >
              <div className="flex flex-1 flex-col justify-between rounded-[calc(1.5rem-1px)] bg-[#050505] p-8">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className={`text-xl font-bold ${tier.popular ? 'text-brand-400' : 'text-white'}`}>{tier.name}</h3>
                    {tier.popular && (
                      <span className="rounded-full border border-brand-500/20 bg-brand-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brand-400">
                        Optimal
                      </span>
                    )}
                  </div>
                  <p className="mb-6 text-sm text-gray-500">{tier.description}</p>

                  <div className="mb-8">
                    <span className="text-4xl font-extrabold tracking-tight text-white">{tier.price}</span>
                    {tier.name !== 'Enterprise' && (
                      <span className="mt-1 block text-xs font-medium uppercase tracking-widest text-gray-600">
                        Global Subscription
                      </span>
                    )}
                  </div>

                  <div className="mb-8 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-400">
                      <Terminal className="h-3 w-3" />
                      Engineering Engine
                    </div>
                    <div className="space-y-3 rounded-xl border border-white/5 bg-white/5 p-4">
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">Token Quota</span>
                        <span className="font-mono text-gray-200">{tier.engineering.tokens}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">Constraints</span>
                        <span className="text-gray-200">{tier.engineering.constraints}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">Reasoning</span>
                        <span className="text-gray-200">{tier.engineering.reasoning}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-500">
                      <Server className="h-3 w-3" />
                      Deployment Runtime
                    </div>
                    <div className="space-y-3 rounded-xl border border-white/5 bg-white/5 p-4">
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">Hardware</span>
                        <span className="text-gray-200">{tier.deployment.nodes}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">RAM Cap</span>
                        <span className="font-mono text-gray-200">{tier.deployment.ram}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="font-bold uppercase text-gray-500">Availability</span>
                        <span className="italic text-gray-200">{tier.deployment.uptime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/en/login"
                  className={`mt-10 block rounded-xl px-3 py-4 text-center text-sm font-bold shadow-sm transition-all ${
                    tier.popular ? 'bg-brand-500 text-white shadow-brand-500/20 hover:bg-brand-400' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 grid grid-cols-1 gap-16 border-t border-white/5 pt-24 md:grid-cols-2">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-brand-500/10 p-3">
                <Cpu className="h-6 w-6 text-brand-400" />
              </div>
              <h3 className="text-2xl font-bold">The Engineering Engine</h3>
            </div>
            <p className="leading-relaxed text-gray-400">
              Our autonomous engine is charged via Engineering Tokens. These tokens cover the massive compute required for multi-agent reasoning, architectural planning, and self-healing diagnostics. Higher-tier subscriptions grant access to more tokens and reduce task constraints.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-emerald-500/10 p-3">
                <Globe className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold">The Deployment Runtime</h3>
            </div>
            <p className="leading-relaxed text-gray-400">
              Once an application is built, it is moved to our Hardened Production Runtimes. This service is governed by physical hardware specs and bandwidth. Your subscription ensures your deployed apps remain persistent and secure with enterprise-grade SLA.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
