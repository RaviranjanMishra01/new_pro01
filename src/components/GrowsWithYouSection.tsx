'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, UserPlus, LayoutGrid, Plus } from 'lucide-react';

export const GrowsWithYouSection: React.FC = () => {
  return (
    <section id="grows-with-you" className="bg-[#f5f7eb] text-slate-900 py-20 lg:py-32 border-t border-slate-200/60">
      <div className="mx-auto max-w-6xl px-4 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2"
          >
            <span className="h-[2px] w-6 bg-slate-900 font-bold" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
              GROWS WITH YOU
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.08]"
          >
            Everything else you'll{' '}
            <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
              grow into
            </span>
            .
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium max-w-2xl"
          >
            The tools that turn one good automation into a real growth engine, all in the same simple dashboard.
          </motion.p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: 2 Stacked Feature Cards */}
          <div className="lg:col-span-6 flex flex-col space-y-6 justify-between">
            
            {/* Card 1: Rewind */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="flex-1 rounded-3xl bg-white p-7 shadow-xs border border-slate-200/80 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-creator-lime text-slate-950 font-black shadow-xs">
                  <RotateCcw className="h-5 w-5 stroke-[2.5]" />
                </div>

                <h3 className="text-xl font-extrabold text-slate-900">
                  Rewind
                </h3>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Go back and DM everyone who already commented on your recent posts. New leads from content you've already shared.
                </p>
              </div>

              {/* Visual Preview Pills */}
              <div className="pt-2 flex items-center space-x-3">
                <div className="rounded-full bg-slate-50 border border-slate-200 px-4 py-2 text-xs font-bold text-slate-800 shadow-2xs flex items-center space-x-1.5">
                  <RotateCcw className="h-3.5 w-3.5 text-slate-600" />
                  <span>Re-DM past comments</span>
                </div>

                <div className="rounded-full bg-creator-lime px-3 py-1.5 text-xs font-black text-slate-950 shadow-2xs">
                  +128 leads
                </div>
              </div>
            </motion.div>

            {/* Card 2: Follow Gate */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex-1 rounded-3xl bg-white p-7 shadow-xs border border-slate-200/80 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-creator-lime text-slate-950 font-black shadow-xs">
                  <UserPlus className="h-5 w-5 stroke-[2.5]" />
                </div>

                <h3 className="text-xl font-extrabold text-slate-900">
                  Follow Gate
                </h3>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Require a follow before the link goes out. Every commenter who wants it becomes a follower who sees your next post too.
                </p>
              </div>

              {/* Visual Account Follow Box */}
              <div className="space-y-2 pt-2">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                      @
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">@yourbrand</div>
                      <div className="text-[10px] text-slate-400 font-medium">Follow to get the link</div>
                    </div>
                  </div>

                  <button className="rounded-xl bg-creator-lime px-4 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-creator-limeHover transition shadow-xs">
                    Follow
                  </button>
                </div>

                <div className="flex items-center space-x-1.5 text-[11px] font-bold text-slate-700 px-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Following • link sent 👇</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: 1 Tall Workspaces Card */}
          <div className="lg:col-span-6 flex flex-col">
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="h-full rounded-3xl bg-white p-7 sm:p-9 shadow-xs border border-slate-200/80 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-creator-lime text-slate-950 font-black shadow-xs">
                    <LayoutGrid className="h-5 w-5 stroke-[2.5]" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 flex items-center space-x-2">
                    <span>Workspaces</span>
                    <span className="rounded-full bg-creator-lime px-2.5 py-0.5 text-[10px] font-black uppercase text-slate-950 tracking-wider">
                      PRO
                    </span>
                  </h3>
                </div>

                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block pt-1">
                  FOR AGENCIES & MULTI-BRAND CREATORS
                </span>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  Run one account or twenty from a single login. Separate workspaces, contacts, and analytics per brand or client, no logging in and out.
                </p>
              </div>

              {/* Visual Workspaces Container Box */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    YOUR WORKSPACES
                  </span>
                  <span className="inline-flex items-center space-x-1 rounded-full bg-creator-lime px-2.5 py-0.5 text-[10px] font-black text-slate-950">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />
                    <span>Live</span>
                  </span>
                </div>

                {/* Workspace List Items */}
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-white border border-slate-200/70 p-3 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-3">
                      <div className="h-7 w-7 rounded-lg bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-xs">
                        🌸
                      </div>
                      <span className="text-xs font-extrabold text-slate-900">Fashion brand</span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">3 automations live</span>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200/70 p-3 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-3">
                      <div className="h-7 w-7 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600 font-bold text-xs">
                        ⚡
                      </div>
                      <span className="text-xs font-extrabold text-slate-900">Coaching biz</span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">2 automations live</span>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200/70 p-3 flex items-center justify-between shadow-2xs">
                    <div className="flex items-center space-x-3">
                      <div className="h-7 w-7 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                        💼
                      </div>
                      <span className="text-xs font-extrabold text-slate-900">Client account</span>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">5 automations live</span>
                  </div>

                  <div className="rounded-xl border border-dashed border-slate-300 p-2.5 text-center text-xs font-bold text-slate-600 hover:bg-white hover:border-slate-400 transition cursor-pointer flex items-center justify-center space-x-1">
                    <Plus className="h-3.5 w-3.5 text-slate-500" />
                    <span>Add workspace</span>
                  </div>
                </div>

              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
