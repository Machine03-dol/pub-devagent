'use client';

import React from 'react';
import { GitBranch, Layout, Lock, Monitor, RefreshCcw, Search, Server, Share2 } from 'lucide-react';
import Link from 'next/link';

const sections = [
  {
    id: 'workflow-automation',
    title: 'Automated Development Workflows',
    description:
      'A system designed to manage repetitive software engineering tasks. It handles the lifecycle of a task from initial plan to final build, operating directly within a managed environment to ensure consistency and speed.',
    features: ['Task decomposition', 'Dependency installation', 'Automated builds', 'Verification loops'],
    icon: GitBranch,
  },
  {
    id: 'planning-engine',
    title: 'Architectural Planning',
    description:
      'The system utilizes a structured planning layer to analyze repository state and propose multi-file changes. It evaluates technical constraints and generates a step-by-step implementation path before execution.',
    features: ['Multi-file analysis', 'Logical mapping', 'Constraint evaluation', 'Sequential planning'],
    icon: Layout,
  },
  {
    id: 'execution-runtime',
    title: 'Isolated Execution Runtimes',
    description:
      'Code execution occurs in dedicated, resource-limited sandboxes. Each environment is provisioned with the necessary system libraries and SDKs, providing a clean state for every engineering task.',
    features: ['Resource isolation', 'Linux-based environments', 'Ephemeral lifecycles', 'Terminal access'],
    icon: Server,
  },
  {
    id: 'diagnostic-repair',
    title: 'Automated Error Diagnostics',
    description:
      'The system identifies build failures and runtime exceptions by analyzing log output. It attempts to resolve these issues by correlating error messages with relevant code blocks and applying targeted fixes.',
    features: ['Log analysis', 'Error correlation', 'Self-correcting loops', 'Build verification'],
    icon: RefreshCcw,
  },
  {
    id: 'repository-intelligence',
    title: 'Repository Indexing & Search',
    description:
      'Maintains a semantic index of the entire codebase. This allows for precise context retrieval when implementing features that span across multiple service boundaries or shared libraries.',
    features: ['Semantic search', 'Contextual indexing', 'Cross-file navigation', 'Shared library awareness'],
    icon: Search,
  },
  {
    id: 'monitoring-logs',
    title: 'Real-time System Observation',
    description:
      'Monitor every system action through a high-frequency event stream. Access raw terminal logs, file system changes, and internal state transitions as they occur during the development cycle.',
    features: ['Event streaming', 'Live log access', 'State monitoring', 'Execution history'],
    icon: Monitor,
  },
  {
    id: 'sdk-integration',
    title: 'Programmatic SDK & API',
    description:
      'An API-first architecture that allows for integration into existing CI/CD pipelines. Use the provided SDKs to trigger tasks and retrieve results programmatically.',
    features: ['REST API endpoints', 'Type-safe SDKs', 'Custom tool support', 'Webhook notifications'],
    icon: Share2,
  },
  {
    id: 'security-standards',
    title: 'Security & Data Privacy',
    description:
      'Built with enterprise isolation standards. Proprietary code is processed in ephemeral environments and is not used for model training. All data is handled according to standard encryption protocols.',
    features: ['Data isolation', 'Encryption at rest', 'Ephemeral compute', 'No training on user code'],
    icon: Lock,
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-black py-24 text-white selection:bg-brand-500/30 sm:py-32 font-sans">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-32 max-w-3xl">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-brand-400">Core Capabilities</h2>
          <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A comprehensive system for software engineering automation.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            DevAgent provides the infrastructure, orchestration, and intelligence required to manage complex software tasks independently.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-24 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.id} className="flex flex-col items-start border-t border-white/5 pt-12">
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <section.icon className="h-6 w-6 text-gray-300" />
                </div>
                <h3 className="text-2xl font-bold text-white">{section.title}</h3>
              </div>
              <p className="mb-8 flex-1 text-base leading-relaxed text-gray-400">{section.description}</p>
              <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                {section.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 font-mono text-xs text-gray-500">
                    <div className="h-1 w-1 bg-brand-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-40 rounded-2xl border border-white/10 bg-black/40 p-12 backdrop-blur-sm lg:p-20">
          <div className="max-w-2xl">
            <h2 className="mb-6 text-3xl font-bold">Integrate DevAgent into your stack.</h2>
            <p className="mb-10 text-lg text-gray-400">
              Move from manual task management to an automated engineering pipeline. Accessible via our web dashboard, CLI, or API.
            </p>
            <div className="flex gap-4">
              <Link href="/en/login" className="rounded-lg bg-white px-8 py-3 font-bold text-black transition-all hover:bg-gray-200">
                Get Started
              </Link>
              <Link
                href="/en/docs"
                className="rounded-lg border border-white/10 bg-white/5 px-8 py-3 font-bold text-white transition-all hover:bg-white/10"
              >
                Documentation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
