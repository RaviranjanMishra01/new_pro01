'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  UserPlus, 
  Link as LinkIcon, 
  TrendingUp, 
  Gift, 
  Tag, 
  Calendar, 
  Mail 
} from 'lucide-react';

const FEATURE_PILLS = [
  { id: 'comment-dm', label: 'Comment to DM', icon: MessageSquare },
  { id: 'collect-leads', label: 'Collect leads', icon: UserPlus },
  { id: 'send-links', label: 'Send links', icon: LinkIcon },
  { id: 'grow-list', label: 'Grow your list', icon: TrendingUp },
  { id: 'giveaways', label: 'Run giveaways', icon: Gift },
  { id: 'share-codes', label: 'Share codes', icon: Tag },
  { id: 'book-calls', label: 'Book calls', icon: Calendar },
  { id: 'save-emails', label: 'Save emails', icon: Mail },
];

export const OpportunitySection: React.FC = () => {
  return (
    <section className="bg-white text-slate-900 py-20 lg:py-32 border-t border-slate-100">
      <div className="mx-auto max-w-5xl px-4 lg:px-8 text-center space-y-8">
        
        {/* Category Label */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2"
        >
          <span className="h-[2px] w-6 bg-creator-lime font-bold" />
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
            THE OPPORTUNITY
          </span>
        </motion.div>

        {/* Main Opportunity Headline */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="section-title text-slate-900 max-w-4xl mx-auto"
        >
          Your Instagram is already{' '}
          <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-sm">
            full of
          </span>{' '}
          <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-sm">
            buyers
          </span>
          . You're just not catching them.
        </motion.h2>

        {/* Supporting Paragraph */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="section-subtitle max-w-3xl mx-auto text-slate-600 font-medium"
        >
          Every comment, story reply, and DM is someone raising their hand. Miss them and the moment is gone. 
          CreatorFlow answers all of them in seconds, so the attention you already have turns into leads, sales, 
          and a list you own.
        </motion.p>

        {/* Grid / Flex of Feature Pills with Staggered Viewport Reveal */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.06 }
            }
          }}
          className="pt-6 flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto"
        >
          {FEATURE_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <motion.div
                key={pill.id}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.95 },
                  show: { opacity: 1, y: 0, scale: 1 }
                }}
                whileHover={{ scale: 1.05, translateY: -3 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center space-x-2.5 rounded-full border border-slate-200/80 bg-slate-50/90 hover:bg-creator-limeLight hover:border-creator-lime px-5 py-2.5 transition-all duration-200 cursor-pointer shadow-xs"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-creator-lime text-slate-950 font-bold transition group-hover:scale-110">
                  <Icon className="h-4 w-4 stroke-[2.5]" />
                </div>
                <span className="text-sm font-bold text-slate-900 group-hover:text-slate-950">
                  {pill.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
