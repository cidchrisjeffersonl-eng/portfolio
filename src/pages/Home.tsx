import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/button-variants";

const stats = [
  ["3", "Client Web Systems Delivered"],
  ["8+", "REST API Endpoints Built"],
  ["4", "Certifications Earned"],
  ["4", "User Roles in Capstone"],
];

export default function Home() {
  return (
    <section className="flex min-h-[calc(100vh-7rem)] items-center px-6 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/10 px-4 py-1.5 text-xs font-semibold text-green">
            <span className="size-2 rounded-full bg-green shadow-[0_0_8px_var(--green)]" />
            Available for Work
          </div>
          <h1 className="text-xl font-medium text-muted">
            Hi, I&apos;m
            <span className="mt-2 block text-4xl font-extrabold text-bright sm:text-5xl">
              Chris Jefferson
            </span>
            <span className="mt-2 block text-xl text-muted">Full Stack Developer</span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-muted">
            Full Stack Developer and recent BSIT graduate with hands-on experience
            designing, developing, testing, and maintaining web applications. From a
            backend internship at DOST to freelance systems delivered end to end for
            small businesses, I build reliable APIs, modern interfaces, and complete
            product workflows from requirements to deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className={buttonVariants()}>
              View My Work <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link to="/contact" className={buttonVariants({ variant: "accent" })}>
              Hire Me
            </Link>
            <a
              href="https://github.com/cidchrisjeffersonl-eng"
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              <Code2 aria-hidden="true" size={16} /> GitHub
            </a>
          </div>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-7 sm:grid-cols-4">
          {stats.map(([value, label], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.08, duration: 0.3 }}
            >
              <div className="text-2xl font-extrabold text-green">{value}</div>
              <div className="mt-1 text-xs leading-5 text-muted">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
