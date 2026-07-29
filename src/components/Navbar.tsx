import React, { useState, useEffect } from "react";
import { Menu, X, ArrowDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "../config/siteConfig";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("light") ? "light" : "dark";
    }
    return "dark";
  });

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (newTheme === "light") {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  // Track scroll position for header glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track scroll position to update active section (ScrollSpy)
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 120; // offset for nav bar

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    // Initial run
    handleScrollSpy();

    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // navbar height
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-bg-primary/75 backdrop-blur-md border-b border-border-color py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center gap-1.5 font-heading font-extrabold text-xl tracking-tight text-text-primary group"
          >
            <span className="text-accent-purple tracking-normal group-hover:scale-105 transition-transform duration-300">&lt;S/&gt;</span>
            <span>Sana</span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden xl:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-[13px] font-medium font-body relative py-1 transition-colors duration-300 ${
                  activeSection === item.id ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-purple to-accent-green rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Action (Resume & Theme Toggle) */}
          <div className="hidden xl:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-primary hover:text-accent-purple hover:bg-white/10 transition-all duration-300 cursor-pointer flex items-center justify-center group"
              aria-label="Toggle Theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-yellow-500 group-hover:rotate-45 transition-transform duration-500" />
              ) : (
                <Moon className="w-4 h-4 text-accent-purple" />
              )}
            </button>
            <a
              href={siteConfig.personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-accent-purple to-accent-green text-white font-body font-semibold text-[13px] rounded-lg px-4 py-2 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300 active:scale-95"
            >
              <span>Resume</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Toggle Hamburg button & Theme Toggle */}
          <div className="xl:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-text-primary hover:text-accent-purple hover:bg-white/10 transition-all duration-300 cursor-pointer flex items-center justify-center group"
              aria-label="Toggle Theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-yellow-500 group-hover:rotate-45 transition-transform duration-500" />
              ) : (
                <Moon className="w-4 h-4 text-accent-purple" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-primary hover:text-accent-purple transition-colors p-1"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[70px] z-40 w-full h-[calc(100vh-70px)] bg-bg-primary/95 backdrop-blur-lg flex flex-col items-center justify-center p-6 xl:hidden"
          >
            <nav className="flex flex-col items-center gap-6 mb-8">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-xl font-semibold font-heading transition-colors ${
                    activeSection === item.id ? "text-accent-purple" : "text-text-secondary hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href={siteConfig.personalInfo.resumeUrl}
              download
              onClick={() => setIsOpen(false)}
              className="w-full max-w-[280px] text-center bg-gradient-to-r from-accent-purple to-accent-green text-white font-body font-bold text-base rounded-xl py-3 shadow-lg hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300"
            >
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
