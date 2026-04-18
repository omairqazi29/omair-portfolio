'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    company: "VibeOps",
    role: "Co-Founder & Head of Engineering",
    period: "Feb 2026 – Present",
    logo: "/logos/vibeops.png",
    description: [
      "Building Reportly, an AI-powered formatting platform that turns Word documents into reusable workflows.",
      "Architected the core document parsing pipeline using C#, DocNet, Node.js, and Azure.",
      "Drove product direction through 150+ industry interviews, validating the report formatting bottleneck as the #1 pain point.",
      "Leading a 5-person founding team to launch paid pilots with civil engineering teams."
    ]
  },
  {
    company: "Fazper, LLC",
    role: "Founder",
    period: "Oct 2020 – Present",
    logo: "/logos/fazper.png",
    invert: true,
    description: [
      "Built FBA Rocket, an AI-powered Amazon FBA automation platform using TensorFlow-based inventory prediction models.",
      "Engineered an automated pricing engine analyzing 100,000+ daily competitor listings.",
      "Scaled operations to 100+ SKUs while maintaining 98% positive feedback across 50,000+ transactions.",
      "Driving $350,000+ in quarterly sales growth."
    ]
  },
  {
    company: "Scale AI",
    role: "AI Training Software Engineer",
    period: "Sep 2024 – Aug 2025",
    logo: "/logos/scaleai.svg",
    description: [
      "Enhanced code generation model accuracy from 72% to 97% through prompt-response engineering.",
      "Developed evaluation rubrics and quality benchmarks used to measure LLM output against production-level coding standards.",
      "Improved model performance through iterative fine-tuning and data quality optimization."
    ]
  },
  {
    company: "Oasis Windows",
    role: "Software Developer",
    period: "May 2023 – Apr 2024",
    logo: "/logos/oasis.png",
    description: [
      "Designed a Java-based energy labeling pipeline processing 5,000+ window specifications monthly, automating NRCan compliance.",
      "Developed a Spring Boot REST API handling 10,000+ daily requests with 99.9% uptime for energy efficiency metrics retrieval.",
      "Optimized file processing latency by 40% using Graphics2D batch rendering and OpenCSV streaming.",
      "Cut AWS infrastructure costs by 22% and achieved 100% test coverage using TDD and JUnit 5."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 bg-zinc-950/50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h2 className="text-sm font-mono text-blue-400 tracking-[0.3em] uppercase mb-4 text-center">Career Path</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-center">Where I've <span className="text-foreground/40 font-light italic">Worked</span></h3>
        </motion.div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative grid md:grid-cols-[120px_1fr] gap-8"
            >
              <div className="flex flex-col items-center pt-2">
                <div className={`w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-3 grayscale group-hover:grayscale-0 transition-all duration-500 ${exp.invert ? 'invert' : ''}`}>
                  {exp.logo ? (
                    <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-xl font-bold text-white/20">{exp.company[0]}</span>
                  )}
                </div>
                <div className="hidden md:block w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent mt-8" />
              </div>

              <div>
                <div className="mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                    <h3 className="text-2xl font-bold text-foreground group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                    <span className="text-sm font-mono text-blue-400/60 uppercase tracking-widest">{exp.period}</span>
                  </div>
                  <h4 className="text-lg font-medium text-foreground/60">{exp.company}</h4>
                </div>

                <ul className="space-y-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-foreground/50 text-sm leading-relaxed flex gap-3">
                      <span className="text-blue-500/50 mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-blue-500/30" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
