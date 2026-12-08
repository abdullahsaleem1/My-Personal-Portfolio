// Centralized content for the portfolio sections.
export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Resume', href: '/#experience' },
  { label: 'Services', href: '/#work-process' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
];

export const socialLinks = [
  {
    key: 'github',
    label: 'GitHub',
    href: 'https://github.com/abdullahsaleem1',
    icon: 'github',
    color: '#ffffff',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdullah-saleem-8707b0403',
    icon: 'linkedin',
    color: '#0A66C2',
  },
  {
    key: 'email',
    label: 'Email',
    href: 'mailto:iamabdullahsaleem1@gmail.com',
    icon: 'gmail',
    color: '#EA4335',
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/923259733970',
    icon: 'whatsapp',
    color: '#25D366',
  },
  {
    key: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/iam.abdullah.saleem',
    icon: 'facebook',
    color: '#1877F2',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/iam_abdullahsaleem/',
    icon: 'instagram',
    color: '#E4405F',
  },
];

export const heroData = {
  status: 'Open to full-time remote roles',
  name: 'Abdullah Saleem',
  role: 'Full Stack Software Engineer',
  summary:
    'Full-stack engineer with 3+ years of experience building business applications, ERP systems, API integrations, and AI-enabled products. I ship with TypeScript, React, Next.js, Angular, Node.js, and Python. My work spans event-driven integrations, concurrency-safe inventory, and automated testing. Available for full-time remote work with UK and US time-zone overlap.',
  primaryCta: { label: 'Download CV', href: '/resume/Abdullah_Saleem_CV.pdf' },
  secondaryCta: { label: 'Hire me', href: '/#contact' },
  tertiaryCta: { label: 'View Projects', href: '/#projects' },
};

export const aboutData = {
  title: 'Who I Am',
  paragraphs: [
    "I'm a full-stack software engineer based in Lahore with 3+ years of experience delivering business applications, ERP systems, API integrations, and AI-enabled products. I've worked with US-based and distributed teams across TypeScript, React, Next.js, Angular, Node.js, and Python. I ship software that holds up in production.",
    "My recent work spans four finance modules for Aster ERP using Angular, NgRx, and RxJS; an AI-assisted email operations product (Lizz) built with Next.js, Prisma, Redis, and BullMQ; and a live Vapi voice agent that automates hospital appointment booking. I care about clean architecture, event-driven integrations, and concurrency-safe workflows.",
    "Earlier, I built modules across six business areas of Meridian ERP and engineered Commerce Sync, an event-driven Shopify and WooCommerce integration with multi-warehouse inventory reservations. I'm now open to full-time remote software engineering roles, with overlap for UK and US time zones.",
  ],
  recruiterHighlights: [
    '3+ years delivering production software across ERP, e-commerce, and AI products.',
    'Built a live AI voice agent that automates hospital appointment booking.',
    'Client contracts extended at Parallax Labs, Bitbash, and MXT Solutions.',
  ],
  profileImage: '/profile-pic.jpeg',
  resumeUrl: '/resume/Abdullah_Saleem_CV.pdf',
  highlights: [
    { label: 'Experience', value: 'NeuralHub, Parallax Labs & more' },
  ],
  facts: [
    { label: 'Location', value: 'Lahore, Pakistan' },
    { label: 'Degree', value: 'BSc Software Engineering' },
    { label: 'University', value: 'University of Lahore' },
    { label: 'Email', value: 'iamabdullahsaleem1@gmail.com' },
    { label: 'Phone', value: '+92 325 9733970' },
    { label: 'Portfolio', value: 'abdullahsaleem.vercel.app' },
    { label: 'Status', value: 'Open to full-time remote' },
  ],
  keySkills: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'Angular',
    'Python',
    'PostgreSQL',
    'AI Integration',
  ],
};

export const skillsData = {
  title: 'Skills & Technologies',
  categories: [
    {
      name: 'Languages',
      proficiency: 90,
      skills: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      name: 'Frontend',
      proficiency: 90,
      skills: ['React', 'Next.js', 'Angular', 'Vite', 'NgRx', 'RxJS', 'Tailwind CSS'],
    },
    {
      name: 'Backend & Integrations',
      proficiency: 88,
      skills: [
        'Node.js',
        'Express',
        'Flask',
        'Fastify',
        'REST APIs',
        'Webhooks',
        'Prisma',
        'BullMQ',
        'n8n',
      ],
    },
    {
      name: 'Databases',
      proficiency: 85,
      skills: ['PostgreSQL', 'MySQL', 'Redis'],
    },
    {
      name: 'AI',
      proficiency: 80,
      skills: ['Vapi', 'OpenAI API', 'Gemini API', 'LLM Workflows', 'Human-in-the-loop'],
    },
    {
      name: 'Testing & Delivery',
      proficiency: 82,
      skills: [
        'Vitest',
        'Playwright',
        'Selenium',
        'Jasmine',
        'Karma',
        'GitHub Actions',
        'Docker',
      ],
    },
    {
      name: 'Cloud & DevOps',
      proficiency: 78,
      skills: [
        'AWS',
        'Google Cloud',
        'Vercel',
        'Netlify',
        'Render',
        'Railway',
        'Linux',
        'Docker Compose',
        'CI/CD',
      ],
    },
    {
      name: 'Collaboration',
      proficiency: 90,
      skills: ['Jira', 'Slack', 'GitHub'],
    },
  ],
};

