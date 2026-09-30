'use client';

import React from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  {
    stepNumber: '1',
    title: 'Connect your Instagram',
    description: 'One secure tap with the official Meta login. No passwords shared, fully approved.',
    visual: (
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[2px]">
            <div className="h-full w-full rounded-[10px] bg-white flex items-center justify-center text-[10px] font-bold text-slate-800">
              IG
            </div>
          </div>
          <div>
            <div className="text-xs font-extrabold text-slate-900">@yourbrand</div>
            <div className="text-[10px] text-slate-400 font-medium">Instagram Business</div>
          </div>
        </div>
        <span className="rounded-full bg-creator-lime px-3 py-1 text-[10px] font-black text-slate-950 shadow-xs">
          Connected ✓
        </span>
      </div>
    )
  },
  {
    stepNumber: '2',
    title: 'Pick a trigger, write your DM',
    description: 'Choose a keyword, type your message in your own voice, and drop in your link.',
    visual: (
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
        <div className="flex items-center space-x-1.5 text-xs text-slate-700 font-medium">
          <span>When comment is</span>
          <span className="rounded bg-creator-lime px-1.5 py-0.5 text-[11px] font-black text-slate-950">
            LINK
          </span>
        </div>
        <div className="text-slate-400 text-xs">→</div>
        <div className="inline-flex items-center space-x-1 rounded-2xl bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white shadow-xs">
          <span>Here's your link 👇</span>
        </div>
      </div>
    )
  },
  {
    stepNumber: '3',
    title: 'Turn it on',
    description: 'Flip it live and CreatorFlow starts replying on your very next post, day and night.',
    visual: (
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-6 w-11 rounded-full bg-creator-lime p-1 flex items-center justify-end shadow-inner">
            <div className="h-4 w-4 rounded-full bg-slate-950 shadow-sm" />
          </div>
          <span className="text-xs font-extrabold text-slate-900">
            Live • auto-replying
          </span>
        </div>
      </div>
    )
  }
];

export const StepsSection: React.FC = () => {
  return (
    <section className="bg-white text-slate-900 py-20 lg:py-28 border-t border-slate-100">
      <div className="mx-auto max-w-6xl px-4 lg:px-8 space-y-12">
        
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
              UP AND RUNNING TODAY
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.08]"
          >
            Three steps.{' '}
            <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
              No flowcharts.
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium"
          >
            If you can write a caption, you can set this up. Most creators are live on their very next post.
          </motion.p>
        </div>

        {/* 3 Step Cards Grid */}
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
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.stepNumber}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl bg-slate-50/90 p-8 border border-slate-200/80 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-creator-lime text-slate-950 font-black text-lg shadow-xs">
                  {step.stepNumber}
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6">
                {step.visual}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
