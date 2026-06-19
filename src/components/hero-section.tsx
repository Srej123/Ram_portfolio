'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Mail, Sparkles } from 'lucide-react';
import DataParticles from './data-particles';

const roles = ['Data Analyst', 'Analytics Engineer', 'BI Developer'];

export default function HeroSection() {
  const [displayedText, setDisplayedText] = useState('');
  const stateRef = useRef({ roleIndex: 0, isDeleting: false, mounted: true });

  useEffect(() => {
    stateRef.current.mounted = true;

    const tick = () => {
      if (!stateRef.current.mounted) return;
      const { roleIndex, isDeleting } = stateRef.current;
      const currentRole = roles[roleIndex];

      setDisplayedText((prev) => {
        if (!isDeleting && prev === currentRole) {
          setTimeout(() => {
            stateRef.current.isDeleting = true;
            tick();
          }, 2000);
          return prev;
        }

        if (isDeleting && prev === '') {
          stateRef.current.isDeleting = false;
          stateRef.current.roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 100);
          return prev;
        }

        const speed = isDeleting ? 40 : 80;
        setTimeout(tick, speed);

        return isDeleting
          ? currentRole.substring(0, prev.length - 1)
          : currentRole.substring(0, prev.length + 1);
      });
    };

    const startTimer = setTimeout(tick, 500);

    return () => {
      stateRef.current.mounted = false;
      clearTimeout(startTimer);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-24">
      {/* Animated background */}
      <DataParticles />

      {/* Rich gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none z-[1]" />

      {/* Animated orbs */}
      <div className="orb orb-purple w-[500px] h-[500px] -top-20 -left-40 animate-morph-blob opacity-60" />
      <div className="orb orb-cyan w-[400px] h-[400px] top-1/3 -right-32 animate-morph-blob opacity-50" style={{ animationDelay: '-3s' }} />
      <div className="orb orb-indigo w-[350px] h-[350px] -bottom-20 left-1/3 animate-morph-blob opacity-40" style={{ animationDelay: '-5s' }} />
      <div className="orb orb-emerald w-[300px] h-[300px] top-1/4 left-1/4 animate-morph-blob opacity-30" style={{ animationDelay: '-7s' }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern pointer-events-none z-[1] opacity-50" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none z-[1]" />

      <div className="relative z-10 w-full text-center px-4 sm:px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-gray-300 text-xs sm:text-sm mb-8"
        >
          <Sparkles size={14} className="text-purple-400" />
          <span>Available for opportunities</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg mb-6 tracking-[0.2em] uppercase font-light"
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name - dramatic */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold mb-8 tracking-tight text-center leading-[1.1]"
        >
          <span className="gradient-text">Ram Chandra Reddy</span>
        </motion.h1>

        {/* Typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-xl sm:text-2xl md:text-4xl text-gray-300 mb-8 h-12 sm:h-14 font-light"
        >
          <span className="typing-cursor">{displayedText}</span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Building production-grade data products, BI dashboards,
          and automation systems that drive real business impact.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="btn-gradient px-8 py-3.5 flex items-center gap-2 text-base"
          >
            <span>View My Work</span>
            <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="btn-glass-outline px-8 py-3.5 flex items-center gap-2 text-base"
          >
            <Mail size={18} />
            <span>Get In Touch</span>
          </a>
        </motion.div>

        {/* Tech stack pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-2"
        >
          {['BigQuery', 'Supabase', 'Looker Studio', 'n8n', 'Python', 'SQL'].map((tech, i) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-full bg-white/[0.03] border border-white/[0.06] text-gray-500 hover:text-gray-300 hover:border-white/[0.12] transition-all duration-300 cursor-default"
              style={{ animationDelay: `${1.3 + i * 0.1}s` }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-gray-500 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/[0.15] flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-purple-400"
          />
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none z-[2]" />
    </section>
  );
}
