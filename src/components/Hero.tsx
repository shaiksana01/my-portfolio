import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Download, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { siteConfig } from "../config/siteConfig";
import Button from "./Button";

export const Hero: React.FC = () => {
  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const techChips = ["Python", "JavaScript", "PHP", "SQL", "HTML", "CSS", "Git", "GitHub"];

  return (
    <section id="home" className="min-h-screen pt-36 pb-20 flex items-center justify-center relative z-10 overflow-hidden text-center">
      <div className="max-w-4xl mx-auto px-6 w-full flex flex-col items-center justify-center space-y-8">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-green/8 border border-accent-green/20 text-accent-green text-[13px] font-semibold tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
            </span>
            {siteConfig.personalInfo.availability}
          </div>
        </motion.div>

        {/* Greetings Heading */}
        <div className="space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-white text-lg md:text-xl font-medium font-body block"
          >
            Hello, I'm
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold font-heading tracking-tight"
          >
            <span className="text-accent-purple">
              Shaik Sana
            </span>
          </motion.h1>
        </div>

        {/* Title/Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xl md:text-2xl font-semibold font-heading text-text-secondary"
        >
          Backend Developer Intern &amp; Full Stack Developer
        </motion.p>

        {/* Narrative description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-text-secondary font-body text-base md:text-lg max-w-2xl leading-relaxed"
        >
          {siteConfig.personalInfo.description}
        </motion.p>

        {/* CTA Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 pt-2"
        >
          <Button
            variant="primary"
            href={siteConfig.personalInfo.resumeUrl}
            download="Shaik_Sana_Resume.pdf"
            icon={<Download className="w-4 h-4" />}
          >
            Download Resume
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleNavClick("projects")}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            View Projects
          </Button>
          <Button
            variant="outline"
            onClick={() => handleNavClick("contact")}
          >
            Contact Me
          </Button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center gap-4 pt-4 justify-center"
        >
          <a
            href={siteConfig.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/3 border border-white/5 text-text-secondary hover:text-white hover:border-accent-purple/35 hover:-translate-y-1 transition-all duration-300 shadow-md"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={siteConfig.personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/3 border border-white/5 text-text-secondary hover:text-white hover:border-accent-purple/35 hover:-translate-y-1 transition-all duration-300 shadow-md"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${siteConfig.personalInfo.email}`}
            className="p-3 rounded-full bg-white/3 border border-white/5 text-text-secondary hover:text-white hover:border-accent-purple/35 hover:-translate-y-1 transition-all duration-300 shadow-md"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={`tel:${siteConfig.personalInfo.phone}`}
            className="p-3 rounded-full bg-white/3 border border-white/5 text-text-secondary hover:text-white hover:border-accent-purple/35 hover:-translate-y-1 transition-all duration-300 shadow-md"
            aria-label="Call Mobile"
          >
            <Phone className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Tech Stack Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="pt-6 space-y-3 text-center"
        >
          <span className="text-[11px] font-bold tracking-widest text-text-muted uppercase font-heading block">Core Technologies</span>
          <div className="flex flex-wrap justify-center gap-2 max-w-xl">
            {techChips.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-white/2 border border-white/5 text-text-secondary hover:border-accent-purple/20 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Floating scroll indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-text-muted cursor-pointer" onClick={() => handleNavClick("about")}>
        <span className="text-[10px] font-heading font-medium tracking-widest uppercase">Scroll Down</span>
        <div className="w-[18px] h-[30px] border border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 h-1.5 bg-accent-purple rounded-full"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
