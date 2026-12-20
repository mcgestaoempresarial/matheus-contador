import Link from "next/link";

export const WHATSAPP = "https://wa.me/5521967695979";

const navLink = {
  color: "#666", fontSize: 10, letterSpacing: "1.5px",
  textTransform: "uppercase" as const, textDecoration: "none",
};

export function Nav() {
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      background: "#0f0f0f", borderBottom: "1px solid #1a1a1a",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 32px",
        height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{
            width: 36, height: 36, background: "#fff", flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              fontFamily: "var(--font-cormorant), serif", fontSize: 13,
              fontWeight: 500, color: "#0f0f0f", lineHeight: 1,
              letterSpacing: "-0.5px", textAlign: "center",
            }}>M<br />C</span>
          </div>
          <div>
            <p style={{
              fontFamily: "var(--font-cormorant), serif", fontSize: 13,
              fontWeight: 400, color: "#fff", letterSpacing: "1px", lineHeight: 1.2, margin: 0,
            }}>MATHEUS–CONTADOR</p>
            <p style={{
              fontSize: 9, letterSpacing: "2.5px", color: "#555",
              textTransform: "uppercase", margin: 0, lineHeight: 1, marginTop: 2,
            }}>Gestão Empresarial</p>
          </div>
        </Link>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <Link href="/blog" style={navLink}>Blog</Link>
          <Link href="/imprensa" style={navLink}>Imprensa</Link>
          <Link href="/mc-em-pauta" style={{ ...navLink, color: "#fff" }}>MC em Pauta</Link>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{
            background: "#fff", color: "#0f0f0f", fontSize: 10, letterSpacing: "1.5px",
            textTransform: "uppercase", padding: "10px 20px", textDecoration: "none", fontWeight: 500,
          }}>Falar com especialista</a>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  const l = { fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase" as const, color: "#444", textDecoration: "none" };
  return (
    <footer style={{ background: "#0a0a0a", borderTop: "1px solid #1a1a1a", padding: "28px 32px" }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
      }}>
        <p style={{ fontSize: 11, color: "#444" }}>© {new Date().getFullYear()} Matheus Contador Gestão Empresarial</p>
        <div style={{ display: "flex", gap: 24 }}>
          <Link href="/blog" style={l}>Blog</Link>
          <Link href="/imprensa" style={l}>Imprensa</Link>
          <Link href="/mc-em-pauta" style={l}>MC em Pauta</Link>
        </div>
        <p style={{ fontSize: 11, color: "#444" }}>Av. Rio Branco 173, sala 1102 · Rio de Janeiro</p>
      </div>
    </footer>
  );
}
