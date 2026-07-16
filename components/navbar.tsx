'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Globe, ArrowUpRight, Menu, X } from 'lucide-react';
import Magnetic from './magnetic';

export default function Navbar() {
  const t = useTranslations('Navbar');
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Check current locale
  const currentLocale = pathname.split('/')[1] || 'uz';

  const switchLocale = (locale: string) => {
    const segments = pathname.split('/');
    segments[1] = locale;
    const newPath = segments.join('/');
    
    // Set cookie for middleware persistence
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    
    router.push(newPath);
    router.refresh();
  };

  // Nav Links configuration
  const navLinks = [
    { id: 'home', label: t('home') },
    { id: 'about', label: t('about') },
    { id: 'skills', label: t('skills') },
    { id: 'experience', label: t('experience') },
    { id: 'projects', label: t('projects') },
    { id: 'contact', label: t('contact') }
  ];

  // Monitor Scroll for Active Section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Scroll indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#7C3AED] origin-[0%] z-[999]"
        style={{ scaleX }}
      />

      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 glass-nav rounded-[24px] px-6 py-3 transition-all duration-300 border border-border-custom shadow-2xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="cursor-pointer" onClick={() => scrollTo('home')}>
            <span className="text-xl font-bold tracking-wider text-white">NURBEK</span>
            <span className="text-[#7C3AED] font-bold">.</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-3 py-1.5 text-sm font-medium transition-colors duration-300 cursor-pointer ${
                  activeSection === link.id ? 'text-white' : 'text-secondary hover:text-white'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="active-nav-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#7C3AED]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Language Switcher & Resume button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Lang Dropdown */}
            <div className="flex items-center gap-1.5 rounded-full border border-border-custom bg-black/40 px-3 py-1 text-xs">
              <Globe className="w-3.5 h-3.5 text-secondary" />
              <button
                onClick={() => switchLocale('uz')}
                className={`font-semibold transition-colors ${currentLocale === 'uz' ? 'text-[#7C3AED]' : 'text-secondary hover:text-white'}`}
              >
                UZ
              </button>
              <span className="text-border-custom">|</span>
              <button
                onClick={() => switchLocale('ru')}
                className={`font-semibold transition-colors ${currentLocale === 'ru' ? 'text-[#7C3AED]' : 'text-secondary hover:text-white'}`}
              >
                RU
              </button>
            </div>

            {/* Resume button */}
            <Magnetic>
              <Link
                href={`/${currentLocale}/cv`}
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-[#7C3AED] hover:text-white transition-all duration-300 px-5 py-2.5 rounded-full"
              >
                {t('resume')}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnetic>
          </div>

          {/* Mobile menu controls */}
          <div className="md:hidden flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-border-custom bg-black/40 px-2 py-1 text-xs">
              <button
                onClick={() => switchLocale('uz')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${currentLocale === 'uz' ? 'text-white bg-[#7C3AED]' : 'text-secondary'}`}
              >
                UZ
              </button>
              <button
                onClick={() => switchLocale('ru')}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${currentLocale === 'ru' ? 'text-white bg-[#7C3AED]' : 'text-secondary'}`}
              >
                RU
              </button>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-[#7C3AED] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 pt-4 border-t border-border-custom flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`w-full text-left py-2 text-sm font-medium transition-colors ${
                  activeSection === link.id ? 'text-[#7C3AED]' : 'text-secondary hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              href={`/${currentLocale}/cv`}
              className="mt-2 w-full text-center flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-[#7C3AED] hover:text-white transition-all duration-300 py-3 rounded-xl"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('resume')}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        )}
      </nav>
    </>
  );
}
