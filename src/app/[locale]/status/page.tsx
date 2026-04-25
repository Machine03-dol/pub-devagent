import React from 'react';
import { CheckCircle2, Activity } from 'lucide-react';

const systems = [
  { name: 'Agent Service', status: 'Operational', uptime: '99.98%' },
  { name: 'Runtime Service (Daytona)', status: 'Operational', uptime: '99.95%' },
  { name: 'API Gateway', status: 'Operational', uptime: '100%' },
  { name: 'Event Bus (Redis)', status: 'Operational', uptime: '99.99%' },
  { name: 'Database Layer', status: 'Operational', uptime: '99.99%' },
  { name: 'Web Dashboard', status: 'Operational', uptime: '100%' },
];

export default function StatusPage() {
  return (
    <div className="bg-black py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8 mb-12 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="h-4 w-4 rounded-full bg-emerald-500 animate-pulse"></div>
             <h1 className="text-2xl font-bold">All Systems Operational</h1>
          </div>
          <span className="text-sm text-gray-500">Updated 1 minute ago</span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((system) => (
            <div key={system.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white">{system.name}</h3>
                <p className="text-xs text-gray-500 mt-1">Uptime: {system.uptime}</p>
              </div>
              <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4" />
                {system.status}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-8">
           <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
             <Activity className="h-5 w-5 text-brand-400" />
             System Metrics (Last 24h)
           </h2>
           <div className="h-32 flex items-end gap-1 px-2">
             {[...Array(60)].map((_, i) => (
               <div
                 key={i}
                 className="flex-1 bg-brand-500/20 hover:bg-brand-500 transition-colors rounded-sm"
                 style={{ height: `${(i * 17) % 40 + 60}%` }}
               ></div>
             ))}
           </div>
           <div className="mt-4 flex justify-between text-xs text-gray-500">
             <span>24 hours ago</span>
             <span>Current</span>
           </div>
        </div>
      </div>
    </div>
  );
}
