// All portfolio content lives here. Edit this file to update the site.
// Icon names refer to keys in src/components/iconMap.js.

export const profile = {
  name: 'Pavani Nisansala',
  initials: 'PN',
  title: 'Management Information Systems Graduate',
  tagline:
    'Bridging business and technology: quality assurance, systems analysis, development and data',
  focusAreas: ['QA & Testing', 'Business Analysis', 'Development', 'Data & BI', 'UI/UX'],
  location: 'Sri Lanka',
  availability: 'Available for full-time roles',
  photo: '/profile.jpg',
  cvUrl: '/Pavani-Nisansala-CV.pdf',
  cvAvailable: false, // set to true once the CV file is in /public
}

export const contact = {
  email: 'tlapnisansala@gmail.com',
  linkedin: 'https://linkedin.com/in/pavani-nisansala',
  github: 'https://github.com/lapnisansala',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  paragraphs: [
    'BSc (Special) in Management Information Systems graduate from NSBM Green University, awarded a Second Class Upper Division (GPA 3.41/4.00), with 7+ months of industry experience at a software company.',
    'I enjoy working where business needs meet technology: understanding requirements, making sure systems work as expected, building solutions and turning data into insights.',
    'I am now available for full-time roles in quality assurance, business and systems analysis, development and data.',
  ],
  softSkills: [
    'Attention to Detail',
    'Analytical Thinking',
    'Problem Solving',
    'Team Collaboration',
    'Communication & Presentation',
    'Time Management',
    'Adaptability',
  ],
}

export const education = [
  {
    degree: 'BSc (Special) in Management Information Systems',
    institution: 'NSBM Green University',
    period: '2022 – 2026',
    detail: 'Second Class Upper Division · GPA 3.41/4.00',
    modules: [
      'Software Quality Assurance',
      'Systems Analysis and Design',
      'Business Process Management',
      'Enterprise Systems',
      'Database Management Systems',
      'Data Warehousing and Data Mining',
      'Business Analytics',
      'Web Based Application Development',
      'Mobile Application Development',
      'Human Computer Interaction',
      'IT Project Management',
      'Enterprise Architecture',
    ],
  },
  {
    degree: 'G.C.E. Advanced Level',
    institution: 'Sripalee College, Horana',
    period: '2018 – 2020',
  },
]

export const services = [
  {
    icon: 'qa',
    title: 'Quality Assurance & Testing',
    description: 'Manual, functional, regression, UI, UAT and API testing.',
    tools: ['JIRA', 'Postman', 'Excel'],
  },
  {
    icon: 'analysis',
    title: 'Business & Systems Analysis',
    description:
      'Understanding requirements, documentation, working with stakeholders and UAT.',
    tools: ['Agile/Scrum', 'SDLC', 'Microsoft Office'],
  },
  {
    icon: 'code',
    title: 'Software Development',
    description: 'Web and mobile applications and REST APIs.',
    tools: ['React', 'Spring Boot', 'Flutter', 'Java', 'JavaScript'],
  },
  {
    icon: 'data',
    title: 'Data & Reporting',
    description: 'Databases, SQL and dashboards.',
    tools: ['MySQL', 'SQL', 'Power BI', 'Excel'],
  },
  {
    icon: 'design',
    title: 'UI/UX Design',
    description: 'Wireframes and prototypes.',
    tools: ['Figma'],
  },
]

export const experience = [
  {
    role: 'Software QA Intern',
    company: 'Media Define (Software Company)',
    location: 'Colombo',
    period: 'Aug 2025 – Mar 2026',
    points: [
      'Designed and executed 30+ test cases (functional, regression, smoke) across multiple release cycles',
      'Identified and documented 100+ defects with structured bug reports for the development team',
      'Participated in UAT and production testing, coordinating with stakeholders to confirm release readiness',
      'Managed and resolved support tickets using Kayako',
      'Performed UI testing across devices and browsers',
      'Maintained test plans, test case logs and defect reports aligned with STLC',
    ],
  },
]

