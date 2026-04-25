'use client';

import Link from 'next/link';
import { siteRoutes } from '@/lib/site-routes';

export const Navbar = ({ locale }: { locale: string }) => {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="min-w-0 flex items-center gap-2">
          <Link href={siteRoutes.home(locale)} className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 font-black italic text-white">
              DA
            </div>
            <span className="hidden text-xl font-bold tracking-tight text-white min-[420px]:inline sm:inline">DevAgent</span>
          </Link>
        </div>

        <div className="hidden items-center gap-8 text-sm font-bold uppercase tracking-widest text-gray-300 md:flex">
          <Link href={siteRoutes.features(locale)} className="transition-colors hover:text-brand-400">Features</Link>
          <Link href={siteRoutes.docs(locale)} className="transition-colors hover:text-brand-400">Docs</Link>
          <Link href={siteRoutes.pricing(locale)} className="transition-colors hover:text-brand-400">Pricing</Link>
          <Link href={siteRoutes.blog(locale)} className="transition-colors hover:text-brand-400">Blog</Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link href={siteRoutes.login(locale)} className="text-xs font-black uppercase tracking-widest text-gray-200 hover:text-white sm:text-sm">
            Login
          </Link>
          <Link
            href={siteRoutes.login(locale)}
            className="rounded-lg bg-brand-500 px-3 py-2 text-xs font-black uppercase tracking-widest text-white shadow-lg shadow-brand-500/20 transition-all hover:bg-brand-400 sm:px-5 sm:py-2.5 sm:text-sm"
          >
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
  );
};
