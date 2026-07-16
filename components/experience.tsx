'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Calendar, Building } from 'lucide-react';
import GlowCard from './glow-card';

export default function Experience() {
  const t = useTranslations('Experience');

  // Load localized jobs array
  // Uzbek: t('jobs') maps to array but next-intl raw fetching can be done using t.raw('jobs')
  const jobs = t.raw('jobs') as Array<{
    company: string;
    position: string;
    dates: string;
    description: string;
    stack: string[];
  }>;

  return (
    <section id="experience" className="py-24 relative flex items-center justify-center overflow-hidden">
      <div className="w-[92%] max-w-4xl relative z-10">
        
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

        {/* Timeline list */}
        <div className="relative border-l border-border-custom ml-4 md:ml-6 flex flex-col gap-12">
          {jobs.map((job, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.15 * idx, duration: 0.7 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Animated node dot on vertical axis */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-[#7C3AED] bg-[#050505] flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 * idx, duration: 0.4, type: 'spring' }}
                  className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"
                />
              </div>

              {/* Glowing job container */}
              <GlowCard className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-custom pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">{job.position}</h3>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-secondary mt-1 uppercase">
                      <Building className="w-3.5 h-3.5 text-[#7C3AED]" />
                      <span>{job.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-secondary font-mono border border-border-custom bg-black/40 px-3 py-1.5 rounded-full">
                    <Calendar className="w-3.5 h-3.5 text-[#7C3AED]" />
                    <span>{job.dates}</span>
                  </div>
                </div>

                <p className="text-secondary text-sm leading-relaxed font-light">
                  {job.description}
                </p>

                {/* Tech tag list */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {job.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-bold uppercase tracking-wider border border-border-custom bg-black/30 text-secondary px-2.5 py-1 rounded-md hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
