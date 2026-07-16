'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Send } from 'lucide-react';
import Magnetic from './magnetic';

export default function Hero() {
  const t = useTranslations('Hero');
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'uz';
  const [roleIndex, setRoleIndex] = useState(0);
  
  // Dynamic subroles list parsed from next-intl (default: ["Premium UI Engineer", "Backend architect", "AI enthusiast"])
  const roles = [
    t('role'),
    'Premium UI Engineer',
    'Backend Architect',
    'AI Enthusiast'
  ];

  // Rotate roles index every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [roles.length]);

  // Card Mouse Parallax
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Set rotation degrees (max 10deg)
    setRotateX(-mouseY / (height / 20));
    setRotateY(mouseX / (width / 20));
    
    // Set coordinates for inner lighting glow
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Dynamic Grid Background specific to Hero */}
      <div className="absolute inset-0 bg-[#050505] z-0">
        <div className="grid-bg opacity-40" />
      </div>

      <div className="w-[92%] max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Typography & Details */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] font-semibold text-[#7C3AED] mb-4"
          >
            {t('greeting')}
          </motion.div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white uppercase leading-none mb-6">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="block"
            >
              Nurbek
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-secondary to-neutral-500"
            >
              Burkhanoff
            </motion.span>
          </h1>

          {/* Animating Rotating Role Carousel */}
          <div className="h-10 sm:h-12 overflow-hidden mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(5px)' }}
                transition={{ duration: 0.4 }}
                className="text-xl sm:text-2xl font-semibold text-secondary tracking-wide"
              >
                {roles[roleIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-secondary text-base sm:text-lg max-w-xl mb-10 leading-relaxed font-light"
          >
            {t('description')}
          </motion.p>

          {/* Interactive CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <button
                onClick={() => scrollTo('projects')}
                className="group flex items-center gap-2 bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-all duration-300 px-6 py-3.5 rounded-full font-semibold text-sm shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.45)] cursor-pointer"
              >
                {t('viewProjects')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>

            <Magnetic>
              <Link
                href={`/${currentLocale}/cv`}
                className="flex items-center gap-2 border border-border-custom bg-card/45 hover:bg-card/90 transition-all duration-300 px-6 py-3.5 rounded-full font-semibold text-sm hover:border-border-hover text-white"
              >
                {t('downloadCV')}
                <Download className="w-4 h-4 text-secondary" />
              </Link>
            </Magnetic>

            <Magnetic>
              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 border border-dashed border-border-custom hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all duration-300 px-6 py-3.5 rounded-full font-semibold text-sm text-secondary cursor-pointer"
              >
                {t('contactMe')}
                <Send className="w-3.5 h-3.5" />
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Side: Portrait with Parallax, Border Glow & Floating Lights */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 0.8 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transformStyle: 'preserve-3d',
            }}
            className="w-full max-w-[420px] aspect-[4/5] relative rounded-premium border border-border-custom bg-card/30 p-4 transition-all duration-200 ease-out cursor-pointer hover:border-border-hover"
          >
            {/* Glowing spot inside container */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(124, 58, 237, 0.12), transparent 85%)`,
              }}
            />

            {/* Glowing borders */}
            <div
              className="pointer-events-none absolute -inset-[1px] rounded-premium transition-opacity duration-300"
              style={{
                background: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(124, 58, 237, 0.4), transparent 70%)`,
                padding: '1px',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />

            {/* Image Wrapper */}
            <div className="w-full h-full relative overflow-hidden rounded-[22px] bg-[#050505]">
              <Image
                src="/portrait-real.jpg"
                alt="Nurbek Burkhanoff"
                fill
                priority
                className="object-cover scale-102 hover:scale-105 transition-transform duration-700 brightness-95 contrast-102"
              />

              {/* Floating ambient shadows */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Elements (Chips) with translate-z for 3D parallax feel */}
            <motion.div
              style={{ transform: 'translateZ(30px)' }}
              className="absolute top-8 -left-6 bg-card/80 border border-border-custom backdrop-blur-md px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-2xl"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Next.js 15
            </motion.div>

            <motion.div
              style={{ transform: 'translateZ(45px)' }}
              className="absolute bottom-16 -right-6 bg-card/80 border border-border-custom backdrop-blur-md px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-2xl"
            >
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
              FastAPI
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
