import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button-variants";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

const highlights = [
  {
    title: "Backend Developer Intern — DOST",
    description:
      "Feb – Jun 2026 · Built and shipped 8+ RESTful API endpoints for the EIS microservices team using Node.js, TypeScript, and PostgreSQL, while maintaining Jest coverage across 3+ sprint cycles.",
  },
  {
    title: "Freelance Full Stack Developer",
    description:
      "Jan 2024 – Present · Delivered 3 client web systems independently: a clinic appointment booking system, an events styling CRM, and a reseller order management platform.",
  },
  {
    title: "Capstone — Smart Feedback Analytics",
    description:
      "Sole developer of a full-stack faculty evaluation platform with 4 user roles, 6 CRUD modules, AI-driven action-plan generation, and rule-based fallback logic.",
  },
  {
    title: "Certifications",
    description:
      "CISDP — Certified Information Security and Data Privacy Practitioner; Cisco CCNA: Enterprise Networking, Switching/Routing, and Intro to Networks.",
  },
];

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green">$ About Me</p>
      <h1 className="text-3xl font-extrabold text-bright">Background and Experience</h1>
      <p className="mb-10 mt-3 max-w-2xl text-sm leading-7 text-muted">
        A developer who turns requirements into working systems with real-world impact.
      </p>

      <div className="grid items-start gap-10 md:grid-cols-[1.05fr_1fr]">
        <div className="space-y-5 text-sm leading-8 text-muted">
          <p>
            I am a Full Stack Developer and recent BSIT graduate from Far Eastern
            University Roosevelt, Marikina City. My experience spans backend work,
            frontend delivery, and full project ownership from planning through
            deployment and handoff.
          </p>
          <p>
            My backend internship at the Department of Science and Technology (DOST)
            gave me hands-on experience shipping RESTful APIs with Node.js,
            TypeScript, and PostgreSQL, while following Agile/Scrum workflows and
            writing Jest tests for each file created. I also independently deliver
            freelance web systems for small businesses since 2024, covering UI,
            API integration, testing, deployment, and client documentation.
          </p>
          <p>
            I have built secure and data-aware applications with JWT authentication,
            Zod validation, rate limiting, and parameterized database queries.
            I also hold CISDP and Cisco CCNA certifications, which strengthen my
            foundation in software engineering, networking, and information security.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/projects" className={buttonVariants()}>See My Projects</Link>
            <Link to="/contact" className={buttonVariants({ variant: "outline" })}>Get In Touch</Link>
          </div>
        </div>

        <div className="space-y-3">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06, duration: 0.25 }}
            >
              <Card className="border-l-2 border-l-green transition-colors hover:border-border-bright hover:bg-[#131a23]">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm">{highlight.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-4 pb-4 text-xs leading-6 text-muted">
                  {highlight.description}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
