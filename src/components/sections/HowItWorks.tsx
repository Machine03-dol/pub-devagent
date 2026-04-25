'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { Step } from '@/services/content.service';

interface HowItWorksProps {
  data: Step[];
  title?: string;
  subtitle?: string;
}

export function HowItWorks({ data, title, subtitle }: HowItWorksProps) {
  if (!data || data.length === 0) return null;

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter text-white">
            {title || 'The Autonomous Lifecycle.'}
          </h2>
          <p className="text-lg text-gray-400 font-medium">
            {subtitle || 'Watch as DevAgent takes a task from a simple prompt to a verified pull request.'}
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {data.sort((a, b) => a.order - b.order).map((step, index) => (
              <motion.div
                key={step.id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-ai-terminal border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:border-brand-500/50 transition-colors shadow-2xl">
                  <DynamicIcon name={step.icon_name} className={`w-8 h-8 text-brand-400`} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-500 text-white text-[10px] font-black flex items-center justify-center">
                    0{index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
