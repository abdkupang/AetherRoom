'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Eye, EyeOff, Box, ArrowRight, Check } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const passwordStrength = form.password.length >= 8 ? (form.password.match(/[A-Z]/) && form.password.match(/[0-9]/) ? 'strong' : 'medium') : form.password.length > 0 ? 'weak' : '';
  const strengthColors = { weak: 'bg-red-500', medium: 'bg-yellow-500', strong: 'bg-green-500', '': 'bg-secondary hover:bg-secondary/80' };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-50 opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/8 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-aether-400 to-aether-700 flex items-center justify-center">
              <Box size={18} className="text-foreground" />
            </div>
            <span className="font-serif text-2xl font-semibold text-foreground">AetherRoom</span>
          </Link>
          <h1 className="font-serif text-3xl font-light text-foreground">Start designing today</h1>
          <p className="mt-2 text-sm text-muted-foreground">Free forever · No credit card needed</p>
        </div>

        <div className="bg-surface/80 backdrop-blur-md shadow-sm border-border rounded-3xl p-8 border border-border">
          {/* Benefits */}
          <div className="mb-6 space-y-2">
            {['Unlimited room designs', 'AI-powered recommendations', 'Real-time collaboration'].map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <Check size={9} className="text-green-400" />
                </div>
                {benefit}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Smith"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/60 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder-slate-600 focus:outline-none focus:border-aether-500/60 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 8 characters"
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
              {form.password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex gap-1 flex-1">
                    {['weak', 'medium', 'strong'].map((level, i) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i < (['weak', 'medium', 'strong'].indexOf(passwordStrength) + 1)
                            ? strengthColors[passwordStrength as keyof typeof strengthColors]
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground capitalize">{passwordStrength}</span>
                </div>
              )}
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
                  Create Free Account
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>

          <p className="mt-4 text-center text-[10px] text-slate-600">
            By signing up, you agree to our{' '}
            <Link href="/terms" className="text-aether-400 hover:underline">Terms</Link>
            {' '}and{' '}
            <Link href="/privacy" className="text-aether-400 hover:underline">Privacy Policy</Link>
          </p>
        </div>

        <p className="text-center mt-6 text-sm text-slate-600">
          Already have an account?{' '}
          <Link href="/login" className="text-aether-400 hover:text-aether-300 transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
