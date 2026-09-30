'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || 'Registration failed');
      }

      setSuccess('Account created! Setting up your default workspace...');
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-creator-dark text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-creator-cardDark p-8 shadow-2xl space-y-6">
        
        {/* Brand Header */}
        <div className="space-y-2 text-center">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-creator-lime text-black font-black text-base shadow-[0_0_20px_rgba(204,255,0,0.4)]">
              CF
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              Creator<span className="text-white">Flow</span>
            </span>
          </Link>

          <h2 className="text-2xl font-extrabold text-white tracking-tight pt-2">
            Create your account
          </h2>
          <p className="text-xs text-zinc-400 font-medium">
            Start automating comments, story replies & DMs in seconds.
          </p>
        </div>

        {/* Banners */}
        {error && (
          <div className="flex items-center space-x-2 rounded-xl bg-rose-950/80 border border-rose-800 p-3 text-xs font-bold text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center space-x-2 rounded-xl bg-emerald-950/80 border border-emerald-800 p-3 text-xs font-bold text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-4 text-xs font-medium">
          <div>
            <label className="block text-zinc-300 font-bold mb-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Alex Morgan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-creator-lime transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-300 font-bold mb-1">Work Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
              <input
                type="email"
                placeholder="alex@creator.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-creator-lime transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-300 font-bold mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-9 pr-10 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-creator-lime transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-creator-lime py-3.5 text-xs font-black text-black hover:bg-creator-limeHover transition shadow-lg active:scale-95 flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-60"
          >
            <span>{loading ? 'Creating Account...' : 'Get Started Free →'}</span>
          </button>
        </form>

        {/* Footer Link */}
        <div className="text-center text-xs text-zinc-400 pt-2 border-t border-zinc-800">
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-creator-lime hover:underline">
            Sign in
          </Link>
        </div>

      </div>
    </main>
  );
}
