export default function Projects() {
  const projects = [
    {
      emoji: "📊",
      title: "Smart Feedback Analytics",
      description:
        "Sole-developer capstone faculty evaluation platform with 4 user roles, 6 CRUD modules, and a local-LLM action-plan generator with rule-based fallback. Secured with JWT, Zod, rate limiting, and 7 Jest security tests.",
      tags: ["React", "Node.js", "TypeScript", "PostgreSQL", "Ollama"],
      github: "https://github.com/cidchrisjeffersonl-eng/smart-feedback-analytics",
      demo: "/edupulse-ai-demo.html",
      featured: true,
    },
    {
      emoji: "👗",
      title: "Fit Cheque",
      description:
        "Online store with a product catalog, cart, user sign-in and registration, profiles, and an admin dashboard, built with React (Vite), Node.js/Express, and Supabase.",
      tags: ["React (Vite)", "Node.js/Express", "Supabase"],
      github: null,
      demo: "https://fitcheque.store",
      demoLabel: "Visit Site",
    },
    {
      emoji: "✨",
      title: "Constellation Studio",
      description:
        "Generative art canvas where users place stars and draw constellations, with drifting stars and shooting stars in the background.",
      tags: ["JavaScript", "Canvas API", "Animation"],
      github: null,
      demo: "/constellation-studio.html",
    },

    {
      emoji: "🌼",
      title: "Maison Eclair",
      description:
        "Editorial-style web page with scroll-driven animation.",
      tags: ["HTML/CSS", "Editorial Design"],
      github: null,
      demo: "/maison-eclair.html",
    },
    {
      emoji: "☀️",
      title: "Solar Materials Estimator",
      description:
        "Client demo that converts a household's monthly electric bill into a ballpark solar system size, including panel count, inverter rating, mounting and cabling estimate, and hybrid battery sizing.",
      tags: ["JavaScript", "HTML/CSS", "Planned Launch 2027"],
      github: null,
      demo: "/solar-estimator.html",
    },
    {
      emoji: "🏥",
      title: "Clinic Appointment Booking System",
      description:
        "Freelance scheduling system for a 5-person dermatology clinic team, supporting more than 3 service categories.",
      tags: ["React", "Node.js", "PostgreSQL"],
      github: null,
      demo: "/clinic-booking-demo.html",
    },
    {
      emoji: "📋",
      title: "Events Styling CRM",
      description:
        "Freelance client management dashboard replacing spreadsheets and tracking 20+ clients with booking history.",
      tags: ["Web Application", "CRM", "Client Tracking"],
      github: null,
      demo: "/crm-dashboard-demo.html",
    },
    {
      emoji: "📦",
      title: "Order Management System",
      description:
        "Freelance reseller system that automated order status updates and email notifications, reducing manual follow-ups.",
      tags: ["Web Application", "Order Automation", "Notifications"],
      github: null,
      demo: "/order-tracking-demo.html",
    },
    {
      emoji: "☕",
      title: "Lurk POS System",
      description:
        "Cafe POS and inventory system with live shared stock across devices, staff PIN login and activity logs, simulated supplier auto-reordering, and nightly closing-count reconciliation.",
      tags: ["JavaScript", "Real-time Database", "POS System"],
      github: null,
      demo: "/lurk-pos-demo.html",
    },
    {
      emoji: "🍎",
      title: "Apple Game Dark Mode",
      description:
        "A dark-mode interactive canvas game about selecting rectangles of apples that add up to 10.",
      tags: ["JavaScript", "Canvas API", "Game"],
      github: null,
      demo: "/fruit-box-dark.html",
    },
  ];

  return (
    <div className="page">
      <div className="section-label">Portfolio</div>
      <h2 className="section-title">Projects</h2>
      <p className="section-sub">
        Systems I designed, built, and shipped — from requirements to deployment.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-image">{project.emoji}</div>
            <div className="project-body">
              {project.featured && (
                <div style={{
                  display: "inline-block",
                  background: "#eef3f0",
                  color: "#0b3d2e",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "3px 10px",
                  borderRadius: "999px",
                  marginBottom: "10px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                }}>
                  Featured — Capstone
                </div>
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github && (
                  <a href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ fontSize: "13px", padding: "8px 16px" }}
                  >
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-accent"
                    style={{ fontSize: "13px", padding: "8px 16px" }}
                  >
                    {project.demoLabel || "Live Demo"}
                  </a>
                )}
                {!project.github && !project.demo && (
                  <span style={{ fontSize: "13px", color: "#999" }}>
                    Private client project
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}