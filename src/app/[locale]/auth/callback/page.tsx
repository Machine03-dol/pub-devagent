'use client';

import { useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { apiGateway } from '@/services/api-gateway.service';
import { Loader2 } from 'lucide-react';

export default function AuthCallbackPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      // Store token and redirect
      apiGateway.setToken(token);
      router.push(`/${params.locale}/features`);
    } else {
      router.push(`/${params.locale}/login?error=oauth_failed`);
    }
  }, [params.locale, router, searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-ai-terminal">
      <Loader2 className="h-12 w-12 text-brand-500 animate-spin mb-4" />
      <h2 className="text-xl font-black text-white uppercase tracking-widest">Verifying Identity</h2>
      <p className="text-[10px] text-gray-500 font-mono mt-2 uppercase tracking-widest">Establishing secure link with gateway...</p>
    </div>
  );
}
