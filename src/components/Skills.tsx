import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { Code, Terminal, Server, Database, Settings, RefreshCw } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import { portfolioData } from "../data/portfolioData";

const categoryIcons: Record<string, React.ReactNode> = {
  "Languages": <Code className="w-5 h-5 text-accent-purple" />,
  "Frontend": <Terminal className="w-5 h-5 text-accent-green" />,
  "Backend & Libraries": <Server className="w-5 h-5 text-accent-purple" />,
  "Database": <Database className="w-5 h-5 text-accent-green" />,
  "Developer Tools": <Settings className="w-5 h-5 text-accent-purple" />,
};

export const Skills: React.FC = () => {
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
    <section id="skills" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Technical Skills" subtitle="Languages, frameworks, databases, and tools I use to build applications." />

        {/* Stagger animated Grid of categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioData.skills.map((category) => (
            <GlassCard
              key={category.title}
              variants={cardVariants}
              glowColor={category.title.includes("Frontend") || category.title.includes("Database") ? "green" : "purple"}
              className="flex flex-col justify-between h-full hover:border-accent-purple/20 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Header with icon */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                  {categoryIcons[category.title] || <Code className="w-5 h-5 text-accent-purple" />}
                  <h3 className="font-heading font-bold text-lg text-white">{category.title}</h3>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      whileHover={{ scale: 1.05 }}
                      className="text-xs font-body font-semibold px-3 py-1.5 rounded-lg bg-white/3 border border-white/5 text-text-secondary hover:border-white/10 hover:text-white transition-colors duration-200"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </motion.div>

        {/* Currently Learning Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <GlassCard glowColor="purple" className="border-accent-purple/20 bg-bg-secondary/20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-purple opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-purple"></span>
                </div>
                <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                  Currently Mastering
                  <RefreshCw className="w-4 h-4 text-accent-purple animate-spin" style={{ animationDuration: "6s" }} />
                </h3>
              </div>

              {/* Learning items */}
              <div className="flex flex-wrap gap-6">
                {portfolioData.currentlyLearning.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 bg-white/2 border border-white/5 px-4 py-2 rounded-xl">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm font-semibold font-body text-text-secondary">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
export default Skills;
