'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, Eye, EyeOff, Github, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

/**
 * Enterprise Validation Schema
 */
const loginSchema = z.object({
  email: z.string().email('Please enter a valid engineering email.'),
  password: z.string().min(8, 'Security key must be at least 8 characters.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);
    try {
      await login(data);
      router.push(`/${params.locale}/features`);
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-background flex">
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative overflow-hidden border-r border-border">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.14),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.14),transparent_40%)]" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="relative z-10 px-16 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href={`/${params.locale}`} className="flex items-center gap-3 mb-12">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand-400 to-emerald-400 flex items-center justify-center font-black text-slate-950 shadow-[0_0_40px_rgba(16,185,129,0.25)]">
                DA
              </div>
              <span className="text-2xl font-bold text-foreground">DevAgent</span>
            </Link>

            <h2 className="text-3xl font-bold text-foreground mb-4">
              Your AI software engineer
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              DevAgent autonomously plans, codes, tests, and deploys while your team stays focused
              on product decisions, architecture, and delivery.
            </p>

            <div className="space-y-4">
              {[
                'Autonomous task completion from backlog item to validated delivery',
                'Production-grade workspace with editor, terminal, and browser context',
                'Designed for engineering teams that need speed without losing control',
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 text-sm text-foreground/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {feature}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-400 to-emerald-400 flex items-center justify-center font-black text-slate-950">
              DA
            </div>
            <span className="text-lg font-semibold text-foreground">DevAgent</span>
          </div>

          <h1 className="text-xl font-bold text-foreground mb-1">Welcome back</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Sign in to continue to DevAgent
          </p>

          <div className="space-y-2 mb-6">
            <button
              type="button"
              disabled
              className="w-full h-10 rounded-lg border border-border bg-card flex items-center justify-center gap-2 text-sm text-foreground/60 cursor-not-allowed"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button
              type="button"
              disabled
              className="w-full h-10 rounded-lg border border-border bg-card flex items-center justify-center gap-2 text-sm text-foreground/60 cursor-not-allowed"
            >
              <Github className="w-4 h-4" />
              Continue with GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[11px] text-muted-foreground uppercase">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {error && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 flex items-center gap-3 text-sm text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="text-[11px] font-medium text-muted-foreground block mb-1.5">
                Email
              </label>
              <Input
                {...register('email')}
                type="email"
                placeholder="you@company.com"
                disabled={isSubmitting}
                className={`w-full h-10 rounded-lg border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors ${
                  errors.email ? 'border-red-500/50 focus:border-red-500/50' : ''
                }`}
              />
              {errors.email && (
                <p className="text-[11px] text-red-400 mt-1.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="text-[11px] font-medium text-muted-foreground block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  className={`w-full h-10 rounded-lg border border-border bg-card px-3 pr-10 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-colors ${
                    errors.password ? 'border-red-500/50 focus:border-red-500/50' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-[11px] text-red-400 mt-1.5">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Don&apos;t have an account?{' '}
            <Link href={`/${params.locale}/signup`} className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </p>
          <p className="text-center text-[10px] text-muted-foreground/60 mt-4">
            By continuing, you agree to DevAgent&apos;s Terms of Service and Privacy Policy.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
