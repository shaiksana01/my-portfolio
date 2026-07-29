import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import { portfolioData } from "../data/portfolioData";

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Education" subtitle="My academic details and focus areas." />

        <div className="max-w-3xl mx-auto mt-12 text-left">
          {portfolioData.education.map((edu) => (
            <div key={edu.school} className="relative pl-8 border-l border-accent-green/30">
              {/* Chronology Marker Bullet */}
              <div className="absolute left-0 top-1 -translate-x-1/2 z-20 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-5 h-5 rounded-full bg-accent-green border-4 border-bg-primary shadow-lg shadow-accent-green/50 flex items-center justify-center"
                >
                  <GraduationCap className="w-2.5 h-2.5 text-white" />
                </motion.div>
              </div>

              {/* Education card details */}
              <GlassCard
                glowColor="green"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="hover:border-white/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4 mb-4">
                  <div>
                    <h3 className="font-heading font-extrabold text-xl md:text-2xl text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="font-heading font-semibold text-base text-accent-green mt-0.5">
                      {edu.major}
                    </h4>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs font-mono text-text-muted gap-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      Bengaluru, Karnataka
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🏢</span>
                    <span className="font-heading font-bold text-white text-base">{edu.school}</span>
                  </div>
                  <p className="text-text-secondary font-body text-xs md:text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Education;
