'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ExternalLink } from 'lucide-react';

const experiences = [
  {
    role: 'Data Analyst & Automation Engineer',
    company: 'Dhanraj Jain Jewellers Pvt Ltd',
    location: 'Hyderabad',
    period: 'Sep 2023 – Present',
    color: 'from-purple-500 via-indigo-500 to-cyan-500',
    dotColor: 'border-indigo-400',
    achievements: [
      'Built and maintained Looker Studio dashboards tracking sales performance, inventory movement, and revenue metrics',
      'Designed and deployed n8n automation workflows saving 8+ hours per week',
      'Developed a full-stack CRM web application using Google AppScript + Supabase (PostgreSQL)',
      'Engineered BigQuery data pipelines to sanitize, transform, and process large datasets',
      'Built a custom Chrome Extension to automate browser-based data collection',
      'Owned end-to-end data architecture: ingestion → transformation → visualization',
    ],
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" ref={ref} className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Decorative orbs */}
      <div className="orb orb-indigo w-[350px] h-[350px] -left-40 top-1/4 opacity-25" />
      <div className="orb orb-purple w-[300px] h-[300px] -right-32 bottom-1/4 opacity-20" />

      <div className="max-w-4xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-indigo-400/80 text-sm tracking-[0.2em] uppercase mb-3 font-medium">Where I&apos;ve worked</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Work <span className="gradient-text-warm">Experience</span>
          </h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
            className="absolute left-4 sm:left-8 top-0 w-[2px] bg-gradient-to-b from-purple-500 via-indigo-500 to-cyan-500/30"
          />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-14 sm:pl-24 pb-12"
            >
              {/* Timeline dot */}
              <div className="absolute left-1.5 sm:left-5.5 top-2 w-5 h-5 rounded-full bg-background border-2 border-indigo-400 animate-timeline-glow z-10">
                <div className="absolute inset-1 rounded-full bg-indigo-400/50" />
              </div>

              {/* Card */}
              <div className="glass-card-premium rounded-2xl p-6 sm:p-8 group hover-lift">
                {/* Gradient top bar */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${exp.color} opacity-60 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl`} />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                        <Briefcase size={18} />
                      </div>
                      {exp.role}
                    </h3>
                    <p className="text-indigo-400 font-medium mt-2 flex items-center gap-1.5">
                      <ExternalLink size={14} />
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1.5 text-sm">
                    <span className="flex items-center gap-1.5 text-gray-400 bg-white/[0.03] px-3 py-1 rounded-full border border-white/[0.06]">
                      <Calendar size={13} className="text-indigo-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <MapPin size={13} className="text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                      className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 flex-shrink-0" />
                      {achievement}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
