'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { GitBranch, Star, Code, GitFork, BookOpen } from 'lucide-react';
import GlowCard from './glow-card';

interface Repo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  url: string;
}

export default function GitHubSection() {
  const t = useTranslations('GitHub');
  const [stats, setStats] = useState({ repos: 82, stars: 124, commits: 1480 });
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  // Contribution graph data (grid representation: 24 weeks * 7 days)
  const generateContributions = () => {
    const data = [];
    // Colors reflecting theme: transparent/card -> purple
    const levels = [
      'bg-neutral-900', // level 0
      'bg-purple-950/40', // level 1
      'bg-purple-800/50', // level 2
      'bg-purple-600/70', // level 3
      'bg-[#7C3AED]' // level 4
    ];

    for (let i = 0; i < 168; i++) {
      const levelIdx = Math.floor(Math.random() * 5);
      data.push({
        level: levels[levelIdx],
        commits: levelIdx === 0 ? 0 : Math.floor(Math.random() * 8) + 1
      });
    }
    return data;
  };

  const contributionGraph = generateContributions();

  useEffect(() => {
    // Attempt to fetch actual repositories from github (fallback to mocks if fail)
    const fetchGitHubData = async () => {
      try {
        const response = await fetch('https://api.github.com/users/burkhanoff25/repos?sort=updated&per_page=3');
        if (response.ok) {
          const data = await response.json();
          // Map response
          const mapped: Repo[] = data.map((item: any) => ({
            name: item.name,
            description: item.description || "Premium open source project repository.",
            stars: item.stargazers_count,
            forks: item.forks_count,
            language: item.language || "TypeScript",
            url: item.html_url
          }));
          setRepos(mapped);
          
          // Count total stars
          const totalStars = data.reduce((acc: number, cur: any) => acc + cur.stargazers_count, 0);
          setStats(prev => ({ ...prev, stars: Math.max(totalStars, 124) }));
        } else {
          throw new Error("API rate limited");
        }
      } catch (err) {
        // Mock fallback data representing high-quality cards
        setRepos([
          {
            name: "aura-luxury-dashboard",
            description: "High-end React/Next.js dashboard utilizing WebSockets and advanced canvas charts.",
            stars: 42,
            forks: 8,
            language: "TypeScript",
            url: "https://github.com"
          },
          {
            name: "neural-scribe-ai",
            description: "FastAPI and OpenAI content drafting tools with streaming server response mechanisms.",
            stars: 38,
            forks: 5,
            language: "Python",
            url: "https://github.com"
          },
          {
            name: "stripe-digital-store",
            description: "Minimalist digital e-commerce checkouts template optimized for edge function caching.",
            stars: 29,
            forks: 3,
            language: "TypeScript",
            url: "https://github.com"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <section id="github" className="py-24 relative flex items-center justify-center overflow-hidden">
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

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left panel: Stats & Contribution Widget */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-3 gap-4">
              <GlowCard className="flex flex-col gap-1.5 p-4 text-center items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#7C3AED] mb-1" />
                <span className="text-2xl font-bold font-mono text-white">{stats.repos}</span>
                <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold">{t('repos')}</span>
              </GlowCard>

              <GlowCard className="flex flex-col gap-1.5 p-4 text-center items-center justify-center">
                <Star className="w-5 h-5 text-[#7C3AED] mb-1" />
                <span className="text-2xl font-bold font-mono text-white">{stats.stars}</span>
                <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold">{t('stars')}</span>
              </GlowCard>

              <GlowCard className="flex flex-col gap-1.5 p-4 text-center items-center justify-center">
                <GitBranch className="w-5 h-5 text-[#7C3AED] mb-1" />
                <span className="text-2xl font-bold font-mono text-white">{stats.commits}</span>
                <span className="text-[10px] text-secondary uppercase tracking-wider font-semibold">{t('commits')}</span>
              </GlowCard>
            </div>

            {/* Contributions Chart */}
            <GlowCard className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border-custom pb-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                  {t('contributions')}
                </h3>
                <span className="text-[10px] font-mono text-secondary">Past 6 months</span>
              </div>

              {/* Grid map */}
              <div className="flex flex-col gap-2 overflow-x-auto py-2">
                <div className="grid grid-flow-col grid-rows-7 gap-[3px] min-w-[340px]">
                  {contributionGraph.map((day, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-[10px] h-[10px] rounded-[2px] transition-colors duration-300 hover:scale-125 ${day.level}`}
                      title={`${day.commits} contributions`}
                    />
                  ))}
                </div>
                
                {/* Graph key indicators */}
                <div className="flex items-center gap-1.5 justify-end text-[9px] font-mono text-secondary mt-1">
                  <span>Less</span>
                  <div className="w-[8px] h-[8px] rounded-[1px] bg-neutral-900" />
                  <div className="w-[8px] h-[8px] rounded-[1px] bg-purple-950/40" />
                  <div className="w-[8px] h-[8px] rounded-[1px] bg-purple-800/50" />
                  <div className="w-[8px] h-[8px] rounded-[1px] bg-purple-600/70" />
                  <div className="w-[8px] h-[8px] rounded-[1px] bg-[#7C3AED]" />
                  <span>More</span>
                </div>
              </div>
            </GlowCard>
          </div>

          {/* Right panel: Pinned Repositories List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-1 px-1">
              {t('pinned')}
            </h3>

            {repos.map((repo, rIdx) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * rIdx, duration: 0.5 }}
                className="block"
              >
                <GlowCard className="p-5 flex flex-col gap-3 group hover:border-[#7C3AED]/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white font-mono group-hover:text-[#7C3AED] transition-colors duration-300">
                      {repo.name}
                    </h4>
                    <span className="flex items-center gap-1 text-[10px] text-secondary font-mono">
                      <Code className="w-3 h-3 text-[#7C3AED]" />
                      {repo.language}
                    </span>
                  </div>

                  <p className="text-secondary text-xs font-light leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>

                  <div className="flex items-center gap-4 text-[10px] font-mono text-secondary mt-1.5">
                    <span className="flex items-center gap-1 hover:text-white transition-colors">
                      <Star className="w-3.5 h-3.5" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1 hover:text-white transition-colors">
                      <GitFork className="w-3.5 h-3.5" />
                      {repo.forks}
                    </span>
                  </div>
                </GlowCard>
              </motion.a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
