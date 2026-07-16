'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { FaTelegramPlane, FaGithub, FaDiscord } from 'react-icons/fa';
import { FiMail, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import GlowCard from './glow-card';
import Magnetic from './magnetic';

// Define message Zod validation schema
const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" })
});

type FormError = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export default function ContactForm() {
  const t = useTranslations('Contact');
  
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormError>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof FormError]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});

    try {
      // Validate schema
      contactSchema.parse(formData);
      
      // Simulate API submit latency
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setStatus('success');
      setToastMessage(t('form.success'));
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Hide Toast after 4s
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      if (err instanceof z.ZodError) {
        const formErrors: FormError = {};
        err.issues.forEach(issue => {
          const path = issue.path[0] as keyof FormError;
          formErrors[path] = issue.message;
        });
        setErrors(formErrors);
        setStatus('idle');
      } else {
        setStatus('error');
        setToastMessage(t('form.error'));
        setTimeout(() => setStatus('idle'), 4000);
      }
    }
  };

  const socials = [
    { icon: <FaTelegramPlane className="w-5 h-5" />, href: "https://t.me/burkhanoff_real", name: "Telegram" },
    { icon: <FiMail className="w-5 h-5" />, href: "mailto:nburkhanoff1@gmail.com", name: "Email" },
    { icon: <FaGithub className="w-5 h-5" />, href: "https://github.com/burkhanoff25", name: "GitHub" },
    { icon: <FaDiscord className="w-5 h-5" />, href: "https://discord.com", name: "Discord" }
  ];

  return (
    <section id="contact" className="py-24 relative flex items-center justify-center overflow-hidden">
      <div className="w-[92%] max-w-7xl relative z-10">
        
        {/* Toast Alert Popups */}
        <AnimatePresence>
          {(status === 'success' || status === 'error') && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl border backdrop-blur-md ${
                status === 'success'
                  ? 'bg-emerald-950/80 border-emerald-500/30 text-emerald-400'
                  : 'bg-rose-950/80 border-rose-500/30 text-rose-400'
              }`}
            >
              {status === 'success' ? <FiCheckCircle className="w-5 h-5" /> : <FiAlertCircle className="w-5 h-5" />}
              <span className="text-xs font-semibold">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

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

        {/* Contact Info and Form structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Info Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <GlowCard className="h-full flex flex-col justify-between p-8 gap-8">
              <div className="flex flex-col gap-4">
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Coordinates</h3>
                <p className="text-secondary text-sm font-light leading-relaxed">
                  {t('description')}
                </p>
              </div>

              {/* Social List */}
              <div className="flex flex-col gap-4 mt-6">
                {socials.map((social, idx) => (
                  <Magnetic key={idx}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 group cursor-pointer w-fit py-1.5"
                    >
                      <div className="w-10 h-10 rounded-full border border-border-custom bg-black/40 text-secondary flex items-center justify-center group-hover:border-[#7C3AED] group-hover:text-white transition-all duration-300">
                        {social.icon}
                      </div>
                      <span className="text-xs font-semibold text-secondary group-hover:text-white uppercase tracking-widest transition-colors duration-300">
                        {social.name}
                      </span>
                    </a>
                  </Magnetic>
                ))}
              </div>
            </GlowCard>
          </div>

          {/* Right panel: Contact Form */}
          <div className="lg:col-span-7">
            <GlowCard className="p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Inputs name + email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                      {t('form.name')}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                      className="w-full bg-black/35 border border-border-custom hover:border-border-hover focus:border-[#7C3AED] focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-all duration-300"
                    />
                    {errors.name && <span className="text-[10px] text-rose-500 font-semibold">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                      {t('form.email')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                      className="w-full bg-black/35 border border-border-custom hover:border-border-hover focus:border-[#7C3AED] focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-all duration-300"
                    />
                    {errors.email && <span className="text-[10px] text-rose-500 font-semibold">{errors.email}</span>}
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                    {t('form.subject')}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full bg-black/35 border border-border-custom hover:border-border-hover focus:border-[#7C3AED] focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-all duration-300"
                  />
                  {errors.subject && <span className="text-[10px] text-rose-500 font-semibold">{errors.subject}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-wider text-secondary">
                    {t('form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full bg-black/35 border border-border-custom hover:border-border-hover focus:border-[#7C3AED] focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-all duration-300 resize-none"
                  />
                  {errors.message && <span className="text-[10px] text-rose-500 font-semibold">{errors.message}</span>}
                </div>

                {/* Send Button */}
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group self-start flex items-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] disabled:bg-[#7C3AED]/50 text-white font-semibold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.25)] cursor-pointer"
                  >
                    <span>{status === 'sending' ? t('form.sending') : t('form.submit')}</span>
                    <FiSend className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </Magnetic>

              </form>
            </GlowCard>
          </div>

        </div>

      </div>
    </section>
  );
}
