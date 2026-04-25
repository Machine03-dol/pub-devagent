'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { Feature } from '@/services/content.service';

interface FeaturesProps {
  data: Feature[];
  title?: string;
  subtitle?: string;
}

/**
 * Features Component - Pure Presentation
 * Receives data from the dynamic ContentService.
 */
export function Features({ data, title, subtitle }: FeaturesProps) {
  if (!data || data.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tighter"
          >
            {title || 'Engineering Redefined.'}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 font-medium"
          >
            {subtitle || 'DevAgent is a full-stack autonomous engineer that understands your entire codebase.'}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.sort((a, b) => a.order - b.order).map((feature, index) => (
            <motion.div
              key={feature.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/5 border-white/10 hover:border-brand-500/50 transition-colors h-full group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <DynamicIcon name={feature.icon_name} className={`w-6 h-6 text-brand-400`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
