'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowLeft, Printer, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import GlowCard from '@/components/glow-card';
import Magnetic from '@/components/magnetic';

export default function CVPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const t = useTranslations('CV');
  
  // Extract project list translations
  const projectList = t.raw('projectList') as Array<{ title: string; description: string }>;

  const handlePrint = () => {
    window.print();
  };

  const skills = {
    frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Mantine UI", "Tailwind CSS", "Responsive Design"],
    backend: ["FastAPI", "Python", "Node.js", "Express.js", "REST API"],
    database: ["PostgreSQL", "Neon Database", "Drizzle ORM"],
    apis: ["REST API Integration", "JSON API", "Authentication", "Axios", "TanStack Query"],
    video: ["HLS.js", "Vidstack Player"],
    tools: ["Git", "GitHub", "VS Code", "Cursor AI", "Chrome DevTools", "Postman", "Docker"]
  };

  const strengths = [
    locale === 'ru' ? "Анализ и решение проблем" : "Muammolarni tahlil qilish",
    locale === 'ru' ? "Быстрая обучаемость" : "Tez o'rganish",
    locale === 'ru' ? "Самостоятельная работа" : "Mustaqil ishlash",
    locale === 'ru' ? "Креативное мышление" : "Kreativ fikrlash",
    locale === 'ru' ? "Внимание к UI/UX" : "UI/UX ga e'tibor",
    locale === 'ru' ? "Оптимизация кода" : "Kodni optimallashtirish",
    locale === 'ru' ? "Оптимизация производительности" : "Performance optimizatsiyasi",
    locale === 'ru' ? "Создание современного дизайна" : "Zamonaviy dizayn yaratish",
    locale === 'ru' ? "Профессиональное использование ИИ" : "AI vositalaridan professional foydalanish"
  ];

  const interests = [
    "Web Development", "Artificial Intelligence", "UI/UX Design", "Open Source", 
    "Anime Industry", "Startup projects", "Performance Optimization", "Modern Web Technologies"
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white py-16 px-4 md:px-8 relative print:bg-white print:text-black print:py-0 print:px-0">
      
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none z-0 print:hidden">
        <div className="grid-bg opacity-30" />
        <div className="glow-spot w-[600px] h-[600px] top-[-10%] left-[-10%] bg-[#7C3AED]/10" />
      </div>

      <div className="w-full max-w-4xl mx-auto relative z-10">
        
        {/* Navigation & Controls */}
        <div className="flex items-center justify-between mb-8 print:hidden">
          <Magnetic>
            <Link
              href={`/${locale}`}
              className="flex items-center gap-2 text-xs font-semibold text-secondary hover:text-white uppercase tracking-widest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </Link>
          </Magnetic>

          <Magnetic>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 shadow-[0_0_15px_rgba(124,58,237,0.2)] cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t('print')}</span>
            </button>
          </Magnetic>
        </div>

        {/* Paper Container */}
        <div className="bg-[#0B0B0B] border border-border-custom rounded-premium p-8 md:p-12 print:border-none print:bg-white print:p-0 print:text-black print:rounded-none">
          
          {/* Header */}
          <div className="border-b border-border-custom pb-8 mb-8 print:border-black/10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 print:text-black">
              Nurbek
            </h1>
            <p className="text-lg font-medium text-[#7C3AED] uppercase tracking-widest mb-6 print:text-[#6D28D9]">
              Frontend &amp; Full Stack Developer
            </p>

            {/* Coordinates Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-mono text-secondary print:text-black/80">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7C3AED] print:text-black" />
                <span>+998 / +7 ...</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7C3AED] print:text-black" />
                <a href="mailto:nburkhanoff1@gmail.com" className="hover:underline">nburkhanoff1@gmail.com</a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#7C3AED] print:text-black" />
                <span>{t('addressValue')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FaGithub className="w-4 h-4 text-[#7C3AED] print:text-black" />
                <a href="https://github.com/burkhanoff25" target="_blank" rel="noopener noreferrer" className="hover:underline">github.com/burkhanoff25</a>
              </div>
              <div className="flex items-center gap-2.5 col-span-1 sm:col-span-2">
                <Globe className="w-4 h-4 text-[#7C3AED] print:text-black" />
                <a href="https://burkhanoff.dev" className="hover:underline">burkhanoff.dev</a>
              </div>
            </div>
          </div>

          {/* Body Sections */}
          <div className="flex flex-col gap-8">
            
            {/* About Me */}
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-3 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                {t('aboutMe')}
              </h2>
              <p className="text-secondary text-sm leading-relaxed font-light print:text-black/85">
                {t('aboutContent')}
              </p>
            </div>

            {/* Goal */}
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-3 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                {t('goals')}
              </h2>
              <p className="text-secondary text-sm leading-relaxed font-light print:text-black/85">
                {t('goalContent')}
              </p>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-4 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                {t('skills')}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-xs leading-relaxed">
                <div>
                  <h4 className="font-bold text-white mb-2 print:text-black">Frontend</h4>
                  <ul className="text-secondary list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                    {skills.frontend.map((s, idx) => <li key={idx}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 print:text-black">Backend</h4>
                  <ul className="text-secondary list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                    {skills.backend.map((s, idx) => <li key={idx}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 print:text-black">Database &amp; APIs</h4>
                  <ul className="text-secondary list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                    {skills.database.concat(skills.apis).map((s, idx) => <li key={idx}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2 print:text-black">Video Tech &amp; Tools</h4>
                  <ul className="text-secondary list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                    {skills.video.concat(skills.tools).map((s, idx) => <li key={idx}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>

            {/* Main Projects */}
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-4 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                {t('projects')}
              </h2>
              <div className="flex flex-col gap-4">
                {projectList.map((project, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5 text-left">
                    <h3 className="text-sm font-bold text-[#7C3AED] print:text-[#6D28D9]">{project.title}</h3>
                    <p className="text-secondary text-xs sm:text-sm leading-relaxed font-light print:text-black/85">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-3 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                  {t('strengths')}
                </h2>
                <ul className="text-secondary text-xs list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                  {strengths.map((strength, idx) => <li key={idx}>{strength}</li>)}
                </ul>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-3 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                    {t('languages')}
                  </h2>
                  <ul className="text-secondary text-xs list-disc pl-4 flex flex-col gap-1.5 print:text-black/80">
                    <li>{t('langList.uz')}</li>
                    <li>{t('langList.ru')}</li>
                    <li>{t('langList.en')}</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-3 border-b border-border-custom pb-2 print:text-black print:border-black/10">
                    {t('interests')}
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {interests.map((interest, idx) => (
                      <span key={idx} className="text-[10px] bg-black/40 border border-border-custom text-secondary px-2 py-0.5 rounded print:border-none print:text-black/80">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
