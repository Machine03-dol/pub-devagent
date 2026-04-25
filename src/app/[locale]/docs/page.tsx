'use client';

import React, { useState } from 'react';
import { BookOpen, Code, Cpu, History, Layers, Rocket, Shield, ShieldCheck, Code2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const DOCS_CONTENT = {
  'getting-started': {
    title: 'Getting Started',
    icon: Rocket,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Getting Started</h1>
        <p className="text-sm leading-7 sm:text-base">DevAgent is designed to be your autonomous partner in software engineering. This guide covers the basics of initializing your first project.</p>
        <div className="rounded-lg border border-brand-500/20 bg-brand-500/5 p-4 sm:p-6">
          <h3 className="mb-4 text-lg font-semibold text-brand-400">Core Workflow</h3>
          <ol className="space-y-4 text-sm leading-6">
            <li className="flex gap-3"><span className="text-brand-500 font-bold">01.</span> Define your high-level engineering goal in natural language.</li>
            <li className="flex gap-3"><span className="text-brand-500 font-bold">02.</span> Observe the agent break down goals into executable plan steps.</li>
            <li className="flex gap-3"><span className="text-brand-500 font-bold">03.</span> Monitor the real-time execution inside the isolated runtime.</li>
            <li className="flex gap-3"><span className="text-brand-500 font-bold">04.</span> Verify the final build via the instant preview URL.</li>
          </ol>
        </div>
      </div>
    )
  },
  'persistence-memory': {
    title: 'Persistence & Context',
    icon: History,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Persistent Project Memory</h1>
        <p>Unlike simple assistants, DevAgent maintains context across multiple turns and sessions. This enables long-term project continuity.</p>
        <h3 className="text-xl font-bold text-white">How Context Works</h3>
        <ul className="list-disc pl-6 space-y-3">
          <li><strong>Architecture Mapping:</strong> The agent indexes your repository to understand service boundaries.</li>
          <li><strong>Decision Logs:</strong> Previous architectural choices are stored to ensure future consistency.</li>
          <li><strong>State Persistence:</strong> Workspace snapshots allow for resuming work weeks after a task was started.</li>
        </ul>
      </div>
    )
  },
  'sandbox-security': {
    title: 'Sandbox Security',
    icon: ShieldCheck,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Isolated Execution Security</h1>
        <p>Security is the foundation of our runtime service. Every autonomous action is strictly isolated.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border border-white/10 rounded bg-white/5">
            <h4 className="font-bold text-white mb-2">Resource Control</h4>
            <p className="text-xs">Strict limits on CPU, RAM, and Disk I/O to prevent resource exhaustion.</p>
          </div>
          <div className="p-4 border border-white/10 rounded bg-white/5">
            <h4 className="font-bold text-white mb-2">Network Egress</h4>
            <p className="text-xs">Controlled outbound access to ensure the agent only talks to trusted providers.</p>
          </div>
        </div>
      </div>
    )
  },
  'language-support': {
    title: 'Multi-Language Setup',
    icon: Code2,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Language & Framework Support</h1>
        <p className="text-sm leading-7 sm:text-base">DevAgent supports a diverse range of technology stacks out of the box.</p>
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="min-w-[36rem] w-full border-collapse text-sm">
            <thead>
              <tr className="bg-white/5">
                <th className="border border-white/10 p-3 text-left text-white">Language</th>
                <th className="border border-white/10 p-3 text-left text-white">Support Level</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-white/10 p-3">Python / FastAPI</td><td className="border border-white/10 p-3 text-emerald-500">First-Class (Full Tooling)</td></tr>
              <tr><td className="border border-white/10 p-3">TS / React / Next</td><td className="border border-white/10 p-3 text-emerald-500">First-Class (Full Tooling)</td></tr>
              <tr><td className="border border-white/10 p-3">Go / Rust</td><td className="border border-white/10 p-3 text-brand-400">Native Support</td></tr>
              <tr><td className="border border-white/10 p-3">Java / C++</td><td className="border border-white/10 p-3 text-gray-500">Standard Linux SDK</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    )
  },
  'agent-service': {
    title: 'Agent Service',
    icon: Cpu,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Agent Service Architecture</h1>
        <p>The reasoning engine responsible for high-level planning and self-healing diagnostics.</p>
        <div className="p-4 bg-brand-500/10 border border-brand-500/20 rounded text-sm">
          <strong>Self-Healing Logic:</strong> When a build fails, the Agent Service triggers an internal &ldquo;Repair&rdquo; loop that analyzes the error log and generates a patch.
        </div>
      </div>
    )
  },
  'runtime-service': {
    title: 'Runtime Service',
    icon: Shield,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Runtime Execution Layer</h1>
        <p>Manages the lifecycle of isolated DevAgent sandboxes and provides real-time terminal streaming.</p>
      </div>
    )
  },
  'event-service': {
    title: 'Event Service',
    icon: Layers,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">Real-time Event Bus</h1>
        <p>A high-performance bus that streams agent thoughts, terminal logs, and system events to the user dashboard.</p>
      </div>
    )
  },
  'sdk-usage': {
    title: 'SDK Usage',
    icon: Code,
    content: (
      <div className="space-y-6 text-gray-300">
        <h1 className="text-3xl font-bold text-white">DevAgent SDK</h1>
        <p>Integrate autonomous engineering into your own pipelines.</p>
        <pre className="overflow-x-auto rounded-lg border border-white/10 bg-black p-4 text-[11px] text-brand-400 sm:text-xs">
{`# Install the SDK
pip install devagent-sdk

# Example Usage
from devagent import Agent
agent = Agent(api_key="...")
agent.execute("Build a landing page")`}
        </pre>
      </div>
    )
  }
};

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState('getting-started');

  const categories = [
    { name: 'User Guides', items: ['getting-started', 'language-support'] },
    { name: 'Architecture', items: ['agent-service', 'runtime-service', 'event-service', 'persistence-memory', 'sandbox-security'] },
    { name: 'Developer Portal', items: ['sdk-usage'] }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-black text-white lg:h-screen lg:flex-row">
      <div className="flex w-full flex-col border-b border-white/10 lg:w-64 lg:border-b-0 lg:border-r">
        <div className="border-b border-white/10 p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <BookOpen className="h-5 w-5 text-brand-400" />
            DevAgent Docs
          </h2>
        </div>
        <ScrollArea className="w-full p-4 lg:flex-1">
          <div className="space-y-6 lg:space-y-8">
            {categories.map(cat => (
              <div key={cat.name}>
                <h3 className="mb-4 px-2 text-xs font-bold uppercase tracking-widest text-gray-500">{cat.name}</h3>
                <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1">
                  {cat.items.map(id => (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id)}
                      className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${activeTab === id ? 'bg-brand-500/10 font-bold text-brand-400' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                      {React.createElement(DOCS_CONTENT[id as keyof typeof DOCS_CONTENT].icon, { className: 'h-4 w-4' })}
                      {DOCS_CONTENT[id as keyof typeof DOCS_CONTENT].title}
                    </button>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <main className="flex-1 overflow-hidden flex flex-col">
        <ScrollArea className="flex-1 p-4 sm:p-8 lg:p-12">
          <div className="mx-auto max-w-3xl">
            {DOCS_CONTENT[activeTab as keyof typeof DOCS_CONTENT].content}
            
            <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-gray-500 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
              <p>Was this page helpful?</p>
              <div className="flex gap-4 font-bold">
                <button className="hover:text-brand-400">Yes</button>
                <button className="hover:text-brand-400">No</button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
