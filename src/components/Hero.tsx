'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight, Shield } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Hero = () => {
  return (
    <section id="about" className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-left"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex -space-x-1">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_#eab308]" />
                ))}
              </div>
              <span className="text-[10px] font-mono font-bold text-yellow-500 uppercase tracking-[0.3em]">EB-1A Extraordinary Ability</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9]">
              QAZI OMAIR<br />
              <span className="text-foreground/40 italic font-light text-5xl md:text-7xl">FOUNDING ENGINEER</span>
            </h1>

            <p className="text-xl md:text-2xl text-foreground/70 max-w-2xl mb-12 font-light leading-relaxed">
              Co-Founder & Head of Engineering at <span className="text-foreground font-medium">VibeOps</span>. Recognized as an <span className="text-foreground font-medium">Individual of Extraordinary Ability (EB-1A)</span> by the US Government for breakthroughs in AI Automation and High-Scale Infrastructure.
            </p>

            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex space-x-5 text-foreground/40">
                <a href="https://github.com/omairqazi29" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  <GithubIcon size={24} />
                </a>
                <a href="https://linkedin.com/in/qazi-omair-ahmed" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  <LinkedinIcon size={24} />
                </a>
                <a href="mailto:qomairahmed@gmail.com" className="hover:text-blue-400 transition-colors">
                  <Mail size={24} />
                </a>
              </div>
              <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
              <div className="flex gap-4">
                <a 
                  href="#projects"
                  className="px-6 py-3 rounded-lg bg-foreground text-background hover:opacity-90 transition-all font-bold text-sm flex items-center gap-2"
                >
                  View Systems <ArrowRight size={16} />
                </a>
                <a 
                  href="/assets/Qazi_Omair_Ahmed_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-bold text-sm flex items-center gap-2"
                >
                  Download Dossier
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-shrink-0 relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-[2rem] blur-2xl group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-700" />
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-[1.5rem] overflow-hidden border border-white/10 bg-zinc-900 group-hover:border-blue-500/30 transition-all duration-700">
               <img 
                src="/assets/profile.png" 
                alt="Qazi Omair Ahmed"
                className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
