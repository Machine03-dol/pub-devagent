'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Github, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Name is too short.'),
  email: z.string().email('Valid company email required.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const { register: authRegister } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setError(null);
    try {
      await authRegister({ 
        email: data.email, 
        full_name: data.fullName, 
        password: data.password 
      });
      setIsSuccess(true);
      setTimeout(() => router.push(`/${params.locale}/login`), 2500);
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-ai-terminal p-6">
        <div className="w-full max-w-md space-y-8 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl text-center">
          <CheckCircle2 className="h-16 w-16 text-brand-500 mx-auto mb-4" />
          <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Request Received</h2>
          <p className="mt-4 text-sm text-gray-400 font-medium">
            Your engineering credentials are being provisioned. Please check your email for the verification link.
          </p>
          <div className="mt-8">
            <Link href={`/${params.locale}/login`}>
              <Button className="w-full bg-brand-500 hover:bg-brand-400 text-white font-black uppercase tracking-widest h-12 border-none">
                Proceed to Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-ai-terminal p-6">
      <div className="w-full max-w-md space-y-8 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Request Access</h2>
          <p className="mt-2 text-sm text-gray-400 font-medium italic">Deploy the first autonomous AI engineer to your stack.</p>
        </div>
        
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-center gap-3 text-red-500 text-xs font-bold uppercase tracking-widest">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Full Name</label>
              <Input 
                {...register('fullName')}
                placeholder="John Doe" 
                disabled={isSubmitting}
                className={`bg-black/40 border-white/10 text-white h-10 ${errors.fullName ? 'border-red-500/50' : ''}`} 
              />
              {errors.fullName && <p className="text-[10px] text-red-500 font-bold uppercase mt-1 ml-1">{errors.fullName.message}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Company Email</label>
              <Input 
                {...register('email')}
                type="email" 
                placeholder="john@company.com" 
                disabled={isSubmitting}
                className={`bg-black/40 border-white/10 text-white h-10 ${errors.email ? 'border-red-500/50' : ''}`} 
              />
              {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase mt-1 ml-1">{errors.email.message}</p>}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-500 uppercase ml-1">Create Password</label>
              <Input 
                {...register('password')}
                type="password" 
                placeholder="••••••••" 
                disabled={isSubmitting}
                className={`bg-black/40 border-white/10 text-white h-10 ${errors.password ? 'border-red-500/50' : ''}`} 
              />
              {errors.password && <p className="text-[10px] text-red-500 font-bold uppercase mt-1 ml-1">{errors.password.message}</p>}
            </div>
          </div>

          <Button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-500 hover:bg-brand-400 text-white font-black uppercase tracking-widest h-12 shadow-lg shadow-brand-500/20 mt-4 border-none"
          >
            {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Environment'}
          </Button>

          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-ai-terminal px-2 text-gray-500 font-black">Or Join With</span></div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button 
              type="button"
              variant="outline" 
              className="border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-[10px]"
            >
              <Github className="mr-2 h-4 w-4" /> Sign up with GitHub
            </Button>
          </div>
        </form>

        <p className="text-center text-[10px] text-gray-500 font-black uppercase tracking-widest mt-6">
          Already verified? <Link href={`/${params.locale}/login`} className="text-brand-400 hover:underline">Establish Link</Link>
        </p>
      </div>
    </div>
  );
}
