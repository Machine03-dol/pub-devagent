import type { Metadata } from 'next';
import '../styles/globals.css';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://devagent.ai';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'DevAgent | Autonomous AI Software Engineering',
    template: '%s | DevAgent',
  },
  description:
    'Production-grade autonomous software engineering for modern teams. Plan, build, verify, and ship with one platform.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: baseUrl,
    siteName: 'DevAgent',
    title: 'DevAgent | Autonomous AI Software Engineering',
    description:
      'Production-grade autonomous software engineering for modern teams.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevAgent | Autonomous AI Software Engineering',
    description:
      'Production-grade autonomous software engineering for modern teams.',
  },
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className="bg-ai-terminal text-foreground antialiased selection:bg-brand-500/30"
      >
        {children}
      </body>
    </html>
  );
}
