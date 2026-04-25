import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WorkspaceShowcase } from '@/components/WorkspaceShowcase';
import { siteRoutes } from '@/lib/site-routes';

export default function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  return (
    <div className="min-h-screen bg-ai-terminal text-white selection:bg-brand-500/30">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="min-w-0 flex items-center gap-2">
            <Link href={siteRoutes.home(locale)} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 font-black italic text-white">
                DA
              </div>
              <span className="hidden text-xl font-bold tracking-tight text-white min-[420px]:inline">
                DevAgent
              </span>
            </Link>
          </div>
          <div className="hidden items-center gap-8 text-sm font-bold uppercase tracking-widest text-gray-300 md:flex">
            <Link href={siteRoutes.features(locale)} className="transition-colors hover:text-brand-400">Features</Link>
            <Link href={siteRoutes.docs(locale)} className="transition-colors hover:text-brand-400">Docs</Link>
            <Link href={siteRoutes.pricing(locale)} className="transition-colors hover:text-brand-400">Pricing</Link>
            <Link href={siteRoutes.blog(locale)} className="transition-colors hover:text-brand-400">Blog</Link>
          </div>
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-4">
            <Link href={siteRoutes.login(locale)} className="text-xs font-black uppercase tracking-[0.2em] text-gray-200 hover:text-white sm:text-sm sm:tracking-widest">
              Login
            </Link>
            <Link href={siteRoutes.login(locale)} className="rounded-lg bg-brand-500 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-white shadow-lg shadow-brand-500/20 transition-all hover:bg-brand-400 sm:px-5 sm:py-2.5 sm:text-sm sm:tracking-widest">
              <span className="sm:hidden">Start</span>
              <span className="hidden sm:inline">Start Building</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 md:hidden">
          <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-gray-300 [scrollbar-width:none] sm:px-6">
            <Link href={siteRoutes.features(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">Features</Link>
            <Link href={siteRoutes.docs(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">Docs</Link>
            <Link href={siteRoutes.pricing(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">Pricing</Link>
            <Link href={siteRoutes.blog(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">Blog</Link>
            <Link href={siteRoutes.about(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">About</Link>
            <Link href={siteRoutes.status(locale)} className="whitespace-nowrap transition-colors hover:text-brand-400">Status</Link>
          </div>
        </div>
      </nav>

      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#0ea5e9] to-[#0284c7] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-10 lg:flex lg:px-8 lg:pt-40">
          <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
            <div className="mt-12 sm:mt-24 lg:mt-16">
              <span className="inline-flex rounded-full bg-brand-500/20 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ring-1 ring-inset ring-brand-500/30 sm:px-4 sm:text-xs sm:tracking-widest">
                Welcome to DevAgent
              </span>
            </div>
            <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight text-white sm:mt-10 sm:text-6xl">
              The Autonomous AI <br />
              <span className="text-brand-400">Software Engineer.</span>
            </h1>
            <p className="mt-6 text-base font-medium leading-7 text-gray-200 sm:mt-8 sm:text-lg sm:leading-8">
              DevAgent is an integrated engineering system that plans, writes, and deploys software independently. It handles the entire lifecycle from initial requirements to the final Pull Request.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-x-8">
              <Link href={siteRoutes.login(locale)} className="inline-flex items-center rounded-lg border-none bg-brand-500 px-6 py-4 text-sm font-black uppercase tracking-[0.2em] text-white shadow-2xl shadow-brand-500/40 transition-all hover:bg-brand-400 sm:px-10 sm:py-6 sm:text-base sm:tracking-widest">
                Start Building Now
              </Link>
              <a href="#proof-of-work" className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:text-brand-400 sm:text-sm sm:tracking-widest">
                Proof of Work <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mx-auto mt-12 flex w-full max-w-2xl sm:mt-16 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
            <div className="w-full max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
              <div className="rounded-xl bg-white/10 p-2 shadow-2xl ring-1 ring-inset ring-white/20 lg:-m-4 lg:rounded-2xl lg:p-4">
                <div className="rounded-md border border-white/10 bg-black/60 p-4 backdrop-blur-xl sm:p-8">
                  <div className="mb-6 flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500/60" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                    <div className="h-3 w-3 rounded-full bg-green-500/60" />
                  </div>
                  <div className="space-y-4 font-mono text-sm">
                    <p className="font-bold text-brand-400">[Reasoning] Analyzing system requirements...</p>
                    <p className="font-medium italic text-gray-300">{'>>'} Plan generated: Full-stack SaaS</p>
                    <p className="font-bold text-success">{'>>'} Environment Ready (DevAgent Runtime)</p>
                    <p className="font-bold text-success">{'>>'} Code written to src/main.ts</p>
                    <div className="inline-block h-5 w-2.5 animate-pulse bg-white text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="proof-of-work" className="relative overflow-hidden border-t border-white/10 bg-black/40 py-16 backdrop-blur-3xl sm:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl lg:text-center sm:mb-24">
            <h2 className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-brand-400 sm:mb-6 sm:text-base sm:tracking-[0.4em]">Proof of Work</h2>
            <p className="text-3xl font-black leading-tight tracking-tight text-white sm:text-6xl">One Unified Workspace.</p>
            <p className="mt-6 text-lg font-medium leading-relaxed text-gray-200 sm:mt-8 sm:text-xl">
              Observe every step of the engineering process in real-time. DevAgent operates within a high-fidelity environment equipped with the same eyes and hands as a human engineer.
            </p>
          </div>

          <div className="relative group">
            <WorkspaceShowcase />

            <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:mt-20 sm:gap-12 md:grid-cols-3">
              {[
                {
                  title: 'Collaborative Chat',
                  description: 'Discuss technical requirements, review architectural plans, and guide the agent’s logic through a real-time conversational interface.',
                },
                {
                  title: 'Strategic Planner',
                  description: 'Watch as high-level goals are decomposed into a sequential, executable graph of engineering tasks, tracked with per-step verification.',
                },
                {
                  title: 'Integrated Toolkit',
                  description: 'Direct access to the agent’s terminal output, source code editor, and live browser previews, providing total transparency into every action.',
                },
              ].map((item) => (
                <div key={item.title} className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition-all hover:border-brand-500/30 sm:p-8">
                  <h4 className="border-b border-brand-500/30 pb-2 text-sm font-black uppercase tracking-[0.3em] text-white">
                    {item.title}
                  </h4>
                  <p className="text-base font-medium leading-relaxed text-gray-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-y border-white/10 bg-black/60 py-16 sm:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl lg:text-center sm:mb-32">
            <h2 className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-brand-400 sm:mb-6 sm:text-base sm:tracking-[0.4em]">The Foundation</h2>
            <p className="text-3xl font-black tracking-tight text-white sm:text-6xl">Built for Production.</p>
            <p className="mt-6 text-lg font-medium leading-relaxed text-gray-200 sm:mt-8 sm:text-xl">
              DevAgent provides a stable, secure, and highly-performant environment designed for large-scale autonomous operations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 text-left md:grid-cols-2">
            {[
              {
                label: 'Protocol :: 0x82A',
                title: 'Hardened Isolation',
                desc: 'Autonomous actions are executed in strictly resource-isolated environments. We utilize ephemeral sandbox lifecycles to ensure project data integrity and total system safety.',
                metadata: ['VPC Deployment', 'Snapshot Persistence', 'Zero-Trust Execution'],
              },
              {
                label: 'Control :: ACTIVE',
                title: 'Policy Governance',
                desc: 'Maintain absolute control over autonomous agents. Built-in approval gates ensure that human review is required before high-risk architectural shifts or production commits.',
                metadata: ['Approval Checkpoints', 'RBAC Permissions', 'Policy Enforcement'],
              },
              {
                label: 'Audit :: LOG_READY',
                title: 'Compliance Auditing',
                desc: 'Every action, thought, and command is logged in a tamper-proof audit trail. Designed for SOC2 and ISO compliance, ensuring total transparency into agent decisions.',
                metadata: ['Action Histories', 'PII Redaction Engine', 'Audit Reporting'],
              },
              {
                label: 'Gate :: DETERMINISTIC',
                title: 'Deterministic Gates',
                desc: 'Changes are verified, not just generated. Every autonomous contribution must pass through rigorous linter, type-check, and automated test gates before completion.',
                metadata: ['Build Verification', 'CI/CD Parity', 'Self-Healing Tests'],
              },
            ].map((card) => (
              <div key={card.title} className="relative flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl transition-all duration-500 hover:border-brand-500/40 sm:rounded-[2.5rem] sm:p-12">
                <div className="mb-6 text-[11px] font-black uppercase tracking-[0.3em] text-brand-400 sm:mb-10">{card.label}</div>
                <h3 className="mb-4 text-2xl font-black text-white sm:mb-6 sm:text-3xl">{card.title}</h3>
                <p className="mb-6 text-base font-medium leading-relaxed text-gray-300 sm:mb-10 sm:text-lg">{card.desc}</p>
                <div className="mt-auto flex flex-wrap gap-3 border-t border-white/10 pt-6 sm:gap-4 sm:pt-10">
                  {card.metadata.map((meta) => (
                    <span key={meta} className="rounded-lg border border-brand-500/20 bg-brand-500/20 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-gray-100">
                      {meta}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-b border-white/10 bg-black/40 py-16 backdrop-blur-3xl sm:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-16 max-w-3xl lg:text-center sm:mb-24">
            <h2 className="mb-4 text-sm font-black uppercase tracking-[0.3em] text-brand-400 sm:mb-6 sm:text-base sm:tracking-[0.4em]">Delivery</h2>
            <p className="text-3xl font-black tracking-tight text-white sm:text-5xl">Flexible Infrastructure.</p>
            <p className="mt-6 text-lg font-medium leading-relaxed text-gray-200 sm:mt-8 sm:text-xl">
              Integrated production hosting is offered as an optional service. You maintain absolute freedom over where and how your software is deployed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                o: 'A :: Integrated',
                t: 'Deploy with DevAgent',
                d: 'Launch directly to our hardened runtime network. Includes automatic SSL, port detection, and high-availability scaling.',
                tag: 'Runtime: DA_GLOBAL_EDGE',
              },
              {
                o: 'B :: Export',
                t: 'Export & Self-Host',
                d: 'Download build artifacts and production-ready containers. Deploy your software to any cloud provider or on-premise infrastructure.',
                tag: 'Artifact: OCI_COMPLIANT',
              },
              {
                o: 'C :: Sync',
                t: 'Local Environment Sync',
                d: 'Seamlessly pull the agent’s work back into your local environment via Git or our dedicated CLI, maintaining existing workflows.',
                tag: 'Protocol: DA_LOCAL_BRIDGE',
              },
            ].map((opt) => (
              <div key={opt.t} className="flex flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-xl transition-all hover:border-brand-500/30 sm:rounded-[3rem] sm:p-12">
                <div className="mb-6 text-[11px] font-black uppercase tracking-[0.4em] text-brand-400 sm:mb-10">Option {opt.o}</div>
                <h3 className="mb-4 text-xl font-black leading-tight text-white sm:mb-6 sm:text-2xl">{opt.t}</h3>
                <p className="mb-6 flex-1 text-base font-medium leading-relaxed text-gray-300 sm:mb-10">{opt.d}</p>
                <div className="border-t border-white/10 pt-6 text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 sm:pt-8">
                  {opt.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-b border-white/10 bg-black/60 py-16 text-left sm:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-12 sm:gap-20 lg:flex-row">
            <div className="flex-1 space-y-8">
              <h2 className="text-sm font-black uppercase tracking-[0.3em] text-brand-400 sm:text-base sm:tracking-[0.4em]">Performance</h2>
              <p className="text-3xl font-black leading-tight tracking-tight text-white sm:text-6xl">
                The SWE-bench <br />
                Standard.
              </p>
              <p className="text-lg font-medium leading-relaxed text-gray-200 sm:text-xl">
                DevAgent is rigorously evaluated on industry-standard benchmarks, measuring the ability to resolve real-world software issues autonomously.
              </p>
              <div className="space-y-8 pt-10">
                <div className="flex items-end gap-4 sm:gap-6">
                  <span className="text-5xl font-black tracking-tighter text-white sm:text-7xl">13.8%</span>
                  <span className="mb-2 border-l-2 border-brand-500 pl-3 text-xs font-black uppercase tracking-[0.2em] text-gray-400 sm:mb-4 sm:pl-4 sm:text-sm sm:tracking-[0.3em]">
                    Issue Resolution
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[13.8%] rounded-full bg-brand-500 shadow-[0_0_30px_rgba(14,165,233,0.8)]" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  *Verified against the SWE-bench Lite test set.
                </p>
              </div>
            </div>
            <div className="relative w-full flex-1 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl sm:rounded-[4rem] sm:p-16">
              <div className="mb-8 inline-block border-b border-white/10 pb-3 text-[11px] font-black uppercase tracking-[0.3em] text-brand-400 sm:mb-16 sm:pb-4 sm:text-xs sm:tracking-[0.5em]">
                Empirical Metrics
              </div>
              <div className="space-y-6 sm:space-y-12">
                {[
                  { label: 'Autonomous Fix Rate', value: '95.0%' },
                  { label: 'Logic Consistency', value: '99.8%' },
                  { label: 'Avg. Resolution Time', value: '4.2m' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between gap-4 border-b border-white/5 pb-4 sm:pb-6">
                    <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-300 sm:text-sm sm:tracking-[0.3em]">{stat.label}</span>
                    <span className="font-mono text-2xl font-black text-white sm:text-3xl">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-b border-white/10 bg-black/40 py-24 text-left backdrop-blur-3xl sm:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-stretch gap-16 lg:flex-row">
            <div className="group flex flex-1 flex-col rounded-[3rem] border border-white/10 bg-white/5 p-16 shadow-2xl transition-all duration-500 hover:border-brand-500/40">
              <div className="mb-16 flex items-center justify-between">
                <div className="text-[11px] font-black uppercase tracking-[0.5em] text-white">Community Hub</div>
                <div className="flex gap-6">
                  <div className="border-b-2 border-brand-500/50 pb-1 text-[11px] font-black uppercase tracking-widest text-brand-400">Stars :: 12.4k</div>
                  <div className="border-b-2 border-brand-500/50 pb-1 text-[11px] font-black uppercase tracking-widest text-brand-400">Users :: 80k+</div>
                </div>
              </div>
              <h3 className="mb-8 text-4xl font-black tracking-tight text-white">Join the Ecosystem.</h3>
              <p className="mb-12 flex-1 text-lg font-medium leading-relaxed text-gray-200">
                DevAgent is built on a foundation of transparency. Explore our core reasoning engine, join our Discord for engineering discussions, and contribute to the future of autonomous software.
              </p>
              <div className="flex flex-wrap gap-6 border-t border-white/10 pt-10">
                <a href="https://github.com/devagent" className="rounded-2xl bg-white px-10 py-4 text-xs font-black uppercase tracking-[0.3em] text-black shadow-xl transition-all hover:bg-gray-200">
                  GitHub
                </a>
                <a href="https://discord.gg/devagent" className="rounded-2xl border border-brand-500/30 bg-brand-500/10 px-10 py-4 text-xs font-black uppercase tracking-[0.3em] text-brand-400 shadow-xl transition-all hover:bg-brand-500/20">
                  Discord
                </a>
              </div>
            </div>

            <div className="group relative flex flex-1 flex-col overflow-hidden rounded-[3rem] border border-brand-500/20 bg-brand-500/5 p-16 shadow-2xl transition-all duration-500 hover:border-brand-500/40">
              <div className="mb-16 inline-block border-b border-brand-500/20 pb-4 text-[11px] font-black uppercase tracking-[0.5em] text-brand-400">
                Enterprise Support
              </div>
              <h3 className="mb-8 text-4xl font-black tracking-tight text-white">Platform Licensing.</h3>
              <p className="mb-12 flex-1 text-lg font-medium leading-relaxed text-gray-200">
                Looking to deploy DevAgent across your organization? We offer dedicated support, custom tool integration, and VPC deployment options for high-scale engineering teams.
              </p>
              <div className="space-y-6 border-t border-white/10 pt-10">
                <Link href={siteRoutes.login(locale)} className="block w-full rounded-2xl bg-brand-500 px-8 py-5 text-center text-xs font-black uppercase tracking-[0.3em] text-white shadow-2xl shadow-brand-500/40 transition-all hover:bg-brand-400">
                  Schedule a Demo
                </Link>
                <Link href={siteRoutes.login(locale)} className="block w-full rounded-2xl border border-white/20 bg-white/5 px-8 py-5 text-center text-xs font-black uppercase tracking-[0.3em] text-white shadow-xl transition-all hover:bg-white/10">
                  Join Waitlist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-black py-24 sm:py-48">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <div className="group relative overflow-hidden rounded-[5rem] border border-white/10 bg-[#080808] p-20 shadow-[0_0_100px_rgba(14,165,233,0.1)] transition-all duration-1000 lg:p-40">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
            <div className="relative z-10">
              <h2 className="mb-10 text-5xl font-black leading-tight tracking-tighter text-white sm:text-8xl">
                Start <br />
                Engineering.
              </h2>
              <p className="mx-auto mb-20 max-w-2xl text-2xl font-bold italic leading-relaxed text-gray-200">
                Transform your goals into production logic with absolute precision and scale.
              </p>
              <div className="flex flex-col justify-center gap-10 sm:flex-row">
                <Link href={siteRoutes.login(locale)} className="rounded-[2rem] bg-white px-16 py-6 text-sm font-black uppercase tracking-[0.4em] text-black shadow-2xl shadow-white/10 transition-all hover:bg-gray-200">
                  Initialize Now
                </Link>
                <Link href={siteRoutes.docs(locale)} className="rounded-[2rem] border border-white/20 bg-white/5 px-16 py-6 text-sm font-black uppercase tracking-[0.4em] text-white transition-all hover:bg-white/10">
                  Read Manuals
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="relative overflow-hidden border-t border-white/10 bg-black/80 py-40 text-left">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-32 grid grid-cols-2 gap-20 md:grid-cols-3 lg:grid-cols-5">
            <div className="col-span-2 lg:col-span-1">
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-lg font-black italic text-white shadow-lg shadow-brand-500/20">
                  DA
                </div>
                <span className="text-2xl font-black tracking-tighter text-white">DevAgent</span>
              </div>
              <p className="text-base font-bold leading-relaxed text-gray-300">
                Autonomous engineering infrastructure for the global enterprise.
              </p>
            </div>

            <div>
              <h4 className="mb-12 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.5em] text-white">Product</h4>
              <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
                <li><Link href={siteRoutes.home(locale)} className="transition-colors hover:text-white">Home</Link></li>
                <li><Link href={siteRoutes.features(locale)} className="transition-colors hover:text-white">Enterprise</Link></li>
                <li><Link href={siteRoutes.pricing(locale)} className="transition-colors hover:text-white">Pricing</Link></li>
                <li><Link href={siteRoutes.about(locale)} className="transition-colors hover:text-white">About</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-12 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.5em] text-white">Resources</h4>
              <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
                <li><Link href={siteRoutes.docs(locale)} className="transition-colors hover:text-white">Docs</Link></li>
                <li><Link href={siteRoutes.blog(locale)} className="transition-colors hover:text-white">Blog</Link></li>
                <li><Link href={siteRoutes.signup(locale)} className="transition-colors hover:text-white">Press</Link></li>
                <li><Link href={siteRoutes.signup(locale)} className="transition-colors hover:text-white">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-12 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.5em] text-white">Community</h4>
              <ul className="space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
                <li><Link href={siteRoutes.signup(locale)} className="transition-colors hover:text-white">Manifesto</Link></li>
                <li><a href="https://github.com/devagent" className="transition-colors hover:text-white">GitHub</a></li>
                <li><a href="https://discord.gg/devagent" className="transition-colors hover:text-white">Discord</a></li>
                <li><Link href={siteRoutes.signup(locale)} className="transition-colors hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-10 border-t border-white/10 pt-16 md:flex-row">
            <div className="flex flex-wrap gap-12 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
              <span>© 2026 DevAgent Platform - All rights reserved</span>
              <Link href={siteRoutes.privacy(locale)} className="transition-colors hover:text-white">Privacy Policy</Link>
            </div>
            <div className="rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-widest text-brand-400 shadow-xl">
              Engine_Status :: NODE_READY
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
