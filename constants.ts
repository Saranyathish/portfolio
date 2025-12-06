import { Experience, Project, Skill, EducationItem } from './types';

export const RESUME_DATA = {
  name: "N R Saranya",
  initials: "NR",
  roles: ["React Developer", "Frontend Team Lead", "Agile Project Coordinator"],
  location: "Chennai, Tamil Nadu",
  contact: {
    phone: "+91 99948 17997",
    email: "nrsaranya17@gmail.com",
    linkedin: "https://linkedin.com", // Placeholder
    github: "https://github.com" // Placeholder
  },
  summary: "Results-driven React Developer and Frontend Team Lead with 3+ years of experience in building scalable web applications and coordinating Agile-based development. Skilled in React.js, JavaScript, Node.js, Material UI, MongoDB, and REST API integration. Strong expertise in sprint planning, backlog grooming, daily standups, and cross-functional team coordination.",
  personalAttributes: [
    "Strong team leadership and Agile coordination skills",
    "Excellent communication and problem-solving abilities",
    "Quick learner with adaptability to new technologies"
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    id: "dsat",
    role: "Team Lead | React Developer | Agile Project Coordinator",
    company: "Dynamic Solutions and Advanced Technologies (DSAT Global)",
    duration: "2023 – Present",
    description: [
      "Leading frontend development for SaaS and logistics platforms using React.js, Material UI, and AG Grid.",
      "Managing multiple Agile projects (Alkanz, Route Optimization, DMS SaaS) using Scrum methodology.",
      "Driving sprint planning, backlog refinement, task assignments, and daily standups.",
      "Creating Epics, User Stories, Acceptance Criteria, and sprint documentation.",
      "Collaborating with Backend, QA, and UX teams for seamless sprint execution.",
      "Preparing weekly sprint reports and communicating updates to stakeholders."
    ]
  },
  {
    id: "bhavani",
    role: "Junior Structural Engineer",
    company: "Bhavani Foundation, Chennai",
    duration: "2012 – 2019",
    description: [
      "Managed structural design, planning, and site execution for civil projects.",
      "Applied engineering principles to ensure structural integrity and safety standards.",
      "Coordinated with architects and clients to deliver projects on time."
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "mern",
    degree: "MERN Stack Development Certification",
    institution: "Soft Logic Academy",
    year: "2022"
  },
  {
    id: "be",
    degree: "B.E – Civil Engineering",
    institution: "Vel Tech High Tech Engineering College",
    year: ""
  },
  {
    id: "diploma",
    degree: "Diploma – Civil Engineering",
    institution: "Govt Women's Polytechnic Coimbatore",
    year: ""
  }
];

export const PROJECTS: Project[] = [
  {
    id: "alkanz",
    title: "Alkanz Mobile & Web Application",
    tech: ["React.js", "Material UI", "OpenProject", "Redux"],
    description: [
      "Led frontend development using React.js and Material UI.",
      "Created Epics, User Stories, and sprint tasks in OpenProject.",
      "Developed reusable UI components and implemented responsive screens.",
      "Generated daily and sprint-based progress reports."
    ],
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "route-opt",
    title: "Route Optimization System",
    tech: ["React.js", "HERE Maps API", "AG Grid", "Django REST"],
    description: [
      "Developed real-time route visualization UI using HERE Maps API.",
      "Integrated AG Grid for large routing datasets.",
      "Collaborated with backend developers to integrate Django REST APIs.",
      "Managed sprint activities and cross-team coordination."
    ],
    image: "https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "dms",
    title: "Dock Management System (DMS SaaS)",
    tech: ["React.js", "Material UI", "Node.js", "MongoDB"],
    description: [
      "Built tenant, dock, appointment, and gate modules using React.js and Material UI.",
      "Integrated REST APIs built using Node.js and MongoDB.",
      "Managed sprint planning, reviews, retrospectives, and burndown tracking.",
      "Ensured defect-free releases by coordinating with QA teams."
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
  }
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React.js", level: 95, category: "Frontend" },
  { name: "JavaScript (ES6+)", level: 90, category: "Frontend" },
  { name: "HTML5", level: 95, category: "Frontend" },
  { name: "CSS3", level: 95, category: "Frontend" },
  { name: "Next.js", level: 85, category: "Frontend" },
  { name: "Material UI", level: 90, category: "Frontend" },
  { name: "Bootstrap", level: 85, category: "Frontend" },
  { name: "AG Grid", level: 80, category: "Frontend" },
  
  // Backend
  { name: "Node.js", level: 75, category: "Backend" },
  { name: "Express.js", level: 70, category: "Backend" },
  { name: "Django REST", level: 65, category: "Backend" },
  
  // Database
  { name: "MongoDB", level: 70, category: "Database" },
  
  // Tools
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "OpenProject", level: 85, category: "Tools" },
  { name: "Scrum Boards", level: 90, category: "Tools" },
  
  // APIs
  { name: "HERE Maps", level: 80, category: "Other" },
  { name: "RESTful APIs", level: 90, category: "Other" },
  
  // Agile
  { name: "Sprint Planning", level: 95, category: "Agile" },
  { name: "Backlog Grooming", level: 90, category: "Agile" },
  { name: "Documentation", level: 90, category: "Agile" }
];

export const SYSTEM_INSTRUCTION = `You are an AI assistant for N R Saranya's professional portfolio.
Your persona is professional, knowledgeable, and polite.
Use the following context to answer questions:

Name: N R Saranya
Current Role: Team Lead & React Developer at DSAT Global (2023-Present).
Skills: React.js, Node.js, Agile/Scrum, Team Management, Material UI, AG Grid.
Projects: Alkanz (Logistics), Route Optimization (HERE Maps), DMS SaaS.
Education: MERN Stack Certified, B.E Civil Engineering.
Location: Chennai.
Contact: nrsaranya17@gmail.com

Answer questions briefly and highlight her leadership and technical capabilities.`;