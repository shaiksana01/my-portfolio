import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import { portfolioData } from "../data/portfolioData";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Work Experience" subtitle="My professional internships and work history." />

        <div className="relative max-w-4xl mx-auto mt-16">
          {/* Central Line (Desktop Only) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-purple via-accent-green to-transparent -translate-x-1/2" />

          {/* Timeline items list */}
          <div className="space-y-12">
            {portfolioData.experience.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.company}
                  className={`flex flex-col md:flex-row relative items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Bullet indicator */}
                  <div className="absolute left-8 md:left-1/2 top-6 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
                      className={`w-6 h-6 rounded-full border-4 border-bg-primary flex items-center justify-center shadow-lg ${
                        isEven ? "bg-accent-purple shadow-accent-purple/50" : "bg-accent-green shadow-accent-green/50"
                      }`}
                    >
                      <Briefcase className="w-2.5 h-2.5 text-white" />
                    </motion.div>
                  </div>

                  {/* Timeline Card Wrapper */}
                  <div className="w-full md:w-[45%] pl-16 md:pl-0">
                    <GlassCard
                      glowColor={isEven ? "purple" : "green"}
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
                      className="hover:-translate-y-1 hover:border-white/10 cursor-pointer text-left"
                    >
                      {/* Period details */}
                      <div className="flex items-center gap-1.5 text-xs text-text-muted font-mono mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.period}</span>
                      </div>

                      {/* Role and Company */}
                      <div className="mb-4">
                        <h3 className="font-heading font-extrabold text-xl text-white">{item.role}</h3>
                        <h4 className={`font-heading font-semibold text-sm ${
                          isEven ? "text-accent-purple" : "text-accent-green"
                        }`}>{item.company}</h4>
                      </div>

                      {/* Description */}
                      <p className="text-text-secondary font-body text-xs md:text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Technologies Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-md ${
                              isEven
                                ? "bg-accent-purple/10 text-accent-purple border border-accent-purple/15"
                                : "bg-accent-green/10 text-accent-green border border-accent-green/15"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Experience;
