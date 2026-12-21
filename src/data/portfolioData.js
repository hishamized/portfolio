export const profile = {
  initials: 'MHM',
  name: 'Mohammad Hisham Mir',
  role: 'Software Development Engineer',
  headline: 'Qualified Software Development Engineer specialized in building scalable, high-impact software.',
  summary:
    'Full-stack engineer with hands-on experience in ASP.NET Core, Laravel, React, and modern AI-assisted development workflows. I enjoy designing clean architectures (Onion, MVC, CQRS), crafting reliable REST APIs, and shipping polished interfaces.',
  availability: 'Available for work',
  location: 'HMT Shalteng • Srinagar, J&K – India 190012',
  shortLocation: 'Srinagar, J&K, India',
  email: 'mirhashim2001@gmail.com',
  phone: '+91 7889466366',
  phoneHref: 'tel:+917889466366',
  linkedin: 'https://www.linkedin.com/in/mohammad-hisham-10287b26b/',
  github: 'https://github.com/hishamized',
  resumeUrl: `${import.meta.env.BASE_URL}resume/MohammadHishamSDEResume.pdf`,
  resumeFileName: 'MohammadHishamSDEResume.pdf',
};

export const heroStats = [
  { label: 'Industry Roles', value: '5', note: '2022 – Present' },
  { label: 'Shipped Projects', value: '6+', note: '2 Live Systems' },
  { label: 'Internships & Trainings', value: '5', note: 'Full-Stack & FE' },
  { label: 'Academic Record', value: '0', note: 'Backlogs (M.Tech & B.E.)' },
];

export const experiences = [
  {
    id: 'almuqeet',
    stopNumber: '05',
    milestone: 'Current Role',
    role: 'Software Development Engineer',
    shortRole: 'SDE',
    company: 'Almuqeet Systems Pvt. Ltd.',
    shortCompany: 'Almuqeet Systems',
    date: 'Sep 2025 – Present',
    location: 'Srinagar, J&K',
    mode: 'OnSite',
    isCurrent: true,
    summary:
      'Developing scalable enterprise software, maintaining CPaaS SMSC infrastructure, and building an RMS system from scratch with ASP.NET Core.',
    responsibilities: [
      'Developing scalable enterprise software using Microsoft’s ASP.NET Core Fullstack Framework.',
      'Maintaining complex codebases built on Onion/Clean architecture with MVC and CQRS patterns.',
      'Maintaining the Short Message Service Center (SMSC) CPaaS software and developing the RMS system from scratch.',
      'Performing testing on RESTful APIs using Postman and Swagger.',
      'Writing automated Unit Tests for services covering comprehensive test cases.',
      'Creating User Interfaces using Tailwind CSS, Bootstrap, jQuery, and React.js.',
    ],
    stack: ['ASP.NET Core', 'C#', 'Onion Architecture', 'CQRS', 'React.js', 'Tailwind CSS', 'Swagger'],
  },
  {
    id: 'codeyoung',
    stopNumber: '04',
    milestone: 'Mentorship & Product',
    role: 'Web Development Mentor',
    shortRole: 'Web Dev Mentor',
    company: 'CodeYoung',
    shortCompany: 'CodeYoung',
    date: 'Apr 2025 – Sep 2025',
    location: 'Bengaluru, Karnataka',
    mode: 'Remote',
    isCurrent: false,
    summary:
      'Mentoring students in Web Development, Python, JavaScript, and Java while collaborating to improve the student and mentor portal.',
    responsibilities: [
      'Guided young minds through their coding journey by teaching Web Development, Python, JavaScript, and Java in a structured, engaging environment.',
      'Mentored students on real-world programming concepts, debugging techniques, and best practices to strengthen problem-solving skills.',
      'Collaborated closely with CodeYoung’s development team to enhance the student and mentor portal, improving usability, learning flow, and overall platform experience.',
    ],
    stack: ['JavaScript', 'Python', 'Java', 'HTML/CSS', 'Debugging', 'Portal UX'],
  },
  {
    id: 'ufk',
    stopNumber: '03',
    milestone: 'Full-Stack Ownership',
    role: 'FullStack Web Developer',
    shortRole: 'FullStack Dev',
    company: 'UFK Solutions',
    shortCompany: 'UFK Solutions',
    date: 'Mar 2024 – Apr 2025',
    location: 'Srinagar, J&K',
    mode: 'Hybrid',
    isCurrent: false,
    summary:
      'Built responsive Laravel Breeze interfaces, server-side database logic, third-party API integrations, and automated Selenium browser tests.',
    responsibilities: [
      'Built responsive user interfaces using Laravel Breeze, Tailwind CSS, Bootstrap, and custom CSS for clean, user-friendly designs.',
      'Developed and maintained server-side application logic, database interactions, and authentication workflows in Laravel.',
      'Integrated third-party APIs to enhance application features and external service connectivity.',
      'Performed automated browser testing using Selenium to ensure application reliability and cross-browser compatibility.',
    ],
    stack: ['Laravel', 'PHP', 'Tailwind CSS', 'Bootstrap', 'Selenium', 'MySQL'],
  },
  {
    id: 'ia-webtech',
    stopNumber: '02',
    milestone: 'Backend & APIs',
    role: 'Backend Developer',
    shortRole: 'Backend Dev',
    company: 'IA-WebTech',
    shortCompany: 'IA-WebTech',
    date: 'Nov 2023 – Mar 2024',
    location: 'Gurugram, Haryana',
    mode: 'Remote',
    isCurrent: false,
    summary:
      'Designed MVC backend logic, RESTful APIs in Laravel, optimized MySQL schemas, and collaborated closely with the Flutter mobile team.',
    responsibilities: [
      'Designed and implemented MVC-based backend logic and RESTful APIs using Laravel, adhering to clean code and scalable architecture principles.',
      'Collaborated with the Flutter mobile development team to ensure seamless API integration and data flow between platforms.',
      'Structured and optimized database schemas in MySQL to support evolving feature requirements and performance goals.',
      'Conducted thorough API testing and validation using Postman to ensure reliability, accuracy, and security across endpoints.',
    ],
    stack: ['Laravel', 'REST APIs', 'MySQL', 'Postman', 'MVC', 'Flutter Integration'],
  },
  {
    id: 'ellmenus',
    stopNumber: '01',
    milestone: 'Where It Started',
    role: 'Front End Developer',
    shortRole: 'Front End Dev',
    company: 'EllMenus',
    shortCompany: 'EllMenus',
    date: 'May 2022 – July 2023',
    location: 'Riyadh, Saudi Arabia',
    mode: 'Remote',
    isCurrent: false,
    summary:
      'Built mobile-first, pixel-perfect responsive UIs using HTML5, CSS3, Bootstrap, Tailwind CSS, and the Vuexy admin template.',
    responsibilities: [
      'Developed and maintained responsive user interfaces using HTML5, CSS3, Bootstrap, Tailwind CSS, and the Vuexy admin template.',
      'Translated design mockups into pixel-perfect, cross-browser-compatible web pages focused on performance and accessibility.',
      'Collaborated with backend developers to integrate APIs and ensure seamless frontend functionality.',
      'Implemented mobile-first responsive design principles to optimize the user experience across all device types.',
    ],
    stack: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'Vuexy', 'Responsive UI'],
  },
];

