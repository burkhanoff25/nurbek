'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { 
  SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiFramer, 
  SiPostgresql, SiRedis, SiPrisma, SiDocker, 
  SiFastapi, SiNodedotjs, SiExpress, SiGit, SiDrizzle 
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Brain } from 'lucide-react';
import GlowCard from './glow-card';

export default function Skills() {
  const t = useTranslations('Skills');

  // Hardcoded premium tech data map
  const skillCategories = [
    {
      title: t('frontend'),
      skills: [
        { name: 'Next.js', icon: <SiNextdotjs className="w-5 h-5" /> },
        { name: 'React', icon: <SiReact className="w-5 h-5 text-[#61DAFB]" /> },
        { name: 'TypeScript', icon: <SiTypescript className="w-5 h-5 text-[#3178C6]" /> },
        { name: 'TailwindCSS', icon: <SiTailwindcss className="w-5 h-5 text-[#06B6D4]" /> },
        { name: 'Framer Motion', icon: <SiFramer className="w-5 h-5 text-[#E9017A]" /> },
        { name: 'GSAP', icon: <span className="text-xs font-black text-emerald-500">GSAP</span> }
      ]
    },
    {
      title: t('backend'),
      skills: [
        { name: 'Node.js', icon: <SiNodedotjs className="w-5 h-5 text-[#339933]" /> },
        { name: 'FastAPI', icon: <SiFastapi className="w-5 h-5 text-[#009688]" /> },
        { name: 'Express', icon: <SiExpress className="w-5 h-5 text-white" /> }
      ]
    },
    {
      title: t('database'),
      skills: [
        { name: 'PostgreSQL', icon: <SiPostgresql className="w-5 h-5 text-[#4169E1]" /> },
        { name: 'Redis', icon: <SiRedis className="w-5 h-5 text-[#DC382D]" /> },
        { name: 'Prisma', icon: <SiPrisma className="w-5 h-5 text-white" /> },
        { name: 'Drizzle', icon: <SiDrizzle className="w-5 h-5 text-[#C5F74F]" /> }
      ]
    },
    {
      title: t('cloud') + ' / ' + t('devops'),
      skills: [
        { name: 'AWS', icon: <FaAws className="w-5 h-5 text-[#FF9900]" /> },
        { name: 'Docker', icon: <SiDocker className="w-5 h-5 text-[#2496ED]" /> }
      ]
    },
    {
      title: t('ai'),
      skills: [
        { name: 'OpenAI API', icon: <Brain className="w-5 h-5 text-white" /> },
        { name: 'LLM Integration', icon: <span className="text-xs font-bold text-[#7C3AED]">LLM</span> }
      ]
    },
    {
      title: t('tools'),
      skills: [
        { name: 'Git', icon: <SiGit className="w-5 h-5 text-[#F05032]" /> }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative flex items-center justify-center overflow-hidden">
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

        {/* Skills Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.6 }}
              className="h-full"
            >
              <GlowCard className="flex flex-col h-full gap-5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-border-custom pb-3">
                  {category.title}
                </h3>
                
                {/* Pills container */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 rounded-full border border-border-custom bg-black/40 hover:bg-[#7C3AED]/10 hover:border-[#7C3AED] hover:text-white px-3.5 py-2 text-xs font-semibold text-secondary transition-all duration-300 cursor-pointer"
                    >
                      {skill.icon}
                      <span>{skill.name}</span>
                    </motion.div>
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
