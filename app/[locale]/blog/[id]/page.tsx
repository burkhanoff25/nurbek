'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';
import GlowCard from '@/components/glow-card';
import Magnetic from '@/components/magnetic';

// Custom Markdown compiler component
function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split('\n');
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const elements: React.ReactNode[] = [];

  lines.forEach((line, idx) => {
    // Code blocks toggles
    if (line.trim().startsWith('```')) {
      if (inCodeBlock) {
        inCodeBlock = false;
        const code = codeLines.join('\n');
        codeLines = [];
        elements.push(
          <pre key={`code-${idx}`} className="bg-black/45 border border-border-custom p-4 rounded-xl font-mono text-xs text-white overflow-x-auto my-3">
            <code>{code}</code>
          </pre>
        );
      } else {
        inCodeBlock = true;
      }
      return;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      return;
    }

    // Headers
    if (line.startsWith('# ')) {
      elements.push(<h1 key={`h1-${idx}`} className="text-2xl sm:text-3xl font-extrabold text-white mt-8 mb-3 tracking-tight border-b border-border-custom pb-2">{line.slice(2)}</h1>);
      return;
    }
    if (line.startsWith('## ')) {
      elements.push(<h2 key={`h2-${idx}`} className="text-xl sm:text-2xl font-bold text-white mt-6 mb-3 tracking-tight">{line.slice(3)}</h2>);
      return;
    }
    if (line.startsWith('### ')) {
      elements.push(<h3 key={`h3-${idx}`} className="text-lg sm:text-xl font-semibold text-white mt-4 mb-2 tracking-tight">{line.slice(4)}</h3>);
      return;
    }

    // List items
    if (line.trim().startsWith('- ')) {
      elements.push(
        <div key={`li-${idx}`} className="flex gap-2.5 items-start pl-4 text-sm sm:text-base text-secondary font-light my-1 leading-relaxed">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-2 flex-shrink-0" />
          <span>{line.trim().slice(2)}</span>
        </div>
      );
      return;
    }

    // Blockquotes
    if (line.startsWith('> ')) {
      elements.push(
        <blockquote key={`q-${idx}`} className="border-l-2 border-[#7C3AED] pl-4 italic text-neutral-400 bg-card/25 py-2.5 my-3 rounded-r-md">
          {line.slice(2)}
        </blockquote>
      );
      return;
    }

    // Empty space
    if (line.trim() === '') {
      elements.push(<div key={`sp-${idx}`} className="h-3" />);
      return;
    }

    // Standard text paragraph
    elements.push(
      <p key={`p-${idx}`} className="text-sm sm:text-base text-secondary font-light leading-relaxed my-1">
        {line}
      </p>
    );
  });

  return <div className="flex flex-col">{elements}</div>;
}

export default function BlogDetails({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = use(params);
  const t = useTranslations('Blog');

  // Verify that the ID is valid
  if (!['1', '2'].includes(id)) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center text-secondary">
        Invalid Blog Post ID.
      </div>
    );
  }

  const postMeta: Record<string, { date: string; readTime: string; category: string }> = {
    "1": { date: "12.07.2026", readTime: "5", category: "Next.js" },
    "2": { date: "04.07.2026", readTime: "8", category: "Backend" }
  };

  const meta = postMeta[id];

  const title = t(`posts.${id}.title`);
  const excerpt = t(`posts.${id}.excerpt`);
  const content = t(`posts.${id}.content`);

  return (
    <div className="min-h-screen bg-[#050505] py-28 relative flex items-center justify-center overflow-hidden">
      
      {/* Glow backgrounds */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="grid-bg opacity-30" />
        <div className="glow-spot w-[600px] h-[600px] top-[10%] left-[-10%] bg-[#7C3AED]/10" />
      </div>

      <div className="w-[92%] max-w-3xl relative z-10">
        
        {/* Back Link */}
        <div className="mb-10">
          <Magnetic>
            <Link
              href={`/${locale}#blog`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-secondary hover:text-white uppercase tracking-widest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('title')}</span>
            </Link>
          </Magnetic>
        </div>

        {/* Article Container */}
        <article className="flex flex-col gap-8">
          {/* Meta header */}
          <div className="flex flex-col gap-4 border-b border-border-custom pb-8 text-left">
            <span className="text-xs font-bold text-[#7C3AED] uppercase tracking-widest">{meta.category}</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {title}
            </h1>
            <p className="text-secondary text-sm sm:text-base font-light italic leading-relaxed">
              {excerpt}
            </p>

            {/* Author/time specs */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-secondary pt-2">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#7C3AED]" />
                Nurbek Burkhanoff
              </span>
              <span className="text-border-custom">|</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {meta.date}
              </span>
              <span className="text-border-custom">|</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {meta.readTime} min read
              </span>
            </div>
          </div>

          {/* Dynamic Content */}
          <GlowCard className="p-6 sm:p-10">
            <MarkdownRenderer content={content} />
          </GlowCard>
        </article>

      </div>
    </div>
  );
}
