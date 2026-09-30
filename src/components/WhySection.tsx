'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const MATRIX_ROWS = [
  { feature: 'Replies to every comment & DM instantly', creatorFlow: true, byHand: false },
  { feature: 'Captures the email before sending the link', creatorFlow: true, byHand: false },
  { feature: 'Works on every post, reel & story', creatorFlow: true, byHand: false },
  { feature: 'Keeps selling 24/7 while you sleep', creatorFlow: true, byHand: false },
  { feature: 'Never misses a buyer when a post blows up', creatorFlow: true, byHand: false },
];

export const WhySection: React.FC = () => {
  return (
    <section className="bg-white text-slate-900 py-20 lg:py-28 border-t border-slate-100">
      <div className="mx-auto max-w-5xl px-4 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2"
          >
            <span className="h-[2px] w-6 bg-creator-lime font-bold" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
              WHY CREATORFLOW
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.08]"
          >
            A link in bio just sits there. <br />
            CreatorFlow goes and gets the{' '}
            <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
              click.
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium"
          >
            Most tools wait for people to find your link. CreatorFlow slides into the DM the second 
            someone comments, right where they actually buy, and keeps the email for you.
          </motion.p>
        </div>

        {/* 3 Key Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex space-x-3 items-start">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-creator-lime text-slate-950 font-bold">
              <Check className="h-4 w-4 stroke-[3]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">You own every email</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                Instagram can change the rules tomorrow. Your list is still yours.
              </p>
            </div>
          </div>

          <div className="flex space-x-3 items-start">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-creator-lime text-slate-950 font-bold">
              <Check className="h-4 w-4 stroke-[3]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">It sells in the DM</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                Right where people are ready to tap, not on a separate page.
              </p>
            </div>
          </div>

          <div className="flex space-x-3 items-start">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-creator-lime text-slate-950 font-bold">
              <Check className="h-4 w-4 stroke-[3]" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">You run it, not an agency</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                No developers, no setup fees, no middleman taking a cut.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-3xl border border-slate-200/80 bg-slate-50/50 overflow-hidden shadow-xs"
        >
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-100/50 text-slate-400 font-bold">
                <th className="py-4 px-6 text-[10px] uppercase tracking-wider">WHAT YOU GET</th>
                <th className="py-4 px-6 text-center text-slate-900 font-black text-sm">CreatorFlow</th>
                <th className="py-4 px-6 text-center text-slate-400 font-bold text-xs">By hand</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 font-medium text-slate-800">
              {MATRIX_ROWS.map((row, i) => (
                <tr key={i} className="hover:bg-white transition">
                  <td className="py-4 px-6 font-semibold text-slate-800">{row.feature}</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex justify-center">
                      <Check className="h-5 w-5 text-emerald-600 stroke-[3]" />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex justify-center">
                      <X className="h-4 w-4 text-slate-300 stroke-[2]" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Bottom CTA Button */}
        <div className="pt-2">
          <MagneticButton strength={30}>
            <div className="flex items-center justify-center space-x-2 rounded-2xl bg-creator-lime px-8 py-4 text-sm font-black text-black hover:bg-creator-limeHover transition shadow-lg active:scale-95">
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4 stroke-[3]" />
            </div>
          </MagneticButton>
        </div>

      </div>
    </section>
  );
};
