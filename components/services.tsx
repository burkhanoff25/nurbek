'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Layout, Cpu, Database, Sparkles } from 'lucide-react';
import GlowCard from './glow-card';

export default function Services() {
  const t = useTranslations('Services');

  const items = t.raw('items') as Array<{
    title: string;
    description: string;
  }>;

  const icons = [
    <Layout key="0" className="w-6 h-6 text-[#7C3AED]" />,
    <Sparkles key="1" className="w-6 h-6 text-[#7C3AED]" />,
    <Database key="2" className="w-6 h-6 text-[#7C3AED]" />,
    <Cpu key="3" className="w-6 h-6 text-[#7C3AED]" />
  ];

  return (
    <section id="services" className="py-24 relative flex items-center justify-center overflow-hidden">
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

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.6 }}
            >
              <GlowCard className="flex gap-5 items-start p-8">
                <div className="p-3.5 rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] flex-shrink-0">
                  {icons[idx] || <Layout className="w-6 h-6" />}
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">
                    {item.title}
                  </h3>
                  <p className="text-secondary text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
