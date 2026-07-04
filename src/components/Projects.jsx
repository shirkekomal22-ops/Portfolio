import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Bot, Sparkles, Gamepad2, HeartPulse, Leaf } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const featuredProjects = [
  {
    id: 2,
    title: 'EcoTrackAI',
    category: 'Sustainability Platform',
    description: 'An AI-powered environmental analytics dashboard that monitors waste management efficiency, calculates carbon footprint indices, and returns real-time recommendations.',
    icon: <Leaf className="w-6 h-6 text-[#00f5d4]" />,
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    tags: ['React', 'Tailwind CSS', 'OpenAI API', 'MongoDB', 'ChartJS'],
    highlights: [
      'Smart Waste Management Analytics',
      'Carbon Footprint Computation',
      'AI-Powered Eco Recommendations',
      'Responsive Interactive Dashboard',
    ],
    github: 'https://github.com/shirkekomal22-ops/ecotrackai',
    demo: 'https://ecotrackai.demo',
    gradient: 'from-[#00f5d4]/20 via-[#4479a1]/10 to-transparent',
  },
  {
    id: 3,
    title: 'Swift Tales',
    category: 'Interactive Gaming Platform',
    description: 'A responsive digital storytelling application utilizing interactive choices that dynamically direct plot progression through smooth game state transitions.',
    icon: <Gamepad2 className="w-6 h-6 text-purple-glow" />,
    badgeColor: 'bg-purple-500/10 text-purple-glow border-purple-500/20',
    tags: ['JavaScript', 'React', 'Framer Motion', 'Tailwind CSS', 'CSS Grid'],
    highlights: [
      'Choice-Based Interactive Gameplay',
      'Dynamic Story Path Traversal',
      'Smooth Game Logic Engine',
      'Immersive Interface Design',
    ],
    github: 'https://github.com/shirkekomal22-ops/swift-tales',
    demo: 'https://swifttales.demo',
    gradient: 'from-purple-glow/20 via-indigo-glow/10 to-transparent',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-bg-dark/40">
      {/* Background Orbs */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[350px] h-[350px] rounded-full bg-cyan-glow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-bold tracking-widest text-cyan-glow bg-cyan-glow/5 px-3.5 py-1.5 rounded-full border border-cyan-glow/15 mb-3"
          >
            PORTFOLIO SHOWCASE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-gradient-to-r from-cyan-glow to-purple-glow mx-auto mt-4 origin-center"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-12"
        >
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={projectVariants}
              className="group relative rounded-3xl overflow-hidden glass-card border border-white/5 hover:border-cyan-glow/20 transition-all duration-500 shadow-2xl flex flex-col lg:flex-row"
            >
              {/* Background Glow Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none`} />

              {/* Graphic Mockup (Left Side) */}
              <div className="lg:w-2/5 p-8 flex flex-col justify-between relative bg-black/40 border-r border-white/5 overflow-hidden shrink-0">
                <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-cyan-glow/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
                <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-purple-glow/5 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

                <div className="flex items-start justify-between relative z-10">
                  <span className={`px-3 py-1 rounded-full border text-[10px] font-bold tracking-wider uppercase ${project.badgeColor}`}>
                    {project.category}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    {project.icon}
                  </div>
                </div>

                {/* Decorative wireframe grid inside graphical container */}
                <div className="my-10 h-32 flex items-center justify-center relative z-10">
                  <div className="w-full h-full border border-dashed border-white/10 rounded-2xl p-4 flex items-center justify-center bg-white/2">
                    <div className="text-center">
                      <div className="text-sm font-mono text-cyan-glow/70 flex items-center justify-center gap-1.5 mb-1.5">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span>AI CORE V2.0</span>
                      </div>
                      <div className="text-2xl font-display font-extrabold text-white group-hover:scale-115 transition-transform duration-500">
                        {project.title}
                      </div>
                    </div>
                  </div>
                </div>

                {/* GitHub/Link actions on graphic container */}
                <div className="flex items-center gap-3 relative z-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 hover:text-white flex items-center justify-center gap-2 transition-all"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>Repository</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-3.5 rounded-xl bg-cyan-glow/20 hover:bg-cyan-glow/30 border border-cyan-glow/30 text-cyan-glow flex items-center justify-center transition-all"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Text Details (Right Side) */}
              <div className="lg:w-3/5 p-8 lg:p-10 flex flex-col justify-between relative z-10">
                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight mb-4">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Key Highlights</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-center gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-glow shrink-0" />
                        <span className="text-xs text-slate-300 font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Technologies Built With</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-mono font-medium text-slate-300 hover:bg-white/10 hover:border-white/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
