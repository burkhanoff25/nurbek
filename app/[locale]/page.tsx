'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from '@/components/loader';
import Navbar from '@/components/navbar';
import Socials from '@/components/socials';
import Hero from '@/components/hero';
import About from '@/components/about';
import Skills from '@/components/skills';
import Experience from '@/components/experience';
import Projects from '@/components/projects';
import Services from '@/components/services';
import Testimonials from '@/components/testimonials';
import BlogSection from '@/components/blog-section';
import GitHubSection from '@/components/github-section';
import ContactForm from '@/components/contact-form';
import Footer from '@/components/footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Animated Screen Entrance Loader */}
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col w-full relative min-h-screen"
        >
          {/* Global Sticky Header & Floating Socials */}
          <Navbar />
          <Socials />
          
          <main className="w-full flex-grow relative z-10 flex flex-col">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Services />
            <Testimonials />
            <BlogSection />
            <GitHubSection />
            <ContactForm />
          </main>

          {/* Minimal Footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}
