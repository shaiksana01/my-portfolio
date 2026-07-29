import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

interface FactCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

const FactCard: React.FC<FactCardProps> = ({ icon, title, description, delay }) => {
  return (
    <GlassCard
      glowColor="purple"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      className="flex items-center gap-4 hover:scale-[1.02] cursor-pointer"
    >
      <div className="w-12 h-12 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center text-2xl flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-heading font-bold text-white text-base md:text-lg">{title}</h3>
        <p className="font-body text-xs md:text-sm text-text-secondary">{description}</p>
      </div>
    </GlassCard>
  );
};

export const About: React.FC = () => {
  const facts = [
    { icon: "🎓", title: "Final Year Student", description: "Presidency University B.Tech (2023 - 2027)" },
    { icon: "💼", title: "Backend Intern", description: "Currently working at Vyonex" },
    { icon: "💻", title: "Full Stack Developer", description: "Building apps with Python, JS, SQL, Streamlit" },
    { icon: "🤖", title: "AI & ML Student", description: "Specializing in Intelligent Systems & Data Norms" },
    { icon: "📍", title: "Anantapur", description: "Based in Andhra Pradesh, India" },
  ];

  return (
    <section id="about" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="About Me" subtitle="My academic background, technical focus, and internship experience." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Biography Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <p className="text-lg md:text-xl font-medium font-body text-white leading-relaxed">
              I'm currently pursuing a Bachelor of Technology in Computer Science Engineering (Artificial Intelligence &amp; Machine Learning) at Presidency University, entering my final year.
            </p>
            
            <p className="text-sm md:text-base text-text-secondary font-body leading-relaxed">
              I have a strong passion for backend system engineering, database design, REST APIs, and responsive full-stack web applications. I love taking complex, real-world problems and translating them into elegant, optimized code.
            </p>

            <p className="text-sm md:text-base text-text-secondary font-body leading-relaxed">
              Currently, as a Backend Developer Intern at <strong>Vyonex</strong>, I am gaining experience in structuring APIs, optimizing SQL databases, and working alongside senior developers. Previously, I completed a Web Development Internship at <strong>Unified Mentor</strong>, which helped me master frontend layout systems.
            </p>
          </motion.div>

          {/* Right Column: Quick Stats cards grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-1 gap-4">
            {facts.map((fact, index) => (
              <FactCard
                key={fact.title}
                icon={fact.icon}
                title={fact.title}
                description={fact.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
