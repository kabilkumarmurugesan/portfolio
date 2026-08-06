import {
  Award,
  BadgeCheck,
  Briefcase,
  Code2,
  Database,
  LayoutTemplate,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import type {
  Achievement,
  CareerMilestone,
  CommandAction,
  Certification,
  ExperienceSummary,
  NavItem,
  Project,
  SkillCategory,
  SocialLink,
  Testimonial,
} from '../types'

export const navItems: NavItem[] = [
  { label: 'Home', path: '/', commandLabel: 'Open landing page' },
  { label: 'About', path: '/about', commandLabel: 'View profile story' },
  { label: 'Skills', path: '/skills', commandLabel: 'Inspect skill architecture' },
  { label: 'Experience', path: '/experience', commandLabel: 'Open work timeline' },
  { label: 'Projects', path: '/projects', commandLabel: 'Browse project archive' },
  { label: 'Certifications', path: '/certifications', commandLabel: 'View credentials' },
  { label: 'Resume', path: '/resume', commandLabel: 'Open resume overview' },
  { label: 'Contact', path: '/contact', commandLabel: 'Start a conversation' },
]

export const socialLinks: SocialLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kabil-kumar-m-a5a117232',
    icon: FaLinkedinIn,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/',
    icon: FaGithub,
  },
  {
    label: 'Email',
    href: 'mailto:kabilkumarmurugesan1999@gmail.com',
    icon: FaEnvelope,
  },
]

export const typingPhrases = [
  'Designing high-performance React interfaces',
  'Building scalable UI systems for real products',
  'Shipping clean frontend experiences with TypeScript',
]

export const skills: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Core frontend engineering across modern frameworks, responsive design, and scalable UI delivery.',
    accent: 'from-sky-500/30 via-blue-500/20 to-cyan-400/20',
    skills: [
      { name: 'React.js', level: 96 },
      { name: 'TypeScript', level: 93 },
      { name: 'JavaScript ES6+', level: 95 },
      { name: 'HTML5', level: 97 },
      { name: 'CSS3', level: 94 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Material UI', level: 91 },
      { name: 'Next.js', level: 82 },
      { name: 'Gatsby', level: 74 },
      { name: 'Ant Design', level: 88 },
      { name: 'Bootstrap', level: 86 },
      { name: 'Semantic UI', level: 78 },
    ],
  },
  {
    title: 'State Management',
    description: 'Predictable state orchestration for feature-rich applications and reusable component ecosystems.',
    accent: 'from-violet-500/30 via-fuchsia-500/20 to-sky-400/20',
    skills: [
      { name: 'Redux', level: 92 },
      { name: 'Redux Toolkit', level: 94 },
      { name: 'React Hooks', level: 95 },
      { name: 'Context API', level: 90 },
      { name: 'Zustand', level: 84 },
    ],
  },
  {
    title: 'API',
    description: 'Reliable API integration, data workflows, and service-driven frontend implementation.',
    accent: 'from-cyan-500/30 via-blue-500/15 to-teal-400/20',
    skills: [
      { name: 'REST APIs', level: 95 },
      { name: 'Axios', level: 90 },
      { name: 'GraphQL', level: 82 },
      { name: 'FastAPI', level: 73 },
      { name: 'Firebase', level: 76 },
      { name: 'React Query', level: 87 },
    ],
  },
  {
    title: 'Tools',
    description: 'Delivery tooling, collaboration workflows, testing support, and design handoff practices.',
    accent: 'from-pink-500/25 via-violet-500/20 to-sky-500/20',
    skills: [
      { name: 'GitLab', level: 84 },
      { name: 'Git', level: 93 },
      { name: 'GitHub', level: 91 },
      { name: 'Vite', level: 89 },
      { name: 'npm', level: 90 },
      { name: 'Postman', level: 88 },
      { name: 'VS Code', level: 95 },
      { name: 'Jira', level: 85 },
      { name: 'Jest', level: 76 },
      { name: 'React Testing Library', level: 74 },
      { name: 'Figma', level: 78 },
    ],
  },
]

