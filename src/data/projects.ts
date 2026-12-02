export type Project = {
  emoji: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  featured?: boolean;
  deliveredToClient?: boolean;
  forFun?: boolean;
  status?: string;
};

export const projects: Project[] = [
  {
    emoji: "📊",
    title: "Smart Feedback Analytics",
    description:
      "Sole-developer capstone faculty evaluation platform with 4 user roles, 6 CRUD modules, and a local-LLM action-plan generator with rule-based fallback. Secured with JWT, Zod, rate limiting, and 7 Jest security tests.",
    tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Ollama"],
    github: "https://github.com/cidchrisjeffersonl-eng/smart-feedback-analytics",
    demo: "/edupulse-ai-demo.html",
    featured: true,
  },
  {
    emoji: "💸",
    title: "Pocket Ledger",
    description:
      "Local-first personal budget tracker built with C# and ASP.NET Core Razor Pages. Records income and expenses, calculates monthly totals, and persists entries to a local JSON file. Functional local prototype; not deployed.",
    tags: ["C#", ".NET 10", "ASP.NET Core", "JSON storage"],
    status: "Local prototype",
  },
  {
    emoji: "👗",
    title: "Fit Cheque",
    description:
      "Online store with a product catalog, cart, user sign-in and registration, profiles, and an admin dashboard, built with React (Vite), Node.js/Express, and Supabase.",
    tags: ["React (Vite)", "Node.js/Express", "Supabase"],
    demo: "https://fitcheque.store",
    demoLabel: "Visit Site",
  },
  {
    emoji: "✨",
    title: "Constellation Studio",
    description:
      "Generative art canvas where users place stars and draw constellations, with drifting stars and shooting stars in the background.",
    tags: ["JavaScript", "Canvas API"],
    demo: "/constellation-studio.html",
    forFun: true,
  },
  {
    emoji: "🌼",
    title: "Maison Eclair",
    description: "Editorial-style web page with scroll-driven animation.",
    tags: ["HTML/CSS", "Editorial Design"],
    demo: "/maison-eclair.html",
    forFun: true,
  },
  {
    emoji: "☀️",
    title: "Solar Materials Estimator",
    description:
      "Client demo that converts a household's monthly electric bill into a ballpark solar system size, including panel count, inverter rating, mounting and cabling estimate, and hybrid battery sizing.",
    tags: ["JavaScript", "HTML/CSS", "Planned Launch 2027"],
    demo: "/solar-estimator.html",
  },
  {
    emoji: "🏥",
    title: "Clinic Appointment Booking System",
    description:
      "Freelance scheduling system for a 5-person dermatology clinic team, supporting more than 3 service categories.",
    tags: ["React", "Node.js", "PostgreSQL"],
    demo: "/clinic-booking-demo.html",
    deliveredToClient: true,
  },
  {
    emoji: "📋",
    title: "Events Styling CRM",
    description:
      "Freelance client management dashboard replacing spreadsheets and tracking 20+ clients with booking history.",
    tags: ["Web Application", "CRM", "Client Tracking"],
    demo: "/crm-dashboard-demo.html",
    deliveredToClient: true,
  },
  {
    emoji: "📦",
    title: "Order Management System",
    description:
      "Freelance reseller system that automated order status updates and email notifications, reducing manual follow-ups.",
    tags: ["Web Application", "Order Automation", "Notifications"],
    demo: "/order-tracking-demo.html",
    deliveredToClient: true,
  },
  {
    emoji: "☕",
    title: "Lurk POS System",
    description:
      "Cafe POS and inventory system with live shared stock across devices, staff PIN login and activity logs, simulated supplier auto-reordering, and nightly closing-count reconciliation.",
    tags: ["JavaScript", "Real-time Database", "POS System"],
    demo: "/lurk-pos-demo.html",
  },
  {
    emoji: "🍎",
    title: "Apple Game Dark Mode",
    description:
      "A dark-mode interactive canvas game about selecting rectangles of apples that add up to 10.",
    tags: ["JavaScript", "Canvas API", "Game"],
    demo: "/fruit-box-dark.html",
    forFun: true,
  },
];
