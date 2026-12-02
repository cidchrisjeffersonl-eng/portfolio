import { Code2 } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Projects", "/projects"],
    ["Skills", "/skills"],
    ["Resume", "/resume"],
    ["Contact", "/contact"],
  ] as const;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/90 px-4 py-3 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-green">
          <Code2 aria-hidden="true" size={18} />
          <span>Chris Jefferson Cid</span>
        </NavLink>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map(([label, path]) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `text-xs transition-colors hover:text-green ${
                    isActive ? "text-green" : "text-muted"
                  }`
                }
              >
                <span className="text-border-bright">cd ./</span>{label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}