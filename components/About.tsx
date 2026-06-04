"use client";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const fade = (delay: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "8rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "5rem", alignItems: "start" }}
        className="grid-cols-1 md:grid-cols-[1fr_1.6fr]"
      >
        <div style={fade(0)}>
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)" }}>
            01 / About
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "1rem", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            A bit<br />about me
          </h2>
        </div>

        <div style={fade(200)}>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "var(--muted)", marginBottom: "1.5rem" }}>
            Hi, I'm <strong style={{ color: "var(--fg)" }}>Mohamed Mohamud</strong> — a software developer with a passion
            for building clean, user-focused applications. I care deeply about the
            details: readable code, thoughtful architecture, and interfaces that
            feel effortless.
          </p>
          <p style={{ fontSize: "1rem", lineHeight: 1.9, color: "var(--muted)", marginBottom: "2.5rem" }}>
            I've worked across the full stack, from React frontends to Node.js APIs
            and cloud infrastructure. When I'm not coding, you'll find me reading,
            hiking, or tinkering with side projects.
          </p>

          <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
            {[
              { label: "Years Exp.", value: "3+" },
              { label: "Projects", value: "20+" },
              { label: "Technologies", value: "15+" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2.5rem", color: "var(--fg)", letterSpacing: "-0.03em" }}>
                  {value}
                </div>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
