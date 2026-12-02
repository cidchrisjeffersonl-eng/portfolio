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
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green">$ Tech Stack</p>
      <h1 className="text-3xl font-extrabold text-bright">Skills</h1>
      <p className="mb-10 mt-3 max-w-2xl text-sm leading-7 text-muted">
        Technologies and tools I use to design, build, and ship production systems.
      </p>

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
              <Card className="h-full transition-colors hover:border-border-bright">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Icon aria-hidden="true" className="text-green" size={17} />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      className="rounded border border-border bg-background px-2 py-1 text-[11px] text-foreground"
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
