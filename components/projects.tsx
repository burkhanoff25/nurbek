'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiInfo } from 'react-icons/fi';
import GlowCard from './glow-card';
import Magnetic from './magnetic';

export default function Projects() {
  const t = useTranslations('Projects');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'uz';

  const projects = [
    {
      id: "1",
      image: "/project_aura.png",
      title: t('items.1.title'),
      description: t('items.1.description'),
      stack: ["Next.js", "React", "TailwindCSS", "PostgreSQL", "Redis"],
      github: "https://github.com",
      demo: "https://example.com"
    },
    {
      id: "2",
      image: "/project_scribe.png",
      title: t('items.2.title'),
      description: t('items.2.description'),
      stack: ["FastAPI", "React", "TypeScript", "OpenAI API", "Docker"],
      github: "https://github.com",
      demo: "https://example.com"
    },
    {
      id: "3",
      image: "/project_store.png",
      title: t('items.3.title'),
      description: t('items.3.description'),
      stack: ["Next.js", "React", "TypeScript", "Drizzle", "PostgreSQL"],
      github: "https://github.com",
      demo: "https://example.com"
    }
  ];

  return (
    <section id="projects" className="py-24 relative flex items-center justify-center overflow-hidden">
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.15 * idx, duration: 0.7 }}
            >
              <GlowCard className="flex flex-col h-full gap-5 p-4 group select-none">
                {/* Visual Image container with zoom hover */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#050505] border border-border-custom">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Details */}
                <div className="flex flex-col flex-grow justify-between gap-4 px-2">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[#7C3AED] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-secondary text-xs sm:text-sm leading-relaxed font-light mt-2 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[9px] font-bold uppercase tracking-wider bg-black/60 border border-border-custom text-secondary px-2 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions button list */}
                    <div className="flex items-center gap-3 border-t border-border-custom pt-4 mt-2">
                      <Magnetic>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-secondary hover:text-white transition-colors py-1.5"
                        >
                          <FaGithub className="w-4 h-4" />
                          <span>{t('github')}</span>
                        </a>
                      </Magnetic>

                      <Magnetic>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-secondary hover:text-white transition-colors py-1.5"
                        >
                          <FiExternalLink className="w-4 h-4" />
                          <span>{t('demo')}</span>
                        </a>
                      </Magnetic>

                      <Magnetic>
                        <Link
                          href={`/${currentLocale}/projects/${project.id}`}
                          className="flex items-center gap-1.5 text-xs text-[#7C3AED] hover:text-[#9F7AEA] transition-colors py-1.5 ml-auto font-semibold"
                        >
                          <FiInfo className="w-4 h-4" />
                          <span>{t('details')}</span>
                        </Link>
                      </Magnetic>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
