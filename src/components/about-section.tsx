'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Clock, Rocket } from 'lucide-react';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  {
    label: 'Years Experience',
    value: 2,
    suffix: '+',
    icon: TrendingUp,
    gradient: 'from-purple-500 to-indigo-500',
    glowColor: 'rgba(168, 85, 247, 0.2)',
    iconBg: 'rgba(168, 85, 247, 0.1)',
    iconColor: 'text-purple-400',
  },
  {
    label: 'Hours Saved Weekly',
    value: 8,
    suffix: '+',
    icon: Clock,
    gradient: 'from-indigo-500 to-cyan-500',
    glowColor: 'rgba(129, 140, 248, 0.2)',
    iconBg: 'rgba(129, 140, 248, 0.1)',
    iconColor: 'text-indigo-400',
  },
  {
    label: 'Production Apps',
    value: 3,
    suffix: '+',
    icon: Rocket,
    gradient: 'from-cyan-500 to-emerald-500',
    glowColor: 'rgba(6, 182, 212, 0.2)',
    iconBg: 'rgba(6, 182, 212, 0.1)',
    iconColor: 'text-cyan-400',
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-purple-400/80 text-sm tracking-[0.2em] uppercase mb-3 font-medium">Get to know me</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: About text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-gray-300 leading-[1.8] text-base sm:text-lg">
              Results-driven Data Analyst with <span className="text-white font-medium">2 years of hands-on experience</span> building
              production-grade data products, BI dashboards, and automation systems.
              Proficient in designing end-to-end data pipelines using <span className="text-cyan-400">BigQuery</span>, <span className="text-indigo-400">Supabase</span>,
              and <span className="text-purple-400">Looker Studio</span>.
            </p>
            <p className="text-gray-300 leading-[1.8] text-base sm:text-lg">
              Proven ability to independently architect, build, and deploy full-stack data
              applications — including CRM platforms, workflow automations via n8n, and
              custom Chrome extensions — in live business environments.
            </p>

            {/* Highlight tags */}
            <div className="flex flex-wrap gap-3 pt-4">
              {['Data Pipelines', 'BI Dashboards', 'Automation', 'CRM Systems', 'Chrome Extensions'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 text-xs rounded-full bg-white/[0.03] border border-white/[0.06] text-gray-400 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/[0.05] transition-all duration-300 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-5"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.15 }}
                className="group relative glass-card-elevated rounded-2xl p-6 hover-lift cursor-default overflow-hidden"
              >
                {/* Gradient accent on top */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${stat.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ boxShadow: `0 0 40px ${stat.glowColor}, inset 0 0 40px ${stat.glowColor}` }}
                />

                <div className="relative flex items-center gap-5">
                  <div className={`p-3 rounded-xl ${stat.iconBg} ${stat.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
