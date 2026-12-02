import {
  Bot,
  Braces,
  ClipboardCheck,
  Database,
  FlaskConical,
  PanelsTopLeft,
  Shield,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

type SkillCategory = {
  icon: LucideIcon;
  title: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    icon: Braces,
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend & Backend",
    skills: ["React JS", "Tailwind CSS", "Angular (exposure)", "Node.js", "Express.js", "PHP", "Laravel (exposure)", "REST API Design", "MVC Architecture"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "Supabase", "Real-time Databases", "Relational Database Design", "Parameterized Queries"],
  },
  {
    icon: FlaskConical,
    title: "Testing & DevOps",
    skills: ["Jest", "Postman", "Test-Driven Development", "Git", "GitHub", "Docker", "Podman", "Vercel", "OpenProject", "DevHub"],
  },
  {
    icon: Bot,
    title: "AI & Practices",
    skills: ["Ollama (local LLM)", "NLP Sentiment Analysis", "Prompt Design", "Agile/Scrum", "Code Review", "JWT Auth", "Zod Validation", "Rate Limiting"],
  },
  {
    icon: ClipboardCheck,
    title: "Quality & Documentation",
    skills: ["Unit Testing", "Debugging", "Code Review", "Microsoft Office", "SDLC Docs (DFDs, ERDs, Use Case Diagrams)"],
  },
  {
    icon: Shield,
    title: "Security & Networking",
    skills: ["CISDP Certified", "Cisco CCNA", "Information Security", "Database Security", "Enterprise Networking", "Security & Automation"],
  },
];

export default function Skills() {
  return (
    <section className="page-shell">
      <div className="mb-12 grid gap-6 border-b border-bright/25 pb-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow mb-3">04 / Instrument panel</p>
          <h1 className="section-title">Tools of<br />the trade.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
            Technologies and tools I use to design, build, and ship production systems.
          </p>
        </div>
        <p className="eyebrow sm:text-right">7 domains<br />Field-tested</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: (index % 3) * 0.05, duration: 0.25 }}
            >
              <Card className="group relative h-full overflow-hidden rounded-none border-bright/20 transition-all hover:-translate-y-0.5 hover:border-bright hover:shadow-[5px_5px_0_0_rgba(23,32,25,0.12)]">
                <span className="absolute right-4 top-4 font-mono text-[9px] text-amber">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3 text-sm">
                    <span className="grid size-9 place-items-center border border-bright bg-green text-bright">
                      <Icon aria-hidden="true" size={17} />
                    </span>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5 pb-5">
                  {category.skills.map((skill) => (
                    <span
                      className="border border-border bg-background px-2 py-1 font-mono text-[9px] leading-4 text-foreground transition-colors group-hover:border-border-bright"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
