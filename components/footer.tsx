'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Heart } from 'lucide-react';
import Magnetic from './magnetic';

export default function Footer() {
  const t = useTranslations('Footer');

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border-custom bg-black/40 py-12 relative overflow-hidden flex items-center justify-center">
      <div className="w-[92%] max-w-7xl relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo */}
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => scrollTo('home')}>
          <span className="text-sm font-bold tracking-widest text-white uppercase">Nurbek Burkhanoff</span>
          <span className="text-[#7C3AED] font-bold text-sm">.</span>
        </div>

        {/* Made with details */}
        <div className="flex items-center gap-1.5 text-xs text-secondary font-light">
          <span>&copy; {new Date().getFullYear()} Nurbek. {t('copyright')}</span>
          <span className="text-neutral-700">|</span>
          <span className="flex items-center gap-1">
            {t('madeWith')} <Heart className="w-3 h-3 text-[#7C3AED] fill-[#7C3AED] animate-pulse" />
          </span>
        </div>

      </div>
    </footer>
  );
}