export const projectCategories = ['All', 'Development', 'QA & Testing', 'UI/UX & Mobile', 'Research']

// Featured case study shown above the project grid.
// Optional links (demo, github, video, pdf): leave empty to hide the button.
export const featuredProject = {
  id: 'carepiyasa',
  title: 'CarePiyasa',
  subtitle: 'Connecting civil marriage registration to preconception health care in Sri Lanka',
  status: 'Completed',
  context: 'MIS Honours Award Project – Design Science Research in the Bulathsinhala MOH area',
  overview:
    'In Sri Lanka, preconception care depends on a Public Health Midwife discovering each new marriage herself, because marriage registration sends no notification to the health service. I researched where this process fails and designed, built and evaluated CarePiyasa, a trilingual web system that routes newly married couples from marriage registration to the responsible midwife.',
  stats: [
    { value: '35', label: 'couples surveyed' },
    { value: '4', label: 'user roles' },
    { value: '3', label: 'languages', note: 'Sinhala, Tamil, English' },
    { value: '0.86s', label: 'average routing time' },
    { value: '1.64 / 7', label: 'usability score', note: '1 = best' },
  ],
  links: {
    demo: '',
    github: '',
    video: '', // YouTube embed URL
    pdf: '',
  },
  tabs: [
    {
      id: 'research',
      label: 'Research',
      description:
        'A Design Science Research study to understand how newly married couples are currently identified, where the process fails, and whether a digital pathway from marriage registration to the midwife is workable.',
      contributions: [
        'Designed and conducted the full study using the Design Science Research Methodology',
        'Interviewed Public Health Midwives in Sinhala and surveyed 35 individuals from newly married couples',
        'Mapped the current workflow and identified ten specific failure points',
        'Compared five existing systems against six required capabilities to define the research gap',
        'Ran a second evaluation round with midwives and tracked every requested change',
      ],
      results: [
        'Identified three main barriers: residential mobility, use of personal messaging for professional work, and no notification from civil registration',
        'Of 35 couples surveyed, 9 were never contacted by a midwife and only 5 were contacted within a month of marriage',
      ],
      tags: [
        'Design Science Research',
        'Interviews',
        'Questionnaire',
        'Requirements Analysis',
        'Literature Review',
        'MAUQ',
      ],
    },
    {
      id: 'development',
      label: 'Development',
      description:
        'A responsive, trilingual web application serving four user roles from one deployment, with QR-code self-registration at the point of marriage registration. Built in six increments using AI-assisted development (Claude Code), with every feature reviewed and tested by me. Runs entirely on a no-cost hosting tier.',
      contributions: [
        'Defined the requirements and designed four role-based interfaces: couple app, area midwife portal, supervising midwife view and MOH admin view',
        'Designed a data model where responsibility is resolved by division at access time, so reassigning a division moves every affected couple with no records rewritten',
        'Implemented access control with Firestore security rules, keeping health assessment data and messages separate from admin access',
        'Built a full Sinhala, Tamil and English interface (292 interface strings)',
        'Redesigned sensitive data storage in response to midwife feedback (privacy by design)',
      ],
      results: [
        'Delivered 19 of 21 core requirements across four roles',
        'Average routing time of 0.86 seconds over 20 runs, against a 2-second target',
      ],
      tags: [
        'React',
        'Vite',
        'Material UI',
        'Firebase Firestore',
        'Firebase Authentication',
        'Firebase Hosting',
        'i18next',
        'React Router',
        'Role-based Access Control',
        'Privacy by Design',
      ],
    },
    {
      id: 'testing',
      label: 'Testing',
      description:
        'Planned and executed verification against 28 specified requirements, covering functional, security, performance and usability testing.',
      contributions: [
        'Designed 14 functional test cases (84 steps) traced to a requirements traceability matrix',
        'Wrote and ran 18 automated security rule tests against the Firebase Emulator',
        'Ran performance, cross-device (Android, iOS, desktop), offline and Lighthouse checks',
        'Conducted a usability evaluation (MAUQ) with four practising Public Health Midwives',
        'Diagnosed an automated test failure as a test data isolation issue, not an access control defect',
      ],
      results: [
        'Usability mean of 1.64 on a 7-point scale (1 = best), with 74 of 84 responses rated 1 or 2',
        'Confirmed through direct database reads that admin users cannot access health assessment data or messages',
      ],
      tags: [
        'Test Design',
        'Requirements Traceability',
        'Firebase Emulator',
        'Security Testing',
        'Usability Testing',
        'Lighthouse',
        'Cross-device Testing',
      ],
    },
  ],
}

