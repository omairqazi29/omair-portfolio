'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed w-full z-50 bg-zinc-950/70 backdrop-blur-xl border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between h-20 items-center">
          <Link href="/" className="group flex flex-col">
            <span className="text-xl font-black tracking-tighter text-foreground group-hover:text-blue-400 transition-colors uppercase">
              QAZI OMAIR
            </span>
            <span className="text-[10px] font-mono text-foreground/40 tracking-[0.2em] uppercase leading-none">
              Strategic AI & Founder
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-10">
            {['About', 'Experience', 'Projects', 'Impact'].map((item) => (
              <Link 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-xs font-mono font-bold uppercase tracking-widest text-foreground/50 hover:text-blue-400 transition-all hover:translate-y-[-2px]"
              >
                {item}
              </Link>
            ))}
            <a 
              href="#contact" 
              className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
