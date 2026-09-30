'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ArrowRight, Layers, Cpu, BarChart3, Zap, User, LogOut, Shield, ChevronDown } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { AuthModal } from './AuthModal';

interface HeaderProps {
  activeTab: 'landing' | 'builder' | 'pipeline' | 'analytics';
  setActiveTab: (tab: 'landing' | 'builder' | 'pipeline' | 'analytics') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  
  // User Session State
  const [user, setUser] = useState<any>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setUser(data.user);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setUserDropdownOpen(false);
    window.location.reload();
  };

  const openAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <>
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 w-full border-b border-white/10 bg-creator-dark/80 backdrop-blur-xl px-4 lg:px-8 py-3.5 transition-all"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-2 text-left focus:outline-none group"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-creator-lime text-black font-black text-lg transition group-hover:scale-105 shadow-[0_0_20px_rgba(204,255,0,0.4)]">
              CF
            </div>
            <span className="text-xl font-black tracking-tight text-white flex items-center">
              Creator<span className="text-white">Flow</span>
              <span className="ml-1 h-2 w-2 rounded-full bg-creator-lime animate-pulse" />
            </span>
          </button>

          {/* Center Mode Switcher Tabs */}
          <div className="hidden md:flex items-center space-x-1 rounded-full bg-zinc-900/90 p-1 border border-zinc-800 text-xs font-semibold text-zinc-400 relative">
            
            <button
              onClick={() => setActiveTab('landing')}
              className={`relative z-10 flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'landing' ? 'text-white font-bold' : 'hover:text-white'
              }`}
            >
              {activeTab === 'landing' && (
                <motion.div
                  layoutId="activeHeaderTab"
                  className="absolute inset-0 bg-zinc-800 rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Zap className="h-3.5 w-3.5 text-creator-lime" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab('builder')}
              className={`relative z-10 flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'builder' ? 'text-white font-bold' : 'hover:text-white'
              }`}
            >
              {activeTab === 'builder' && (
                <motion.div
                  layoutId="activeHeaderTab"
                  className="absolute inset-0 bg-zinc-800 rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Layers className="h-3.5 w-3.5 text-blue-400" />
              <span>Builder</span>
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              className={`relative z-10 flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'pipeline' ? 'text-white font-bold' : 'hover:text-white'
              }`}
            >
              {activeTab === 'pipeline' && (
                <motion.div
                  layoutId="activeHeaderTab"
                  className="absolute inset-0 bg-zinc-800 rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              <span>Architecture</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`relative z-10 flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 transition ${
                activeTab === 'analytics' ? 'text-white font-bold' : 'hover:text-white'
              }`}
            >
              {activeTab === 'analytics' && (
                <motion.div
                  layoutId="activeHeaderTab"
                  className="absolute inset-0 bg-zinc-800 rounded-full z-[-1]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Analytics</span>
            </button>
          </div>

          {/* Right Actions / Logged In Profile */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-1 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer px-2 py-1 rounded hover:bg-zinc-900">
              <Globe className="h-4 w-4" />
              <span>EN</span>
              <span className="text-[10px] text-zinc-500">▼</span>
            </div>

            {user ? (
              /* User Session Profile Dropdown */
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1.5 hover:border-zinc-700 transition"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-creator-lime text-black font-black text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-extrabold text-white max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="h-3 w-3 text-zinc-400" />
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/10 bg-creator-cardDark p-2 shadow-2xl z-50 text-xs"
                    >
                      <div className="p-2 border-b border-zinc-800">
                        <div className="font-extrabold text-white">{user.name}</div>
                        <div className="text-[11px] text-zinc-400 truncate">{user.email}</div>
                        <div className="mt-1 flex items-center space-x-1 text-[10px] font-bold text-creator-lime">
                          <Shield className="h-3 w-3" />
                          <span>Owner Workspace</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          setActiveTab('builder');
                        }}
                        className="flex w-full items-center space-x-2 rounded-xl p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white transition mt-1"
                      >
                        <Zap className="h-4 w-4 text-creator-lime" />
                        <span>Automations Builder</span>
                      </button>

                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center space-x-2 rounded-xl p-2 text-rose-400 hover:bg-rose-950/50 transition"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Non-Logged In Actions */
              <>
                <button 
                  onClick={() => openAuth('login')}
                  className="hidden sm:block text-xs font-bold text-white hover:text-creator-lime transition px-3 py-1.5 cursor-pointer"
                >
                  Login
                </button>

                <MagneticButton onClick={() => openAuth('register')} strength={25}>
                  <div className="flex items-center space-x-1.5 rounded-full bg-creator-lime px-4 py-2 text-xs font-extrabold text-black hover:bg-creator-limeHover transition shadow-[0_0_25px_rgba(204,255,0,0.35)] active:scale-95">
                    <span>Get Started</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                </MagneticButton>
              </>
            )}
          </div>
        </div>
      </motion.header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onSuccess={(u) => setUser(u)}
      />
    </>
  );
};
