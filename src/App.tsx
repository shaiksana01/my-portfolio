import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "./config/siteConfig";

// Components
import AnimatedBackground from "./components/AnimatedBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Github from "./components/Github";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for progress indicators & back to top triggers
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": siteConfig.personalInfo.name,
    "jobTitle": siteConfig.personalInfo.title,
    "url": siteConfig.personalInfo.github,
    "sameAs": [
      siteConfig.personalInfo.linkedin,
      siteConfig.personalInfo.github
    ],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Presidency University"
    },
    "description": siteConfig.personalInfo.description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Anantapur",
      "addressRegion": "Andhra Pradesh",
      "addressCountry": "India"
    },
    "email": siteConfig.personalInfo.email,
    "telephone": siteConfig.personalInfo.phone
  };

  return (
    <div className="relative text-white min-h-screen font-body select-none overflow-x-hidden">
      {/* SEO Headers via Helmet */}
      <Helmet>
        <title>{siteConfig.seo.title}</title>
        <meta name="description" content={siteConfig.seo.description} />
        <link rel="canonical" href={siteConfig.seo.url} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteConfig.seo.url} />
        <meta property="og:title" content={siteConfig.seo.title} />
        <meta property="og:description" content={siteConfig.seo.description} />
        <meta property="og:image" content={siteConfig.seo.image} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={siteConfig.seo.url} />
        <meta property="twitter:title" content={siteConfig.seo.title} />
        <meta property="twitter:description" content={siteConfig.seo.description} />
        <meta property="twitter:image" content={siteConfig.seo.image} />

        {/* Schema.org Person JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify(schemaJsonLd)}
        </script>
      </Helmet>

      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-accent-purple to-accent-green z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Custom Animated Aura Grid Background */}
      <AnimatedBackground />

      {/* Layout Sections */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Achievements />
          <Github />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Floating Back To Top Button */}
      <button
        onClick={handleBackToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-full bg-bg-secondary/70 backdrop-blur-md border border-white/5 text-white hover:bg-accent-purple hover:border-accent-purple/35 hover:-translate-y-1 transition-all duration-500 z-40 shadow-lg cursor-pointer ${
          showBackToTop ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
        }`}
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
};

export default App;
