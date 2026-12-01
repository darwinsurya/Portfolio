import { asset } from './asset';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  image?: string;
}

export const PROFILE = {
  name: 'Darwin K',
  initials: 'DK',
  role: 'Full-stack developer',
  discipline: 'B.Tech Information Technology',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, IN',
  timeZone: 'Asia/Kolkata',
  email: 'ds6panimalar@gmail.com',
  github: 'https://github.com/darwinsurya',
  linkedin: 'https://www.linkedin.com/in/darwin-surya/',
  resume: asset('portfolio/darwin-k-resume.pdf'),
  availability: 'Open to work',
  intro:
    'IÃ¢â‚¬â„¢m an IT student exploring how interfaces, systems, and small details come together. Based in Chennai and finishing a B.Tech in Information Technology.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus',
    index: '01',
    title: 'Campus Resource Booking',
    category: 'Backend application',
    year: '2025',
    summary: 'A booking service for labs, classrooms, and halls.',
    description:
      'Built a scheduling service with conflict checks, role-based access, booking approvals, and utilisation reports. Thirty unit tests cover the booking rules, including overlapping requests and approval limits.',
    stack: ['Java 21', 'Spring Boot', 'H2'],
    repoUrl: 'https://github.com/darwinsurya/campus-resource-booking',
    image: asset('portfolio/work-campus.webp'),
  },
  {
    id: 'resume',
    index: '02',
    title: 'Darwin Resume Builder',
    category: 'Browser application',
    year: '2025',
    summary: 'An offline-capable rÃƒÂ©sumÃƒÂ© editor with 18 A4 templates.',
    description:
      'Switch between layouts while keeping your content, preview edits live, back up your data as JSON, and export a PDF from the browser. RÃƒÂ©sumÃƒÂ©s are saved locally, so the editor keeps working offline.',
    stack: ['React', 'TypeScript', 'Vite'],
    repoUrl: 'https://github.com/darwinsurya/resume-builder',
    image: asset('portfolio/work-resume.png'),
  },
  {
    id: 'alice',
    index: '03',
    title: 'AliceÃ¢â‚¬â„¢s Storybook Archive',
    category: 'Interactive reading room',
    year: '2025',
    summary: 'A Victorian reading room for Lewis CarrollÃ¢â‚¬â„¢s 1865 classic.',
    description:
      'The archive pairs public-domain text and John Tenniel engravings with adjustable text size, reading bookmarks, character cards, and interactive riddles. Built as a single-page experience that stays readable on every screen.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    repoUrl: 'https://github.com/darwinsurya/Alices-StoryBook-Website',
    image: asset('portfolio/work-alice.webp'),
    liveUrl: 'https://darwinsurya.github.io/Alices-StoryBook-Website/',
  },
  {
    id: 'rick',
    index: '04',
    title: 'Rick OS Dashboard',
    category: 'Interactive dashboard',
    year: '2025',
    summary: 'A portal control dashboard for a Rick and Morty fan project.',
    description:
      'The dashboard includes dimension controls, animated portal-fluid telemetry, character dossiers, and a multiverse map. Data is fetched from the public Rick and Morty API and cached between views.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    repoUrl: 'https://github.com/darwinsurya/Rick-Morty',
    image: asset('portfolio/work-rick.webp'),
    liveUrl: 'https://darwinsurya.github.io/Rick-Morty/',
  },
  {
    id: 'password',
    index: '05',
    title: 'SecureKey Password Generator',
    category: 'Browser utility',
    year: '2024',
    summary: 'Generate and copy passwords directly in your browser.',
    description:
      'SecureKey generates passwords locally with configurable length and character sets. The tool works without an account, never sends a password over the network, and offers one-click copying.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/darwinsurya/password-generator',
    image: asset('portfolio/work-password.webp'),
    liveUrl: 'https://darwinsurya.github.io/password-generator/',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'oracle_generative_ai',
    title: 'OCI Generative AI Certified Professional',
    issuer: 'Oracle University',
    date: 'Jul 2024',
    image: asset('portfolio/certifications/oracle_generative_ai.png'),
  },
  {
    id: 'nasscom_cybersecurity',
    title: 'Cybersecurity Fundamentals',
    issuer: 'NASSCOM FutureSkills Prime',
    date: 'Dec 2023',
    image: asset('portfolio/certifications/nasscom_cybersecurity.png'),
  },
  {
    id: 'servicenow_micro_cert',
    title: 'Welcome to ServiceNow Micro-Certification',
    issuer: 'ServiceNow',
    date: 'Jun 2025',
    image: asset('portfolio/certifications/servicenow_micro_cert.png'),
  },
  {
    id: 'web_dev_internship',
    title: 'Web Development Internship',
    issuer: 'TechnoHacks EduTech',
    date: 'Feb 2024',
    image: asset('portfolio/certifications/web_dev_internship.png'),
  },
  {
    id: 'infosys_data_science',
    title: 'Introduction to Data Science',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    image: asset('portfolio/certifications/infosys_data_science.png'),
  },
  {
    id: 'infosys_python',
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    date: 'Aug 2025',
    image: asset('portfolio/certifications/infosys_python.png'),
  },
  {
    id: 'linkedin_ai_apps',
    title: 'Building Apps with AI Tools',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2024',
    image: asset('portfolio/certifications/linkedin_ai_apps.png'),
  },
  {
    id: 'linkedin_prompt_eng_skills',
    title: 'Develop Prompt Engineering Skills',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2024',
    image: asset('portfolio/certifications/linkedin_prompt_eng_skills.png'),
  },
  {
    id: 'linkedin_prompt_eng_talk',
    title: 'How to Talk to the AIs',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2024',
    image: asset('portfolio/certifications/linkedin_prompt_eng_talk.png'),
  },
  {
    id: 'linkedin_azure_fundamentals',
    title: 'Azure Fundamentals Certification Prep',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2024',
    image: asset('portfolio/certifications/linkedin_azure_fundamentals.png'),
  },
  {
    id: 'nasscom_cybersecurity_scorecard',
    title: 'NASSCOM Grade Scorecard',
    issuer: 'NASSCOM FutureSkills Prime',
    date: 'Dec 2023',
    image: asset('portfolio/certifications/nasscom_cybersecurity_scorecard.png'),
  },
  {
    id: 'tcs_communication',
    title: 'Communication Skills Certification',
    issuer: 'TCS iON',
    date: 'Jan 2024',
    image: asset('portfolio/certifications/tcs_communication.png'),
  },
  {
    id: 'data_privacy_quiz',
    title: 'Data Privacy Awareness Certification',
    issuer: 'DSCI & MyGov',
    date: 'Jan 2024',
    image: asset('portfolio/certifications/data_privacy_quiz.png'),
  },
];

