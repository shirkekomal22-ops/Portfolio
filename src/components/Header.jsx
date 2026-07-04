import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Terminal } from 'lucide-react';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'GitHub', id: 'github' },
  { name: 'Why Me', id: 'why-me' },
  { name: 'Contact', id: 'contact' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state for header background glow
      setScrolled(window.scrollY > 20);

      // Scroll Progress Bar calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // Scrollspy active section checking
      const currentScroll = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (currentScroll >= offsetTop && currentScroll < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 bg-[#0d0412]/50 backdrop-blur-md border-b border-[#ff2e93]/15 shadow-lg'
            : 'py-6 bg-transparent'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#ff2e93] via-[#b5179e] to-[#7209b7] transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => scrollTo('home')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ff2e93] via-[#b5179e] to-[#7209b7] p-[1px] flex items-center justify-center shadow-[0_0_15px_rgba(255,46,147,0.3)]">
              <div className="w-full h-full rounded-[11px] bg-bg-dark flex items-center justify-center">
                <Terminal className="w-4 h-4 text-[#ff2e93] group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <span className="font-display font-bold text-lg tracking-wider text-white">
              KOMAL<span className="text-[#ff2e93]">.</span>SHIRKE
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-black/40 p-1 rounded-full border border-white/5 backdrop-blur-md shadow-[0_0_15px_rgba(255,46,147,0.05)]">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-2 rounded-full font-sans text-xs font-medium tracking-wide transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-[#ff2e93]/12 rounded-full border border-[#ff2e93]/50 shadow-[0_0_10px_rgba(255,46,147,0.25)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.name}
              </button>
            ))}
          </nav>

          {/* Action Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden md:block"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="relative inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide text-white overflow-hidden group bg-black/40 border border-[#ff2e93]/40 hover:border-[#ff2e93]/80 hover:shadow-[0_0_15px_rgba(255,46,147,0.3)] transition-all duration-300"
            >
              <span className="relative z-10">Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-[#ff2e93]" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff2e93]/10 via-[#b5179e]/10 to-[#7209b7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 right-0 z-40 bg-bg-dark/95 backdrop-blur-xl border-b border-white/5 py-6 px-6 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-white/10 text-white font-semibold'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-cyan-glow/20 via-blue-glow/20 to-purple-glow/20 border border-cyan-glow/30 text-xs font-semibold text-white tracking-wider flex items-center justify-center gap-2"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
