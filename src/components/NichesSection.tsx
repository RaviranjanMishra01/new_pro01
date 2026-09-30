'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const NICHES = [
  'Fitness', 'Fashion', 'Beauty', 'Finance', 'Food & recipes', 'Travel', 
  'Coaching', 'Courses', 'Affiliates', 'Photography', 'Real estate', 
  'Skincare', 'Parenting', 'Music', 'Art & prints', 'Local business', 
  'Restaurants', 'Tech & SaaS', 'Pets', 'Gaming'
];

const TIERS = [
  {
    id: 'tier-1',
    size: 'Under 5K',
    subtitle: 'JUST STARTING',
    description: 'Capture every early lead and build a list from day one.',
    progress: 35,
  },
  {
    id: 'tier-2',
    size: '5K–50K',
    subtitle: 'GROWING',
    description: "Handle the comment spikes you can't answer by hand.",
    progress: 70,
  },
  {
    id: 'tier-3',
    size: '50K–200K+',
    subtitle: 'ESTABLISHED',
    description: 'Run campaigns, giveaways, and launches across accounts.',
    progress: 100,
  },
];

export const NichesSection: React.FC = () => {
  const [selectedNiche, setSelectedNiche] = useState<string>('Fitness');

  return (
    <section id="niches" className="bg-white text-slate-900 py-20 lg:py-32 border-t border-slate-100">
      <div className="mx-auto max-w-6xl px-4 lg:px-8 space-y-12 text-center">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2"
          >
            <span className="h-[2px] w-6 bg-creator-lime font-bold" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
              BUILT FOR YOUR NICHE
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.08]"
          >
            From 1K to 200K,{' '}
            <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
              every size
            </span>{' '}
            sells with CreatorFlow.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium"
          >
            Coaches, influencers, brands, and shops use the same simple tool to turn comments 
            into booked calls, leads, and sales. Your words, your goal, your niche.
          </motion.p>
        </div>

        {/* 20 Niche Pills with Framer Motion Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto pt-2"
        >
          {NICHES.map((niche) => {
            const isSelected = selectedNiche === niche;
            return (
              <button
                key={niche}
                onClick={() => setSelectedNiche(niche)}
                className={`relative flex items-center space-x-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/70'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeNicheBackground"
                    className="absolute inset-0 bg-slate-900 rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center space-x-1">
                  {isSelected && <Check className="h-3 w-3 text-creator-lime" />}
                  <span>{niche}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Selected Niche Banner */}
        <motion.div 
          key={selectedNiche}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-xl rounded-2xl bg-creator-limeLight border border-creator-lime/50 p-4 text-xs font-bold text-slate-900 flex items-center justify-center space-x-2"
        >
          <span className="h-2 w-2 rounded-full bg-creator-lime animate-ping" />
          <span>Tailored automation workflows pre-built for {selectedNiche} creators!</span>
        </motion.div>

        {/* 3 Audience Scale Tier Cards with Progress Animations */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.12 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left max-w-5xl mx-auto"
        >
          {TIERS.map((tier) => (
            <motion.div
              key={tier.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl bg-slate-50/90 p-8 border border-slate-200/80 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-3">
                <h3 className="text-3xl font-black tracking-tight text-slate-900">
                  {tier.size}
                </h3>

                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                  {tier.subtitle}
                </span>

                <p className="text-xs text-slate-600 font-medium leading-relaxed pt-2">
                  {tier.description}
                </p>
              </div>

              <div className="pt-6">
                <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tier.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-creator-lime rounded-full" 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