// Each project can belong to several categories.
// Optional link fields: github, demo, video (YouTube embed URL), pdf, figma.
// Only the fields you fill in are shown as buttons.
// caseStudy: true adds a "View case study" button that scrolls to the featured project.
export const projects = [
  {
    title: 'CarePiyasa',
    categories: ['Research', 'Development', 'QA & Testing'],
    description:
      'Trilingual web system that routes newly married couples from civil marriage registration to the responsible Public Health Midwife. MIS Honours Award Project (Design Science Research).',
    tags: ['React', 'Firebase', 'Design Science Research', 'Usability Testing'],
    caseStudy: true,
  },
  {
    title: 'LMS Quiz Management System',
    categories: ['Development'],
    description:
      'Microservice backend with REST APIs for quiz, question and answer management; MySQL schema design; 20+ API test cases validated in Postman.',
    tags: ['React', 'Spring Boot', 'MySQL', 'Postman'],
  },
  {
    title: 'Solo Travel Guide – Mobile App',
    categories: ['UI/UX & Mobile'],
    description:
      'Mobile app for solo travelers in Sri Lanka focused on intuitive UX; wireframes and prototypes in Figma before development.',
    tags: ['Flutter', 'Figma'],
  },
  {
    title: 'Facebook Functionality Test Suite',
    categories: ['QA & Testing'],
    description:
      '40+ test cases for Login, Logout and Post Creation covering positive, negative and boundary scenarios; defects documented with reproduction steps.',
    tags: ['Test Design', 'Manual Testing', 'Excel'],
  },
]

export const skillGroups = [
  {
    icon: 'analysis',
    title: 'Business & Analysis',
    skills: [
      'Requirements understanding',
      'Documentation',
      'UAT',
      'Stakeholder communication',
      'Agile/Scrum',
      'SDLC',
      'STLC',
      'Research Methods (Design Science Research, Interviews, Surveys)',
    ],
  },
  {
    icon: 'qa',
    title: 'Testing & Quality',
    skills: ['Manual', 'Functional', 'Regression', 'UI', 'API', 'Black-box Testing'],
  },
  {
    icon: 'code',
    title: 'Programming',
    skills: ['Java', 'Python', 'JavaScript', 'Dart', 'SQL', 'HTML/CSS'],
  },
  {
    icon: 'layers',
    title: 'Frameworks',
    skills: ['React', 'Spring Boot', 'Flutter', 'Firebase'],
  },
  {
    icon: 'data',
    title: 'Data & BI',
    skills: ['MySQL', 'Power BI', 'Excel'],
  },
  {
    icon: 'tools',
    title: 'Tools',
    skills: [
      'JIRA',
      'Postman',
      'Git & GitHub',
      'Kayako',
      'Figma',
      'Microsoft Office',
      'Browser DevTools',
    ],
  },
  {
    icon: 'ai',
    title: 'AI Tools',
    skills: ['ChatGPT', 'GitHub Copilot', 'Claude'],
  },
]

export const certifications = [
  { name: 'Get Started with Jira', issuer: 'Coursera Project Network', date: '2025' },
  { name: 'Database Management', issuer: 'LK Domain Registry', date: '2025' },
  { name: 'Programming Fundamentals using Python', issuer: 'LK Domain Registry', date: '2024' },
  { name: 'Python for Beginners', issuer: 'University of Moratuwa', date: '2024' },
]
