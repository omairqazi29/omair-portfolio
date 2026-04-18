'use client';
'use client';

import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

const Footer = () => {
  return (
    <footer id="contact" className="py-32 px-6 border-t border-white/5 bg-zinc-950/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-md">
            <h2 className="text-4xl font-bold tracking-tight mb-6">Let's discuss the <span className="text-foreground/40 italic">future of AI</span>.</h2>
            <p className="text-foreground/50 text-lg leading-relaxed mb-10">
              Open for strategic collaborations in engineering automation, LLM infrastructure, and high-impact AI systems.
            </p>
            <a 
              href="mailto:qomairahmed@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all font-bold shadow-xl shadow-blue-500/20"
            >
              Start a Conversation <Mail size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-16">
            <div>
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-foreground/30 mb-6">Platforms</h3>
              <div className="flex flex-col gap-4">
                <a href="https://github.com/omairqazi29" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-blue-400 transition-colors flex items-center gap-2">
                  <GithubIcon size={16} /> GitHub
                </a>
                <a href="https://linkedin.com/in/qazi-omair-ahmed" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-blue-400 transition-colors flex items-center gap-2">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-foreground/30 mb-6">Identity</h3>
              <p className="text-sm font-medium text-foreground/50">Vancouver, BC</p>
              <p className="text-sm font-medium text-foreground/50">EB-1A Classified</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <p className="text-[10px] font-mono text-foreground/20 uppercase tracking-widest">
            © 2026 QAZI OMAIR AHMED // ALL RIGHTS RESERVED
          </p>
          <p className="text-[10px] font-mono text-foreground/20 uppercase tracking-widest">
            ENGINEERED FOR IMPACT
          </p>
        </div>
      </div>
    </footer>
  );
};


export default Footer;
