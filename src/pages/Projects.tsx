import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { buttonVariants } from "../components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

type Project = {
  emoji: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  featured?: boolean;
};

const projects: Project[] = [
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
  },
  {
    emoji: "🌼",
    title: "Maison Eclair",
    description: "Editorial-style web page with scroll-driven animation.",
    tags: ["HTML/CSS", "Editorial Design"],
    demo: "/maison-eclair.html",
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
  },
  {
    emoji: "📋",
    title: "Events Styling CRM",
    description:
      "Freelance client management dashboard replacing spreadsheets and tracking 20+ clients with booking history.",
    tags: ["Web Application", "CRM", "Client Tracking"],
    demo: "/crm-dashboard-demo.html",
  },
  {
    emoji: "📦",
    title: "Order Management System",
    description:
      "Freelance reseller system that automated order status updates and email notifications, reducing manual follow-ups.",
    tags: ["Web Application", "Order Automation", "Notifications"],
    demo: "/order-tracking-demo.html",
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
  },
];

export default function Projects() {
  const artThemes = [
    "bg-[#dce7b6]",
    "bg-[#e8d8ca]",
    "bg-[#d5e0dc]",
    "bg-[#e5dcae]",
    "bg-[#d8d6e5]",
  ];

  return (
    <section className="page-shell">
      <div className="mb-12 grid gap-6 border-b border-bright/25 pb-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow mb-3">03 / Work archive</p>
          <h1 className="section-title">Built, tested,<br />put to work.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
            Systems I designed, built, and shipped — from requirements to deployment.
          </p>
        </div>
        <p className="eyebrow sm:text-right">10 project records<br />2024—2027</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            className={project.featured ? "md:col-span-2" : ""}
            key={project.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: (index % 2) * 0.07, duration: 0.25 }}
          >
            <Card
              className={`group relative h-full overflow-hidden rounded-none border-bright/20 transition-all duration-200 hover:-translate-y-1 hover:border-bright hover:shadow-[7px_7px_0_0_rgba(23,32,25,0.14)] ${
                project.featured ? "md:grid md:grid-cols-[1fr_0.86fr]" : ""
              }`}
            >
              <div className={`relative flex min-h-44 items-center justify-between overflow-hidden border-b border-bright/15 p-5 ${artThemes[index % artThemes.length]} ${project.featured ? "md:order-2 md:min-h-full" : ""}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,32,25,0.12)_1px,transparent_1.5px)] bg-size-[16px_16px] opacity-60" />
                <div className="absolute -right-10 -top-14 size-48 rounded-full border border-bright/20" />
                <div className="absolute -right-2 -top-6 size-32 rounded-full border border-bright/25" />
                <div className="absolute bottom-5 left-5 right-5 border-t border-bright/20" />
                <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-bright">
                  File / {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10 text-5xl transition-transform duration-300 group-hover:scale-110 sm:text-6xl" aria-hidden="true">
                  {project.emoji}
                </span>
                <span className="absolute bottom-7 right-5 font-mono text-[8px] uppercase tracking-widest text-bright/60">
                  {project.tags[0]}
                </span>
              </div>
              <div className={`flex h-full flex-col ${project.featured ? "md:order-1" : ""}`}>
                <CardHeader className="pb-2 pt-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="eyebrow text-[9px]">{project.featured ? "Capstone / featured" : "Project record"}</span>
                    <span className="font-mono text-[9px] text-amber">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <CardTitle className="text-lg tracking-tight">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription className="text-xs leading-6">{project.description}</CardDescription>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        className="border border-border-bright/40 bg-background px-2 py-1 font-mono text-[9px] uppercase tracking-wide text-foreground"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-2 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      <Code2 aria-hidden="true" size={14} /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({ variant: "accent", size: "sm" })}
                    >
                      <ExternalLink aria-hidden="true" size={14} />
                      {project.demoLabel ?? "Open project"}
                    </a>
                  )}
                </CardFooter>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
