import { motion } from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button-variants";

const highlights = [
  {
    id: "01",
    title: "Backend Developer Intern / DOST",
    detail:
      "Feb – Jun 2026 · Shipped 8+ REST API endpoints for the EIS microservices team; Node.js, TypeScript, PostgreSQL, Jest.",
  },
  {
    id: "02",
    title: "Freelance Full Stack Developer",
    detail:
      "Jan 2024 – Present · Delivered three client systems independently, from requirements and UI through deployment and handoff.",
  },
  {
    id: "03",
    title: "Smart Feedback Analytics / Capstone",
    detail:
      "Sole developer · Four user roles, six CRUD modules, local-LLM action plans, rule-based fallback, and seven Jest security tests.",
  },
  {
    id: "04",
    title: "CISDP + Cisco CCNA",
    detail:
      "Information security and data privacy practitioner, with Cisco networking certifications across enterprise, switching/routing, and introductory networking.",
  },
];

export default function About() {
  return (
    <section className="page-shell">
      <div className="mb-12 flex items-end justify-between gap-6 border-b border-bright/25 pb-5">
        <div>
          <p className="eyebrow mb-3">02 / Field profile</p>
          <h1 className="section-title">Background<br />&amp; experience</h1>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-widest text-muted sm:block">
          FEU Roosevelt / 2026
        </span>
      </div>

      <div className="grid items-start gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
        <motion.div
          className="relative border-l-2 border-amber pl-6 sm:pl-8"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="eyebrow block">Working principle / A</span>
          <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-bright">
            Requirements are a map, not the destination.
          </h2>
          <div className="mt-6 space-y-5 text-sm leading-7 text-foreground">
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
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className={buttonVariants({ variant: "outline", size: "sm" })}>
              See selected work <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
            <Link to="/contact" className="eyebrow inline-flex items-center gap-1 border-b border-bright/30 py-2 text-bright hover:border-amber">
              Say hello <MoveUpRight aria-hidden="true" size={12} />
            </Link>
          </div>
        </motion.div>

        <div className="border-t border-bright/25">
          <div className="flex items-center justify-between border-b border-border py-3">
            <span className="eyebrow">Selected coordinates</span>
            <span className="eyebrow">01—04</span>
          </div>
          {highlights.map((item, index) => (
            <motion.article
              className="grid gap-3 border-b border-border py-5 sm:grid-cols-[42px_1fr]"
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.05, duration: 0.25 }}
            >
              <span className="font-mono text-xs text-amber">{item.id}</span>
              <div>
                <h3 className="font-semibold tracking-tight text-bright">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted">{item.detail}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
