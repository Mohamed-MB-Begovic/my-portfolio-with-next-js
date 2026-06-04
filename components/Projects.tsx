"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Project Alpha",
    description: "A full-stack SaaS application built with Next.js, Prisma, and PostgreSQL. Features authentication, billing, and a real-time dashboard.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    href: "#",
    year: "2024",
  },
  {
    number: "02",
    title: "Dev Toolkit CLI",
    description: "An open-source command-line tool that automates repetitive dev tasks — scaffolding, linting configs, and deployment scripts.",
    tags: ["Node.js", "Commander.js", "Shell"],
    href: "#",
    year: "2024",
  },
  {
    number: "03",
    title: "Analytics Dashboard",
    description: "Real-time analytics UI powered by WebSockets and D3.js, visualizing live event streams with sub-second latency.",
    tags: ["React", "D3.js", "WebSockets", "Redis"],
    href: "#",
    year: "2023",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      style={{ padding: "8rem 2rem", maxWidth: "1100px", margin: "0 auto", borderTop: "1px solid var(--border)" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "4rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease",
        }}
      >
        <div>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)" }}>02 / Projects</span>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "1rem", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Selected<br />Work
          </h2>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.4rem" }}
        >
          All on GitHub <ArrowUpRight size={12} />
        </a>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {projects.map((p, i) => (
          <a
            key={p.number}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "grid",
              gridTemplateColumns: "3rem 1fr auto",
              gap: "2rem",
              alignItems: "start",
              padding: "2.5rem 0",
              borderBottom: "1px solid var(--border)",
              textDecoration: "none",
              color: "inherit",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: `opacity 0.6s ease ${i * 100 + 200}ms, transform 0.6s ease ${i * 100 + 200}ms`,
              cursor: "pointer",
            }}
            className="project-row group"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              const num = e.currentTarget.querySelector(".proj-num") as HTMLElement;
              if (num) num.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              const num = e.currentTarget.querySelector(".proj-num") as HTMLElement;
              if (num) num.style.color = "var(--border)";
            }}
          >
            <span
              className="proj-num"
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "0.9rem",
                color: "var(--border)",
                paddingTop: "0.2rem",
                transition: "color 0.2s",
              }}
            >
              {p.number}
            </span>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <h3 style={{ fontSize: "1.4rem", letterSpacing: "-0.02em", fontFamily: "'DM Serif Display', serif" }}>{p.title}</h3>
                <ArrowUpRight size={16} style={{ color: "var(--muted)", flexShrink: 0 }} />
              </div>
              <p style={{ fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1rem", maxWidth: "520px" }}>
                {p.description}
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      background: "var(--bg)",
                      border: "1px solid var(--border)",
                      padding: "0.25rem 0.6rem",
                      color: "var(--muted)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <span style={{ fontSize: "0.7rem", color: "var(--muted)", paddingTop: "0.3rem", whiteSpace: "nowrap" }}>{p.year}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
