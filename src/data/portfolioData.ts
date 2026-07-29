export interface Skill {
  name: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  isComingSoon?: boolean;
}

export interface Education {
  degree: string;
  major: string;
  school: string;
  period: string;
  description: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  description: string;
  icon: string;
}

export const portfolioData = {
  skills: [
    {
      title: "Languages",
      skills: [{ name: "Python" }, { name: "JavaScript" }, { name: "PHP" }, { name: "SQL" }],
    },
    {
      title: "Frontend",
      skills: [{ name: "HTML5" }, { name: "CSS3" }, { name: "Vanilla JS" }],
    },
    {
      title: "Backend & Libraries",
      skills: [{ name: "Streamlit" }],
    },
    {
      title: "Database",
      skills: [{ name: "SQLite" }, { name: "Database Design" }],
    },
    {
      title: "Developer Tools",
      skills: [{ name: "Git" }, { name: "GitHub" }, { name: "VS Code" }],
    },
  ] as SkillCategory[],
  
  currentlyLearning: [
    { name: "Node.js", icon: "🚀" },
    { name: "Express.js", icon: "⚡" },
    { name: "MongoDB", icon: "🍃" },
    { name: "REST APIs", icon: "🔗" }
  ],

  experience: [
    {
      role: "Backend Developer Intern",
      company: "Vyonex",
      period: "Current",
      description: "Working on backend application development, database integration, API development, debugging, and collaborating with development teams to build scalable software solutions while gaining real-world industry experience.",
      technologies: ["Backend Development", "REST APIs", "Database Management", "Bug Fixing", "Software Optimization", "Team Collaboration"],
    },
    {
      role: "Web Development Intern",
      company: "Unified Mentor",
      period: "June - August 2024",
      description: "Worked on responsive web development projects using HTML, CSS, JavaScript, and modern web development concepts while improving frontend development skills.",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Web Development", "Frontend Development"],
    },
  ] as Experience[],

  projects: [
    {
      title: "Crime Investigation System",
      description: "A Python-based cybercrime investigation platform designed to streamline digital evidence collection and case workflows.",
      features: [
        "Interactive Streamlit Dashboard",
        "SQLite Database integration",
        "Digital evidence tracking",
        "Case file status updates",
        "Efficient workflow management",
      ],
      technologies: ["Python", "SQLite", "Streamlit"],
      githubUrl: "https://github.com/shaiksana01/Crime-Investigation-System",
      liveUrl: undefined,
      isComingSoon: false,
    },
  ] as Project[],

  education: [
    {
      degree: "Bachelor of Technology",
      major: "Computer Science Engineering (Artificial Intelligence & Machine Learning)",
      school: "Presidency University",
      period: "2023 – 2027",
      description: "Entering final year of B.Tech. Focus areas include computer algorithms, database architecture, neural networks, and web services.",
    },
  ] as Education[],

  achievements: [
    {
      title: "Namma Suraksha Hackathon",
      issuer: "Participation & Design Certificate",
      description: "Built and presented a prototype design for a real-world safety tracking system.",
      icon: "🏆",
    },
  ] as Achievement[],
};