export const careerTimeline: CareerMilestone[] = [
  {
    year: 'Nov 2021',
    title: 'Frontend Developer',
    company: 'AIML Datalogics Private Limited',
    description:
      'Led frontend development for LMS and CMS platforms, built reusable component systems, integrated REST and GraphQL services, and supported WordPress-based marketing sites.',
    tech: ['React', 'TypeScript', 'Redux', 'GraphQL', 'WordPress'],
  },
  {
    year: 'Feb 2025',
    title: 'Frontend Developer',
    company: 'CAVIN Infotech Private Limited',
    description:
      'Designed a loan application and tracking platform with multi-step validation, API integrations, and cleaner financial workflows for customers.',
    tech: ['React', 'TypeScript', 'Axios', 'Ant Design', 'REST API'],
  },
  {
    year: 'Apr 2025',
    title: 'Frontend Developer',
    company: 'PALC Networks Private Limited',
    description:
      'Architected and built a Network Management System with real-time dashboards, KPI visualisation, and backend collaboration using FastAPI services.',
    tech: ['React', 'TypeScript', 'FastAPI', 'Chart.js', 'REST API'],
  },
  {
    year: '2017 - 2021',
    title: 'B.E. in ECE',
    company: 'Gnanamani College of Technology',
    description:
      'Built the engineering foundation that later translated into product-focused frontend development, collaboration, and systems thinking.',
    tech: ['Engineering Basics', 'Problem Solving', 'Communication'],
  },
]

export const currentExperience: ExperienceSummary = {
  title: 'Frontend Developer',
  company: 'PALC Networks Private Limited',
  duration: 'Apr 2025 - Present',
  location: 'Chennai, India',
  technologies: ['React.js', 'TypeScript', 'FastAPI', 'Chart.js', 'REST APIs'],
  responsibilities: [
    'Architected and developed a full-featured Network Management System to monitor, manage, and visualize network device health in real time.',
    'Partnered with backend engineers and DevOps teams to shape scalable architecture and contribute FastAPI services for data collection and processing.',
    'Designed interactive dashboards for network KPIs, device status, and traffic analytics using dynamic charts and real-time data feeds.',
    'Reduced manual monitoring effort by more than 60% through clear status visualisation and proactive operational workflows.',
    'Translated complex infrastructure requirements into intuitive frontend experiences for operations teams.',
    'Maintained clean TypeScript code, reusable component patterns, and responsive interfaces across product modules.',
    'Integrated REST APIs and handled real-time data presentation for fast, reliable monitoring workflows.',
    'Collaborated across engineering functions to improve scalability, system performance, and release quality.',
  ],
}

