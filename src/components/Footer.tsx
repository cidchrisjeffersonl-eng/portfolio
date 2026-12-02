import { Code2, Link as LinkIcon } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-panel px-6 py-6 text-center text-xs text-muted">
      <p className="flex flex-wrap items-center justify-center gap-2">
        <span>Built by <strong className="text-green">Chris Jefferson Cid</strong></span>
        <span aria-hidden="true">·</span>
        <a className="inline-flex items-center gap-1 text-amber hover:text-bright" href="https://github.com/cidchrisjeffersonl-eng" target="_blank" rel="noreferrer">
          <Code2 aria-hidden="true" size={14} /> GitHub
        </a>
        <span aria-hidden="true">·</span>
        <a className="inline-flex items-center gap-1 text-amber hover:text-bright" href="https://linkedin.com/in/chris-jefferson-cid-5850b2399" target="_blank" rel="noreferrer">
          <LinkIcon aria-hidden="true" size={14} /> LinkedIn
        </a>
        <span aria-hidden="true">·</span>
        <span>{year}</span>
      </p>
    </footer>
  );
}