import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Bot, Wrench } from 'lucide-react';
import {
  SiPython, SiJavascript, SiCplusplus,
  SiReact, SiHtml5, SiTailwindcss,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql,
  SiGoogle, SiGit, SiGithub,
  SiDocker, SiPostman, SiFigma
} from 'react-icons/si';
import { FaJava, FaCss3Alt } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Languages',
    icon: <Code2 className="w-5 h-5 text-cyan-glow" />,
    color: 'from-cyan-glow/20 to-blue-glow/20',
    borderColor: 'group-hover:border-cyan-glow/30',
    skills: [
      { name: 'Java', icon: <FaJava className="text-[#f89820]" /> },
      { name: 'Python', icon: <SiPython className="text-[#3776ab]" /> },
      { name: 'JavaScript', icon: <SiJavascript className="text-[#f7df1e]" /> },
      { name: 'C++', icon: <SiCplusplus className="text-[#00599c]" /> },
    ],
  },
  {
    title: 'Frontend',
    icon: <Layout className="w-5 h-5 text-blue-glow" />,
    color: 'from-blue-glow/20 to-indigo-glow/20',
    borderColor: 'group-hover:border-blue-glow/30',
    skills: [
      { name: 'React', icon: <SiReact className="text-[#61dafb]" /> },
      { name: 'HTML', icon: <SiHtml5 className="text-[#e34f26]" /> },
      { name: 'CSS', icon: <FaCss3Alt className="text-[#1572b6]" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06b6d4]" /> },
    ],
  },
  {
    title: 'Backend',
    icon: <Server className="w-5 h-5 text-purple-glow" />,
    color: 'from-purple-glow/20 to-indigo-glow/20',
    borderColor: 'group-hover:border-purple-glow/30',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs className="text-[#339933]" /> },
      { name: 'Express.js', icon: <SiExpress className="text-[#ffffff]" /> },
    ],
  },
  {
    title: 'Database',
    icon: <Database className="w-5 h-5 text-indigo-glow" />,
    color: 'from-indigo-glow/20 to-cyan-glow/20',
    borderColor: 'group-hover:border-indigo-glow/30',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb className="text-[#47a248]" /> },
      { name: 'MySQL', icon: <SiMysql className="text-[#4479a1]" /> },
    ],
  },
  {
    title: 'AI & Engineering',
    icon: <Bot className="w-5 h-5 text-cyan-glow" />,
    color: 'from-cyan-glow/20 to-purple-glow/20',
    borderColor: 'group-hover:border-cyan-glow/30',
    skills: [
      { name: 'Gemini API', icon: <SiGoogle className="text-[#4285f4]" /> },
      { name: 'OpenAI API', icon: <Bot className="text-[#74aa9c]" /> },
      { name: 'LangChain', icon: <Bot className="text-[#ffffff]" /> },
      { name: 'Prompt Eng.', icon: <Code2 className="text-[#00f5d4]" /> },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: <Wrench className="w-5 h-5 text-purple-glow" />,
    color: 'from-purple-glow/20 to-blue-glow/20',
    borderColor: 'group-hover:border-purple-glow/30',
    skills: [
      { name: 'Git', icon: <SiGit className="text-[#f05032]" /> },
      { name: 'GitHub', icon: <SiGithub className="text-[#ffffff]" /> },
      { name: 'Docker', icon: <SiDocker className="text-[#2496ed]" /> },
      { name: 'VS Code', icon: <Code2 className="text-[#007acc]" /> },
      { name: 'Postman', icon: <SiPostman className="text-[#ff6c37]" /> },
      { name: 'Figma', icon: <SiFigma className="text-[#f24e1e]" /> },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background graphic */}
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-cyan-glow/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-purple-glow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="inline-block text-xs font-bold tracking-widest text-purple-glow bg-purple-glow/5 px-3.5 py-1.5 rounded-full border border-purple-glow/15 mb-3"
          >
            TECHNICAL CAPABILITIES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight"
          >
            My Tech Stack
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="w-16 h-[2px] bg-gradient-to-r from-purple-glow to-cyan-glow mx-auto mt-4 origin-center"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className={`group glass-card glass-card-hover p-6.5 rounded-3xl border border-white/5 flex flex-col justify-between hover:shadow-[0_0_25px_rgba(0,245,212,0.05)] transition-all duration-300 ${category.borderColor}`}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${category.color} border border-white/10 flex items-center justify-center`}>
                    {category.icon}
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skills content */}
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-200 cursor-default group/skill"
                    >
                      <div className="text-xl shrink-0 group-hover/skill:scale-110 transition-transform duration-300">
                        {skill.icon}
                      </div>
                      <span className="font-sans text-xs font-semibold text-slate-300 group-hover/skill:text-white transition-colors">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
