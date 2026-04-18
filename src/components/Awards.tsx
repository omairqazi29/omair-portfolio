'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const recognitions = [
  {
    title: "VibeOps: Head of Engineering",
    period: "2026",
    description: "Leading a 5-person founding team to architect Reportly. Drove product direction through 150+ industry interviews, validating the report formatting bottleneck as the #1 pain point in civil engineering.",
    tags: ["Co-Founder", "Product Strategy"],
    logo: "/logos/vibeops.png",
    link: "https://vibeops.ca"
  },
  {
    title: "FBA Rocket (Fazper LLC)",
    period: "2020 – Present",
    description: "Built an AI-powered Amazon FBA automation platform that drove $350,000+ in quarterly sales growth. Scaled operations to 100+ SKUs while maintaining 98% positive feedback.",
    tags: ["$350K+ Quarterly Sales", "AI Automation"],
    logo: "/logos/fazper.png",
    link: "https://www.fazper.com",
    invert: true
  },
  {
    title: "Scale AI: LLM Optimization",
    period: "2024 – 2025",
    description: "Enhanced code generation model accuracy from 72% to 97% through systematic testing and data quality optimization. Developed production-level coding benchmarks for LLMs.",
    tags: ["97% Accuracy", "LLM Training"],
    logo: "/logos/scaleai.svg",
    link: "https://scale.com"
  },
  {
    title: "Google Code-in Finalist (Top 5)",
    period: "2017",
    description: "Selected as one of the Top 5 finalists globally out of 3,555 participants. Recognized by Canonical for significant open-source contributions to the Ubuntu Operating System.",
    tags: ["Global Top 5", "Ubuntu/Canonical"],
    logo: "/logos/ubuntu.svg",
    link: "https://opensource.googleblog.com/2018/01/google-code-in-2017-winners.html"
  },
  {
    title: "NativeScript Core Contributor",
    period: "2025",
    description: "Solved a 6.5-year-old core framework issue in NativeScript (25K+ stars). Implementation of cross-platform gradient rendering shipped as the top new feature in v9.0.12.",
    tags: ["25K+ Stars", "Core Framework"],
    logo: "/logos/nativescript.svg",
    link: "https://github.com/NativeScript/NativeScript"
  },
  {
    title: "Extraordinary Ability (EB-1A)",
    period: "2025",
    description: "Formally granted EB-1A classification by the US Government, reserved for individuals who have risen to the very top of their field globally through sustained international acclaim.",
    tags: ["Federal Recognition", "Top 1%"],
    logo: "/logos/american_flag.svg",
    link: "https://www.forbes.com/councils/forbesbusinesscouncil/2024/09/24/eb-1a-green-card-evaluations-data-driven-approaches-to-excellence/"
  }
];

const Awards = () => {
  return (
    <section id="impact" className="py-24 px-4 bg-zinc-950/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-blue-400 tracking-[0.3em] uppercase mb-4">Strategic Recognition</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Professional <span className="text-foreground/40 font-light italic">Impact</span></h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recognitions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.04] transition-all flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`h-10 w-auto flex items-center ${item.invert ? 'invert brightness-0' : ''} grayscale group-hover:grayscale-0 transition-all duration-500`}>
                  <img 
                    src={item.logo} 
                    alt={item.title}
                    className="h-full w-auto object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-foreground/20 hover:text-blue-400 transition-colors">
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>

              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-3">
                   <span className="text-[10px] font-mono text-blue-400/60 uppercase tracking-widest">{item.period}</span>
                   <div className="h-[1px] w-8 bg-white/10" />
                </div>
                <h4 className="text-xl font-bold mb-3 leading-tight group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h4>
                <p className="text-foreground/60 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {item.tags.map((tag, i) => (
                  <span key={i} className="text-[9px] font-mono font-bold px-2 py-1 rounded bg-white/5 border border-white/5 text-foreground/40 uppercase tracking-tighter">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
