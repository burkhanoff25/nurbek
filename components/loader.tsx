'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1200; // fast premium loading duration
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          onComplete();
        }, 200);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center"
      exit={{
        opacity: 0,
        filter: 'blur(20px)',
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      <div className="relative flex flex-col items-center gap-6">
        {/* Animated letter N path logo container */}
        <div className="w-24 h-24 relative flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 rounded-full border border-dashed border-[#7C3AED]/30 animate-spin-slow"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.12 }}
            transition={{ duration: 1.0 }}
            className="absolute inset-0 rounded-full bg-[#7C3AED] blur-xl"
          />

          <svg className="w-10 h-10 text-white relative z-10" viewBox="0 0 50 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path
              d="M12 48V12L38 48V12"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        </div>

        {/* Identity tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.35em] font-semibold text-secondary"
        >
          Nurbek Burkhanoff
        </motion.div>

        {/* Custom progress loading bar */}
        <div className="w-40 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#7C3AED]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Counter */}
        <div className="text-[10px] font-mono text-secondary">
          {progress}%
        </div>
      </div>
    </motion.div>
  );
}
