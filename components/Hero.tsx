"use client";
import { useEffect, useState } from "react";
import { ArrowDownRight, Code2, Link, ExternalLink } from "lucide-react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const fade = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 2rem 4rem",
        maxWidth: "1100px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Subtle decorative line */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "2rem",
          width: "1px",
          height: "120px",
          background: "linear-gradient(to bottom, transparent, var(--accent), transparent)",
          opacity: visible ? 1 : 0,
          transition: "opacity 1s ease 800ms",
        }}
      />

      <div style={fade(0)}>
        <span
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--accent)",
            display: "block",
            marginBottom: "1.5rem",
          }}
        >
          Available for work
        </span>
      </div>

      <h1
        style={{
          ...fade(150),
          fontSize: "clamp(3rem, 8vw, 6.5rem)",
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
          marginBottom: "0.25rem",
          color: "var(--fg)",
        }}
      >
        Mohamed Mohamud
      </h1>
      <h1
        style={{
          ...fade(250),
          fontSize: "clamp(3rem, 8vw, 6.5rem)",
          lineHeight: 1.0,
          letterSpacing: "-0.03em",
          marginBottom: "2.5rem",
          color: "var(--muted)",
          fontStyle: "italic",
        }}
      >
        Software Developer
      </h1>

      <p
        style={{
          ...fade(400),
          fontSize: "1rem",
          color: "var(--muted)",
          maxWidth: "440px",
          lineHeight: 1.8,
          marginBottom: "3rem",
        }}
      >
        I build thoughtful, performant web applications — focused on clean code,
        great UX, and solutions that actually matter.
      </p>

      <div style={{ ...fade(550), display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
        <a
          href="#projects"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "var(--fg)",
            color: "var(--bg)",
            padding: "0.85rem 1.75rem",
            fontSize: "0.75rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--fg)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          View Projects <ArrowDownRight size={14} />
        </a>

        <div style={{ display: "flex", gap: "1.25rem" }}>
          {[
            { icon: <Code2 size={18} />, href: "https://github.com", label: "GitHub" },
            { icon: <Link size={18} />, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: <ExternalLink size={18} />, href: "https://twitter.com", label: "Twitter" },
          ].map(({ icon, href, label }, i) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--muted)",
                transition: "color 0.2s, transform 0.2s",
                display: "flex",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--accent)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--muted)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
