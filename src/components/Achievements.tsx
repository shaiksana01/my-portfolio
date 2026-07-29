import React from "react";
import { Trophy, Award } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import { portfolioData } from "../data/portfolioData";

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Achievements" subtitle="Recognition, certifications, and hackathons." />

        <div className="max-w-3xl mx-auto mt-12 text-left">
          {portfolioData.achievements.map((item) => (
            <GlassCard
              key={item.title}
              glowColor="purple"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="hover:scale-[1.01] flex flex-col sm:flex-row gap-6 items-start border-accent-purple/20 p-8 cursor-pointer"
            >
              {/* Trophy Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center text-accent-purple flex-shrink-0 shadow-lg shadow-accent-purple/10 animate-bounce" style={{ animationDuration: "3s" }}>
                <Trophy className="w-8 h-8" />
              </div>

              {/* Achievement Text Content */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="font-heading font-extrabold text-xl md:text-2xl text-white">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-accent-purple font-mono font-bold uppercase tracking-wider">
                    <Award className="w-4 h-4" />
                    <span>{item.issuer}</span>
                  </div>
                </div>
                
                <p className="text-text-secondary font-body text-xs md:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Achievements;
