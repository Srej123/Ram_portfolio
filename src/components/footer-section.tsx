'use client';

import { Heart, ArrowUp } from 'lucide-react';

export default function FooterSection() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.04] py-10 px-4 sm:px-6 overflow-hidden">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm flex items-center gap-1.5">
          © {year} Ram Chandra Reddy. Built with <Heart size={12} className="text-purple-400" /> and data.
        </p>
        <div className="flex items-center gap-6">
          <p className="text-gray-600 text-xs tracking-wider">
            Data Analyst · Analytics Engineer · BI Developer
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-gray-500 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/[0.05] transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
