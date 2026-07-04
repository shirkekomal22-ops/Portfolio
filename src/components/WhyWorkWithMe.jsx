import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Zap, Rocket } from 'lucide-react';

const reasons = [
  {
    title: 'Problem Solver',
    desc: 'I enjoy breaking down complex specifications, debugging core bottlenecks, and solving challenging real-world problems.',
    icon: <Lightbulb className="w-5 h-5 text-cyan-glow" />,
    borderColor: 'hover:border-cyan-glow/30',
    color: 'from-cyan-glow/20 via-blue-glow/10 to-transparent',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(0,245,212,0.15)]',
  },
  {
    title: 'Team Player',
    desc: 'I communicate clearly, align workflow tools, and collaborate closely on software architecture design and team hackathons.',
    icon: <Users className="w-5 h-5 text-purple-glow" />,
    borderColor: 'hover:border-purple-glow/30',
    color: 'from-purple-glow/20 via-indigo-glow/10 to-transparent',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(157,78,221,0.15)]',
  },
  {
    title: 'Fast Learner',
    desc: 'I quickly adapt to new frameworks, libraries, and language updates, staying current with AI developments and software patterns.',
    icon: <Zap className="w-5 h-5 text-[#facc15]" />,
    borderColor: 'hover:border-yellow-400/20',
    color: 'from-[#facc15]/10 via-[#f97316]/5 to-transparent',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(250,204,21,0.15)]',
  },
  {
    title: 'Builder',
    desc: 'I focus on translating design guidelines and rough concepts into clean, production-ready, functional software products.',
    icon: <Rocket className="w-5 h-5 text-indigo-glow" />,
    borderColor: 'hover:border-indigo-glow/30',
    color: 'from-indigo-glow/20 via-cyan-glow/10 to-transparent',
    glowShadow: 'group-hover:shadow-[0_0_25px_rgba(67,97,238,0.2)]',
  },
];

export default function WhyWorkWithMe() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="why-me" className="py-24 relative overflow-hidden bg-bg-dark/40">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-glow/3 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-bold tracking-widest text-cyan-glow bg-cyan-glow/5 px-3.5 py-1.5 rounded-full border border-cyan-glow/15 mb-3"
          >
            VALUE PROPOSITION
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Why Work With Me?
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-gradient-to-r from-cyan-glow to-purple-glow mx-auto mt-4 origin-center"
          />
        </div>

        {/* Reason Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason) => (
            <motion.div
              key={reason.title}
              variants={cardVariants}
              className={`group relative rounded-3xl p-7.5 glass-card border border-white/5 flex flex-col justify-between overflow-hidden min-h-[260px] transition-all duration-300 ${reason.borderColor} ${reason.glowShadow}`}
            >
              {/* Background gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  {/* Icon */}
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
                    {reason.icon}
                  </div>
                  {/* Title */}
                  <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight mb-3">
                    {reason.title}
                  </h3>
                  {/* Description */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
