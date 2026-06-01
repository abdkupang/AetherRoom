'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Eye, EyeOff, Box, ArrowRight, Github, Mail } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    // redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 blueprint-grid opacity-50 opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-aether-600/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-aether-400 to-aether-700 flex items-center justify-center">
              <Box size={18} className="text-foreground" />
            </div>
            <span className="font-serif text-2xl font-semibold text-foreground">AetherRoom</span>
          </Link>
          <h1 className="font-serif text-3xl font-light text-foreground">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to continue designing</p>
        </div>

        {/* Card */}
        <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-3xl p-8 border border-border">
          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/60 transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-muted-foreground">Password</label>
                <Link href="/forgot-password" className="text-xs text-aether-400 hover:text-aether-300 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-secondary border border-border rounded-xl px-4 py-3 pr-11 text-sm text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-stone-600 dark:text-stone-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-aether-600 hover:bg-aether-500 disabled:opacity-60 text-foreground rounded-xl py-3 text-sm font-medium transition-all shadow-sm hover:shadow-glow-md"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-secondary hover:bg-secondary/80" />
            <span className="text-xs text-slate-600">or continue with</span>
            <div className="flex-1 h-px bg-secondary hover:bg-secondary/80" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Github, label: 'GitHub' },
              { icon: Mail, label: 'Google' },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center justify-center gap-2 bg-surface/80 backdrop-blur-md shadow-sm border-border border border-border hover:border-white/20 rounded-xl py-2.5 text-sm text-muted-foreground hover:text-foreground transition-all"
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-slate-600">
          Don't have an account?{' '}
          <Link href="/register" className="text-aether-400 hover:text-aether-300 transition-colors">
            Sign up free
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
