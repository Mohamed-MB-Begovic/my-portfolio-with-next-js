export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <span style={{ fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.08em" }}>
        © {new Date().getFullYear()} Your Name
      </span>
      <span style={{ fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "0.08em" }}>
        Built with Next.js & Tailwind
      </span>
    </footer>
  );
}