export const aiTools = [
  {
    id: 'claude-code',
    name: 'Claude Code',
    vendor: 'Anthropic',
    level: 'Advanced Daily Driver',
    proficiency: 92,
    summary:
      'Used daily in terminal-first engineering workflows for multi-file feature implementation, architectural refactoring, root-cause debugging, and generating unit tests inside enterprise ASP.NET Core and React codebases.',
    useCases: [
      'Multi-file refactors & clean architecture alignment',
      'Automated unit test generation & edge-case coverage',
      'Fast codebase exploration & bug triage',
      'Code review & PR readiness checks',
    ],
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    vendor: 'GitHub / OpenAI',
    level: 'Proficient',
    proficiency: 90,
    summary:
      'Integrated directly into the IDE for rapid boilerplate scaffolding, context-aware inline completions, SQL/API query drafting, and accelerating repetitive CRUD and UI tasks without sacrificing code quality.',
    useCases: [
      'Real-time inline completions & pattern matching',
      'API controller, DTO & validator scaffolding',
      'Copilot Chat for quick syntax & docs lookup',
      'Streamlining unit tests & Selenium locators',
    ],
  },
  {
    id: 'google-antigravity',
    name: 'Google Antigravity',
    vendor: 'Google',
    level: 'Proficient',
    proficiency: 88,
    summary:
      'Leveraged for agentic end-to-end development workflows—coordinating structured edits, multi-step frontend/backend builds, and rapid prototyping with verification loops.',
    useCases: [
      'End-to-end feature scaffolding & migration',
      'Agentic UI redesigns & responsive audits',
      'Iterative build-verify-fix engineering loops',
      'Documentation & deployment automation',
    ],
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Front End Technologies',
    description: 'Building accessible, responsive interfaces with modern CSS and component frameworks.',
    skills: [
      { name: 'HTML5', level: 'Core' },
      { name: 'CSS3', level: 'Core' },
      { name: 'JavaScript', level: 'Core' },
      { name: 'React.js', level: 'Core' },
      { name: 'Tailwind CSS', level: 'Core' },
      { name: 'Bootstrap', level: 'Core' },
      { name: 'jQuery', level: 'Working' },
      { name: 'Alpine.js', level: 'Working' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Multi-paradigm foundation across systems, enterprise backends, web, and scripting.',
    skills: [
      { name: 'C#', level: 'Core' },
      { name: 'JavaScript', level: 'Core' },
      { name: 'PHP', level: 'Core' },
      { name: 'SQL', level: 'Core' },
      { name: 'Java', level: 'Working' },
      { name: 'C/C++', level: 'Working' },
      { name: 'Bash', level: 'Working' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    description: 'Battle-tested server frameworks following MVC, Onion, Clean, and CQRS architectures.',
    skills: [
      { name: 'ASP.NET Core', level: 'Core' },
      { name: 'Laravel', level: 'Core' },
      { name: 'Express.js', level: 'Working' },
      { name: 'Yii 2.0', level: 'Working' },
      { name: 'Node.js', level: 'Working' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational schema design, query optimization, and ORM modeling.',
    skills: [
      { name: 'MySQL', level: 'Core' },
      { name: 'PostgreSQL', level: 'Core' },
      { name: 'Sequelize', level: 'Working' },
    ],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    description: 'Branching workflows, PR hygiene, and automated deployments.',
    skills: [
      { name: 'Git', level: 'Core' },
      { name: 'GitHub', level: 'Core' },
    ],
  },
  {
    id: 'collaboration',
    title: 'Collaboration & PM',
    description: 'Agile sprint tracking, issue triage, and cross-functional engineering delivery.',
    skills: [
      { name: 'Jira', level: 'Core' },
      { name: 'Nulab Backlog', level: 'Core' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & API Tools',
    description: 'API contract verification, documentation, and automated browser QA.',
    skills: [
      { name: 'Swagger', level: 'Core' },
      { name: 'Postman', level: 'Core' },
      { name: 'Selenium IDE', level: 'Working' },
      { name: 'Selenium WebDriver', level: 'Working' },
    ],
  },
];

export const education = [
  {
    id: 'mtech',
    degree: 'Master of Technology',
    field: 'Computer Science Engineering',
    institution: 'University of Kashmir',
    location: 'Hazratbal, Srinagar',
    date: 'Nov 2023 – Sep 2025',
    grade: '7.5 SGPA',
    record: 'ZERO BACKLOGS',
    highlight:
      'Contributed to the development of an ML-based Network Intrusion Detection System (IDS), with results documented in a research paper.',
  },
  {
    id: 'be',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science Engineering',
    institution: 'SSM College of Engineering',
    location: 'Baramulla, J&K',
    date: 'Aug 2019 – Sep 2023',
    grade: '8.4 SGPA',
    record: 'ZERO BACKLOGS',
    highlight:
      'Strong academic foundation in data structures, algorithms, operating systems, DBMS, software engineering, and web technologies.',
  },
];

export const trainings = [
  {
    id: 'iflex',
    type: 'Internship',
    organization: 'Iflex Technologies',
    role: 'Full-Stack Web Development Intern',
    date: 'May 2025 – Aug 2025',
    location: 'East Delhi, Delhi',
    mode: 'OnSite',
    summary:
      'Gained hands-on experience in full-stack development using React, Node.js, Express, and PostgreSQL.',
    details: [
      'Built and integrated frontend and backend components using React, Node.js, Express, and PostgreSQL.',
      'Collaborated with engineers on API integration, data flow, and end-to-end feature delivery.',
    ],
  },
  {
    id: 'synthra',
    type: 'Internship',
    organization: 'Synthra Labs',
    role: 'Web Programming Intern',
    date: 'May 2025 – June 2025',
    location: 'Hyderabad, Telangana',
    mode: 'Remote',
    summary:
      'Assisted in web-based application development while strengthening core frontend and backend fundamentals.',
    details: [
      'Contributed to web application features and debugging workflows across the stack.',
    ],
  },
  {
    id: 'ufk-intern',
    type: 'Internship',
    organization: 'UFK Solutions Pvt. Ltd.',
    role: 'Full-Stack Web Development Intern',
    date: 'May 2023 – July 2023',
    location: 'Srinagar, J&K',
    mode: 'OnSite',
    summary:
      'Developed and maintained web applications using PHP and Laravel within a 60-day intensive internship.',
    details: [
      'Shipped features and resolved bugs in real PHP/Laravel production projects.',
      'Collaborated with team members throughout a 60-day intensive engineering schedule.',
    ],
  },
  {
    id: 'internshala',
    type: 'Training',
    organization: 'Internshala',
    role: 'Full-Stack Web Development Trainee',
    date: 'Feb 2022 – Mar 2022',
    location: 'Online',
    mode: 'Online',
    certificateId: '5F1563D3-4DDA-4468-E319-9E8DA8893FFF',
    summary:
      'Completed structured training in HTML, CSS, JavaScript, React, MySQL, and PHP with hands-on mini-projects.',
    details: [
      'Built mini-projects covering responsive layouts, database persistence, and dynamic rendering.',
      'Earned verified completion certificate (ID: 5F1563D3-4DDA-4468-E319-9E8DA8893FFF).',
    ],
  },
  {
    id: 'prolific',
    type: 'Training',
    organization: 'Prolific Institute',
    role: 'Front End Development Trainee',
    date: 'Feb 2021 – Mar 2021',
    location: 'Srinagar, J&K',
    mode: 'OnSite',
    summary:
      'Trained in frontend fundamentals using HTML, CSS, and JavaScript, building responsive UI components.',
    details: [
      'Developed responsive UI components and strengthened core web development foundations.',
    ],
  },
];

export const projectCategories = ['All', 'Enterprise', 'Full-Stack', 'AI / ML', 'Web'];

export const projects = [
  {
    id: 'hms',
    title: 'Hospital Management System',
    category: 'Enterprise',
    shortStack: 'ASP.NET Core • Tailwind • MySQL',
    technologies: ['ASP.NET Core', 'Tailwind CSS', 'Alpine.js', 'jQuery', 'MySQL', 'Onion Architecture', 'CQRS'],
    description:
      'Enterprise-ready hospital management web application built with Onion architecture and MVC on Microsoft’s ASP.NET Core, utilizing the CQRS pattern for long-term maintainability.',
    github: 'https://github.com/hishamized/HospitalManagementSystem',
    live: null,
    status: 'Architecture Showcase',
    icon: 'Hospital',
    featured: true,
  },
  {
    id: 'shield-ids',
    title: 'Shield IDS Datasets',
    category: 'Full-Stack',
    shortStack: 'Laravel • PHP • MySQL • Bootstrap',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    description:
      'Metadata management system built for AI/ML research projects supporting an Intrusion Detection System (IDS) initiative at the University of Kashmir. Researchers can upload, categorize, and manage datasets securely.',
    github: 'https://github.com/hishamized/datasetManager',
    live: 'https://shield-datasets.in/home',
    liveLabel: 'Live Site',
    status: 'LIVE',
    icon: 'ShieldCheck',
    featured: true,
  },
  {
    id: 'resume-ats',
    title: 'AI/ML-Based Bulk Resume Screening (ATS)',
    category: 'AI / ML',
    shortStack: 'Python • ML • NLP • Scikit-learn',
    technologies: ['Python', 'Machine Learning', 'NLP', 'Pandas', 'NumPy', 'Scikit-learn', 'Regex', 'CSV Processing'],
    description:
      'AI-powered ATS tool that bulk-processes resumes, extracts key candidate information using NLP, and classifies resumes into job categories with machine learning models to slash manual screening time.',
    github: 'https://github.com/hishamized/ResumeScreeningTool',
    live: null,
    status: 'ML Pipeline',
    icon: 'Cpu',
    featured: true,
  },
  {
    id: 'delivery-dekho',
    title: 'Delivery Dekho',
    category: 'Full-Stack',
    shortStack: 'React • Node.js • PostgreSQL • Twilio',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'Twilio API'],
    description:
      'Full-stack delivery management web app streamlining order placement, rider assignment, and OTP-based delivery verification. Features admin dashboards, real-time status tracking, and Twilio SMS OTPs.',
    github: 'https://github.com/hishamized/deliveryDekho',
    live: null,
    status: 'Full-Stack App',
    icon: 'Truck',
    featured: true,
  },
  {
    id: 'hyemath',
    title: 'Hyemath',
    category: 'Web',
    shortStack: 'HTML • CSS • JavaScript • Email.js',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Email.js'],
    description:
      'Static, responsive donation platform built for a Kashmir non-profit organization, featuring Email.js integration for seamless contact and donation inquiry handling.',
    github: 'https://github.com/hishamized/ufkProject',
    live: 'https://www.hyemath.org/',
    liveLabel: 'Live Site',
    status: 'LIVE',
    icon: 'HeartHandshake',
    featured: false,
  },
  {
    id: 'kpc',
    title: 'Kashmir Performers Collective',
    category: 'Web',
    shortStack: 'HTML • CSS • PHP • PHPMailer',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'PHPMailer'],
    description:
      'Lightweight web application for a Kashmir theatre collective to manage festival applications, powered by PHP and PHPMailer for secure submissions and email notifications.',
    github: 'https://github.com/hishamized/kashmirPerformersCollective',
    live: null,
    status: 'Web App',
    icon: 'Drama',
    featured: false,
  },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills & AI', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
];
