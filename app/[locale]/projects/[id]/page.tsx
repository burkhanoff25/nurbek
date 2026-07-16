'use client';

import React, { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import GlowCard from '@/components/glow-card';
import Magnetic from '@/components/magnetic';

export default function ProjectDetails({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = use(params);
  const t = useTranslations('Projects');

  // Verify that the ID is valid
  if (!['1', '2', '3'].includes(id)) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-secondary">
        Invalid Project ID.
      </div>
    );
  }

  // Load project-specific mock metadata
  const metaMap: Record<string, { image: string; github: string; demo: string; tech: string[] }> = {
    "1": {
      image: "/project_aura.png",
      github: "https://github.com",
      demo: "https://example.com",
      tech: ["Next.js", "React 19", "TailwindCSS 4", "PostgreSQL", "Redis", "WebSocket"]
    },
    "2": {
      image: "/project_scribe.png",
      github: "https://github.com",
      demo: "https://example.com",
      tech: ["FastAPI", "React", "TypeScript", "OpenAI API", "Docker", "PostgreSQL"]
    },
    "3": {
      image: "/project_store.png",
      github: "https://github.com",
      demo: "https://example.com",
      tech: ["Next.js", "React", "TypeScript", "Drizzle ORM", "PostgreSQL", "Stripe API"]
    }
  };

  const projectMeta = metaMap[id];
  
  // Extract translations safely
  const title = t(`items.${id}.title`);
  const description = t(`items.${id}.description`);
  const features = t.raw(`items.${id}.features`) as string[];
  const challenges = t(`items.${id}.challenges`);
  const solutions = t(`items.${id}.solutions`);
  const architecture = t(`items.${id}.architecture`);

  return (
    <div className="min-h-screen bg-[#050505] py-28 relative flex items-center justify-center overflow-hidden">
      
      {/* Glow ambient background elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="grid-bg opacity-30" />
        <div className="glow-spot w-[500px] h-[500px] top-[10%] right-[-10%] bg-[#7C3AED]/10" />
      </div>

      <div className="w-[92%] max-w-5xl relative z-10">
        
        {/* Back navigation */}
        <div className="mb-10">
          <Magnetic>
            <Link
              href={`/${locale}#projects`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-secondary hover:text-white uppercase tracking-widest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('title')}</span>
            </Link>
          </Magnetic>
        </div>

        {/* Title and main links */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl text-left">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
              {title}
            </h1>
            <p className="text-secondary text-sm sm:text-base leading-relaxed font-light">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Magnetic>
              <a
                href={projectMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-card border border-border-custom hover:border-border-hover text-white px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300"
              >
                <FaGithub className="w-4 h-4 text-[#7C3AED]" />
                <span>{t('github')}</span>
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={projectMeta.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 shadow-[0_0_15px_rgba(124,58,237,0.2)]"
              >
                <span>{t('demo')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Project large showcase screenshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[16/9] w-full rounded-premium overflow-hidden border border-border-custom bg-card mb-12 shadow-2xl"
        >
          <Image
            src={projectMeta.image}
            alt={title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Breakdown details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Main info panel: Features, Challenges & Solutions */}
          <div className="md:col-span-8 flex flex-col gap-6">
            
            {/* Features */}
            <GlowCard className="p-6 sm:p-8">
              <h3 className="text-base font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#7C3AED]" />
                <span>{t('features')}</span>
              </h3>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start text-sm text-secondary font-light leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>

            {/* Challenges & Solutions */}
            <GlowCard className="p-6 sm:p-8 flex flex-col gap-6">
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span>{t('challenges')}</span>
                </h3>
                <p className="text-secondary text-sm leading-relaxed font-light">
                  {challenges}
                </p>
              </div>

              <div className="border-t border-border-custom pt-6 mt-2">
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <span>{t('solutions')}</span>
                </h3>
                <p className="text-secondary text-sm leading-relaxed font-light">
                  {solutions}
                </p>
              </div>
            </GlowCard>
          </div>

          {/* Right sidebar: Architecture & Tech tags */}
          <div className="md:col-span-4 flex flex-col gap-6">
            
            {/* Architecture flow */}
            <GlowCard className="p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                <Cpu className="w-4.5 h-4.5 text-[#7C3AED]" />
                <span>{t('architecture')}</span>
              </h3>
              
              <p className="text-secondary text-xs leading-relaxed font-light mb-4">
                {architecture}
              </p>
              
              <div className="bg-black/35 rounded-xl border border-border-custom p-4 flex flex-col gap-2 text-[10px] font-mono text-secondary">
                <div className="flex items-center justify-between">
                  <span className="text-white">Frontend:</span>
                  <span>Next.js Edge</span>
                </div>
                <div className="h-[1px] bg-border-custom" />
                <div className="flex items-center justify-between">
                  <span className="text-white">API Gateway:</span>
                  <span>FastAPI Stream</span>
                </div>
                <div className="h-[1px] bg-border-custom" />
                <div className="flex items-center justify-between">
                  <span className="text-white">Cache Layer:</span>
                  <span>Redis Cluster</span>
                </div>
                <div className="h-[1px] bg-border-custom" />
                <div className="flex items-center justify-between">
                  <span className="text-white">Database:</span>
                  <span>PostgreSQL ACID</span>
                </div>
              </div>
            </GlowCard>

            {/* Tech tag box */}
            <GlowCard className="p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                {t('tech')}
              </h3>

              <div className="flex flex-wrap gap-2">
                {projectMeta.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-bold uppercase tracking-wider border border-border-custom bg-black/40 text-secondary px-2.5 py-1.5 rounded-md hover:border-[#7C3AED] hover:text-white transition-colors duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlowCard>
          </div>

        </div>

      </div>
    </div>
  );
}
