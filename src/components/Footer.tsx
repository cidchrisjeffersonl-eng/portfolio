import { ArrowUpRight, Code2, Link as LinkIcon } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bright/20 bg-panel px-5 py-5 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 font-mono text-[10px] uppercase tracking-wider text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-2">
          <span className="inline-block size-2 bg-green" />
          <span>Built by <strong className="font-semibold text-bright">Chris Jefferson Cid</strong></span>
          <span aria-hidden="true">/</span>
          <span>Marikina City, PH</span>
          <span aria-hidden="true">/</span>
          <span>{year}</span>
        </p>
        <div className="flex gap-4">
          <a className="inline-flex items-center gap-1 hover:text-bright" href="https://github.com/cidchrisjeffersonl-eng" target="_blank" rel="noreferrer">
            <Code2 aria-hidden="true" size={13} /> GitHub <ArrowUpRight aria-hidden="true" size={11} />
          </a>
          <a className="inline-flex items-center gap-1 hover:text-bright" href="https://linkedin.com/in/chris-jefferson-cid-5850b2399" target="_blank" rel="noreferrer">
            <LinkIcon aria-hidden="true" size={13} /> LinkedIn <ArrowUpRight aria-hidden="true" size={11} />
          </a>
        </div>
      </div>
    </footer>
  );
}