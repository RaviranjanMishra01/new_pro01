'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onSuccess?: (user: any) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload = mode === 'register' ? { name, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || 'Authentication failed');
      }

      setSuccess(mode === 'register' ? 'Account created successfully! Redirecting...' : 'Welcome back! Logging in...');
      
      setTimeout(() => {
        if (onSuccess) onSuccess(data.user);
        onClose();
        window.location.reload();
      }, 1000);

    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-creator-cardDark p-7 sm:p-8 shadow-2xl z-10 text-white"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 text-zinc-400 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Modal Header */}
          <div className="space-y-2 text-left mb-6">
            <div className="flex items-center space-x-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-creator-lime text-black font-black text-xs">
                CF
              </div>
              <span className="text-sm font-extrabold tracking-tight text-zinc-400 uppercase">
                CreatorFlow ID
              </span>
            </div>
            
            <h3 className="text-2xl font-black text-white">
              {mode === 'register' ? 'Create your SaaS account' : 'Welcome back to CreatorFlow'}
            </h3>

            <p className="text-xs text-zinc-400 font-medium">
              {mode === 'register'
                ? 'Get instant access to automated Instagram DMs, leads, and analytics.'
                : 'Enter your credentials to access your automations dashboard.'}
            </p>
          </div>

          {/* Error / Success Banners */}
          {error && (
            <div className="mb-4 flex items-center space-x-2 rounded-xl bg-rose-950/80 border border-rose-800 p-3 text-xs font-bold text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 flex items-center space-x-2 rounded-xl bg-emerald-950/80 border border-emerald-800 p-3 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{success}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
            {mode === 'register' && (
              <div>
                <label className="block text-zinc-300 font-bold mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={mode === 'register'}
                    className="w-full rounded-xl bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-creator-lime transition"
                  />
                </div>
              </div>
            )}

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
              <div className="flex justify-between items-center mb-1">
                <label className="text-zinc-300 font-bold">Password</label>
                {mode === 'login' && (
                  <button type="button" className="text-[11px] text-creator-lime hover:underline">
                    Forgot password?
                  </button>
                )}
              </div>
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
              className="w-full rounded-2xl bg-creator-lime py-3 text-xs font-black text-black hover:bg-creator-limeHover transition shadow-lg active:scale-95 flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-60 mt-2"
            >
              <span>{loading ? 'Processing...' : mode === 'register' ? 'Create Free Account →' : 'Sign In to Dashboard →'}</span>
            </button>
          </form>

          {/* Social Meta Login */}
          <div className="mt-5 text-center">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-zinc-800" />
              <span className="flex-shrink mx-3 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                Or continue with
              </span>
              <div className="flex-grow border-t border-zinc-800" />
            </div>

            <button
              onClick={() => alert('Meta / Instagram OAuth login initialized in Demo Mode')}
              className="mt-3 flex w-full items-center justify-center space-x-2 rounded-xl bg-zinc-900 border border-zinc-800 py-2.5 text-xs font-bold text-white hover:bg-zinc-800 transition"
            >
              <div className="h-4 w-4 rounded-md bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1px]">
                <div className="h-full w-full rounded-[4px] bg-black flex items-center justify-center text-[8px] font-bold">
                  IG
                </div>
              </div>
              <span>Continue with Meta Instagram</span>
            </button>
          </div>

          {/* Mode Switcher Footer */}
          <div className="mt-6 text-center text-xs text-zinc-400">
            {mode === 'register' ? (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className="font-bold text-creator-lime hover:underline"
                >
                  Sign In
                </button>
              </p>
            ) : (
              <p>
                Don't have an account yet?{' '}
                <button
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                  className="font-bold text-creator-lime hover:underline"
                >
                  Create free account
                </button>
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
