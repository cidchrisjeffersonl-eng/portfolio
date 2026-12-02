import { Download, FileText, Link as LinkIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "../components/ui/button-variants";
import { Card, CardHeader, CardTitle } from "../components/ui/card";

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-7 border-b border-bright/25 pb-3">
      <p className="eyebrow mb-2">{label}</p>
      <h2 className="text-2xl font-bold tracking-tight text-bright">{title}</h2>
    </div>
  );
}

function TimelineItem({
  date,
  title,
  subtitle,
  children,
}: {
  date: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[145px_1fr] sm:gap-6">
      <div className="eyebrow pt-1 text-amber">{date}</div>
      <div className="relative border-l border-border-bright/50 pl-5 before:absolute before:-left-[4px] before:top-1 before:size-2 before:bg-amber">
        <h3 className="font-semibold tracking-tight text-bright">{title}</h3>
        <p className="font-mono text-[10px] uppercase leading-6 tracking-wide text-muted">{subtitle}</p>
        <div className="mt-2 space-y-2 text-xs leading-6 text-foreground">{children}</div>
      </div>
    </div>
  );
}

export default function Resume() {
  return (
    <section className="page-shell">
      <header className="mb-12 grid gap-8 border-b border-bright/25 pb-7 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow mb-3">05 / Credentials</p>
          <h1 className="section-title">Work log<br />&amp; education.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
            Full Stack Developer · BSIT Graduate 2026 · CISDP Certified · Cisco CCNA
          </p>
        </div>
        <a
          href="/Chris_Jefferson_Cid_Resume.pdf"
          download
          className={buttonVariants({ variant: "default" })}
        >
          <Download aria-hidden="true" size={15} /> Download resume PDF
        </a>
      </header>

      <div className="grid items-start gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28">
          <Card className="crosshair rounded-none border-bright/30 p-5 shadow-[7px_7px_0_0_rgba(23,32,25,0.12)] sm:p-7">
            <CardHeader className="p-0">
              <span className="mb-5 grid size-12 place-items-center border border-bright bg-green text-bright">
                <FileText aria-hidden="true" size={20} />
              </span>
              <p className="eyebrow">Curriculum vitae / 001</p>
              <CardTitle className="mt-2 text-2xl tracking-tight">Chris Jefferson L. Cid</CardTitle>
            </CardHeader>
            <div className="mt-5 border-t border-border pt-4 text-xs leading-6 text-muted">
              <p>Marikina City, Philippines</p>
              <p>+63 924 554 2490</p>
              <p>cidchrisjeffersonl@gmail.com</p>
            </div>
            <a
              href="https://linkedin.com/in/chris-jefferson-cid-5850b2399"
              target="_blank"
              rel="noreferrer"
              className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-5 w-full`}
            >
              <LinkIcon aria-hidden="true" size={14} /> LinkedIn profile
            </a>
          </Card>
          <p className="eyebrow mt-5 max-w-xs leading-6">
            A concise record of shipped systems, formal training, and field practice.
          </p>
        </aside>

        <div className="space-y-14">
        <section>
          <SectionHeading label="Experience" title="Work History" />
          <div className="space-y-7">
            <TimelineItem
              date="Feb – Jun 2026"
              title="Backend Developer Intern"
              subtitle="Department of Science and Technology (DOST) — EIS Microservices Team · Bicutan, Taguig City"
            >
              <p>
                Implemented and shipped 8+ RESTful API endpoints for the DOST Enterprise Information System (EIS) microservices using Node.js, TypeScript, and PostgreSQL; tested with Postman and managed containers with Podman.
              </p>
              <p>
                Wrote Jest unit test suites covering API endpoints and database query logic for every file created, maintaining coverage across 3+ Agile sprint cycles before each code review submission.
              </p>
              <p>
                Refactored backend tickets using MVC principles after senior-developer Knowledge Transfer sessions, improving maintainability and conformance to team coding standards.
              </p>
              <p>
                Used DevHub for repository management and OpenProject for sprint ticket tracking across Agile/Scrum ceremonies; resolved a 500 Internal Server Error through controller and service-layer debugging with senior developers and QA.
              </p>
            </TimelineItem>
            <TimelineItem
              date="Jan 2024 – Present"
              title="Freelance Full Stack Developer"
              subtitle="Self-Employed"
            >
              <p>
                Delivered 3 client web systems independently: gathered requirements, designed the UI, built backend integration, tested, deployed, and handed over to the client.
              </p>
            </TimelineItem>
          </div>
        </section>

        <section>
          <SectionHeading label="Projects" title="Selected Work" />
          <div className="space-y-7">
            <TimelineItem
              date="2025 – 2026"
              title="Smart Feedback Analytics for Faculty Evaluation"
              subtitle="Capstone, Sole Developer · React, Node.js, TypeScript, PostgreSQL, Ollama"
            >
              <p>
                Faculty evaluation platform with 4 user roles, 6 CRUD modules, and a local-LLM action-plan generator with rule-based fallback. Secured with JWT, Zod, rate limiting, and 7 Jest security tests.
              </p>
            </TimelineItem>
            <TimelineItem
              date="Sep 2026 – Present"
              title="Lurk POS System"
              subtitle="Cafe POS and inventory · JavaScript, Real-time Database"
            >
              <p>
                Live shared stock across devices, staff PIN login with activity log, simulated supplier auto-reordering, and nightly closing-count reconciliation.
              </p>
            </TimelineItem>
            <TimelineItem
              date="Sep 2026 – Present"
              title="Fit Cheque"
              subtitle="E-commerce web app · React (Vite), Node.js/Express, Supabase"
            >
              <p>
                Online store with product catalog, cart, user sign-in/registration, profiles, and an admin dashboard, deployed on Vercel.
              </p>
            </TimelineItem>
          </div>
        </section>

        <section>
          <SectionHeading label="Education" title="Academic Background" />
          <div className="space-y-7">
            <TimelineItem
              date="2022 – 2026"
              title="BS Information Technology"
              subtitle="Far Eastern University (FEU) Roosevelt — Marikina City"
            >
              <p>
                Dean&apos;s Lister — Second Honors, Second Semester AY 2022-2023 (GPA: 3.800). Coursework included Software Engineering, Web Development, Database Management, Systems Analysis, Computer Networks, and Information Security.
              </p>
            </TimelineItem>
            <TimelineItem
              date="2025"
              title="Certifications"
              subtitle="East West International Educational Specialist · Cisco Networking Academy"
            >
              <p>
                CISDP — Certified Information Security and Data Privacy Practitioner (Jul 2025); CCNA: Enterprise Networking (May 2025); CCNA: Switching/Routing (Feb 2025); CCNAv7: Intro to Networks (May 2025).
              </p>
            </TimelineItem>
          </div>
        </section>
        </div>
      </div>
    </section>
  );
}
