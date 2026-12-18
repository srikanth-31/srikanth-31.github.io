/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this file to update the website.
 *  Every section reads from here; no component changes needed.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Srikanth Ganji',
  firstName: 'Srikanth',
  initials: 'SG',
  role: 'Product Development Engineer I',
  company: 'Phenom',
  experience: '3 Years',
  location: 'Hyderabad, India',
  headline: 'Full Stack Developer | Java & Spring Boot | React & Angular',
  tagline:
    'Building scalable backend systems and intuitive frontend experiences that solve real-world problems.',
  typingRoles: [
    'Full Stack Developer',
    'Java & Spring Boot Engineer',
    'React & Angular Developer',
    'Event-Driven Systems Builder',
  ],
  availability: 'Open to SDE roles at product-based companies',
  /** Put your resume PDF in /public and keep this path in sync. */
  resumeUrl: '/Srikanth_Ganji_Resume.pdf',
};

const email = 'srikanthganji31@gmail.com';

export const contact = {
  email,
  linkedin: 'https://www.linkedin.com/in/srikanth-ganji-aa5a4a337',
  github: 'https://github.com/srikanth-31',
  location: 'Hyderabad, India',
  /**
   * Where contact-form messages are sent. By default FormSubmit (https://formsubmit.co)
   * emails them to the address above: free, no account. The very first message triggers
   * a one-time "Activate form" email from FormSubmit that you must click.
   * To use another service (e.g. Formspree), set VITE_CONTACT_ENDPOINT in .env.
   */
  formEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || `https://formsubmit.co/ajax/${email}`,
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'highlights', label: 'Strengths' },
  { id: 'contact', label: 'Contact' },
] as const;

