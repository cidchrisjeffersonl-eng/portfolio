import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Crosshair,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button-variants";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { projects } from "../data/projects";

function SignalMap() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[470px] border border-bright/30 bg-panel p-4 shadow-[12px_12px_0_0_rgba(23,32,25,0.12)] sm:p-6"
      initial={{ opacity: 0, scale: 0.96, rotate: 1.5 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
        <span className="inline-flex items-center gap-2"><Crosshair size={13} /> System map / 01</span>
        <span>Marikina City / PH</span>
      </div>
      <div className="crosshair relative aspect-square overflow-hidden border border-border bg-[#eff0e6]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(23,32,25,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(23,32,25,0.07)_1px,transparent_1px)] bg-size-[24px_24px]" />
        <svg
          aria-label="Abstract map connecting backend, interface, and delivery systems"
          className="absolute inset-0 size-full"
          role="img"
          viewBox="0 0 400 400"
        >
          <circle cx="200" cy="200" r="152" fill="none" stroke="#aab19f" strokeDasharray="2 7" />
          <circle cx="200" cy="200" r="112" fill="none" stroke="#c7cabb" />
          <circle cx="200" cy="200" r="70" fill="none" stroke="#aab19f" strokeDasharray="5 5" />
          <path d="M48 200h304M200 48v304M92 92l216 216M308 92 92 308" stroke="#aab19f" strokeWidth="1" />
          <path d="M77 252 138 252 180 173 253 173 319 102" fill="none" stroke="#172019" strokeWidth="2" />
          <path d="M132 297 178 297 218 236 284 236" fill="none" stroke="#d76648" strokeWidth="2" />
          <circle cx="138" cy="252" r="6" fill="#c5ee39" stroke="#172019" strokeWidth="2" />
          <circle cx="253" cy="173" r="6" fill="#c5ee39" stroke="#172019" strokeWidth="2" />
          <circle cx="319" cy="102" r="6" fill="#d76648" stroke="#172019" strokeWidth="2" />
          <circle cx="218" cy="236" r="5" fill="#172019" />
          <circle cx="200" cy="200" r="28" fill="#172019" />
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center text-green">
          <Code2 aria-hidden="true" size={23} />
        </div>
        <span className="absolute left-[17%] top-[61%] bg-panel px-1.5 py-1 font-mono text-[8px] uppercase tracking-wider text-bright">API</span>
        <span className="absolute left-[59%] top-[40%] bg-panel px-1.5 py-1 font-mono text-[8px] uppercase tracking-wider text-bright">UI</span>
        <span className="absolute right-[9%] top-[20%] bg-panel px-1.5 py-1 font-mono text-[8px] uppercase tracking-wider text-amber">Ship</span>
        <span className="absolute bottom-3 right-3 font-mono text-[8px] text-muted">FIG 01 / WORKFLOW</span>
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-muted">
        <span>Trace: idea → interface → operation</span>
        <span>● Live</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const featuredProjects = projects
    .filter((project) => project.featuredOnHome)
    .sort((first, second) => (first.homeOrder ?? 0) - (second.homeOrder ?? 0));

  return (
    <section className="page-shell py-10 sm:py-14">
      <div className="mb-10 flex items-center justify-between border-b border-bright/20 pb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted sm:mb-14">
        <span>Field notes / 2026</span>
        <span>
          Portfolio index{" "}
          <span className="text-amber">
            001—{String(projects.length).padStart(3, "0")}
          </span>
        </span>
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow flex items-center gap-2">
            <span className="inline-block size-2 bg-amber" />
            Full Stack Developer / Marikina City, PH
          </p>
          <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.07em] text-bright sm:text-6xl xl:text-7xl">
            Software for the{" "}
            <span className="inline-block border-b-[8px] border-green pb-0 sm:border-b-[10px]">
              real world
            </span>
            <span className="block">in motion.</span>
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-foreground sm:text-base sm:leading-8">
            Full Stack Developer and recent BSIT graduate with hands-on experience
            designing, developing, testing, and maintaining web applications. From a
            backend internship at DOST to freelance systems delivered end to end for
            small businesses, I build reliable APIs, modern interfaces, and complete
            product workflows from requirements to deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className={buttonVariants()}>
              Explore selected work <ArrowRight aria-hidden="true" size={15} />
            </Link>
            <Link to="/contact" className={buttonVariants({ variant: "outline" })}>
              Start a conversation <ArrowDownRight aria-hidden="true" size={15} />
            </Link>
          </div>
          <p className="eyebrow mt-6">Chris Jefferson Cid <span className="px-1 text-amber">/</span> BSIT 2026</p>
        </motion.div>

        <SignalMap />
      </div>

      <section className="mt-16 border-t border-bright/25 pt-8 sm:mt-20 sm:pt-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Selected projects / 01—03</p>
            <h2 className="text-3xl font-bold tracking-[-0.06em] text-bright sm:text-4xl">
              A few things I’ve built.
            </h2>
          </div>
          <Link to="/projects" className={buttonVariants({ variant: "outline", size: "sm" })}>
            All projects & experiments <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </div>

        <div
          aria-label="Featured projects; scroll horizontally to explore"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-5"
          role="region"
          tabIndex={0}
        >
          {featuredProjects.map((project, index) => (
            <Card
              className="group relative flex w-[min(86vw,390px)] flex-none snap-start flex-col rounded-none transition-[border-color,box-shadow] hover:border-bright hover:shadow-[7px_7px_0_0_rgba(23,32,25,0.14)] sm:w-[min(60vw,430px)] lg:w-[min(38vw,410px)]"
              key={project.title}
            >
              {project.demo && (
                <a
                  aria-label={`${project.demoLabel ?? "Live Demo"}: ${project.title}`}
                  className="absolute inset-0 z-20"
                  href={project.demo}
                  rel={project.demo.startsWith("http") ? "noreferrer" : undefined}
                  target={project.demo.startsWith("http") ? "_blank" : undefined}
                />
              )}
              <CardHeader className="relative z-30 pb-3 pointer-events-none">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="eyebrow text-[9px]">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {project.status ?? (project.deliveredToClient ? "Client delivery" : "Featured work")}
                  </span>
                  <span aria-hidden="true" className="text-2xl">{project.emoji}</span>
                </div>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-30 flex-1 pointer-events-none">
                <CardDescription className="text-xs leading-6">
                  {project.description}
                </CardDescription>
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
              {project.demo && (
                <CardFooter className="relative z-30 pt-1 pointer-events-auto">
                  <a
                    className={buttonVariants({ variant: "accent", size: "sm" })}
                    href={project.demo}
                    rel={project.demo.startsWith("http") ? "noreferrer" : undefined}
                    target={project.demo.startsWith("http") ? "_blank" : undefined}
                  >
                    <ExternalLink aria-hidden="true" size={14} />
                    {project.demoLabel ?? "Live Demo"}
                  </a>
                </CardFooter>
              )}
            </Card>
          ))}
        </div>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">
          Swipe or scroll to explore <span className="px-1 text-amber">/</span>{" "}
          For mini-games and experiments, open the full archive.
        </p>
      </section>
    </section>
  );
}
