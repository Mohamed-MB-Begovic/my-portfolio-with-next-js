"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--border)",
    padding: "0.875rem 0",
    fontSize: "0.9rem",
    color: "var(--fg)",
    fontFamily: "'DM Mono', monospace",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: "8rem 2rem 6rem", maxWidth: "1100px", margin: "0 auto", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}
        className="grid-cols-1 md:grid-cols-2"
      >
        {/* Left */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease",
          }}
        >
          <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--accent)" }}>04 / Contact</span>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "1rem", letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: "1.5rem" }}>
            Let's build<br />something.
          </h2>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.9, marginBottom: "3rem" }}>
            I'm open to new opportunities, collaborations, or just a good
            conversation about tech. Drop me a message.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              { icon: <Mail size={15} />, label: "Mohamedmohamed.dev", href: "mailto:hello@yourname.dev" },
              { icon: <MapPin size={15} />, label: "Your City, Country", href: "#" },
              { icon: <ArrowUpRight size={15} />, label: "linkedin.com/in/mohamed-moahamud", href: "https://linkedin.com" },
            ].map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  fontSize: "0.8rem",
                  color: "var(--muted)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                {icon} {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right - Form */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.7s ease 200ms",
          }}
        >
          {status === "sent" ? (
            <div style={{ padding: "3rem 0" }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2rem", marginBottom: "1rem" }}>
                Thanks! 🙌
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.8 }}>
                Your message has been sent. I'll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <label style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  style={{ ...inputStyle }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--fg)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--border)")}
                />
              </div>
              <div>
                <label style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  style={{ ...inputStyle }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--fg)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--border)")}
                />
              </div>
              <div>
                <label style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "0.5rem" }}>Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--fg)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--border)")}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  alignSelf: "flex-start",
                  background: "var(--fg)",
                  color: "var(--bg)",
                  border: "none",
                  padding: "0.85rem 1.75rem",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: status === "sending" ? "wait" : "pointer",
                  fontFamily: "'DM Mono', monospace",
                  transition: "background 0.2s, transform 0.2s",
                  opacity: status === "sending" ? 0.7 : 1,
                }}
                onMouseEnter={(e) => {
                  if (status !== "sending") {
                    (e.currentTarget as HTMLElement).style.background = "var(--accent)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--fg)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
