import type { IconType } from 'react-icons';
import { FaJava, FaReact, FaAngular, FaDocker, FaGitAlt, FaLinux, FaHtml5, FaMicrosoft, FaCss3Alt } from 'react-icons/fa';
import {
  SiSpringboot, SiMysql, SiTailwindcss, SiNodedotjs, SiMongodb, SiKubernetes, SiRedis,
  SiBootstrap, SiTypescript, SiJavascript, SiPhp, SiExpress,
} from 'react-icons/si';
import { DiMsqlServer } from 'react-icons/di';
import { TbApi, TbLanguage, TbGitBranch, TbHierarchy3, TbTestPipe, TbUsersGroup, TbSitemap, TbBinaryTree } from 'react-icons/tb';

export const BASE = import.meta.env.BASE_URL;

/** First full-time role. Used to compute experience so the number stays current. */
export const CAREER_START = new Date(2023, 0, 1);

export function yearsOfExperience(now = new Date()) {
  const months = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth());
  return months / 12;
}

export const personalInfo = {
  name: 'Jaimik Chauhan',
  firstName: 'Jaimik',
  role: 'Full-Stack Software Engineer',
  currentRole: 'Software Developer',
  currentCompany: 'Addverb Technology',
  location: 'Noida, India',
  email: 'jaimik.chauhan06@gmail.com',
  linkedin: 'https://linkedin.com/in/jaimikchauhan64',
  github: 'https://github.com/jaimik64',
  resume: `${BASE}Jaimik_Chauhan_Resume.pdf`,
  photo: `${BASE}images/profile.jpg`,
  rotatingRoles: [
    'Java & Spring Boot APIs',
    'Angular & React frontends',
    'Microservices that scale',
    'Redis-cached, fast backends',
    'Reusable UI component systems',
  ],
  headline: 'I build scalable, user-centric web apps — end to end.',
  summary:
    'Specialising in Java (Spring Boot), Angular, React and TypeScript. I design RESTful APIs, tune backend performance and ship accessible, responsive frontends for enterprise warehouse platforms used by India’s leading fashion, grocery and beauty brands.',
  languages: ['English (Professional)', 'Hindi (Native)', 'Gujarati (Native)'],
};

/** 30-second recruiter snapshot. */
export const snapshot = {
  coreStack: ['Java', 'Spring Boot', 'Angular', 'React', 'TypeScript', 'MySQL', 'MSSQL', 'Redis'],
  strengths: ['RESTful APIs & microservices', 'Reusable component libraries', 'Performance & caching', 'Mentoring & code review'],
  workStyle: ['Agile / Scrum', 'CI/CD', 'Unit testing', 'System design'],
};

export const impact = [
  {
    value: 20,
    suffix: '+',
    title: 'Reusable Angular components',
    text: 'Built a shared Angular Material component library focused on responsiveness and cross-browser support — speeding up delivery across modules.',
  },
  {
    value: 0,
    display: 'Redis',
    title: 'Faster API responses',
    text: 'Introduced Redis caching and optimized SQL so Spring Boot APIs stay quick as warehouse data grows.',
  },
  {
    value: 0,
    display: 'i18n',
    title: 'Multi-region UIs',
    text: 'Shipped internationalization across product UIs so international users can work in their own language.',
  },
  {
    value: 0,
    display: 'Mentor',
    title: 'Mentoring & reviews',
    text: 'Mentor junior developers and review their code to raise reusability, testability and consistency.',
  },
];

