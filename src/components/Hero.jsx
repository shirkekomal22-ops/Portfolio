import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, FileText, Bot, Sparkles, Code, Cpu, Laptop } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiReact, SiPython } from 'react-icons/si';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const floatingIconVariants = (duration, delay, startY) => ({
    animate: {
      y: [startY - 6, startY + 6, startY - 6],
      x: [-3, 3, -3],
      rotate: delay > 1 ? [12, 8, 12] : [-8, -12, -8],
      transition: {
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      },
    },
  });

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden radial-bg"
    >
      {/* Background grid overlay */}
      <div className="absolute inset-0 bg-grid-lines pointer-events-none opacity-20 z-0" />

      {/* SVG Neon Pink Ribbon Curves Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
        <svg className="w-full h-full opacity-70" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="neon-ribbon-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="10" result="blur1" />
              <feGaussianBlur stdDeviation="30" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          {/* Left flowing neon ribbon */}
          <path
            d="M -100,900 C 180,820 80,480 180,250 C 230,135 120,40 -50,-10"
            stroke="#ff2e93"
            strokeWidth="3"
            filter="url(#neon-ribbon-glow)"
            opacity="0.8"
          />

          {/* Right flowing neon ribbon */}
          <path
            d="M 1540,900 C 1260,820 1360,480 1260,250 C 1210,135 1320,40 1490,-10"
            stroke="#ff2e93"
            strokeWidth="3"
            filter="url(#neon-ribbon-glow)"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Glowing background spotlights */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-[#ff2e93]/5 blur-[90px] animate-pulse-glow" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#7209b7]/5 blur-[100px] animate-pulse-glow" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#ff2e93]/40"
            style={{
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              opacity: Math.random() * 0.4 + 0.1,
              animation: `float ${Math.random() * 6 + 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center gap-6"
        >
          {/* Neon Internship Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 border border-[#ff2e93]/40 backdrop-blur-md text-xs font-semibold text-[#ff2e93] tracking-wider shadow-[0_0_15px_rgba(255,46,147,0.25)]"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>OPEN FOR SWE INTERNSHIPS</span>
          </motion.div>

          {/* Name Tag */}
          <motion.div variants={itemVariants} className="relative">
            <span className="font-display font-extrabold text-4xl sm:text-5xl md:text-6.5xl text-slate-100 tracking-tight leading-none block">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2e93] to-[#b5179e] drop-shadow-[0_0_15px_rgba(255,46,147,0.3)]">Komal Shirke</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-2xl sm:text-4.5xl md:text-5.5xl text-slate-100 tracking-tight leading-[1.1] max-w-4xl mt-2"
          >
            Building AI-Powered Solutions <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff2e93] to-[#b5179e] drop-shadow-[0_0_15px_rgba(255,46,147,0.25)]">
              That Solve Real-World Problems
            </span>
          </motion.h1>

          {/* Subtitle Pill with glowing pink border */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3.5 px-6.5 py-3.5 rounded-full bg-black/40 border border-[#ff2e93]/35 shadow-[0_0_20px_rgba(255,46,147,0.12)] text-xs sm:text-sm text-slate-100 font-semibold tracking-wide"
          >
            <Laptop className="w-4 h-4 text-[#ff2e93]" />
            <span>Computer Science Engineering Student • Full Stack Developer • AI Enthusiast</span>
            <Sparkles className="w-4 h-4 text-[#ff2e93]" />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mt-2"
          >
            I completed my Diploma in Information Technology and am currently pursuing a Bachelor's degree in Computer Science Engineering. I build AI-driven products, scalable web apps, and innovative engineering solutions.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black/40 border border-[#ff2e93]/40 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/8 hover:shadow-[0_0_20px_rgba(255,46,147,0.3)] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(255,46,147,0.08)] cursor-pointer group"
            >
              <SiPython className="w-4 h-4 text-[#ffe873] group-hover:rotate-12 transition-transform" />
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('contact');
              }}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black/40 border border-[#ff2e93]/40 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/8 hover:shadow-[0_0_20px_rgba(255,46,147,0.3)] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(255,46,147,0.08)] cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#ff2e93]" />
              <span>Contact Me</span>
            </a>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Resume Download triggered!");
              }}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black/40 border border-[#ff2e93]/40 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/8 hover:shadow-[0_0_20px_rgba(255,46,147,0.3)] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 active:scale-95 shadow-[0_0_15px_rgba(255,46,147,0.08)] cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#ff2e93]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links Row */}
          <motion.div variants={itemVariants} className="flex items-center gap-5.5 mt-8">
            <a
              href="https://github.com/shirkekomal22-ops"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-black/40 border border-[#ff2e93]/25 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/5 flex items-center justify-center text-slate-300 hover:text-[#ff2e93] hover:scale-110 hover:-translate-y-0.5 shadow-[0_0_10px_rgba(255,46,147,0.05)] hover:shadow-[0_0_15px_rgba(255,46,147,0.25)] transition-all duration-300"
              title="GitHub Profile"
            >
              <FaGithub className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/komal-shirke"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-black/40 border border-[#ff2e93]/25 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/5 flex items-center justify-center text-slate-300 hover:text-[#ff2e93] hover:scale-110 hover:-translate-y-0.5 shadow-[0_0_10px_rgba(255,46,147,0.05)] hover:shadow-[0_0_15px_rgba(255,46,147,0.25)] transition-all duration-300"
              title="LinkedIn Profile"
            >
              <FaLinkedin className="w-4.5 h-4.5" />
            </a>
            <a
              href="mailto:shirkekomal22@gmail.com"
              className="w-11 h-11 rounded-full bg-black/40 border border-[#ff2e93]/25 hover:border-[#ff2e93]/80 hover:bg-[#ff2e93]/5 flex items-center justify-center text-slate-300 hover:text-[#ff2e93] hover:scale-110 hover:-translate-y-0.5 shadow-[0_0_10px_rgba(255,46,147,0.05)] hover:shadow-[0_0_15px_rgba(255,46,147,0.25)] transition-all duration-300"
              title="Send Email"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
          </motion.div>
        </motion.div>


      </div>
    </section>
  );
}
