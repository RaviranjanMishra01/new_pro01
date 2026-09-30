'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    rating: 5,
    title: 'Massive time saver',
    quote: 'Saved me a huge amount of time sending and replying to DMs and helped me build a substantial following much quicker.',
    author: 'Ian Wardle',
    country: 'IE',
  },
  {
    rating: 5,
    title: 'Wow!!',
    quote: 'Wow!! I am so impressed, the best and easiest to use so far.',
    author: 'Chioma Okezue',
    country: 'NG',
  },
  {
    rating: 5,
    title: 'Great platform',
    quote: 'Great platform. I like how they keep things simple and easy to manage. This platform really helped me a lot.',
    author: 'Musashi Wisdom',
    country: 'TN',
  },
  {
    rating: 5,
    title: 'So easy to reply to everyone',
    quote: 'It made it so easy for me to reply to everyone in a very quick time.',
    author: 'Sangeeta Dey',
    country: 'IN',
  },
  {
    rating: 5,
    title: 'I love it',
    quote: 'I love it. I have more performance with my followers.',
    author: 'Federico Sica',
    country: 'AR',
  },
  {
    rating: 4,
    title: 'A great tool to automate Instagram',
    quote: "It's a great tool to automate Instagram DMs and comments. I only wish it could support other social media platforms like Facebook and TikTok.",
    author: 'Bassel Fadlallah',
    country: 'LB',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-[#f5f7eb] text-slate-900 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8 space-y-12 text-center">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 rounded-full bg-creator-lime px-3 py-1 text-xs font-bold text-slate-950"
          >
            <span>✓ DON'T TAKE OUR WORD FOR IT</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title text-slate-900 leading-[1.08]"
          >
            What creators say{' '}
            <span className="inline-block rounded-2xl bg-creator-lime px-3.5 py-1 text-slate-950 font-black shadow-xs">
              in their own words
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-subtitle text-slate-600 font-medium max-w-2xl mx-auto"
          >
            Real Instagram creators using CreatorFlow to grow followers, capture leads, and book clients. 
            Every review below is from Trustpilot.
          </motion.p>

          {/* Trustpilot Star Rating Badge */}
          <div className="pt-2 flex items-center justify-center space-x-2 text-xs font-bold text-slate-700">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="flex h-5 w-5 items-center justify-center bg-emerald-500 text-white rounded-xs">
                  <Star className="h-3 w-3 fill-white" />
                </div>
              ))}
            </div>
            <span>Rated <strong className="text-slate-950">4.3/5</strong> on Trustpilot • 11 reviews</span>
          </div>
        </div>

        {/* 6 Review Cards Grid */}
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
          className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl bg-white p-7 shadow-xs border border-slate-200/70 hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-3">
                {/* Green Star Rating */}
                <div className="flex space-x-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <div key={i} className="flex h-4 w-4 items-center justify-center bg-emerald-500 text-white rounded-2xs">
                      <Star className="h-2.5 w-2.5 fill-white" />
                    </div>
                  ))}
                </div>

                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {rev.title}
                </h3>

                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-extrabold text-slate-900">{rev.author}</span>
                <span className="font-bold text-slate-400 uppercase text-[10px]">{rev.country}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