export type Skill = { name: string; icon: IconType; color: string; core?: boolean };
export type SkillGroup = { id: string; label: string; blurb: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend',
    blurb: 'RESTful APIs and microservices in Java & Node.js — designed for reliability and speed.',
    skills: [
      { name: 'Java', icon: FaJava, color: '#f89820', core: true },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6db33f', core: true },
      { name: 'REST APIs', icon: TbApi, color: '#22d3ee', core: true },
      { name: 'Microservices', icon: TbHierarchy3, color: '#a78bfa', core: true },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
      { name: 'Express', icon: SiExpress, color: '#e2e8f0' },
      { name: 'PHP', icon: SiPhp, color: '#8892bf' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    blurb: 'Accessible, responsive interfaces and reusable component systems.',
    skills: [
      { name: 'Angular', icon: FaAngular, color: '#dd0031', core: true },
      { name: 'React.js', icon: FaReact, color: '#61dafb', core: true },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6', core: true },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', core: true },
      { name: 'Angular Material', icon: FaAngular, color: '#ff4081' },
      { name: 'i18n', icon: TbLanguage, color: '#a78bfa' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952b3' },
      { name: 'HTML5', icon: FaHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572b6' },
    ],
  },
  {
    id: 'data',
    label: 'Databases',
    blurb: 'Schema design, optimized SQL and caching strategies.',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479a1', core: true },
      { name: 'MSSQL', icon: DiMsqlServer, color: '#cc2927', core: true },
      { name: 'Redis', icon: SiRedis, color: '#dc382d', core: true },
      { name: 'MongoDB', icon: SiMongodb, color: '#47a248' },
      { name: 'SQL', icon: TbBinaryTree, color: '#22d3ee' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    blurb: 'Containers, pipelines and cloud — shipping on schedule with confidence.',
    skills: [
      { name: 'Docker', icon: FaDocker, color: '#2496ed', core: true },
      { name: 'CI/CD', icon: TbGitBranch, color: '#34d399', core: true },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326ce5' },
      { name: 'Azure', icon: FaMicrosoft, color: '#0078d4' },
      { name: 'Git', icon: FaGitAlt, color: '#f05032', core: true },
      { name: 'Linux / Unix', icon: FaLinux, color: '#fcc624' },
    ],
  },
  {
    id: 'practices',
    label: 'Practices',
    blurb: 'How I work with a team, not just what I code with.',
    skills: [
      { name: 'Agile / Scrum', icon: TbUsersGroup, color: '#f59e0b', core: true },
      { name: 'Code Review', icon: TbGitBranch, color: '#22d3ee', core: true },
      { name: 'Unit Testing', icon: TbTestPipe, color: '#34d399' },
      { name: 'System Design', icon: TbSitemap, color: '#a78bfa' },
      { name: 'DSA', icon: TbBinaryTree, color: '#f472b6' },
    ],
  },
];

/** Layers shown in the animated architecture diagram. */
export const architecture = [
  { id: 'client', title: 'Client', caption: 'Responsive, accessible, multi-language', tech: ['Angular', 'React', 'TypeScript', 'i18n'] },
  { id: 'api', title: 'API', caption: 'Clean REST contracts', tech: ['Spring Boot', 'Microservices', 'Node.js'] },
  { id: 'cache', title: 'Cache', caption: 'Fast responses under load', tech: ['Redis', 'Caching'] },
  { id: 'data', title: 'Data', caption: 'Schemas that scale', tech: ['MySQL', 'MSSQL', 'MongoDB'] },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  focus: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    role: 'Software Developer',
    company: 'Addverb Technology',
    location: 'Noida, India',
    period: 'Jan 2023 — Present',
    type: 'Full-time',
    focus: 'Full-Stack · Java Spring Boot · Angular · MSSQL · Microservices',
    current: true,
    summary: 'Enterprise warehouse-automation software for India’s leading fashion, grocery and beauty brands.',
    achievements: [
      'Architected and developed full-stack features across multiple enterprise modules, while mentoring junior developers and reviewing their code to improve reusability and reduce UI delivery time.',
      'Engineered 20+ generic, reusable Angular components with Angular Material UI, emphasizing responsiveness and cross-browser compatibility — accelerating delivery cycles.',
      'Built and maintained RESTful APIs in Java Spring Boot, integrated with Angular frontends for reliable, high-performance data exchange.',
      'Implemented multi-language support (i18n) to meet global client specifications, enabling international users across regions.',
      'Designed database schemas, wrote optimized SQL and managed full CRUD on MySQL and MSSQL, improving query efficiency.',
      'Optimized API response times with Redis caching, improving system performance and scalability.',
      'Took part in design and code reviews with peers and stakeholders, enforcing best practices for testability, style and accuracy.',
      'Contributed to CI/CD pipelines and Agile ceremonies, consistently delivering features on schedule.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'Angular Material', 'MSSQL', 'MySQL', 'Redis', 'Microservices', 'i18n', 'CI/CD'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'eInfoChips — An Arrow Company',
    location: 'Ahmedabad, India',
    period: 'May 2022 — Jul 2022',
    type: 'Internship',
    focus: 'Full-Stack · .NET · SQL · Inventory Management',
    summary: 'Inventory and stock-management platform for bookstore owners.',
    achievements: [
      'Developed a .NET full-stack web application for bookstore inventory and stock management — frontend UI and backend services.',
      'Designed intuitive interfaces and built robust backend services for stock-level management and CRUD operations.',
      'Debugged and resolved system issues, analysing root causes and their impact on functionality and data accuracy.',
    ],
    stack: ['.NET', 'C#', 'SQL', 'HTML / CSS'],
  },
];

export const education = [
  {
    institution: 'Institute of Technology, Nirma University',
    degree: 'B.E., Computer Science',
    period: '2020 — 2023',
    score: 'GPA 8.23 / 10',
  },
  {
    institution: 'B & B Institute of Technology, GTU',
    degree: 'Diploma, Computer Engineering',
    period: '2017 — 2020',
    score: 'GPA 9.81 / 10',
  },
];

export type Project = {
  title: string;
  role: string;
  period: string;
  kind: string;
  problem: string;
  solution: string;
  highlights: string[];
  tags: string[];
  codeLink?: string;
  accent: [string, string];
  endpoint: string;
};

export const projects: Project[] = [
  {
    title: 'Banking Document Reviewer',
    role: 'Frontend Developer',
    period: 'Mar — Jul 2023',
    kind: 'FinTech · Client project',
    problem: 'Financial analysts at a banking client were reviewing customer account statements slowly and by hand.',
    solution: 'A React.js app that reviews statements at scale, analyses transaction patterns and calculates credit & loan eligibility.',
    highlights: ['Transaction-pattern analysis', 'Credit & loan eligibility engine', 'UI iterated with stakeholder feedback'],
    tags: ['React.js', 'JavaScript', 'Tailwind CSS'],
    accent: ['#22d3ee', '#3b82f6'],
    endpoint: 'POST /statements/analyze',
  },
  {
    title: 'Rental Order Management',
    role: 'Full-Stack Developer',
    period: 'Jun 2021',
    kind: 'Operations · Full stack',
    problem: 'A Sherwani & photo-shoot rental business kept double-booking the same SKU for the same time slot.',
    solution: 'An order-management system with backend conflict detection that blocks duplicate bookings and cuts operational errors.',
    highlights: ['SKU-level conflict detection', 'Rental inventory'],
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    accent: ['#f59e0b', '#ef4444'],
    endpoint: 'POST /orders/reserve',
  },
  {
    title: 'T-Shirt Store Management',
    role: 'Full-Stack Developer',
    period: 'Aug 2022',
    kind: 'E-commerce · MERN',
    problem: 'A merch store needed one place to manage product listings and incoming orders.',
    solution: 'A full-stack MERN e-commerce admin for products, inventory and order handling.',
    highlights: ['Products & orders API', 'React admin UI'],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    accent: ['#34d399', '#22d3ee'],
    endpoint: 'GET /api/orders',
  },
  {
    title: 'Mess Eats',
    role: 'Full-Stack Developer',
    period: 'Open source',
    kind: 'MERN · Full stack',
    problem: 'Students and bachelors struggled to track and manage daily meals from local messes.',
    solution: 'A responsive MERN app for menus, subscriptions and daily meal tracking.',
    highlights: ['REST API with Express', 'MongoDB data model'],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    codeLink: 'https://github.com/jaimik64/MERN_Mess_Eats',
    accent: ['#a78bfa', '#ec4899'],
    endpoint: 'GET /api/meals/today',
  },
  {
    title: 'Donation Management System',
    role: 'Full-Stack Developer',
    period: 'Open source',
    kind: 'Non-profit · Full stack',
    problem: 'NGOs needed an organised platform to manage and track donations.',
    solution: 'A PHP + MySQL platform with structured admin workflows for donors and campaigns.',
    highlights: ['Admin workflows', 'Relational schema'],
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    codeLink: 'https://github.com/jaimik64/pro_donate',
    accent: ['#3b82f6', '#a78bfa'],
    endpoint: 'GET /donations?status=open',
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
