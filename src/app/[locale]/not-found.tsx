import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-ai-terminal text-center px-6">
      <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg mb-8">
        <Terminal className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter">ERROR 404: RESOURCE_NOT_FOUND</h1>
      </div>
      
      <p className="max-w-md text-gray-400 font-medium mb-12 italic">
        The requested path could not be resolved by the reasoning engine. The environment or endpoint may have been decommissioned.
      </p>

      <Link href="/">
        <Button className="bg-brand-500 hover:bg-brand-400 text-white font-black uppercase tracking-widest px-10 h-12 shadow-lg shadow-brand-500/20 border-none">
          Return to Base (Home)
        </Button>
      </Link>
    </div>
  );
}
