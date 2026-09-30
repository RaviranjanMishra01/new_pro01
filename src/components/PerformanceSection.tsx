'use client';

import React from 'react';
import { motion } from 'framer-motion';

const COUNTRY_STATS = [
  { code: 'US', country: 'United States', clicks: 312, progress: 95 },
  { code: 'GB', country: 'United Kingdom', clicks: 198, progress: 65 },
  { code: 'DE', country: 'Germany', clicks: 126, progress: 42 },
  { code: 'BR', country: 'Brazil', clicks: 84, progress: 28 },
];

export const PerformanceSection: React.FC = () => {
  return (
    <section className="bg-[#f5f7eb] text-slate-900 py-20 lg:py-28 border-t border-slate-200/50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          
          {/* Left Column: Text & Features */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2"
            >
              <span className="h-[2px] w-6 bg-slate-900 font-bold" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
                KNOW WHAT WORKS
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title text-slate-900 leading-[1.08]"
            >
              See what's{' '}
              <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
                selling
              </span>
              , in real time.
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="section-subtitle text-slate-600 font-medium max-w-xl"
            >
              Stop guessing. CreatorFlow shows every link click, lead, and conversion as it happens, 
              plus where your buyers are and when they engage.
            </motion.p>

            {/* 3 Bullets with Neon Dots */}
            <div className="pt-2 space-y-4 text-xs font-medium text-slate-700">
              <div className="flex items-start space-x-3">
                <span className="h-2.5 w-2.5 rounded-full bg-creator-lime ring-4 ring-creator-lime/30 mt-1 shrink-0" />
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Clicks by country</h3>
                  <p className="text-slate-500 mt-0.5">See exactly where your buyers are around the world.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="h-2.5 w-2.5 rounded-full bg-creator-lime ring-4 ring-creator-lime/30 mt-1 shrink-0" />
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">When they engage</h3>
                  <p className="text-slate-500 mt-0.5">Spot the hours your audience is most active.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="h-2.5 w-2.5 rounded-full bg-creator-lime ring-4 ring-creator-lime/30 mt-1 shrink-0" />
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Real-time results</h3>
                  <p className="text-slate-500 mt-0.5">Know which automations make money and which to drop.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Performance Card Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 rounded-3xl bg-white p-6 sm:p-8 shadow-xl border border-slate-200/80 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-extrabold text-slate-400">
                Performance • last 7 days
              </span>
            </div>

            {/* 3 Top Stat Boxes */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4 text-center border border-slate-100">
                <div className="text-xl sm:text-2xl font-black text-slate-900">3,180</div>
                <div className="text-[10px] font-bold text-slate-400 mt-0.5">Link clicks</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 text-center border border-slate-100">
                <div className="text-xl sm:text-2xl font-black text-slate-900">1,284</div>
                <div className="text-[10px] font-bold text-slate-400 mt-0.5">Leads</div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4 text-center border border-slate-100">
                <div className="text-xl sm:text-2xl font-black text-slate-900">9.4%</div>
                <div className="text-[10px] font-bold text-slate-400 mt-0.5">CTR</div>
              </div>
            </div>

            {/* Country Breakdown */}
            <div className="space-y-4 pt-2">
              <div className="text-xs font-extrabold text-slate-900">Link clicks by country</div>

              <div className="space-y-3 font-mono text-xs">
                {COUNTRY_STATS.map((item) => (
                  <div key={item.code} className="flex items-center space-x-3">
                    <span className="w-6 font-bold text-slate-400 text-[11px]">{item.code}</span>
                    <span className="w-28 font-sans font-medium text-slate-700 text-xs truncate">{item.country}</span>
                    
                    <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-creator-lime rounded-full" 
                      />
                    </div>

                    <span className="w-8 text-right font-extrabold text-slate-900 text-xs">{item.clicks}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
