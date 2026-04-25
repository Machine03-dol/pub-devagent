import React from 'react';
import { Check, Code, ListChecks, MessageSquare, Shield, Terminal } from 'lucide-react';

export const WorkspaceShowcase = () => {
  return (
    <div className="relative group">
      <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-brand-500/20 to-brand-400/20 blur-2xl opacity-75 transition duration-1000 group-hover:opacity-100 group-hover:duration-200" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#050505] shadow-2xl">
        <div className="flex h-10 items-center justify-between border-b border-white/5 bg-white/5 px-4 sm:px-6">
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full border border-red-500/60 bg-red-500/40" />
            <div className="h-3 w-3 rounded-full border border-yellow-500/60 bg-yellow-500/40" />
            <div className="h-3 w-3 rounded-full border border-green-500/60 bg-green-500/40" />
          </div>
          <div className="hidden items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-400 sm:flex">
            <Shield className="h-3 w-3 text-brand-400" />
            secure_sandbox :: workspace-8f2a
          </div>
          <div className="w-2 sm:w-12" />
        </div>

        <div className="flex flex-col overflow-hidden lg:h-[500px] lg:flex-row">
          <div className="flex flex-col border-b border-white/5 bg-black/20 lg:w-1/3 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 border-b border-white/5 p-4 text-xs font-bold text-gray-300">
              <MessageSquare className="h-3.5 w-3.5 text-brand-400" /> CHAT
            </div>
            <div className="space-y-4 p-4 lg:flex-1 lg:overflow-y-auto">
              <div className="rounded-xl border border-white/5 bg-white/5 p-3">
                <p className="text-[11px] font-medium italic leading-relaxed text-gray-300">
                  &quot;Build a real-time analytics dashboard with FastAPI and React.&quot;
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-brand-500 text-[10px] font-black italic text-white">
                    DA
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-white">
                    DevAgent
                  </span>
                </div>
                <div className="rounded-xl border border-brand-500/20 bg-brand-500/10 p-3">
                  <p className="text-[11px] font-medium leading-relaxed text-gray-200">
                    I have analyzed the requirements. Initiating architectural plan for
                    multi-service communication.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <div className="flex flex-wrap border-b border-white/5">
              <div className="flex items-center gap-2 border-b border-brand-500 bg-brand-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white sm:px-4">
                <ListChecks className="h-3 w-3 text-brand-400" /> Planner
              </div>
              <div className="flex items-center gap-2 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 sm:px-4">
                <Code className="h-3 w-3" /> Editor
              </div>
              <div className="flex items-center gap-2 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 sm:px-4">
                <Terminal className="h-3 w-3" /> Terminal
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden bg-black/40">
              <div className="space-y-6 p-4 sm:p-6 lg:p-8">
                <div className="space-y-2">
                  <div className="mb-1 flex items-end justify-between">
                    <span className="text-[10px] font-bold uppercase text-gray-300">
                      Architecture Design
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-500">
                      100%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(35,134,54,0.5)]" />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    'Initialize FastAPI backend with CORS security',
                    'Construct React frontend with Tailwind presets',
                    'Execute integration tests for WebSocket bus',
                  ].map((title, index) => {
                    const status = index === 0 ? 'completed' : index === 1 ? 'running' : 'pending';
                    return (
                      <div key={title} className="flex items-center gap-4 text-xs">
                        <div
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            status === 'completed'
                              ? 'border-emerald-500 bg-emerald-500/20 text-emerald-500'
                              : status === 'running'
                                ? 'border-brand-500 bg-brand-500/20 text-brand-400'
                                : 'border-white/20'
                          }`}
                        >
                          {status === 'completed' ? (
                            <Check className="h-2 w-2" strokeWidth={4} />
                          ) : status === 'running' ? (
                            <div className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse" />
                          ) : null}
                        </div>
                        <span className={status === 'pending' ? 'text-gray-500' : 'font-semibold text-white'}>
                          {title}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 translate-y-2 rounded-xl border border-white/10 bg-black p-4 shadow-2xl transition-transform duration-700 group-hover:translate-y-0 sm:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold text-gray-400">
                      src/main.py
                    </span>
                    <div className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-ping" />
                  </div>
                  <div className="space-y-1.5 font-mono text-[10px] leading-relaxed">
                    <p className="font-medium text-purple-400">
                      from <span className="text-gray-100">fastapi</span> import{' '}
                      <span className="text-gray-100">FastAPI</span>
                    </p>
                    <p className="font-medium italic text-gray-500"># Initialize DevAgent Engine</p>
                    <p className="text-white">
                      app = FastAPI(title=
                      <span className="font-bold text-brand-400">&quot;Autonomous_API&quot;</span>)
                    </p>
                    <p className="text-purple-400">
                      @app.get(<span className="text-brand-400">&quot;/&quot;</span>)
                    </p>
                    <p className="text-purple-400">
                      async def <span className="text-gray-100">root():</span>
                    </p>
                    <p className="ml-4 font-medium text-gray-200">
                      return {'{"status": "operational"}'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative left-0 bottom-0 h-24 w-full border-t border-white/10 bg-[#0a0a0a] p-4 font-mono text-[10px] lg:absolute">
                <div className="mb-2 flex items-center gap-2 font-bold text-brand-400">
                  <Terminal className="h-3 w-3" />
                  <span>runtime@devagent:~</span>
                </div>
                <div className="text-gray-300">
                  <p className="font-medium">$ npm run build</p>
                  <p className="font-bold text-emerald-500">
                    {'>>'} build_complete: optimization_success (4.2s)
                  </p>
                  <div className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-brand-500 align-middle" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