type ExperienceItem = {
  company: string;
  position: string;
  description: string;
  bullets?: string[];
  startDate: string;
  endDate?: string;
  current: boolean;
  location?: string;
};

export const experienceData: ExperienceItem[] = [
  {
    company: 'NeuralHub',
    position: 'AI Engineer',
    description:
      'Building and deploying AI voice agents for healthcare clients on a two-engineer team, turning inbound calls into automated appointment bookings.',
    bullets: [
      'Built and deployed a live Vapi-powered voice agent for a hospital client, automating inbound calls and appointment booking from initial conversation to confirmation.',
      'Designed the call workflow and collaborated in a two-engineer team to deliver automated bookings without manual staff involvement.',
    ],
    startDate: '2026-09-01',
    endDate: '',
    current: true,
    location: 'Remote · US',
  },
  {
    company: 'Parallax Labs',
    position: 'Full Stack Software Engineer',
    description:
      'Delivered finance and ERP functionality for Aster ERP as a full-stack engineer on a remote contract that was extended.',
    bullets: [
      'Developed four finance modules for Aster ERP using Angular, TypeScript, NgRx, and RxJS: payment vouchers, general ledger, trial balance, and chart of accounts.',
      'Built frontend and backend functionality for Aster ERP finance workflows, including filtering, pagination, form validation, draft editing, and reconciliation previews.',
      'Set up automated frontend quality checks using Jasmine/Karma, TypeScript type checking, linting, and build verification.',
    ],
    startDate: '2026-01-01',
    endDate: '2026-09-30',
    current: false,
    location: 'Remote · Contract',
  },
  {
    company: 'Bitbash',
    position: 'Full Stack & AI Engineer',
    description:
      'Built Lizz, an AI-assisted email operations product, across the frontend, backend, and AI workflow layer during a six-month contract plus extension.',
    bullets: [
      'Built Lizz, an AI-assisted email operations product in Next.js, React, and TypeScript that classifies messages and drafts replies for human approval before sending.',
      'Developed backend processing with Prisma, Redis, BullMQ, and Zod, integrating model APIs while enforcing review of AI-generated replies.',
      'Wrote Vitest and Playwright tests and delivered inventory management features with backend-driven updates.',
    ],
    startDate: '2025-03-01',
    endDate: '2025-09-30',
    current: false,
    location: 'Lahore, Pakistan · Hybrid',
  },
  {
    company: 'MXT Solutions',
    position: 'Full Stack Developer & Automation Engineer',
    description:
      'Built ERP modules and an event-driven commerce integration across a six-month onsite contract plus extension.',
    bullets: [
      'Developed modules across six business areas of Meridian ERP: sales, purchasing, inventory, CRM, payroll, and accounting, using React, Vite, Node.js, Express, and Prisma.',
      'Implemented role-based access, server-side validation, and audit trails for business operations.',
      'Engineered Commerce Sync, integrating Shopify and WooCommerce webhooks with PostgreSQL inventory reservations, Shippo shipping quotes, and Slack alerts across 13 n8n workflows.',
      'Designed concurrency-safe inventory reservations across multiple warehouses, including webhook validation and failure handling; added API, integration, and browser tests in GitHub Actions.',
    ],
    startDate: '2024-04-01',
    endDate: '2024-10-31',
    current: false,
    location: 'Lahore, Pakistan · Onsite',
  },
  {
    company: 'Inceptech Solutions',
    position: 'Full Stack Developer',
    description:
      'Built Python/Flask REST APIs and booking interfaces for e-commerce, bookstore, and travel applications.',
    bullets: [
      'Developed Python/Flask REST APIs for e-commerce and bookstore applications, covering catalog operations, authentication, input validation, and CRUD functionality.',
      'Implemented trip-booking features and web interfaces for travel listings and reservations, delivering iterative improvements based on client requests.',
    ],
    startDate: '2023-02-01',
    endDate: '2024-03-31',
    current: false,
    location: 'Lahore, Pakistan · Onsite',
  },
];

export const educationData = [
  {
    institution: 'University of Lahore',
    degree: 'Bachelor of Science',
    field: 'Software Engineering',
    startDate: '2022-09-01',
    endDate: '2026-07-31',
    current: false,
    description:
      'Completed a BS in Software Engineering with a focus on software design, database systems, and distributed application architecture. Built full-stack academic and client projects spanning e-commerce, ERP, and mobile marketplaces.',
  },
];

