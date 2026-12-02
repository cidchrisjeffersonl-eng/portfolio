import { Download, FileText, Link as LinkIcon } from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "../components/ui/button-variants";
import { Card, CardHeader, CardTitle } from "../components/ui/card";

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-7">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-green">$ {label}</p>
      <h2 className="text-2xl font-bold text-bright">{title}</h2>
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
    <div className="grid gap-2 sm:grid-cols-[130px_1fr] sm:gap-5">
      <div className="pt-1 text-left text-xs font-bold text-green sm:text-right">{date}</div>
      <div className="relative border-l border-border pl-5 before:absolute before:-left-[5px] before:top-1.5 before:size-2 before:rounded-full before:bg-green before:shadow-[0_0_8px_var(--green)]">
        <h3 className="font-bold text-bright">{title}</h3>
        <p className="text-xs leading-6 text-muted">{subtitle}</p>
        <div className="mt-2 space-y-2 text-xs leading-6 text-muted">{children}</div>
      </div>
    </div>
  );
}

export default function Resume() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 text-center sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green">$ Resume</p>
      <h1 className="text-3xl font-extrabold text-bright">My Resume</h1>
      <p className="mb-9 mt-3 text-sm text-muted">Download my latest resume or view it online.</p>

      <Card className="mx-auto mb-14 max-w-3xl">
        <CardHeader className="items-center px-6 py-10">
          <FileText aria-hidden="true" className="mb-2 text-green" size={40} />
          <CardTitle className="text-xl">Chris Jefferson L. Cid</CardTitle>
          <p className="text-sm leading-7 text-muted">
            Full Stack Developer · BSIT Graduate 2026
            <br />
            CISDP Certified · Cisco CCNA · DOST Backend Intern
            <br />
            Marikina City, Philippines · +63 924 554 2490
            <br />
            cidchrisjeffersonl@gmail.com
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <a href="/Chris_Jefferson_Cid_Resume.pdf" download className={buttonVariants()}>
              <Download aria-hidden="true" size={16} /> Download PDF
            </a>
            <a
              href="https://linkedin.com/in/chris-jefferson-cid-5850b2399"
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              <LinkIcon aria-hidden="true" size={16} /> View LinkedIn
            </a>
          </div>
        </CardHeader>
      </Card>

      <div className="space-y-14 text-left">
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
    </section>
  );
}
