'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import GlowCard from './glow-card';
import Magnetic from './magnetic';

export default function Testimonials() {
  const t = useTranslations('Testimonials');
  const [index, setIndex] = useState(0);

  const items = t.raw('items') as Array<{
    quote: string;
    author: string;
    role: string;
  }>;

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section id="testimonials" className="py-24 relative flex items-center justify-center overflow-hidden">
      <div className="w-[92%] max-w-3xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-16 text-center items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] font-semibold text-[#7C3AED] mb-3"
          >
            {t('title')}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white"
          >
            {t('subtitle')}
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <GlowCard className="p-8 sm:p-12 flex flex-col gap-6 text-left relative min-h-[250px] justify-between">
                <Quote className="absolute top-6 right-6 w-16 h-16 text-[#7C3AED]/5 pointer-events-none" />
                
                {/* Star rating */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#7C3AED] text-[#7C3AED]" />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-white text-base sm:text-lg leading-relaxed font-light italic">
                  &ldquo;{items[index].quote}&rdquo;
                </p>

                {/* Meta details */}
                <div className="border-t border-border-custom pt-6 flex items-center gap-4">
                  {/* Decorative avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#7C3AED] to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                    {items[index].author.split(' ').map(n => n[0]).join('')}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">{items[index].author}</h4>
                    <span className="text-xs text-secondary font-light">{items[index].role}</span>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <div className="flex items-center justify-end gap-3 mt-6">
            <Magnetic>
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-border-custom bg-card/65 flex items-center justify-center text-secondary hover:text-white hover:border-[#7C3AED] transition-colors cursor-pointer"
                aria-label="Previous recommendation"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-border-custom bg-card/65 flex items-center justify-center text-secondary hover:text-white hover:border-[#7C3AED] transition-colors cursor-pointer"
                aria-label="Next recommendation"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </Magnetic>
          </div>

        </div>

      </div>
    </section>
  );
}
