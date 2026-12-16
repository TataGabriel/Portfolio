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
  { id: 1, index: '01', name: 'Nova-finance', type: 'finance', description: 'The NOVA Finance software is one of the contemporary personal finance management applications used to track income, expenses, budgets, and savings.', tags: ['Next.js', 'TypeScript', 'Product design'], accent: 'orange', details: 'Replace this with the project overview, problem, features, challenges, live link and repository once your work is supplied.', image: '/project/Screenshot 2026-12-10 034949.png' },
  { id: 2, index: '02', name: 'SKYCAST', type: 'Advanced weather & location application', description: 'SKYCAST turns live weather and location data into a calm, readable dashboard for planning the day.', tags: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Open-Meteo API', 'Geolocation API', 'Fetch API', 'Lucide Icons'], accent: 'cream', details: '“Weather intelligence, beautifully clear.” SKYCAST provides live Open-Meteo data, browser geolocation, city search, a responsive dashboard, hourly and seven-day forecasts, Celsius/Fahrenheit conversion, dark/light theme controls, manual refresh, and graceful loading and error states. Role: Product designer and front-end developer. Outcome: A data-rich weather interface balanced with a low-noise visual experience. Live demo: https://tatagabriel.github.io/SKYCAST/ · Source code: https://github.com/TataGabriel/SKYCAST', image: '/project/skycast-desktop.png' },
  { id: 3, index: '03', name: 'Advanced Task Manager', type: 'Task management application', description: 'A browser-based task manager for organizing work with persistent storage and drag-and-drop interactions.', tags: ['HTML5', 'CSS3', 'Vanilla JavaScript (ES6+)', 'LocalStorage', 'Drag & Drop API'], accent: 'orange', details: 'Advanced Task Manager is built with HTML5, CSS3, Vanilla JavaScript (ES6+), LocalStorage, and the Drag & Drop API.', image: '/project/taskflow-dashboard.png' },
  { id: 4, index: '04', name: 'MYGARAGE', type: 'AI-powered automotive discovery platform', description: 'MYGARAGE combines cinematic vehicle discovery, AI car scanning, and interactive 3D garage experiences into one premium automotive platform.', tags: ['React', 'TypeScript', 'Vite', 'Three.js', 'React Three Fiber', 'Express.js', 'Framer Motion', 'Vision AI', 'LocalStorage'], accent: 'electric-blue', details: '“Discover. Scan. Collect.” MYGARAGE lets users explore curated vehicles, search and filter automotive data, scan real-world cars using a camera or uploaded image, view vehicles in an interactive 3D garage, customize paint colors, save favorites, and build a personal digital collection. The platform features responsive navigation, cinematic automotive imagery, reusable vehicle cards, performance specifications, camera integration, AI-powered recognition, loading and error states, and a WebGL image fallback for unsupported devices. Role: Product designer, UI/UX designer, and full-stack developer. Outcome: A premium automotive discovery experience that blends luxury showroom aesthetics with intelligent vehicle technology.', image: '/project/mygarage-landing.png' },
];

export const services = [
  { number: '01', title: 'Software Development', icon: 'code', description: 'Modern, responsive and scalable software shaped around your business needs, from interactive websites to complete web applications.' },
  { number: '02', title: 'UI/UX Design', icon: 'sparkles', description: 'Intuitive, accessible interfaces with a consistent visual language and a seamless experience across devices.' },
  { number: '03', title: 'Logo & Graphic Design', icon: 'pen', description: 'Professional visual identities and graphic systems that help a business communicate its personality with confidence.' },
  { number: '04', title: 'Project Management', icon: 'kanban', description: 'Clear planning, task coordination and structured workflows that transform an idea into focused progress.' },
];

export const principles = ['Quality-driven development', 'Modern and innovative solutions', 'Responsive and mobile-first design', 'Clean and maintainable code', 'Attention to detail', 'Effective communication', 'Problem-solving mindset', 'Commitment to delivery'];
