'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PhoneSimulator } from './PhoneSimulator';
import { MagneticButton } from './MagneticButton';

// Lazy-load 3D Node Mesh background without SSR to optimize Core Web Vitals
const Hero3DCanvas = dynamic(() => import('./Hero3DCanvas'), { ssr: false });

interface HeroSectionProps {
  onStartClick: () => void;
  onKeywordTrigger?: (kw: string) => void;
}

const titleWords = ['More', 'clicks,', 'leads,', 'and', 'sales', 'from', 'Instagram'];

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartClick, onKeywordTrigger }) => {
  return (
    <section className="relative overflow-hidden bg-creator-dark text-white pt-12 pb-20 lg:pt-20 lg:pb-32">
      {/* Three.js Floating 3D Node Particle Canvas */}
      <Hero3DCanvas />

      {/* Radial Glow Background Backdrop */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-creator-lime/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Staggered Text & Magnetic CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            
            {/* Top Category Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 rounded-full border border-white/10 bg-zinc-900/80 backdrop-blur-md px-3.5 py-1 w-fit"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-300">
                INSTAGRAM DM AUTOMATION
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-creator-lime animate-ping" />
            </motion.div>

            {/* Split Heading Word Reveal Animation */}
            <h1 className="hero-title text-white tracking-tight leading-[0.98]">
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block mr-[0.22em] font-extrabold"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="section-subtitle max-w-2xl text-zinc-400 font-normal"
            >
              Instagram DM automation that turns comments, story replies, and DMs into instant links, 
              captured emails, and sales, on autopilot. Set it up once, it runs on every post, reel or story.
            </motion.p>

            {/* CTA Buttons with Magnetic Effect */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4"
            >
              <MagneticButton onClick={onStartClick} strength={35}>
                <div className="flex items-center justify-center space-x-2 rounded-2xl bg-creator-lime px-8 py-4 text-base font-black text-black hover:bg-creator-limeHover transition-all transform hover:-translate-y-0.5 shadow-[0_0_35px_rgba(204,255,0,0.35)] active:scale-95">
                  <span>Get Started Free</span>
                  <ArrowRight className="h-5 w-5 stroke-[3]" />
                </div>
              </MagneticButton>

              <div className="flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-creator-lime" />
                <span>100% Meta Graph API Approved</span>
              </div>
            </motion.div>

            {/* Social Proof Avatar Stack */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-4 flex items-center space-x-4 border-t border-white/10 w-fit"
            >
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-zinc-900 object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Creator 1"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-zinc-900 object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Creator 2"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-zinc-900 object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                  alt="Creator 3"
                />
                <div className="flex h-9 items-center justify-center rounded-full bg-zinc-800 px-2.5 text-xs font-bold text-creator-lime ring-2 ring-zinc-900">
                  20K+
                </div>
              </div>
              <p className="text-xs font-medium text-zinc-400">
                Loved by creators, brands and agencies
              </p>
            </motion.div>

          </div>

          {/* Right Column: Interactive Phone Simulator with Spring Elevation */}
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, type: 'spring', damping: 25 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PhoneSimulator onTriggerSelect={onKeywordTrigger} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