export const projects: Project[] = [
  {
    id: 'netpulse-nms',
    title: 'NetPulse NMS',
    description:
      'Enterprise Network Management System for monitoring and managing routers, switches, and CPE devices.',
    overview:
      'A mission-critical NMS for operations teams that centralizes health monitoring, device inventory, configuration workflows, and actionable network insights.',
    challenge:
      'The platform needed to turn fragmented device telemetry and manual monitoring processes into a reliable, real-time operational workspace.',
    solution:
      'I designed a React frontend architecture with reusable dashboard modules, authenticated flows, state-driven tables, and real-time visual surfaces for high-density operational data.',
    architecture: ['Role-based routing', 'Reusable table and chart modules', 'REST + FastAPI integration', 'Pagination and filtering', 'Protected authentication flows'],
    businessImpact:
      'Reduced manual monitoring effort by over 60% and enabled proactive issue detection for network operations teams.',
    features: [
      'Dashboard',
      'Inventory Management',
      'Device Monitoring',
      'Real-time Data',
      'Authentication',
      'Pagination',
      'Configuration Management',
    ],
    screenshots: ['Overview Dashboard', 'Inventory Workspace', 'Configuration Panel'],
    techStack: ['React', 'TypeScript', 'FastAPI', 'Chart.js', 'REST API'],
    liveUrl: 'https://example.com/netpulse-nms',
    githubUrl: 'https://github.com/',
    category: 'Enterprise',
    caseStudyPath: '/projects/netpulse-nms',
    featured: true,
  },
  {
    id: 'loan-application-tracking-platform',
    title: 'Loan Application & Tracking Platform',
    description:
      'A financial workflow platform that lets customers apply for loans, track progress, and manage profiles through streamlined digital journeys.',
    overview:
      'An end-to-end customer-facing loan workflow focused on clarity, status visibility, and reliable financial data capture.',
    challenge:
      'The product had to digitize error-prone manual workflows while keeping validation and approval status understandable for users.',
    solution:
      'Built multi-step forms, API-connected status views, and robust validation layers that improved form accuracy and reduced rejection rates.',
    architecture: ['Multi-step forms', 'Validation flows', 'REST API integration', 'Ant Design component patterns'],
    businessImpact: 'Reduced backend rejection rates and improved turnaround time by moving the workflow fully online.',
    features: ['Multi-step Forms', 'Authentication', 'Status Tracking', 'Validation', 'REST API Integration'],
    screenshots: ['Application Form', 'Tracking Screen'],
    techStack: ['React', 'TypeScript', 'Axios', 'Ant Design', 'REST API'],
    liveUrl: 'https://example.com/loan-tracking',
    githubUrl: 'https://github.com/',
    category: 'Dashboard',
  },
  {
    id: 'lms-cms-platform',
    title: 'LMS & CMS Platform',
    description:
      'Feature-rich learning and content management products supporting course delivery, authoring workflows, and user management at scale.',
    overview:
      'A combined LMS and CMS product ecosystem with authoring, learner access, dashboards, and large-scale content workflows.',
    challenge:
      'The interface needed to support diverse user journeys while staying consistent across content, analytics, and management modules.',
    solution:
      'Created reusable UI systems, integrated REST and GraphQL endpoints, and structured dashboards around role-based product needs.',
    architecture: ['Redux-based state', 'GraphQL data flows', 'Reusable component library', 'Dashboard modules'],
    businessImpact: 'Supported thousands of learners and content creators with faster dashboard performance and cleaner feature reuse.',
    features: ['Course Delivery', 'Content Authoring', 'User Management', 'Dashboards', 'GraphQL Integration'],
    screenshots: ['Course Dashboard', 'CMS Authoring View'],
    techStack: ['React', 'TypeScript', 'Redux', 'GraphQL', 'REST API'],
    liveUrl: 'https://example.com/lms-cms',
    githubUrl: 'https://github.com/',
    category: 'EdTech',
  },
  {
    id: 'reusable-component-library',
    title: 'Reusable Component Library',
    description:
      'A shared React component ecosystem built to reduce UI inconsistencies and accelerate frontend delivery across internal products.',
    overview:
      'A library of composable React patterns spanning inputs, layouts, data presentation, and interaction states.',
    challenge:
      'Teams needed to ship faster without introducing fragmented patterns or repeated UI logic across projects.',
    solution:
      'Standardised components, hooks, and usage patterns to improve consistency and development speed across multiple product teams.',
    architecture: ['Shared hooks', 'Context-driven state', 'Composable primitives', 'Design consistency rules'],
    businessImpact: 'Improved feature delivery speed by roughly 40% while reducing visual inconsistencies across projects.',
    features: ['Shared Components', 'Hooks', 'Context API', 'Design Consistency', 'Faster Delivery'],
    screenshots: ['Component Tokens', 'Shared Form Elements'],
    techStack: ['React', 'TypeScript', 'React Hooks', 'Context API', 'Material UI'],
    liveUrl: 'https://example.com/component-library',
    githubUrl: 'https://github.com/',
    category: 'Design System',
  },
  {
    id: 'wordpress-marketing-websites',
    title: 'WordPress Marketing Websites',
    description:
      'Customised client-facing marketing websites with brand-aligned themes, plugins, and performance improvements for better reach and speed.',
    overview:
      'Marketing surfaces tailored for client brands with improved page speed, conversion clarity, and organic reach.',
    challenge:
      'Each site required a custom visual system without sacrificing maintainability or loading performance.',
    solution:
      'Customized WordPress themes and plugins while tightening UI polish and performance tuning for public-facing pages.',
    architecture: ['Theme customization', 'Plugin integration', 'Frontend performance tuning'],
    businessImpact: 'Improved page load speeds and supported stronger organic reach for multiple client websites.',
    features: ['Theme Customisation', 'Plugin Integration', 'UI/UX Updates', 'Performance Tuning'],
    screenshots: ['Brand Landing Page', 'Optimized Marketing Section'],
    techStack: ['WordPress', 'JavaScript', 'HTML5', 'CSS3'],
    liveUrl: 'https://example.com/wordpress-sites',
    githubUrl: 'https://github.com/',
    category: 'Marketing',
  },
]

