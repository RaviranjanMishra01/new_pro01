'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800 bg-creator-dark text-zinc-400 text-xs py-12 px-4 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Logo */}
        <div className="flex items-center space-x-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-creator-lime text-black font-black text-sm">
            CF
          </div>
          <span className="text-base font-extrabold text-white">CreatorFlow</span>
          <span className="text-zinc-600">|</span>
          <span>Instagram DM Automation Engine & SaaS</span>
        </div>

        {/* Links */}
        <div className="flex items-center space-x-6 text-zinc-400 font-medium">
          <a href="#pipeline" className="hover:text-white transition">Architecture Spec</a>
          <a href="#niches" className="hover:text-white transition font-medium">Niches</a>
          <a href="#triggers" className="hover:text-white transition font-medium">Triggers</a>
          <a href="https://developers.facebook.com/docs/instagram-api" target="_blank" rel="noreferrer" className="hover:text-white flex items-center space-x-1 transition">
            <span>Meta Graph API</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-zinc-600 font-mono text-[11px]">
          © {new Date().getFullYear()} CreatorFlow, Inc. All rights reserved.
        </div>

      </div>
    </footer>
  );
};
