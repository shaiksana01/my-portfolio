import React from "react";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./BrandIcons";
import { siteConfig } from "../config/siteConfig";

export const Footer: React.FC = () => {
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-[#0b0f19] border-t border-white/5 py-12 relative z-10 text-left">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Upper part: Logo and navigation */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-3">
            <a 
              href="#home" 
              onClick={handleLogoClick}
              className="font-heading font-extrabold text-xl tracking-tight text-white"
            >
              &lt;S/&gt; Sana
            </a>
            <p className="font-body text-xs md:text-sm text-text-muted max-w-sm">
              Backend Developer Intern | Full Stack Developer | B.Tech CSE (AI &amp; ML) Student entering final year.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs md:text-sm">
            <a href="#about" className="text-text-muted hover:text-white transition-colors duration-200">About</a>
            <a href="#skills" className="text-text-muted hover:text-white transition-colors duration-200">Skills</a>
            <a href="#experience" className="text-text-muted hover:text-white transition-colors duration-200">Experience</a>
            <a href="#projects" className="text-text-muted hover:text-white transition-colors duration-200">Projects</a>
            <a href="#github" className="text-text-muted hover:text-white transition-colors duration-200">GitHub</a>
            <a href="#contact" className="text-text-muted hover:text-white transition-colors duration-200">Contact</a>
          </div>
        </div>

        {/* Lower part: Copyright and Social links */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-white/5 pt-8">
          <div className="text-xs text-text-muted font-body">
            &copy; {new Date().getFullYear()} Shaik Sana. Designed &amp; Developed by <span className="text-accent-purple font-semibold">Shaik Sana</span>.
          </div>
          
          <div className="flex gap-4">
            <a 
              href={siteConfig.personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-muted hover:text-accent-purple transition-colors duration-200"
              aria-label="GitHub Link"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={siteConfig.personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-text-muted hover:text-accent-purple transition-colors duration-200"
              aria-label="LinkedIn Link"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={`mailto:${siteConfig.personalInfo.email}`} 
              className="text-text-muted hover:text-accent-purple transition-colors duration-200"
              aria-label="Email Link"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