export const SKILLS = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  },
  {
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'SQL', 'Python'],
  },
  {
    label: 'Tooling',
    items: ['Git', 'Linux', 'Vite', 'Figma'],
  },
];

export const PERSPECTIVE = {
  quote:
    'A good interface lets people finish what they came to do without ever asking them to notice the design.',
  attribution: 'Darwin K Ã¢â‚¬â€ on interface work',
  notes: [
    'Clarity is a feature.',
    'Motion should explain, not perform.',
    'Accessibility is not a final pass.',
  ],
  principles: [
    {
      number: '01',
      title: 'Start with the task',
      text: 'Before opening a design tool, I write down what someone is trying to get done. Every screen, label, and interaction earns its place by making that task shorter.',
    },
    {
      number: '02',
      title: 'Show the way',
      text: 'Navigation should read like a table of contents. Clear headings, obvious next steps, and a consistent structure let people move through a product without second-guessing.',
    },
    {
      number: '03',
      title: 'Care in the details',
      text: 'Keyboard focus, honest alt text, legible contrast, and restrained transitions are the difference between a page that works and a page that feels considered.',
    },
  ],
};

export const STRENGTHS = {
  title: 'Core Strengths',
  subtitle: 'What I focus on when designing applications, managing codebase logic, and building tech.',
  items: [
    {
      title: 'Problem Solving',
      label: 'IEEE Award Winner',
      text: 'Ã¢â‚¬Å“Debugging is one of my favorite parts of coding. I won 2nd prize in the IEEE Error Detection contest by digging deep into broken logic.Ã¢â‚¬Â',
    },
    {
      title: 'Code Craftsmanship',
      label: 'Backend & Shells',
      text: 'Ã¢â‚¬Å“I like writing code that is clean, readable, and easy to maintain. I work with JavaScript, Java, and Python, and spend a lot of time in Linux.Ã¢â‚¬Â',
    },
    {
      title: 'Adaptability',
      label: 'Continuous Learning',
      text: 'Ã¢â‚¬Å“I am always looking for new things to learn. Recently I\'ve been focused on cloud technologies, prompt structures, and large language models.Ã¢â‚¬Â',
    },
  ],
};

export const BACKGROUND = [
  {
    period: '2022 Ã¢â‚¬â€ 2026',
    title: 'B.Tech, Information Technology',
    place: 'Panimalar Engineering College',
    note: 'CGPA 8.0 / 10. Coursework across data structures, databases, networks, and software engineering.',
  },
  {
    period: '2024',
    title: 'ERP Project Contributor',
    place: 'Team project',
    note: 'Built and debugged the assignment tracking and parent-teacher communication modules with JavaScript, HTML, and Java.',
  },
  {
    period: '2024',
    title: 'IEEE Student Activities',
    place: 'Panimalar IEEE Chapter',
    note: 'Second place in IEEE Error Detection and a participant in the IEEE 24-hour coding contest.',
  },
];


