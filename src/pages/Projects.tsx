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
import { projects } from "../data/projects";

export default function Projects() {
  const portfolioProjects = projects.filter((project) => !project.forFun);
  const forFunProjects = projects.filter((project) => project.forFun);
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
          <p className="eyebrow mb-3">03 / Work & experiments</p>
          <h1 className="section-title">Built, tested,<br />put to work.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
            Client deliveries, product work, and the playful experiments I build for fun.
          </p>
        </div>
        <p className="eyebrow sm:text-right">
          {portfolioProjects.length} work projects / {forFunProjects.length} for fun
          <br />2024—2027
        </p>
      </div>

      {[
        { title: "Client work, products & capstone", items: portfolioProjects },
        { title: "Mini-games & design experiments", items: forFunProjects },
      ].map(({ title, items }) => (
        <section className="mb-14 last:mb-0" key={title}>
          <div className="mb-5 flex items-end justify-between border-b border-bright/20 pb-3">
            <h2 className="text-xl font-semibold tracking-tight text-bright sm:text-2xl">
              {title}
            </h2>
            <span className="eyebrow">{String(items.length).padStart(2, "0")} projects</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {items.map((project, index) => (
          <div
            className={project.featured ? "md:col-span-2" : ""}
            key={project.title}
          >
            <Card
              className={`group relative h-full overflow-hidden rounded-none border-bright/20 transition-[border-color,box-shadow] duration-200 hover:border-bright hover:shadow-[7px_7px_0_0_rgba(23,32,25,0.14)] ${
                project.featured ? "md:grid md:grid-cols-[1fr_0.86fr]" : ""
              }`}
            >
              {project.demo && (
                <a
                  aria-label={`${project.demoLabel ?? "Live Demo"}: ${project.title}`}
                  className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-amber"
                  href={project.demo}
                  rel={project.demo.startsWith("http") ? "noreferrer" : undefined}
                  target={project.demo.startsWith("http") ? "_blank" : undefined}
                />
              )}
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
              <div className={`relative z-30 flex h-full flex-col pointer-events-none ${project.featured ? "md:order-1" : ""}`}>
                <CardHeader className="pb-2 pt-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="eyebrow text-[9px]">
                      {project.featured
                        ? "Capstone / featured"
                        : project.deliveredToClient
                          ? "Client delivery"
                          : project.forFun
                            ? "Built for fun"
                            : project.status ?? "Project record"}
                    </span>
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
                <CardFooter className="pointer-events-auto gap-2 pt-1">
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
                      target={project.demo.startsWith("http") ? "_blank" : undefined}
                      rel={project.demo.startsWith("http") ? "noreferrer" : undefined}
                      className={buttonVariants({ variant: "accent", size: "sm" })}
                    >
                      <ExternalLink aria-hidden="true" size={14} />
                      {project.demoLabel ?? "Live Demo"}
                    </a>
                  )}
                </CardFooter>
              </div>
            </Card>
          </div>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