export const about = {
  paragraphs: [
    'I’m a Full Stack Product Engineer with 3 years of experience building enterprise applications at Phenom. My day-to-day spans the whole stack — designing REST APIs and scalable backend services in Java and Spring Boot, modelling data in PostgreSQL and MongoDB, wiring up event-driven workflows with Kafka, and shipping modern frontends in Angular and React.',
    'I care about the craft as much as the outcome: readable, well-tested code; APIs that are pleasant to consume; queries that stay fast as data grows; and systems designed with failure modes, scale and maintainability in mind from day one.',
    'I work closely with product managers, designers, QA and fellow engineers to turn ambiguous requirements into reliable features — and I’m now looking to bring that product mindset to a top product-based engineering team.',
  ],
  focusAreas: [
    { title: 'Product Engineering', text: 'Owning features end-to-end, from requirements to production.' },
    { title: 'Clean Code', text: 'Readable, testable, maintainable code with consistent quality gates.' },
    { title: 'System Design', text: 'Service boundaries, data modelling, async messaging, scalability.' },
    { title: 'Performance', text: 'Query tuning, efficient APIs and responsive user interfaces.' },
    { title: 'Problem Solving', text: 'Debugging production issues calmly and finding root causes.' },
    { title: 'Collaboration', text: 'Working across product, design, QA and platform teams.' },
  ],
  quickFacts: [
    { label: 'Experience', value: '3 Years' },
    { label: 'Current Role', value: 'PDE I @ Phenom' },
    { label: 'Based in', value: 'Hyderabad, IN' },
    { label: 'Focus', value: 'Full Stack' },
  ],
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  icon: 'server' | 'layout' | 'database' | 'cloud' | 'wrench';
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Scalable services, clean APIs and event-driven processing.',
    icon: 'server',
    skills: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Kafka', 'JDBC'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive, accessible and maintainable user interfaces.',
    icon: 'layout',
    skills: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and document data modelling and query tuning.',
    icon: 'database',
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    id: 'devops',
    title: 'Cloud & DevOps',
    description: 'Containerised builds and automated delivery pipelines.',
    icon: 'cloud',
    skills: ['Docker', 'Jenkins', 'CI/CD'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control, builds and code-quality tooling.',
    icon: 'wrench',
    skills: ['Git', 'Maven', 'SonarQube'],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  /**
   * Measurable outcomes. Values in [brackets] are placeholders —
   * replace them with your real numbers, or delete the entry.
   */
  impact: { value: string; label: string }[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: 'Phenom',
    role: 'Product Development Engineer I',
    period: 'February 2024 – Present',
    location: 'Hyderabad, India',
    summary:
      'Building and evolving an Enterprise Resource Management product used to model roles, skills and workforce data across large organisations.',
    highlights: [
      'Develop backend features in Java and Spring Boot for an enterprise resource management product, from API contract to production rollout.',
      'Design, build and integrate REST APIs consumed by internal services and customer-facing frontends.',
      'Design PostgreSQL schemas and optimise queries and indexes for data-heavy enterprise workflows.',
      'Build Kafka-based event-driven flows to keep data consistent across microservices and distributed systems.',
      'Ship Angular and React features — reusable components, state handling and API integration.',
      'Investigate and resolve production bugs and performance bottlenecks with a focus on root-cause fixes.',
      'Uphold code quality through code reviews, SonarQube quality gates and Jenkins-based CI/CD pipelines.',
    ],
    impact: [],
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Angular', 'React', 'Microservices', 'Jenkins', 'SonarQube'],
  },
];

export type ProjectCategory = 'Backend' | 'Full Stack' | 'AI';

export type Project = {
  title: string;
  category: ProjectCategory;
  description: string;
  architecture: string[];
  challenge: string;
  stack: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

/**
 * Descriptions are intentionally generic — no confidential employer details.
 * Add GitHub / demo links when you publish a public version.
 */
export const projects: Project[] = [
  {
    title: 'Enterprise Role & Skill Management Platform',
    category: 'Full Stack',
    featured: true,
    description:
      'Enterprise system for managing job roles, skill hierarchies, role requirements and employee–skill associations, with an admin UI for curating the taxonomy.',
    architecture: [
      'Spring Boot services exposing versioned REST APIs',
      'Relational model for hierarchical skills and role requirements',
      'Angular / React admin UI with reusable, typed components',
    ],
    challenge:
      'Modelling deep, many-to-many skill hierarchies while keeping read queries fast and the API simple for consumers.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Angular', 'React', 'TypeScript'],
    github: '',
    demo: '',
  },
  {
    title: 'Event-Driven Profile Synchronization System',
    category: 'Backend',
    description:
      'Backend event-processing architecture that keeps enterprise profile data synchronised across services using Kafka, Java and Spring Boot.',
    architecture: [
      'Kafka producers / consumers with clear topic contracts',
      'Idempotent consumers and retry handling for reliability',
      'Decoupled microservices communicating asynchronously',
    ],
    challenge:
      'Guaranteeing eventual consistency and safe re-processing without duplicate writes when events arrive late or out of order.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'Microservices', 'PostgreSQL', 'Docker'],
    github: '',
    demo: '',
  },
  {
    title: 'AI-Powered Skill Generation Platform',
    category: 'AI',
    description:
      'AI-assisted workflow for skill generation, task analysis and role validation — combining model APIs with structured data to suggest and validate role skills.',
    architecture: [
      'Python services orchestrating AI model API calls',
      'Prompt + validation pipeline for structured skill output',
      'Persistence layer for generated skills and review status',
    ],
    challenge:
      'Turning free-form AI output into consistent, validated, structured data that downstream systems can trust.',
    stack: ['Python', 'REST APIs', 'AI APIs', 'PostgreSQL', 'MongoDB'],
    github: '',
    demo: '',
  },
];

export const highlights = [
  {
    icon: 'api',
    title: 'Scalable REST API Development',
    text: 'Consistent, versioned and well-documented APIs with validation, pagination and clear error contracts.',
  },
  {
    icon: 'events',
    title: 'Event-Driven Architecture',
    text: 'Kafka-based asynchronous flows that decouple services and keep distributed data in sync.',
  },
  {
    icon: 'db',
    title: 'Database Optimization',
    text: 'Schema design, indexing and query tuning in PostgreSQL; flexible document models in MongoDB.',
  },
  {
    icon: 'micro',
    title: 'Microservices Engineering',
    text: 'Well-bounded Spring Boot services that are independently deployable and observable.',
  },
  {
    icon: 'fullstack',
    title: 'Full Stack Product Development',
    text: 'Owning features across Java backends and Angular / React frontends, end to end.',
  },
  {
    icon: 'clean',
    title: 'Clean Code & Maintainability',
    text: 'Code reviews, SonarQube quality gates and CI/CD to keep the codebase healthy as it grows.',
  },
] as const;

export const education = {
  degree: 'Bachelor of Technology',
  field: 'Computer Science and Engineering',
  institution: 'ACE Engineering College',
  period: '', // e.g. '2019 – 2023' — leave empty to hide
};
