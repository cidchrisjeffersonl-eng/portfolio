import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { buttonVariants } from "./ui/button-variants";

export default function Navbar() {
  const links = [
    ["01", "Home", "/"],
    ["02", "About", "/about"],
    ["03", "Projects", "/projects"],
    ["04", "Skills", "/skills"],
    ["05", "Resume", "/resume"],
  ] as const;

  return (
    <nav className="sticky top-0 z-50 border-b border-bright/15 bg-background/95 px-5 backdrop-blur-sm sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3">
        <NavLink to="/" className="group flex items-center gap-3 text-bright">
          <span className="grid size-10 place-items-center border border-bright bg-green font-mono text-xs font-bold tracking-tight">
            CC<span className="text-amber">.</span>
          </span>
          <span>
            <span className="block text-sm font-bold leading-tight">Chris Jefferson Cid</span>
            <span className="eyebrow mt-1 block text-[8px]">Independent systems / 2026</span>
          </span>
        </NavLink>
        <ul className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 sm:gap-x-5">
          {links.map(([number, label, path]) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `group inline-flex items-baseline gap-1.5 border-b py-1 font-mono text-[10px] uppercase tracking-wide transition-colors sm:text-[11px] ${
                    isActive ? "border-amber text-bright" : "border-transparent text-muted hover:border-bright hover:text-bright"
                  }`
                }
              >
                <span className="text-[8px] text-amber">{number}</span>{label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/contact" className={buttonVariants({ variant: "default", size: "sm" })}>
              Contact <ArrowUpRight aria-hidden="true" size={13} />
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}