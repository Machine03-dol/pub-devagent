'use client';

import Link from 'next/link';
import { siteRoutes } from '@/lib/site-routes';

export const Footer = ({ locale }: { locale: string }) => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/80 py-20 text-left sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-1 gap-12 sm:mb-24 sm:grid-cols-2 sm:gap-14 md:grid-cols-3 lg:mb-32 lg:grid-cols-5 lg:gap-20">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-6 flex items-center gap-3 sm:mb-10">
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
            <h4 className="mb-6 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.4em] text-white sm:mb-12 sm:tracking-[0.5em]">Product</h4>
            <ul className="space-y-4 sm:space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
              <li><Link href={siteRoutes.home(locale)} className="transition-colors hover:text-white">Home</Link></li>
              <li><Link href={siteRoutes.features(locale)} className="transition-colors hover:text-white">Enterprise</Link></li>
              <li><Link href={siteRoutes.pricing(locale)} className="transition-colors hover:text-white">Pricing</Link></li>
              <li><Link href={siteRoutes.about(locale)} className="transition-colors hover:text-white">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.4em] text-white sm:mb-12 sm:tracking-[0.5em]">Resources</h4>
            <ul className="space-y-4 sm:space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
              <li><Link href={siteRoutes.docs(locale)} className="transition-colors hover:text-white">Docs</Link></li>
              <li><Link href={siteRoutes.blog(locale)} className="transition-colors hover:text-white">Blog</Link></li>
              <li><Link href={siteRoutes.security(locale)} className="transition-colors hover:text-white">Security</Link></li>
              <li><Link href={siteRoutes.status(locale)} className="transition-colors hover:text-white">Status</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 inline-block border-b border-brand-500/30 pb-2 text-xs font-black uppercase tracking-[0.4em] text-white sm:mb-12 sm:tracking-[0.5em]">Community</h4>
            <ul className="space-y-4 sm:space-y-6 text-sm font-black uppercase tracking-widest text-gray-400">
              <li><a href="https://github.com/devagent" className="transition-colors hover:text-white">GitHub</a></li>
              <li><a href="https://discord.gg/devagent" className="transition-colors hover:text-white">Discord</a></li>
              <li><Link href={siteRoutes.login(locale)} className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link href={siteRoutes.login(locale)} className="transition-colors hover:text-white">Demo</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:pt-16 md:flex-row md:items-center md:gap-10">
          <div className="flex flex-wrap gap-4 sm:gap-8 md:gap-12 text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] text-gray-500">
            <span>© 2026 DevAgent Platform - All rights reserved</span>
            <Link href={siteRoutes.privacy(locale)} className="transition-colors hover:text-white">Privacy Policy</Link>
          </div>
          <div className="rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-widest text-brand-400 shadow-xl">
            Engine_Status :: NODE_READY
          </div>
        </div>
      </div>
    </footer>
  );
};
