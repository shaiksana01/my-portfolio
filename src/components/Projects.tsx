import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { Github } from "./BrandIcons";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import Button from "./Button";
import { portfolioData } from "../data/portfolioData";

export const Projects: React.FC = () => {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Projects" subtitle="A showcase of some projects I've built." />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioData.projects.map((project) => {
            if (!project.isComingSoon) {
              // Featured Project Card
              return (
                <GlassCard
                  key={project.title}
                  variants={cardVariants}
                  glowColor="purple"
                  className="md:col-span-2 lg:col-span-3 flex flex-col lg:grid lg:grid-cols-12 gap-6 p-8 border-accent-purple/20 bg-gradient-to-br from-bg-secondary/40 to-bg-primary/20 hover:scale-[1.005] cursor-pointer"
                >
                  {/* Featured Left column: Details */}
                  <div className="lg:col-span-7 flex flex-col justify-between text-left">
                    <div className="space-y-4">
                      <span className="inline-flex text-[10px] font-bold font-heading px-2.5 py-1 bg-accent-purple/10 border border-accent-purple/25 text-accent-purple tracking-widest uppercase rounded-full">
                        Featured Project
                      </span>
                      <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm md:text-base text-text-secondary leading-relaxed font-body">
                        {project.description}
                      </p>

                      {/* Key Checklist Features */}
                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-2.5 font-heading">Key Implementation Core:</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-text-secondary font-body">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-center gap-2">
                              <Check className="w-3.5 h-3.5 text-accent-green flex-shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tech stack & Actions */}
                    <div className="mt-6 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-white/2 border border-white/5 text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 pt-2">
                        <Button
                          variant="outline"
                          href={project.githubUrl}
                          className="px-5 py-2.5"
                          icon={<Github className="w-4 h-4" />}
                        >
                          GitHub Rep
                        </Button>
                        <Button
                          variant="disabled"
                          className="px-5 py-2.5"
                          icon={<Lock className="w-4 h-4" />}
                        >
                          Coming Soon (Demo)
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Featured Right column: Visual illustration */}
                  <div className="lg:col-span-5 h-[240px] lg:h-full min-h-[220px] rounded-xl border border-white/5 bg-bg-primary/50 relative overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 to-accent-green/5 blur-xl pointer-events-none" />
                    
                    {/* Dashboard Mockup graphic inside card */}
                    <div className="w-full h-full max-w-[280px] bg-bg-secondary/70 border border-white/6 rounded-lg p-3 flex flex-col font-mono text-[10px] space-y-2 text-left relative z-10">
                      <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
                        <span className="text-accent-purple font-bold">Investigation Dashboard</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-green"></span>
                      </div>
                      <div className="flex justify-between text-text-muted">
                        <span>Cases Logged</span>
                        <span className="text-white font-bold">148</span>
                      </div>
                      <div className="flex justify-between text-text-muted">
                        <span>Digital Files</span>
                        <span className="text-white font-bold">29 Active</span>
                      </div>
                      <div className="flex justify-between text-text-muted">
                        <span>Integrity Hash</span>
                        <span className="text-accent-purple font-semibold">Verified</span>
                      </div>
                      <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-purple" style={{ width: "70%" }}></div>
                      </div>
                      <div className="text-[8px] text-text-muted pt-2 border-t border-white/5">
                        SELECT * FROM cases ORDER BY date DESC;
                      </div>
                    </div>
                  </div>
                </GlassCard>
              );
            } else {
              // Coming Soon Placeholder Cards
              return (
                <GlassCard
                  key={project.title}
                  variants={cardVariants}
                  enableTilt={true}
                  className="flex flex-col justify-between h-[280px] border-dashed border-white/10 hover:border-accent-purple/20 bg-white/[0.005] hover:scale-[1.01] cursor-pointer text-left"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xl">🛠️</span>
                      <span className="text-[10px] font-mono text-text-muted font-semibold uppercase tracking-wider">Pipeline Node</span>
                    </div>
                    <h3 className="text-lg font-heading font-extrabold text-white/70">
                      {project.title}
                    </h3>
                    <p className="text-xs text-text-muted font-body leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4">
                    {/* Progress Bar Simulation */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-mono text-text-muted">
                        <span>Orchestration Phase</span>
                        <span>
                          {project.title.includes("SaaS") ? "30%" : project.title.includes("Visualizer") ? "15%" : "0%"}
                        </span>
                      </div>
                      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-accent-purple to-accent-green" 
                          style={{ 
                            width: project.title.includes("SaaS") ? "30%" : project.title.includes("Visualizer") ? "15%" : "0%" 
                          }} 
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((t) => (
                        <span key={t} className="text-[9px] font-mono text-text-muted bg-white/2 border border-white/5 px-2 py-0.5 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              );
            }
          })}
        </motion.div>
      </div>
    </section>
  );
};
export default Projects;
