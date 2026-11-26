import type {
  ProjectItem,
  CertificationItem,
  AchievementItem,
  SkillGroup,
} from '../types/portfolio';

export const PROFILE_DATA = {
  name: 'Rohan Ahirwar',
  initials: 'RA',
  headline: 'Web Developer | Cybersecurity Enthusiast',
  heroHeadline: 'Web Developer & Cybersecurity Enthusiast',
  summary:
    'BCA student interested in web development and cybersecurity. Familiar with HTML, CSS, basic JavaScript, and basic C programming, with foundational exposure to cybersecurity topics through completed courses and certificates. Has worked on a responsive portfolio website and an OMR Sheet Management System. Interested in learning emerging technologies, including AI and ML, and applying technical knowledge through practical projects.',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Vikramaditya College, Bhopal, Madhya Pradesh',
    period: '2026–2029',
    status: 'Currently Pursuing | Expected Graduation: 2029',
  },
  contact: {
    phone: '7223008721',
    email: 'rohantheediter@gmail.com',
    location: 'Bhopal, Madhya Pradesh, India',
  },
  social: {
    github: 'https://github.com/rohantheediter-source',
    githubHandle: 'github.com/rohantheediter-source',
    linkedin: 'https://www.linkedin.com/in/rohan-ahirwar-2aa4a63a9/',
    linkedinHandle: 'linkedin.com/in/rohan-ahirwar-2aa4a63a9',
  },
  resumeUrl: '/documents/Rohan_Ahirwar_Resume.pdf',
  languages: [
    { name: 'Hindi', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Working Proficiency' },
  ],
  strengths: [
    'Quick Learner',
    'Good Communication',
    'Team Player',
    'Analytical Thinking',
    'Self-Motivated',
    'Adaptable',
    'Problem Solving',
  ],
};

export const TECHNICAL_SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Core frontend technologies used to structure, style, and build responsive web interfaces.',
    items: ['HTML', 'CSS', 'JavaScript (Basic)'],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Foundational structured programming concepts and problem-solving fundamentals.',
    items: ['C Programming (Basic)'],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    description: 'Version control, repository hosting, and office productivity tools.',
    items: ['Git', 'GitHub (Basic)', 'MS Office'],
  },
];

