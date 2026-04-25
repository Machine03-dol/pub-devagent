'use client';

import React from 'react';
import { useParams, usePathname } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams<{ locale?: string }>();
  const locale = params.locale || 'en';
  const isLandingPage = pathname === `/${locale}`;

  if (isLandingPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} />
      <main className="flex-grow">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
