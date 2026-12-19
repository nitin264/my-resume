// All copy for the site lives here, so wording changes never touch layout code.

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  name: 'Sai Nitin Bogavarapu',
  role: 'Backend Software Engineer',
  statement:
    'I build and maintain the systems that write, price and service insurance policies for global insurers.',
  intro:
    'Four years at ValueMomentum working across Python, Oracle PL/SQL and the OneShield policy platform: turning business rules into working software, tuning the database underneath, and fixing production issues before they reach customers.',
  email: 'bnitinx51@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-nitin-bogavarapu/',
  github: 'https://github.com/nitin264/',
};

// Short facts shown beside the intro, set like the schedule on a policy document.
export const facts = [
  { label: 'Experience', value: '4+ years, since May 2022' },
  { label: 'Domain', value: 'Policy and claims systems' },
  { label: 'Core stack', value: 'Python, Oracle PL/SQL, OneShield' },
  { label: 'Based in', value: 'Hyderabad, India' },
  { label: 'Looking for', value: 'Backend engineering roles' },
];

// Figures from the resume. `figure` is shown large, `text` explains it.
export const results = [
  { figure: '20%', text: 'faster SQL queries after refactoring PL/SQL packages and views' },
  { figure: '40%', text: 'less manual work with Flask automation tools' },
  { figure: '20%', text: 'shorter deployments with Azure DevOps pipelines' },
  { figure: '15+', text: 'developers mentored through onboarding and code reviews' },
];

export const experience = {
  company: 'ValueMomentum',
  title: 'Software Engineer',
  period: 'May 2022 to present',
  roles: [
    {
      client: 'Global specialty insurer',
      focus: 'Policy and claims systems',
      period: 'Apr 2025 to present',
      points: [
        'Built and changed 100+ OneShield Designer configurations (actions, rules, forms, application questions and declination rules) to put new business requirements into production.',
        'Wrote and modified 20+ PL/SQL packages, procedures and functions, and refactored complex queries and views for a 20% performance gain.',
        'Wrote 6 technical design documents that turned functional requirements into application and database changes.',
        'Built Python utilities for validation, operational automation and production support.',
        'Resolved 51+ defects through testing and root-cause analysis, and shipped changes through Dev, QA and Staging across 30+ deployment cycles.',
      ],
    },
    {
      client: 'Leading UK-based insurer',
      focus: 'Digital insurance platform',
      period: 'Aug 2022 to Mar 2025',
      points: [
        'Designed, built and maintained backend workflows for product configuration and quote retrieval.',
        'Built a Flask tool that handles server restarts, date rollovers and environment cleanup, cutting manual effort by 40%.',
        'Automated deployments with Azure DevOps pipelines, reducing deployment time by 20%.',
        'Diagnosed critical production incidents and shipped permanent fixes with minimal downtime.',
        'Mentored 15+ new engineers through onboarding sessions, code reviews and internal documentation.',
      ],
    },
  ],
  training: 'May to Aug 2022: insurance domain and platform training.',
};

export const projects = [
  {
    title: 'Stock Market Intelligence Platform',
    summary:
      'A live web app for researching US and Indian (NSE) stocks: search a ticker, read its price history on interactive charts, overlay technical indicators and compare stocks side by side.',
    points: [
      'FastAPI service split into API, service, repository and data-provider layers, so each part can be tested on its own.',
      'PostgreSQL storage with SQLAlchemy and Alembic migrations, caching market data from Yahoo Finance.',
      'SMA, EMA, RSI, MACD and Bollinger Band calculations in Pandas, covered by an automated pytest suite.',
      'React and TypeScript front end, deployed with the API as one project on Vercel.',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'React', 'TypeScript', 'Docker'],
    link: { label: 'Open the live app', href: 'https://stock-intel-app.vercel.app' },
    visual: 'chart',
  },
  {
    title: 'Environment automation tool',
    summary:
      'An internal Flask service that lets QA and developers restart servers, roll test dates forward and clean environments without waiting on someone to do it by hand.',
    points: [
      'REST endpoints that trigger and track each automation job across environments.',
      'Error handling and logging so failed jobs are visible and safe to re-run.',
      'Cut manual intervention in test and deployment workflows by 40%.',
    ],
    tech: ['Python', 'Flask', 'REST APIs'],
    visual: 'log',
  },
];

export const skills = [
  {
    group: 'Languages',
    icon: 'code',
    blurb: 'Day-to-day languages at work and on side projects.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'database' },
      { name: 'PL/SQL', icon: 'database' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    group: 'Backend',
    icon: 'server',
    blurb: 'APIs and services built in clear layers.',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Flask', icon: 'flask' },
      { name: 'REST API design', icon: 'server' },
      { name: 'Service-layer architecture', icon: 'server' },
    ],
  },
  {
    group: 'Data',
    icon: 'database',
    blurb: 'Relational databases, queries and data processing.',
    items: [
      { name: 'Oracle', icon: 'database' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLAlchemy', icon: 'sqlalchemy' },
      { name: 'Pandas', icon: 'pandas' },
    ],
  },
  {
    group: 'Insurance platform',
    icon: 'shield',
    blurb: 'Policy configuration for global insurers.',
    items: [
      { name: 'OneShield Dragon Designer V6', icon: 'shield' },
      { name: 'OneShield Dragon Designer V7', icon: 'shield' },
    ],
  },
  {
    group: 'Delivery',
    icon: 'tools',
    blurb: 'Shipping changes safely through every environment.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Azure DevOps', icon: 'azure' },
      { name: 'Bitbucket', icon: 'bitbucket' },
      { name: 'Bamboo', icon: 'bamboo' },
      { name: 'Jira', icon: 'jira' },
      { name: 'Agile Scrum and Kanban', icon: 'tools' },
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    school: 'Andhra University, Visakhapatnam',
    period: 'In progress',
    current: true,
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    school: 'Aditya Degree College, Visakhapatnam',
    period: '2019 to 2022',
    note: 'CGPA 7.9',
  },
];

export const contact = {
  email: hero.email,
  linkedin: hero.linkedin,
  linkedinHandle: 'sai-nitin-bogavarapu',
  github: hero.github,
  githubHandle: 'nitin264',
};
