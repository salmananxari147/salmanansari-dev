// LIVE DEMO & PROJECT LINKS
// Update live links here anytime:
export const LIVE_LINKS = {
  'junaid-brothers-ecommerce': 'https://junaidbrothers.infinityfreeapp.com/',
  'it-help-desk': 'https://www.salmandevelopernexadesk.somee.com/',
  'nexaflow-crm': 'https://nexaflowcrm.wuaze.com/auth/login.php',
  'mern-ecommerce': 'https://frontend-velora-store.vercel.app/',
  'resturent-dining': 'https://salmananxari.netlify.app/',
  'elegance-couture': 'https://salman-mern.vercel.app/',
  'hospital-management-system': 'https://salmanhospitalproject.infinityfreeapp.com/Welfare-Hospital-managment-site/index.html',
  'nexus-tech': 'https://salmanproject.youware.app/',
};

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'php', label: 'PHP' },
  { id: 'dotnet', label: '.NET' },
  { id: 'mern', label: 'MERN' },
  { id: 'frontend', label: 'Frontend' },
];

export const groups = [
  { id: 'php', title: 'PHP + MySQL', line: 'Commerce, CRM, and enterprise hospital information systems.' },
  { id: 'dotnet', title: '.NET & C#', line: 'Role-based enterprise management with ASP.NET Core MVC & SQL Server.' },
  { id: 'mern', title: 'MERN Stack', line: 'Full-stack reactive web applications from React through Node, Express & MongoDB.' },
  { id: 'frontend', title: 'Frontend & UI', line: 'Responsive modern interfaces with micro-interactions, smooth UX & fluid animations.' },
];

const aliases = {
  'animated-ecommerce': 'junaid-brothers-ecommerce',
  'crm-system': 'nexaflow-crm',
  'student-management-system': 'elegance-couture',
  'frontend-website-1': 'resturent-dining',
  'frontend-website-2': 'nexus-tech',
  'frontend-website-3': 'resturent-dining',
};

function project(entry) {
  const imgPath = entry.thumbnail || `/assets/projects/${entry.slug}.jpg`;
  const liveUrl = entry.live !== undefined ? entry.live : (LIVE_LINKS[entry.slug] || '');
  return {
    thumbnail: imgPath,
    screenshots: [imgPath],
    featured: true,
    ...entry,
    live: liveUrl,
  };
}

