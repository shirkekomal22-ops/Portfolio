import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Sparkles, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    // Simulate API delay
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });

      // Run dynamic canvas confetti if available globally or mock celebration
      import('canvas-confetti').then((confetti) => {
        confetti.default({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f5d4', '#9d4edd', '#00b4d8', '#4361ee'],
        });
      }).catch((e) => console.log('Confetti load error', e));

    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-bg-dark">
      {/* Background decoration grid */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-cyan-glow/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block text-xs font-bold tracking-widest text-cyan-glow bg-cyan-glow/5 px-3.5 py-1.5 rounded-full border border-cyan-glow/15 mb-3">
            GET IN TOUCH
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Let's Collaborate
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-cyan-glow to-purple-glow mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Info side (Left) */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-10">
            <div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight mb-4">
                Let's Build Something Awesome Together!
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Whether you have an internship opportunity, a freelance project, or want to collaborate on a hackathon product, feel free to drop me a message. I am actively looking for software developer roles.
              </p>
            </div>

            {/* Quick Links cards */}
            <div className="space-y-4">
              <a
                href="mailto:shirkekomal22@gmail.com"
                className="group flex items-center gap-4 p-4.5 rounded-2xl glass-card border-white/5 hover:border-cyan-glow/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-cyan-glow group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">Email</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                    shirkekomal22@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://github.com/shirkekomal22-ops"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4.5 rounded-2xl glass-card border-white/5 hover:border-cyan-glow/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-purple-glow group-hover:scale-110 transition-transform">
                  <FaGithub className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">GitHub</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                    shirkekomal22-ops
                  </span>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/komal-shirke"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4.5 rounded-2xl glass-card border-white/5 hover:border-cyan-glow/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-indigo-glow group-hover:scale-110 transition-transform">
                  <FaLinkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-wider">LinkedIn</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                    komal-shirke
                  </span>
                </div>
              </a>
            </div>

            {/* Resume Callout */}
            <div className="p-5.5 rounded-2xl bg-gradient-to-br from-indigo-glow/10 to-purple-glow/10 border border-indigo-500/20">
              <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-indigo-glow" />
                <span>Need My CV/Resume?</span>
              </h4>
              <p className="text-slate-400 text-xs leading-normal mb-3">
                Download my complete offline qualifications breakdown.
              </p>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Resume Download triggered!");
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-glow hover:underline"
              >
                <span>Download Resume PDF</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          {/* Form side (Right) */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl glass-card border border-white/5 space-y-6 relative overflow-hidden">
              {/* Form Success Overlay */}
              {status === 'success' && (
                <div className="absolute inset-0 bg-bg-dark/95 backdrop-blur-md z-20 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-glow/10 border border-cyan-glow/30 flex items-center justify-center text-cyan-glow mb-4 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-white tracking-tight mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm max-w-sm leading-relaxed mb-6">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              )}

              {/* Form Title */}
              <div>
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-white tracking-tight mb-1">
                  Send a Message
                </h3>
                <p className="text-slate-400 text-xs font-medium">I usually reply within a few hours.</p>
              </div>

              {/* Error indicator */}
              {status === 'error' && (
                <div className="p-4.5 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-2.5 text-xs text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Please fill out all fields correctly before sending.</span>
                </div>
              )}

              {/* Name input */}
              <div className="space-y-2">
                <label htmlFor="form-name" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</label>
                <input
                  type="text"
                  id="form-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  disabled={status === 'sending'}
                  className="w-full px-4.5 py-3.5 rounded-xl bg-white/5 border border-white/5 text-sm text-slate-100 placeholder-slate-500 focus:bg-white/8 transition-colors disabled:opacity-50"
                  required
                />
              </div>

              {/* Email input */}
              <div className="space-y-2">
                <label htmlFor="form-email" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  id="form-email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  disabled={status === 'sending'}
                  className="w-full px-4.5 py-3.5 rounded-xl bg-white/5 border border-white/5 text-sm text-slate-100 placeholder-slate-500 focus:bg-white/8 transition-colors disabled:opacity-50"
                  required
                />
              </div>

              {/* Message input */}
              <div className="space-y-2">
                <label htmlFor="form-message" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Your Message</label>
                <textarea
                  id="form-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hey Komal, I'd love to chat about..."
                  disabled={status === 'sending'}
                  rows="4"
                  className="w-full px-4.5 py-3.5 rounded-xl bg-white/5 border border-white/5 text-sm text-slate-100 placeholder-slate-500 focus:bg-white/8 transition-colors disabled:opacity-50 resize-none"
                  required
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-glow via-indigo-glow to-purple-glow hover:shadow-[0_0_20px_rgba(67,97,238,0.3)] text-white font-bold text-sm tracking-wider flex items-center justify-center gap-2 group transition-all duration-300 transform active:scale-[0.98] disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Delivering Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
