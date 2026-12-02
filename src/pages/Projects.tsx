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
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green">$ Portfolio</p>
      <h1 className="text-3xl font-extrabold text-bright">Projects</h1>
      <p className="mb-10 mt-3 max-w-2xl text-sm leading-7 text-muted">
        Systems I designed, built, and shipped — from requirements to deployment.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: (index % 2) * 0.07, duration: 0.25 }}
          >
            <Card className="group h-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-green hover:shadow-[0_8px_30px_rgba(126,231,135,0.08)]">
              <div className="flex h-32 items-center justify-center border-b border-border bg-gradient-to-br from-[#131a23] to-[#0d1117] text-4xl">
                <span aria-hidden="true">{project.emoji}</span>
              </div>
              <CardHeader className="pb-2">
                {project.featured && (
                  <span className="mb-2 w-fit rounded-full border border-green/30 bg-green/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green">
                    Featured — Capstone
                  </span>
                )}
                <CardTitle className="text-base">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-xs">{project.description}</CardDescription>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      className="rounded border border-green/20 bg-green/10 px-2 py-0.5 text-[10px] font-semibold text-green"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="gap-2">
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
                    {project.demoLabel ?? "Live Demo"}
                  </a>
                )}
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
