'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Layers, Database, Cpu, Activity } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import TechnicalDiagram from './TechnicalDiagram';

const projects = [
  {
    title: "Reportly (VibeOps)",
    subtitle: "AI-Powered Report Automation",
    description: "Architected the core document parsing pipeline for civil engineering firms. Turning weeks of manual report formatting into automated, audit-ready workflows.",
    tech: ["C#", "DocNet", "Node.js", "Azure"],
    link: "https://vibeops.ca",
    diagram: "vibeops",
    icon: <Layers size={18} />
  },
  {
    title: "FBA Rocket (Fazper)",
    subtitle: "AI Amazon FBA Automation",
    description: "Built a TensorFlow-based inventory prediction and automated pricing engine. Scaled to 100+ SKUs with $350K+ quarterly sales and 50,000+ transactions.",
    tech: ["TensorFlow", "Python", "Amazon MWS API"],
    link: "https://github.com/omairqazi29",
    diagram: "rocket",
    icon: <Database size={18} />
  },
  {
    title: "NativeScript Core",
    subtitle: "Cross-Platform Gradient Rendering",
    description: "Resolved a 6.5-year-old open issue (#5940) in NativeScript's core framework by implementing linear-gradient support for Android and iOS tracks.",
    tech: ["Java", "Objective-C", "TypeScript"],
    link: "https://github.com/NativeScript/NativeScript",
    diagram: "nativescript",
    icon: <Cpu size={18} />
  },
  {
    title: "Cloud Intrusion Detection",
    subtitle: "ML-Powered Security Research",
    description: "Comparative study of ML algorithms for identifying cyber threats in dynamic cloud environments, achieving 97%+ accuracy in detection benchmarks.",
    tech: ["Machine Learning", "Python", "Cloud Security"],
    link: "https://scholar.google.com/citations?user=v_v_v_v_v_v_v",
    diagram: "intrusion",
    icon: <Activity size={18} />
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-mono text-blue-400 tracking-[0.3em] uppercase mb-4">Technical Architecture</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">System <span className="text-foreground/40 font-light italic">Designs</span></h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="h-64 mb-8">
                <TechnicalDiagram type={project.diagram} />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-lg bg-white/5 text-blue-400 group-hover:bg-blue-500/10 transition-colors">
                  {project.icon}
                </div>
                <h4 className="text-2xl font-bold tracking-tight group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h4>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="ml-auto text-foreground/20 hover:text-blue-400 transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>

              <p className="text-sm text-blue-400/60 font-mono uppercase tracking-[0.2em] mb-4">
                {project.subtitle}
              </p>
              
              <p className="text-foreground/60 text-lg leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-foreground/40 uppercase tracking-tighter">
                    {t}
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

export default Projects;
