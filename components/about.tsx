'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useInView } from 'framer-motion';
import { Coffee, Award, GitBranch, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';
import GlowCard from './glow-card';

// Custom lightweight counter component
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const duration = 1200; // 1.2s ease
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // easeOutQuad
      const current = Math.floor(easeProgress * (end - start) + start);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const t = useTranslations('About');
  const [coffeeCount, setCoffeeCount] = useState(1280);

  const handleCoffeeClick = () => {
    setCoffeeCount(prev => prev + 1);
    
    // Trigger premium purple and white confetti splash
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#7C3AED', '#FFFFFF', '#A78BFA'],
      disableForReducedMotion: true
    });
  };

  return (
    <section id="about" className="py-24 relative flex items-center justify-center overflow-hidden">
      <div className="w-[92%] max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col mb-16 text-left">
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

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio Description Box */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <GlowCard className="h-full flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Biography</h3>
                <p className="text-secondary leading-relaxed font-light text-sm sm:text-base">
                  {t('bio')}
                </p>
              </div>

              <div className="border-t border-border-custom pt-6 mt-6">
                <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#7C3AED] mb-2">
                  {t('goalsTitle')}
                </h4>
                <p className="text-secondary text-sm font-light leading-relaxed">
                  {t('goals')}
                </p>
              </div>
            </GlowCard>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            
            {/* Experience stat */}
            <GlowCard className="flex flex-col justify-center items-center text-center p-6 gap-2">
              <div className="p-3 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] mb-2">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white font-mono">
                <Counter value={5} suffix="+" />
              </div>
              <div className="text-xs text-secondary uppercase tracking-wider font-medium">
                {t('stats.experience')}
              </div>
            </GlowCard>

            {/* Projects stat */}
            <GlowCard className="flex flex-col justify-center items-center text-center p-6 gap-2">
              <div className="p-3 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] mb-2">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white font-mono">
                <Counter value={30} suffix="+" />
              </div>
              <div className="text-xs text-secondary uppercase tracking-wider font-medium">
                {t('stats.projects')}
              </div>
            </GlowCard>

            {/* Repositories stat */}
            <GlowCard className="flex flex-col justify-center items-center text-center p-6 gap-2">
              <div className="p-3 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] mb-2">
                <GitBranch className="w-6 h-6" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white font-mono">
                <Counter value={82} />
              </div>
              <div className="text-xs text-secondary uppercase tracking-wider font-medium">
                {t('stats.repos')}
              </div>
            </GlowCard>

            {/* Coffee Counter - Interactive! */}
            <GlowCard
              onClick={handleCoffeeClick}
              className="flex flex-col justify-center items-center text-center p-6 gap-2 cursor-pointer active:scale-95 transition-transform select-none group"
            >
              <div className="p-3 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] mb-2 group-hover:scale-110 group-hover:bg-[#7C3AED]/20 transition-all duration-300">
                <Coffee className="w-6 h-6 animate-bounce" />
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white font-mono group-hover:text-[#7C3AED] transition-colors">
                <span>{coffeeCount}</span>
              </div>
              <div className="text-xs text-secondary uppercase tracking-wider font-medium group-hover:text-white transition-colors">
                {t('stats.coffee')}
              </div>
            </GlowCard>

          </div>
        </div>

      </div>
    </section>
  );
}
