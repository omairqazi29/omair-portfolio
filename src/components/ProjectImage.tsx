'use client';

import { motion } from 'framer-motion';

const ProjectImage = ({ title, subtitle }: { title: string; subtitle: string }) => {
  const isVibeOps = title.includes("VibeOps") || title.includes("Reportly");
  const isRocket = title.includes("Rocket") || title.includes("Fazper");
  const isNature = title.includes("Nature");
  const isNativeScript = title.includes("NativeScript");

  let gradient = "from-zinc-800 to-zinc-900";
  let logoUrl = "";
  
  if (isVibeOps) {
    gradient = "from-indigo-950 via-blue-900 to-slate-900";
    logoUrl = "https://vibeops.com/logo.svg";
  }
  if (isRocket) {
    gradient = "from-orange-950 via-red-900 to-zinc-900";
    logoUrl = "https://rocketsource.io/images/logo.png";
  }
  if (isNature) {
    gradient = "from-emerald-950 via-teal-900 to-slate-900";
  }
  if (isNativeScript) {
    gradient = "from-blue-950 via-indigo-900 to-zinc-900";
  }

  return (
    <div className={`relative w-full h-56 rounded-xl mb-6 overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center border border-white/5 group-hover:border-blue-500/30 transition-all duration-500`}>
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)]" />
      
      {/* Real Logos if available */}
      {logoUrl ? (
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 2 }}
          className="relative z-20 w-32 h-32 flex items-center justify-center p-4"
        >
          <img 
            src={logoUrl} 
            alt={title} 
            className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="text-4xl font-black text-white/20">${title[0]}</div>`;
            }}
          />
        </motion.div>
      ) : (
        <div className="relative z-20 flex flex-col items-center">
          <div className="text-6xl font-black text-white/5 select-none tracking-tighter mb-2">
            {title.split(' ')[0].toUpperCase()}
          </div>
          {isNativeScript && (
            <div className="w-16 h-16 border-4 border-blue-400/20 rounded-xl flex items-center justify-center">
               <div className="w-8 h-8 bg-blue-400 rounded-sm rotate-45" />
            </div>
          )}
          {isNature && (
             <div className="w-20 h-20 rounded-full border border-emerald-400/20 flex items-center justify-center">
                <div className="w-10 h-10 bg-emerald-400/40 rounded-full blur-md" />
                <div className="absolute w-12 h-12 border-2 border-emerald-400/30 rounded-full border-t-transparent animate-spin" />
             </div>
          )}
        </div>
      )}

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
      
      {/* Status Bar UI Mockup */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-black/40 backdrop-blur-md border-t border-white/5 z-30 px-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
           SYSTEM READY // 0x{Math.floor(Math.random()*1000)}
        </div>
      </div>
    </div>
  );
};

export default ProjectImage;