export const achievements: Achievement[] = [
  {
    label: 'Years Experience',
    value: 4,
    suffix: '+',
    description: 'Building production web applications across LMS, CMS, fintech, and network management platforms.',
  },
  {
    label: 'APIs Integrated',
    value: 10,
    suffix: '+',
    description: 'Integrated third-party REST and GraphQL services with reliable data handling and validation.',
  },
  {
    label: 'UI Delivery Faster',
    value: 40,
    suffix: '%',
    description: 'Reusable component architecture improved team velocity and reduced UI inconsistencies.',
  },
  {
    label: 'Critical Defects',
    value: 0,
    suffix: '',
    description: 'Delivered the NMS launch within deadline as the sole frontend engineer with zero critical defects.',
  },
]

export const certifications: Certification[] = [
  {
    title: 'Advanced React Architecture',
    issuer: 'Frontend Mastery Program',
    year: '2025',
    summary: 'Component patterns, rendering strategy, and scalable application architecture.',
    icon: Code2,
  },
  {
    title: 'TypeScript for Production Apps',
    issuer: 'Engineering Excellence Track',
    year: '2024',
    summary: 'Type-safe workflows, API modelling, and maintainable frontend systems.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern UI Systems & Accessibility',
    issuer: 'Design Systems Guild',
    year: '2024',
    summary: 'Accessible interaction patterns, semantic layouts, and resilient component design.',
    icon: LayoutTemplate,
  },
  {
    title: 'Performance Optimization for Web Apps',
    issuer: 'Performance Lab',
    year: '2023',
    summary: 'Bundle strategy, runtime optimization, and Core Web Vitals improvement techniques.',
    icon: Zap,
  },
]

export const highlightPillars = [
  {
    title: 'Scalable Architecture',
    description: 'Reusable component systems built for fast iteration and predictable maintenance.',
    icon: Database,
  },
  {
    title: 'Product Thinking',
    description: 'Frontend decisions grounded in usability, performance, and business outcomes.',
    icon: Briefcase,
  },
  {
    title: 'Quality Delivery',
    description: 'Review discipline, accessible patterns, and stable integration workflows.',
    icon: BadgeCheck,
  },
  {
    title: 'Continuous Growth',
    description: 'A delivery mindset shaped by shipping, measuring, and refining modern interfaces.',
    icon: Award,
  },
]

export const resumeHighlights = [
  '4+ years of experience designing and building scalable React and TypeScript web applications.',
  'Delivered responsive user interfaces across LMS, CMS, loan tracking, and network management platforms.',
  'Built reusable component architecture that improved development velocity by approximately 40%.',
  'Collaborated closely with backend engineers, DevOps teams, designers, and stakeholders to ship reliable products.',
]

export const projectFilters = [
  'All',
  'React',
  'TypeScript',
  'Redux',
  'Tailwind CSS',
  'Material UI',
  'REST API',
  'GraphQL',
  'FastAPI',
]

export const testimonials: Testimonial[] = [
  {
    name: 'Engineering Manager',
    role: 'Product Delivery Lead',
    company: 'Network Platform Team',
    quote:
      'Kabil consistently turns complex requirements into interfaces that feel clear, fast, and dependable. He brings strong ownership to frontend architecture and delivery quality.',
  },
  {
    name: 'Backend Collaborator',
    role: 'API Engineer',
    company: 'Enterprise Product Team',
    quote:
      'He is exceptionally effective at bridging product needs and frontend execution. Integration work is thoughtful, structured, and easy to build on.',
  },
  {
    name: 'Design Stakeholder',
    role: 'UI/UX Partner',
    company: 'Digital Solutions Team',
    quote:
      'Kabil cares about polish. The final output consistently feels cleaner, more usable, and more production-ready than the initial brief.',
  },
]

export const commandActions: CommandAction[] = [
  ...navItems.map((item) => ({
    label: item.label,
    description: item.commandLabel ?? `Open ${item.label}`,
    path: item.path,
  })),
  {
    label: 'NetPulse NMS Case Study',
    description: 'Open the featured enterprise case study',
    path: '/projects/netpulse-nms',
  },
]