export const projectsData = [
  {
    title: 'Lizz: AI-Assisted Email Operations',
    description:
      'AI-assisted email operations product that classifies incoming messages and drafts replies for human approval before sending. Built with Next.js, React, and TypeScript, with Prisma, Redis, BullMQ, and Zod on the backend and OpenAI and Gemini APIs for classification and drafting.',
    status: 'Completed',
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Redis', 'BullMQ', 'OpenAI', 'Gemini'],
    image: '/projects/lizz.svg',
    slug: 'lizz',
    githubUrl: 'https://github.com/abdullahsaleem1',
    liveUrl: '',
  },
  {
    title: 'Commerce Sync: Event-Driven Commerce Integration',
    description:
      'Event-driven order and inventory integration syncing Shopify and WooCommerce with a PostgreSQL inventory system. Features multi-warehouse concurrency-safe reservations, Shippo shipping quotes, Slack alerts, and 13 n8n workflows.',
    status: 'Completed',
    stack: ['TypeScript', 'n8n', 'PostgreSQL', 'Fastify', 'Docker'],
    image: '/projects/commerce-sync.svg',
    slug: 'commerce-sync',
    githubUrl: 'https://github.com/abdullahsaleem1',
    liveUrl: '',
  },
  {
    title: 'Distributed Inventory & Order Management System',
    description:
      'Production-grade FastAPI backend with Domain-Driven Design, a from-scratch OAuth2.0/JWT authorization server, event-driven order processing, CQRS, Redis rate limiting, and distributed tracing, containerized with Docker Compose.',
    status: 'In Progress',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'OAuth2.0', 'JWT', 'Docker'],
    image: '/projects/inventory-order-system.svg',
    slug: 'inventory-order-system',
    githubUrl: 'https://github.com/abdullahsaleem1/inventory-order-system',
    liveUrl: '',
  },
  {
    title: 'Smart Vehicle Identification System',
    description:
      'AI-powered vehicle detection and classification system built with Python, OpenCV, and TensorFlow. Achieved 92% accuracy on a 1,200-image test set with real-time inference.',
    status: 'Academic Project',
    stack: ['Python', 'OpenCV', 'TensorFlow', 'NumPy', 'Pandas'],
    image: '/projects/vehicle-identification.svg',
    slug: 'smart-vehicle-identification',
    githubUrl: 'https://github.com/abdullahsaleem1/IVVSP',
    liveUrl: '',
  },
  {
    title: 'TailorConnect: Tailor & Designer Marketplace',
    description:
      'Mobile marketplace connecting customers with local tailors and designers. React Native (Expo) frontend with real-time chat and home visit bookings, powered by a Node.js/Express + MongoDB backend with Socket.io and JWT auth.',
    status: 'In Progress',
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    image: '/projects/tailor-connect-system.svg',
    slug: 'tailor-connect-system',
    githubUrl: 'https://github.com/abdullahsaleem1/tailor-connect-system',
    liveUrl: '',
  },
  {
    title: 'Online Book Store E-Commerce Platform',
    description:
      'Designed a normalized 9-entity relational schema (SQLAlchemy + Flask) with full order lifecycle (cart, checkout, review) plus JWT-secured role-based access control and optimized query patterns.',
    status: 'Completed',
    stack: ['Python', 'Flask', 'JWT Auth', 'SQLAlchemy', 'SQL'],
    image: '/projects/online-book-store.svg',
    slug: 'online-book-store',
    githubUrl: 'https://github.com/abdullahsaleem1/FlaskAPI-Ecommerce-BookStore',
    liveUrl: 'https://flask-api-ecommerce-book-store.vercel.app',
  },
  {
    title: 'Property Management System',
    description:
      'Full-stack platform with Laravel 12 backend and responsive frontend. Implemented role-based access control (Admin, Agent, Client) with Sanctum auth, comprehensive CRUD operations, advanced search and filtering, and role-specific dashboards.',
    status: 'Completed',
    stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Eloquent ORM', 'Bootstrap', 'JavaScript'],
    image: '/projects/property-management.svg',
    slug: 'property-management-system',
    githubUrl: '',
    liveUrl: '',
  },
];

export const contactData = {
  title: 'Get in Touch',
  subtitle:
    "Have an opportunity, a question, or just want to chat? I'd love to hear from you.",
  responseNote:
    'Open to full-time remote roles with UK and US time-zone overlap. I usually reply within 24 hours.',
  email: 'iamabdullahsaleem1@gmail.com',
  phone: '+92 325 9733970',
  location: 'Lahore, Pakistan',
  portfolio: 'abdullahsaleem.vercel.app',
  subjects: ['Job Opportunity', 'Freelance', 'Collaboration', 'Other'],
};
