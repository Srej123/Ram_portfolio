'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Database, Workflow, Puzzle, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  icon: LucideIcon;
  techStack: string[];
  gradient: string;
  accentGradient: string;
  iconColor: string;
  iconBg: string;
  number: string;
}

const projects: Project[] = [
  {
    title: 'CRM Data Management Platform',
    description:
      'Full-stack CRM web application built with Google AppScript and Supabase (PostgreSQL), featuring BigQuery data pipelines and Looker Studio dashboards for comprehensive business analytics.',
    icon: Database,
    techStack: ['Supabase', 'Google AppScript', 'BigQuery', 'Looker Studio'],
    gradient: 'from-purple-500/15 via-indigo-500/10 to-transparent',
    accentGradient: 'from-purple-500 to-indigo-500',
    iconColor: 'text-purple-400',
    iconBg: 'rgba(168, 85, 247, 0.12)',
    number: '01',
  },
  {
    title: 'n8n Workflow Automation Suite',
    description:
      'Comprehensive automation suite using n8n with REST APIs and webhooks, integrated with Google Workspace for seamless workflow orchestration saving 8+ hours per week.',
    icon: Workflow,
    techStack: ['n8n', 'REST APIs', 'Webhooks', 'Google Workspace'],
    gradient: 'from-indigo-500/15 via-cyan-500/10 to-transparent',
    accentGradient: 'from-indigo-500 to-cyan-500',
    iconColor: 'text-indigo-400',
    iconBg: 'rgba(129, 140, 248, 0.12)',
    number: '02',
  },
  {
    title: 'Custom Chrome Extension',
    description:
      'Purpose-built Chrome extension leveraging JavaScript and Chrome APIs to automate browser-based data collection with REST API integration for streamlined data workflows.',
    icon: Puzzle,
    techStack: ['JavaScript', 'Chrome APIs', 'REST APIs'],
    gradient: 'from-cyan-500/15 via-emerald-500/10 to-transparent',
    accentGradient: 'from-cyan-500 to-emerald-500',
    iconColor: 'text-cyan-400',
    iconBg: 'rgba(6, 182, 212, 0.12)',
    number: '03',
  },
];

function ProjectCard({ project, index, isInView }: { project: Project; index: number; isInView: boolean }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative gradient-border-card-v2 rounded-2xl overflow-hidden hover-lift cursor-default"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Spotlight effect on hover */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.06), transparent 60%)`,
          }}
        />
      )}

      {/* Gradient accent top */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.accentGradient} opacity-40 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative p-7 sm:p-8 h-full flex flex-col">
        {/* Hover gradient bg */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />

        <div className="relative z-10 flex flex-col h-full">
          {/* Top row: number + icon */}
          <div className="flex items-center justify-between mb-6">
            <div className={`p-3 rounded-xl ${project.iconBg} ${project.iconColor} group-hover:scale-110 transition-transform duration-300`}>
              <project.icon size={26} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-5xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-colors duration-500 select-none">
                {project.number}
              </span>
              <ArrowUpRight size={18} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </div>
          </div>

          <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
            {project.title}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs rounded-lg bg-white/[0.04] text-gray-400 border border-white/[0.06] group-hover:border-white/[0.1] group-hover:text-gray-300 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" ref={ref} className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-30" />
      <div className="absolute top-0 left-0 right-0 section-divider" />

      {/* Decorative orbs */}
      <div className="orb orb-cyan w-[400px] h-[400px] -right-40 top-1/3 opacity-20" />
      <div className="orb orb-emerald w-[300px] h-[300px] -left-32 bottom-1/4 opacity-15" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <p className="text-emerald-400/80 text-sm tracking-[0.2em] uppercase mb-3 font-medium">What I&apos;ve built</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Key <span className="gradient-text-cool">Projects</span>
          </h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