export const CYBERSECURITY_LEARNING_AREAS: string[] = [
  'Cyber Threat Intelligence',
  'Web Application Penetration Testing',
  'Security Assessment and Testing',
  'Security Operations',
  'Log Analysis',
  'AV/EDR Evasion concepts',
  'Game Hacking Development concepts',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rohan-craft-house',
    name: 'Rohan Craft House',
    category: 'Live Website',
    description:
      'Handcrafted Luxury Resin Art & Decor live website — featuring bespoke resin wall clocks, preserved floral jewelry, ceremonial platters, and custom art pieces.',
    technologies: [],
    techNote: 'Technology stack not specified in resume',
    statusLabel: 'Live on Vercel',
    liveLinks: [
      {
        label: 'View Live Website',
        url: 'https://rohan-craft-house.vercel.app/profile',
        displayUrl: 'rohan-craft-house.vercel.app/profile',
      },
    ],
  },
  {
    id: 'personal-portfolio-website',
    name: 'Personal Portfolio Website',
    category: 'Web Development',
    description:
      'Designed a responsive personal portfolio website to showcase skills, projects, and contact information.',
    technologies: ['HTML', 'CSS', 'JavaScript (Basic)'],
    statusLabel: '2 Live Deployments',
    liveLinks: [
      {
        label: 'View Live Website — Portfolio 1',
        url: 'https://pruthvi-r-barapatre-portfolio.vercel.app/',
        displayUrl: 'pruthvi-r-barapatre-portfolio.vercel.app',
      },
      {
        label: 'View Live Website — Portfolio 2',
        url: 'https://cyber-rohan-portfolio.vercel.app/',
        displayUrl: 'cyber-rohan-portfolio.vercel.app',
      },
    ],
  },
  {
    id: 'omr-sheet-management-system',
    name: 'OMR Sheet Management System (.exe)',
    category: 'Desktop Application',
    description:
      'Desktop application for OMR sheet management, including scanning, data handling, and result management.',
    technologies: [],
    techNote: 'Technology stack not specified in resume',
    statusLabel: 'Desktop Executable (.exe)',
    liveLinks: [],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'c3sa',
    codeIndex: 'CERT // 01',
    name: 'Certified Cyber Security Analyst (C3SA)',
    issuer: 'Cyberwarfare Labs',
    issueDate: '10/12/2026',
    credentialId: 'C3SA-6acc272403911c6e37d097a5',
    fileUrl: '/certificates/c3sa.pdf',
    fileType: 'pdf',
    fileName: 'C3SA.pdf',
  },
  {
    id: 'cti-101',
    codeIndex: 'CERT // 02',
    name: 'Cyber Threat Intelligence 101',
    issuer: 'arcX — Foundation Level Threat Intelligence Analyst',
    issueDate: '04/06/2026',
    fileUrl: '/certificates/cyber-threat-intelligence-101.pdf',
    fileType: 'pdf',
    fileName: 'certificate.pdf',
  },
  {
    id: 'dcsc-wapt',
    codeIndex: 'CERT // 03',
    name: 'Drop Certified Security Course (DCSC) — Web Application Penetration Testing',
    issuer: 'TDO Tech Education Pvt. Ltd.',
    issueDate: '08-05-2026',
    credentialId: 'DCSC-RARA0126',
    fileUrl: '/certificates/dcsc-web-application-penetration-testing.pdf',
    fileType: 'pdf',
    fileName: 'Rohan Ahirwar.pdf',
  },
  {
    id: 'av-edr-evasion',
    codeIndex: 'CERT // 04',
    name: 'AV/EDR Evasion Practical Techniques',
    issuer: 'Red Team Leaders',
    issueDate: 'May 31, 2026',
    fileUrl: '/certificates/av-edr-evasion-practical-techniques.pdf',
    fileType: 'pdf',
    fileName: 'av_edr_evasion_certificate.pdf',
    verifyUrl: 'https://courses.redteamleaders.com/completion/38aedefcc27225de',
  },
  {
    id: 'log-analysis',
    codeIndex: 'CERT // 05',
    name: 'Foundations of Log Analysis for Cyber Defense',
    issuer: 'Red Team Leaders',
    issueDate: 'May 31, 2026',
    fileUrl: '/certificates/foundations-of-log-analysis-for-cyber-defense.pdf',
    fileType: 'pdf',
    fileName: 'foundations_certificate (1).pdf',
    verifyUrl: 'https://courses.redteamleaders.com/completion/ade8d3180adc9deb',
  },
  {
    id: 'game-hacking',
    codeIndex: 'CERT // 06',
    name: 'Fundamentals of Game Hacking Development',
    issuer: 'Red Team Leaders',
    issueDate: 'May 31, 2026',
    fileUrl: '/certificates/fundamentals-of-game-hacking-development.pdf',
    fileType: 'pdf',
    fileName: 'fundamentals_certificate.pdf',
    verifyUrl: 'https://courses.redteamleaders.com/completion/e7682e22f1502bec',
  },
  {
    id: 'cissp-intro',
    codeIndex: 'CERT // 07',
    name: 'Introduction to CISSP Security Assessment & Testing and Security Operations',
    issuer: 'Simplilearn SkillUP',
    issueDate: '3rd November 2026',
    credentialId: 'Code: 10985061',
    fileUrl: '/certificates/cissp-security-assessment-and-operations.pdf',
    fileType: 'pdf',
    fileName: '10985061_10630988_1793679022444.pdf',
  },
  {
    id: 'chatgpt-cybersecurity',
    codeIndex: 'CERT // 08',
    name: 'ChatGPT for Cybersecurity',
    issuer: 'Simplilearn SkillUP',
    issueDate: '31st October 2026',
    credentialId: 'Code: 10974995',
    fileUrl: '/certificates/chatgpt-for-cybersecurity.pdf',
    fileType: 'pdf',
    fileName: 'simpalrun chatgpt for cybersecurity.pdf',
  },
];

export const ACHIEVEMENT: AchievementItem = {
  id: 'code-crate-tech-quiz-2026',
  title: 'Top 10 — Code Crate Tech Quiz 2026',
  rankBadge: 'TOP 10 RECOGNITION',
  organizer: 'Organized by Code Crate in collaboration with Nexus Spring of Code',
  date: '5 November 2026',
  topics: ['Programming', 'Data Structures', 'Databases', 'Networking', 'AI & ML'],
  certificateFileUrl: '/certificates/code-crate-tech-quiz-2026-top10.png',
  certificateFileName: 'Rohan.png',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];
