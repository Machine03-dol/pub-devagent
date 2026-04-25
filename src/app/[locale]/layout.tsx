import { AuthProvider } from '@/context/AuthContext';
import { SiteChrome } from '@/components/SiteChrome';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <SiteChrome>{children}</SiteChrome>
    </AuthProvider>
  );
}
