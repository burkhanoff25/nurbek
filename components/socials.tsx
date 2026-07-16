'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaTelegram, FaDiscord } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import Magnetic from './magnetic';

export default function Socials() {
  const socials = [
    { icon: <FaGithub className="w-4.5 h-4.5" />, href: "https://github.com/burkhanoff25", label: "GitHub" },
    { icon: <FaTelegram className="w-4.5 h-4.5" />, href: "https://t.me/burkhanoff_real", label: "Telegram" },
    { icon: <FiMail className="w-4.5 h-4.5" />, href: "mailto:nburkhanoff1@gmail.com", label: "Email" },
    { icon: <FaDiscord className="w-4.5 h-4.5" />, href: "https://discord.com", label: "Discord" }
  ];

  return (
    <div className="fixed bottom-10 left-8 z-40 hidden xl:flex flex-col items-center gap-5">
      {socials.map((social, idx) => (
        <Magnetic key={idx}>
          <motion.a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.6, ease: 'easeOut' }}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-border-custom bg-card/45 text-secondary hover:text-white hover:border-[#7C3AED] hover:shadow-[0_0_15px_rgba(124,58,237,0.35)] transition-all duration-300 backdrop-blur-md"
            aria-label={social.label}
          >
            {social.icon}
          </motion.a>
        </Magnetic>
      ))}
      {/* Connecting vertical axis line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: 80 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-[1px] bg-border-custom"
      />
    </div>
  );
}
