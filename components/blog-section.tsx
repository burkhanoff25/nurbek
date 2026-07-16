'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight, Tag } from 'lucide-react';
import GlowCard from './glow-card';
import Magnetic from './magnetic';

export default function BlogSection() {
  const t = useTranslations('Blog');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'uz';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Next.js', 'Backend', 'Optimization'];

  const posts = [
    {
      id: "1",
      title: t('posts.1.title'),
      excerpt: t('posts.1.excerpt'),
      category: "Next.js",
      tags: ["Next.js", "Animations"],
      readTime: "5",
      date: "12.07.2026"
    },
    {
      id: "2",
      title: t('posts.2.title'),
      excerpt: t('posts.2.excerpt'),
      category: "Backend",
      tags: ["FastAPI", "PostgreSQL"],
      readTime: "8",
      date: "04.07.2026"
    }
  ];

  // Filter posts based on Search and Selected Category
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="py-24 relative flex items-center justify-center overflow-hidden">
      <div className="w-[92%] max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col text-left">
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

          {/* Search bar and Filters */}
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
              <input
                type="text"
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-card/45 border border-border-custom hover:border-border-hover focus:border-[#7C3AED] focus:outline-none rounded-xl text-white transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-300 cursor-pointer ${
                (category === 'All' && selectedCategory === 'All') || selectedCategory === category
                  ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                  : 'bg-card/40 text-secondary border-border-custom hover:border-border-hover'
              }`}
            >
              {category === 'All' ? t('all') : category}
            </button>
          ))}
        </div>

        {/* Blog Post List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.6 }}
            >
              <GlowCard className="flex flex-col justify-between h-full gap-5 group">
                <div className="flex flex-col gap-3">
                  {/* Category & Date */}
                  <div className="flex items-center justify-between text-xs text-secondary font-mono">
                    <span className="text-[#7C3AED] font-bold uppercase tracking-wider">{post.category}</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#7C3AED] transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-secondary text-sm leading-relaxed font-light line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border-custom pt-4 mt-2">
                  {/* Reading Time */}
                  <div className="flex items-center gap-1.5 text-xs text-secondary font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime} {t('readTime')}</span>
                  </div>

                  <Magnetic>
                    <Link
                      href={`/${currentLocale}/blog/${post.id}`}
                      className="flex items-center gap-1.5 text-xs text-white group-hover:text-[#7C3AED] font-semibold transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Magnetic>
                </div>
              </GlowCard>
            </motion.div>
          ))}

          {filteredPosts.length === 0 && (
            <div className="col-span-2 text-center py-16 border border-dashed border-border-custom rounded-premium bg-card/20">
              <span className="text-sm text-secondary">No articles matching your criteria were found.</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
