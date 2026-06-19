'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Database, BarChart3, Cloud, Zap, Globe, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
  gradient: string;
  iconBg: string;
  iconColor: string;
  barColor: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Python', 'SQL', 'JavaScript', 'Google Apps Script'],
    gradient: 'from-purple-500/20 to-indigo-500/10',
    iconBg: 'rgba(168, 85, 247, 0.1)',
    iconColor: 'text-purple-400',
    barColor: 'from-purple-500 to-indigo-500',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['Supabase (PostgreSQL)', 'SQLite', 'Google BigQuery'],
    gradient: 'from-indigo-500/20 to-cyan-500/10',
    iconBg: 'rgba(129, 140, 248, 0.1)',
    iconColor: 'text-indigo-400',
    barColor: 'from-indigo-500 to-cyan-500',
  },
  {
    title: 'BI & Visualization',
    icon: BarChart3,
    skills: ['Looker Studio', 'Power BI', 'Google Sheets', 'Excel'],
    gradient: 'from-cyan-500/20 to-emerald-500/10',
    iconBg: 'rgba(6, 182, 212, 0.1)',
    iconColor: 'text-cyan-400',
    barColor: 'from-cyan-500 to-emerald-500',
  },
  {
    title: 'Cloud & Big Data',
    icon: Cloud,
    skills: ['Google BigQuery', 'Google Cloud Platform (GCP)'],
    gradient: 'from-purple-500/20 to-pink-500/10',
    iconBg: 'rgba(168, 85, 247, 0.1)',
    iconColor: 'text-purple-400',
    barColor: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Automation',
    icon: Zap,
    skills: ['n8n Workflow Automation', 'API Integration', 'Web Scraping'],
    gradient: 'from-indigo-500/20 to-amber-500/10',
    iconBg: 'rgba(129, 140, 248, 0.1)',
    iconColor: 'text-indigo-400',
    barColor: 'from-indigo-500 to-amber-500',
  },
  {
    title: 'Development',
    icon: Globe,
    skills: ['Chrome Extension Dev', 'AppScript Web Apps', 'FastAPI'],
    gradient: 'from-cyan-500/20 to-purple-500/10',
    iconBg: 'rgba(6, 182, 212, 0.1)',
    iconColor: 'text-cyan-400',
    barColor: 'from-cyan-500 to-purple-500',
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'REST APIs', 'Postman', 'VS Code'],
    gradient: 'from-emerald-500/20 to-cyan-500/10',
    iconBg: 'rgba(16, 185, 129, 0.1)',
    iconColor: 'text-emerald-400',
    barColor: 'from-emerald-500 to-cyan-500',
  },
];

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={ref} className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 dot-pattern pointer-events-none opacity-50" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Decorative orbs */}
      <div className="orb orb-purple w-[300px] h-[300px] -right-40 top-20 opacity-30" />
      <div className="orb orb-cyan w-[250px] h-[250px] -left-32 bottom-20 opacity-20" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-cyan-400/80 text-sm tracking-[0.2em] uppercase mb-3 font-medium">What I work with</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Technical <span className="gradient-text-cool">Skills</span>
          </h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative glass-card-elevated rounded-2xl p-6 hover-lift cursor-default overflow-hidden"
            >
              {/* Gradient accent top bar */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${category.barColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl ${category.iconBg} ${category.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.04] text-gray-300 border border-white/[0.06] hover:border-white/[0.15] hover:text-white hover:bg-white/[0.06] transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
