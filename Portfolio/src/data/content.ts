export const profile = {
  name: 'AMBI TATA TANGONG GABRIEL',
  role: 'Software Developer & UI Designer',
  eyebrow: 'Available for projects',
  intro: 'I build modern, responsive and scalable digital experiences where clear engineering meets a distinct point of view.',
  bio: 'I’m a software developer & UI designer passionate about turning ambitious ideas into functional, beautiful and maintainable products. My work moves between frontend systems, backend foundations, thoughtful interface design and the occasional 3D experiment.',
  email: 'ta03gabriel@gmail.com',
  location: 'Yaounde - Cameroon',
  github: 'https://github.com/TataGabriel',
  linkedin: 'https://www.linkedin.com/in/ambi-tata-tangong-gabriel-5a355b2a6',
};

export const skillGroups = [
  { label: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript','Tailwind CSS'] },
  { label: 'Backend', items: ['Node.js','Python Django', 'REST APIs'] },
  { label: 'Data & 3D', items: ['PostgreSQL', 'Firebase', 'Supabase', 'MySQL'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma', 'Claude Pro', 'Postman', 'visily'] },
];

export const projects = [
  { id: 1, index: '01', name: 'Nova-Finance', type: 'Finance platform', description: 'A modern 3D finance and financial management platform for tracking income, expenses, budgets, and savings.', tags: ['Next.js', 'TypeScript', '3D UI'], accent: 'orange', details: 'NOVA Finance is a contemporary personal finance experience designed to turn complex financial information into clear, actionable dashboards. It combines modern data visualization, responsive interfaces, budgeting workflows, and polished 3D-inspired presentation.', image: '/project/Screenshot 2026-12-10 034949.png', github: 'https://github.com/TataGabriel/NOVA-Finance', live: 'https://github.com/TataGabriel/NOVA-Finance' },
  { id: 2, index: '02', name: 'MyGarage', type: 'Automotive 3D experience', description: 'Interactive 3D car exploration and virtual garage with cinematic vehicle discovery.', tags: ['React', 'Three.js', 'Vision AI'], accent: 'electric-blue', details: 'MYGARAGE combines cinematic vehicle discovery, AI car scanning, and interactive 3D garage experiences. Users can explore vehicles, scan cars, customize finishes, save favorites, and build a personal digital collection.', image: '/project/mygarage-landing.png', github: 'https://github.com/TataGabriel/MYGARAGE', live: 'https://github.com/TataGabriel/MYGARAGE' },
  { id: 3, index: '03', name: 'Weather & Location App', type: 'Weather intelligence', description: 'Live weather forecasting and geolocation in a calm, readable planning dashboard.', tags: ['JavaScript', 'Open-Meteo', 'Geolocation'], accent: 'cream', details: 'Weather intelligence, beautifully clear. The app provides live Open-Meteo data, browser geolocation, city search, hourly and seven-day forecasts, unit conversion, theme controls, refresh, and graceful loading and error states.', image: '/project/skycast-desktop.png', github: 'https://github.com/TataGabriel/SKYCAST', live: 'https://tatagabriel.github.io/SKYCAST/' },
  { id: 4, index: '04', name: 'TaskFlow', type: 'Task management dashboard', description: 'A framework-free task management dashboard with a Kanban board, calendar deadlines, and productivity analytics.', tags: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js'], accent: 'purple', details: 'TASKFLOW turns daily commitments into a clear command center with live metrics, drag-and-drop Kanban columns, a month calendar, and productivity charts. Built with vanilla JavaScript ES modules, it supports task priorities, categories, reminders, search and filtering, dark and light themes, and LocalStorage persistence.', image: '/project/taskflow-dashboard.png', github: 'https://github.com/TataGabriel/TaskManager-TASKFLOW', live: 'https://github.com/TataGabriel/TaskManager-TASKFLOW' },
];

export const services = [
  { number: '01', title: 'Software Development', icon: 'code', description: 'Modern, responsive and scalable software shaped around your business needs, from interactive websites to complete web applications.' },
  { number: '02', title: 'UI/UX Design', icon: 'sparkles', description: 'Intuitive, accessible interfaces with a consistent visual language and a seamless experience across devices.' },
  { number: '03', title: 'Logo & Graphic Design', icon: 'pen', description: 'Professional visual identities and graphic systems that help a business communicate its personality with confidence.' },
  { number: '04', title: 'Project Management', icon: 'kanban', description: 'Clear planning, task coordination and structured workflows that transform an idea into focused progress.' },
];

export const principles = ['Quality-driven development', 'Modern and innovative solutions', 'Responsive and mobile-first design', 'Clean and maintainable code', 'Attention to detail', 'Effective communication', 'Problem-solving mindset', 'Commitment to delivery'];
