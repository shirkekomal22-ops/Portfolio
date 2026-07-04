import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 border-t border-white/5 bg-bg-dark/80 backdrop-blur-md relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left side info */}
        <div className="text-center md:text-left">
          <span className="text-xs font-mono text-slate-500 block">
            &copy; {new Date().getFullYear()} Komal Shirke. All rights reserved.
          </span>
          <span className="text-xs text-slate-400 font-semibold mt-1.5 flex items-center justify-center md:justify-start gap-1">
            Designed & Developed with <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" /> by Komal Shirke
          </span>
        </div>

        {/* Scroll to Top */}
        <button
          onClick={handleScrollTop}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-cyan-glow/40 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-glow transition-all active:scale-95 group"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
