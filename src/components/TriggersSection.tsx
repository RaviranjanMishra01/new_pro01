'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const TRIGGER_CARDS = [
  {
    id: 'reel-comments',
    badge: 'ON A REEL',
    username: '@emma.k',
    avatarLetter: 'E',
    commentPrefix: 'this is 🔥 ',
    keyword: 'LINK',
    dmResponse: "Here's your link 👇",
    title: 'Reel comments',
    description: 'Someone comments your keyword on a reel and instantly gets your link.',
  },
  {
    id: 'post-comments',
    badge: 'ON A POST',
    username: '@noah.m',
    avatarLetter: 'N',
    commentPrefix: "where's this from? ",
    keyword: 'PRICE',
    dmResponse: 'Sent you the details 👇',
    title: 'Post comments',
    description: 'Every photo and carousel becomes a storefront, replies sent for you.',
  },
  {
    id: 'story-replies',
    badge: 'STORY REPLY',
    username: '@ava.j',
    avatarLetter: 'A',
    commentPrefix: '',
    keyword: 'GUIDE',
    commentSuffix: ' please 🙏',
    dmResponse: "Here's your guide 👇",
    title: 'Story replies',
    description: 'A reply to your story gets an instant DM back, the moment they react.',
  },
  {
    id: 'keyword-dms',
    badge: 'IN YOUR DMS',
    username: '@leo.r',
    avatarLetter: 'L',
    keyword: 'GUIDE',
    dmResponse: 'Here you go 👇',
    title: 'Keyword DMs',
    description: 'A word like "GUIDE" in your DMs sends the right link back, no typing.',
  },
];

interface TriggersSectionProps {
  onSelectTrigger?: (triggerType: string, keyword: string) => void;
}

export const TriggersSection: React.FC<TriggersSectionProps> = ({ onSelectTrigger }) => {
  return (
    <section id="triggers" className="bg-[#f5f7eb] text-slate-900 py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-4 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2"
          >
            <span className="h-[2px] w-6 bg-slate-900 font-bold" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
              EVERY TRIGGER COVERED
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.05]"
          >
            Reply to anything, <br />
            automatically.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium"
          >
            Pick what starts the conversation. CreatorFlow watches for it on every post, reel, 
            and story, then sends your DM in seconds.
          </motion.p>
        </div>

        {/* 4 Cards Grid with Framer Motion Staggered Hover Elevation */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TRIGGER_CARDS.map((card) => (
            <motion.div
              key={card.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectTrigger && onSelectTrigger(card.id, card.keyword)}
              className="group flex flex-col justify-between rounded-3xl bg-white p-6 shadow-sm border border-slate-200/80 hover:shadow-2xl hover:border-slate-300 transition-all duration-300 cursor-pointer"
            >
              {/* Top Visual Mockup Container */}
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-3 min-h-[170px] flex flex-col justify-between group-hover:bg-slate-100/60 transition">
                
                {/* Badge & Avatar Header */}
                <div>
                  <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                    {card.badge}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">
                      {card.avatarLetter}
                    </div>
                    <span className="text-xs font-bold text-slate-900">{card.username}</span>
                  </div>
                </div>

                {/* Comment Preview with Lime Highlight Keyword */}
                <div className="text-xs font-semibold text-slate-800">
                  {card.commentPrefix && <span>{card.commentPrefix}</span>}
                  <span className="inline-block rounded-md bg-creator-lime px-1.5 py-0.5 font-extrabold text-slate-950 shadow-xs">
                    {card.keyword}
                  </span>
                  {card.commentSuffix && <span>{card.commentSuffix}</span>}
                </div>

                {/* Automated Bot Response Bubble */}
                <div className="pt-1 flex justify-end">
                  <div className="inline-flex items-center space-x-1 rounded-2xl bg-blue-500 px-3 py-2 text-xs font-semibold text-white shadow-xs group-hover:scale-105 transition transform">
                    <span>{card.dmResponse}</span>
                  </div>
                </div>

              </div>

              {/* Bottom Card Info */}
              <div className="pt-6 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition">
                    {card.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {card.description}
                </p>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
