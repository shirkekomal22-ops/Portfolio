import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, Heart, Target, Calendar, 
  Brain, Code, Cloud, Shield, Bot, Lightbulb, Palette, Laptop,
  Rocket, BookOpen, Users, TrendingUp, Star, Trophy
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background spotlight shapes */}
      <div className="absolute top-[15%] left-[5%] w-[550px] h-[550px] rounded-full bg-[#ff2e93]/8 blur-[130px] pointer-events-none animate-pulse-glow" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-[#7209b7]/6 blur-[140px] pointer-events-none animate-pulse-glow" style={{ animationDuration: '8s' }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-block text-[10px] font-bold tracking-widest text-[#ff2e93] bg-[#ff2e93]/5 px-3.5 py-1.5 rounded-full border border-[#ff2e93]/20 mb-3"
          >
            GET TO KNOW ME
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="font-display font-extrabold text-3xl sm:text-4.5xl text-white tracking-tight"
          >
            About <span className="text-[#ff2e93]">My</span> Journey
          </motion.h2>
          {/* Custom underlined indicator dots from mock */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex items-center justify-center gap-1 mt-4"
          >
            <div className="w-12 h-[2.5px] bg-[#ff2e93] rounded-full" />
            <div className="w-1.5 h-[2.5px] bg-[#ff2e93]/40 rounded-full" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-6 leading-relaxed"
          >
            I'm a passionate developer and AI enthusiast on a journey of continuous learning, building impactful solutions and turning ideas into reality.
          </motion.p>
        </div>

        {/* 3-Column Card Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Education Card */}
          <motion.div
            variants={itemVariants}
            className="group glass-card glass-card-hover p-8 rounded-3xl border border-white/10 flex flex-col min-h-[480px] hover:border-[#ff2e93]/40 hover:shadow-[0_0_30px_rgba(255,46,147,0.15)]"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-[#ff2e93]/35 flex items-center justify-center shadow-inner">
                <GraduationCap className="w-6 h-6 text-[#ff2e93]" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white tracking-tight">Education</h3>
            </div>

            {/* Vertical timeline */}
            <div className="relative border-l-2 border-[#ff2e93]/30 ml-2.5 pl-6 space-y-8 flex-1">
              {/* Timeline Item 1 */}
              <div className="relative">
                {/* Custom timeline dot */}
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#ff2e93] border-2 border-black shadow-[0_0_8px_#ff2e93]" />
                
                <h4 className="font-display font-extrabold text-sm text-white">Bachelor of Computer Science Engineering</h4>
                <p className="text-xs font-bold text-[#ff2e93] mt-1">Currently Pursuing</p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1.5 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>2023 - Present</span>
                </div>
                <p className="text-xs text-slate-350 mt-2 leading-relaxed">
                  Focused on building strong foundations in software development, AI, and system design.
                </p>
              </div>

              {/* Timeline Item 2 */}
              <div className="relative">
                {/* Custom timeline dot */}
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-[#ff2e93]/50 border-2 border-black shadow-[0_0_8px_rgba(255,46,147,0.4)]" />
                
                <h4 className="font-display font-extrabold text-sm text-white">Diploma in Information Technology</h4>
                <p className="text-xs font-bold text-[#ff2e93] mt-1">Completed</p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1.5 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>2020 - 2023</span>
                </div>
                <p className="text-xs text-slate-350 mt-2 leading-relaxed">
                  Gained hands-on experience in programming, databases, and web development.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interests Card */}
          <motion.div
            variants={itemVariants}
            className="group glass-card glass-card-hover p-8 rounded-3xl border border-white/10 flex flex-col min-h-[480px] hover:border-[#ff2e93]/40 hover:shadow-[0_0_30px_rgba(255,46,147,0.15)]"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-[#ff2e93]/35 flex items-center justify-center shadow-inner">
                <Heart className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white tracking-tight">Interests</h3>
            </div>

            {/* Interest tag grid */}
            <div className="grid grid-cols-2 gap-3.5 flex-1 items-start">
              {[
                { name: 'Artificial Intelligence', icon: <Brain className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Full Stack Development', icon: <Code className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Cloud Computing', icon: <Cloud className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Cybersecurity', icon: <Shield className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Machine Learning', icon: <Bot className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Problem Solving', icon: <Lightbulb className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'UI/UX Design', icon: <Palette className="w-3.5 h-3.5 text-[#ff2e93]" /> },
                { name: 'Open Source', icon: <FaGithub className="w-3.5 h-3.5 text-[#ff2e93]" /> },
              ].map((interest) => (
                <div
                  key={interest.name}
                  className="flex items-center gap-2 px-3 py-3 rounded-xl bg-black/30 border border-[#ff2e93]/20 hover:border-[#ff2e93]/60 transition-all duration-300 text-[10px] sm:text-xs font-semibold text-slate-200 select-none cursor-default"
                >
                  {interest.icon}
                  <span className="truncate">{interest.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Goals Card */}
          <motion.div
            variants={itemVariants}
            className="group glass-card glass-card-hover p-8 rounded-3xl border border-white/10 flex flex-col min-h-[480px] hover:border-[#ff2e93]/40 hover:shadow-[0_0_30px_rgba(255,46,147,0.15)]"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-black/40 border border-[#ff2e93]/35 flex items-center justify-center shadow-inner">
                <Target className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white tracking-tight">Goals</h3>
            </div>

            {/* Goals vertical list */}
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              {[
                { desc: 'Build impactful software products that address tangible user and business problems.', icon: <Rocket className="w-4 h-4 text-[#ff2e93]" /> },
                { desc: 'Continuously learn emerging technologies and stay ahead in AI engineering.', icon: <BookOpen className="w-4 h-4 text-[#ff2e93]" /> },
                { desc: 'Collaborate on ambitious open-source projects and hackathon teams globally.', icon: <Users className="w-4 h-4 text-[#ff2e93]" /> },
                { desc: 'Grow as a developer and contribute to creating a better digital future.', icon: <TrendingUp className="w-4 h-4 text-[#ff2e93]" /> },
              ].map((goal, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 pb-3 border-b border-white/5 last:border-0 last:pb-0"
                >
                  <div className="w-10 h-10 rounded-full bg-black/40 border border-[#ff2e93]/30 flex items-center justify-center shrink-0 shadow-inner">
                    {goal.icon}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-normal font-medium">
                    {goal.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Horizontal Stats Pill (Recreating Stats capsule from mock) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mt-16 max-w-5xl mx-auto rounded-3xl glass-card p-6.5 border border-[#ff2e93]/30 shadow-[0_0_25px_rgba(255,46,147,0.1)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {/* Stat Item 1 */}
            <div className="flex items-center gap-4.5 pl-3 border-r border-white/10 last:border-0">
              <div className="w-12 h-12 rounded-2xl bg-black/50 border border-[#ff2e93]/35 flex items-center justify-center shrink-0">
                <Code className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <div>
                <div className="text-2xl font-display font-extrabold text-[#ff2e93]">5+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Projects Built</div>
              </div>
            </div>

            {/* Stat Item 2 */}
            <div className="flex items-center gap-4.5 pl-3 border-r border-white/10 last:border-0">
              <div className="w-12 h-12 rounded-2xl bg-black/50 border border-[#ff2e93]/35 flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <div>
                <div className="text-2xl font-display font-extrabold text-[#ff2e93]">3+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hackathons</div>
              </div>
            </div>

            {/* Stat Item 3 */}
            <div className="flex items-center gap-4.5 pl-3 border-r border-white/10 last:border-0">
              <div className="w-12 h-12 rounded-2xl bg-black/50 border border-[#ff2e93]/35 flex items-center justify-center shrink-0">
                <FaGithub className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <div>
                <div className="text-2xl font-display font-extrabold text-[#ff2e93]">300+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">GitHub Commits</div>
              </div>
            </div>

            {/* Stat Item 4 */}
            <div className="flex items-center gap-4.5 pl-3 last:border-0">
              <div className="w-12 h-12 rounded-2xl bg-black/50 border border-[#ff2e93]/35 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-[#ff2e93]" />
              </div>
              <div>
                <div className="text-2xl font-display font-extrabold text-[#ff2e93]">2+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Years Learning</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