export const projects = [
  project({
    slug: 'junaid-brothers-ecommerce',
    title: 'Junaid Brothers E-Commerce',
    summary: 'Full-featured online fashion e-commerce storefront with dynamic catalog browsing, responsive shopping bag, user auth, and complete order management.',
    category: 'php',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap 5', 'REST API', 'Auth'],
    overview: 'Production-grade e-commerce platform engineered for Junaid Brothers, supporting multi-category product discovery, secure checkout workflows, and administrative order processing.',
    problem: 'The client required an automated, reliable digital storefront to replace manual sales tracking and showcase high-resolution designer attire with responsive browsing across all mobile and desktop devices.',
    solution: 'Architected an optimized PHP & MySQL database architecture featuring dynamic product filtering, session-persisted cart state, secure customer registration, and admin inventory controls.',
    features: ['Dynamic Product Catalog', 'Persistent Shopping Cart', 'Secure User Authentication', 'Admin Inventory & Order Management', 'Mobile-First Responsive Layout'],
    live: 'https://junaidbrothers.infinityfreeapp.com/',
  }),
  project({
    slug: 'it-help-desk',
    title: 'NexaDesk IT Support & Help Desk',
    summary: 'Enterprise role-based ticket management system built with ASP.NET Core MVC, EF Core, and SQL Server for Admins, Managers, Agents, and Employees.',
    category: 'dotnet',
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'RBAC', 'Bootstrap'],
    overview: 'NexaDesk is an end-to-end IT support ecosystem designed for corporate environments to log, triage, assign, and resolve internal technology issues under strict SLA metrics.',
    problem: 'Organizations frequently suffer from lost email threads, untracked ticket resolution times, and unauthorized access across departmental support boundaries.',
    solution: 'Built a robust role-based authentication and authorization engine with four dedicated privilege tiers (Administrator, Manager, Agent, Employee), automated ticket routing, and comprehensive audit logs.',
    features: ['Role-Based Access Control (RBAC)', 'Automated Ticket Assignment', 'SLA & Resolution Tracking', 'Relational SQL Database Schema', 'Real-time Ticket Status Timeline'],
    live: 'https://www.salmandevelopernexadesk.somee.com/',
  }),
  project({
    slug: 'nexaflow-crm',
    title: 'NexaFlow Client CRM & Pipeline',
    summary: 'Comprehensive CRM solution for tracking client interactions, lead stages, follow-up schedules, and deal pipeline analytics in real time.',
    category: 'php',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Tailwind CSS', 'Chart.js', 'AJAX'],
    overview: 'NexaFlow CRM centralizes customer communications, sales pipelines, and follow-up activities to eliminate lost leads and accelerate deal closing.',
    problem: 'Sales reps and account managers needed a fast, centralized hub to monitor communication history and upcoming tasks instead of maintaining disjointed spreadsheets.',
    solution: 'Engineered a streamlined PHP application backed by relational MySQL tables, enabling instant lead search, scheduled reminders, and interactive deal progress charts.',
    features: ['Contact & Lead Management', 'Pipeline Stage Visualization', 'Activity & Follow-Up Reminders', 'Exportable Reports', 'Quick Search & Filters'],
    live: 'https://nexaflowcrm.wuaze.com/auth/login.php',
  }),
  project({
    slug: 'mern-ecommerce',
    title: 'Velora Store — Modern Footwear (MERN)',
    summary: 'High-performance e-commerce platform with React frontend, Redux state, Node.js & Express REST API, JWT authentication, and MongoDB database.',
    category: 'mern',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'JWT Auth'],
    overview: 'Full-stack JavaScript web application offering a reactive shopping interface coupled to a scalable RESTful architecture for modern footwear collections.',
    problem: 'Modern web shoppers demand instantaneous page transitions, optimistic cart updates, and seamless checkout flows without full page refreshes.',
    solution: 'Crafted a single-page React frontend driven by Redux Toolkit for state management, connected to an Express/MongoDB backend with JWT token security.',
    features: ['Single Page App (SPA) Experience', 'JWT Token Authentication', 'Redux Persistent Cart', 'RESTful API Architecture', 'MongoDB Aggregation Pipelines'],
    live: 'https://frontend-velora-store.vercel.app/',
  }),
  project({
    slug: 'resturent-dining',
    title: 'Resturent — Fine Dining & Table Booking',
    summary: 'User-experience focused culinary web app with interactive Breakfast/Lunch/Dinner menu tabs, master chef showcases, and online table reservation.',
    category: 'frontend',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Responsive UI', 'UX Design'],
    featured: true,
    overview: 'Resturent is a meticulously crafted, user-experience driven restaurant website engineered with semantic HTML5, modern CSS3, and interactive JavaScript. Built to delight diners visually while making menu exploration and table reservations effortless.',
    problem: 'Restaurant visitors often leave websites due to cluttered static PDFs, slow navigation, and complicated reservation processes.',
    solution: 'Designed a cohesive culinary showcase featuring 4 service pillars (Master Chefs, Quality Food, Online Order, 24/7 Service), a multi-image gallery About section, interactive tabbed Food Menus (Breakfast, Lunch, Dinner), and an intuitive Book A Table Online reservation workflow.',
    features: ['Interactive Tabbed Food Menu (Breakfast, Lunch & Dinner)', 'Online Table Reservation & Booking Form', 'Master Chefs & Culinary Experience Highlights', 'Smooth Animations & Mobile-First UX', 'Fast Static Netlify Deployment'],
    live: 'https://salmananxari.netlify.app/',
  }),
  project({
    slug: 'elegance-couture',
    title: 'ÉLÉGANCE COUTURE — Fashion E-Commerce (MERN)',
    summary: 'Fashion E-Commerce Experience built with the MERN stack, showcasing seasonal designer collections, lookbooks, customer testimonials, and seamless shopping workflows.',
    category: 'mern',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Tailwind CSS'],
    featured: true,
    overview: 'ÉLÉGANCE COUTURE is a luxury fashion e-commerce experience combining traditional craftsmanship with contemporary web engineering ("Where Tradition Meets Trend"). Built on the MERN stack for fluid collection browsing, curated new arrivals, and responsive shopping.',
    problem: 'Boutique fashion houses need an editorial-grade digital flagship that presents intricate seasonal attire cleanly while supporting fast filtering and shopping bag interactions.',
    solution: 'Engineered a modular React storefront backed by Node.js, Express, and MongoDB featuring curated collection carousels, Summer Sale highlights, New Arrivals & Featured Pieces grids, verified social proof reviews, and newsletter onboarding.',
    features: ['Curated Collections & Editorial Lookbook', 'New Arrivals & Featured Pieces Grid', 'Customer Testimonials & Brand Storytelling', 'MERN Stack Cart & Inventory Architecture', 'Mobile-First Luxury UI'],
    live: 'https://salman-mern.vercel.app/',
  }),
  project({
    slug: 'hospital-management-system',
    title: 'Welfare Hospital — Healthcare & Patient Portal',
    summary: 'Healthcare that feels human. Multi-department medical portal managing OPD/IPD scheduling, emergency 24/7 care, patient reports, and welfare subsidy programs.',
    category: 'php',
    stack: ['PHP', 'MySQL', 'AJAX', 'JavaScript', 'Bootstrap', 'Patient Portal'],
    featured: false,
    overview: 'Welfare Hospital is a patient-first healthcare management system designed to streamline OPD registration, doctor schedules, laboratory reports, pharmacy billing, and transparent welfare subsidy support.',
    problem: 'Hospitals face bottlenecks coordinating patient queues, doctor availability, emergency intake, and subsidy approvals across disparate departments.',
    solution: 'Engineered a unified PHP/MySQL healthcare platform featuring Fast OPD Registration, Reports & Bills downloads, doctor directories, facility galleries, and dedicated Patient Portal access.',
    features: ['Fast OPD Registration & Queue Tokens', '24/7 Emergency & IPD Tracking', 'Welfare Subsidy Program Management', 'Downloadable Patient Reports & Bills', 'Doctor Directory & Facility Showcase'],
    live: 'https://salmanhospitalproject.infinityfreeapp.com/Welfare-Hospital-managment-site/index.html',
  }),
  project({
    slug: 'nexus-tech',
    title: 'NEXUS — Future Tech Defined Today',
    summary: 'Future Tech – Defined Today. Dark-mode next-generation electronics storefront featuring Trending Now gadgets, Best Sellers, quick add-to-cart, and sleek UI.',
    category: 'frontend',
    stack: ['React', 'HTML5', 'CSS3', 'JavaScript ES6+', 'Responsive UI', 'E-Commerce UI'],
    featured: false,
    overview: 'NEXUS is a futuristic electronics and hardware e-commerce storefront designed around a high-contrast dark theme, luminous gradients, and clean product discovery for visionaries, creators, and gamers.',
    problem: 'Tech shoppers want crisp visual hierarchy, instant category cues, and streamlined cart controls without cluttered retail layouts.',
    solution: 'Built a modern electronics storefront featuring value guarantees (Fast Delivery, Secure Payment, Free Shipping, Easy Returns), Trending Now & Best Sellers grids, interactive Add-to-Cart controls, and newsletter lead capture.',
    features: ['Futuristic Dark-Mode Electronics UI', 'Trending Now & Best Sellers Showcases', 'Interactive Add-to-Cart Controls', 'Service Guarantee Highlights', 'Responsive Desktop & Mobile Experience'],
    live: 'https://salmanproject.youware.app/',
  }),
];

export function getProject(slug) {
  const resolved = aliases[slug] || slug;
  return projects.find((item) => item.slug === resolved) ?? null;
}
