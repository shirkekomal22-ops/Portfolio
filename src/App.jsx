import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Bot, Check } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GitHubDashboard from './components/GitHubDashboard';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [loadLogs, setLoadLogs] = useState([]);

  // Terminal log loading steps
  const bootSequences = [
    { text: 'Initialising portfolio bundle v3.2.0...', delay: 200 },
    { text: 'Starting asset compilation...', delay: 500 },
    { text: 'Compiling AI assistants & neural assets...', delay: 800 },
    { text: 'Synchronising public Git repository references...', delay: 1100 },
    { text: 'Komal Shirke: portfolio loaded successfully.', delay: 1400 }
  ];

  useEffect(() => {
    // Mouse move tracker for global cursor glow
    const updateMouse = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateMouse);

    // Boot sequences logs timing
    bootSequences.forEach((seq) => {
      setTimeout(() => {
        setLoadLogs((prev) => [...prev, seq.text]);
      }, seq.delay);
    });

    // Hide loader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Dynamic Cursor Glow spotlight */}
      <div
        className="cursor-glow hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(219, 39, 119, 0.05) 0%, rgba(157, 78, 221, 0.02) 45%, transparent 100%)`
        }}
      />

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-bg-dark z-9999 flex flex-col items-center justify-center p-6 text-slate-300 select-none"
          >
            <div className="max-w-md w-full glass-card p-6 rounded-2xl border border-white/5 shadow-2xl relative">
              {/* Spinning status light */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping" />
                <span className="text-[10px] font-mono font-bold text-cyan-glow uppercase tracking-widest">Compiling</span>
              </div>

              {/* Header */}
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                <Terminal className="w-4 h-4 text-purple-glow" />
                <span className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider">System Terminal Boot</span>
              </div>

              {/* Logs output */}
              <div className="font-mono text-[10px] sm:text-xs text-left space-y-2.5 min-h-[140px] leading-relaxed">
                {loadLogs.map((log, index) => (
                  <div key={index} className="flex items-start gap-1.5 text-slate-300">
                    <span className="text-purple-glow font-bold shrink-0">&gt;</span>
                    <span>{log}</span>
                    {index === bootSequences.length - 1 && (
                      <Check className="w-3.5 h-3.5 text-cyan-glow inline shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-6">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.6, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-cyan-glow via-indigo-glow to-purple-glow"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative bg-bg-dark text-slate-200 overflow-x-hidden min-h-screen"
          >
            {/* Mesh background gradients */}
            <div className="fixed inset-0 radial-bg pointer-events-none z-0" />

            {/* Layout Wrapper */}
            <div className="relative z-10 flex flex-col">
              <Header />
              <main className="flex-grow">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <GitHubDashboard />
                <WhyWorkWithMe />
                <Contact />
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
