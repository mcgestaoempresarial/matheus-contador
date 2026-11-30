import Link from "next/link";
import Image from "next/image";
import { getImprensa } from "@/lib/posts";
import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Imprensa — Matheus Contador",
  description:
    "Matérias, entrevistas e participações em podcasts e veículos de comunicação. Matheus Contador Gestão Empresarial.",
};

const WHATSAPP = "https://wa.me/5521967695979";

const LOGO_IMGS: Record<string, { src: string; width: number; height: number }> = {
  "Giro News": { src: "/imprensa-gironews.png", width: 160, height: 50 },
  "Painel Diário": { src: "/imprensa-paineldiario.jpg", width: 160, height: 50 },
  "Diário Indústria & Comércio": { src: "/imprensa-diarioinduscom.jpg", width: 160, height: 50 },
};

const LOGO_SVG: Record<string, React.ReactNode> = {
  "RedeTV!": (
    <svg height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="16" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="700" fill="currentColor" letterSpacing="1">REDE</text>
      <text x="52" y="16" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="900" fill="#e30613" letterSpacing="0">TV!</text>
    </svg>
  ),
  "YouTube": (
    <svg height="22" viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M27.9727 3.12324C27.6435 1.89696 26.6768 0.930291 25.4505 0.601135C23.2186 0 14.2324 0 14.2324 0C14.2324 0 5.24651 0 3.01461 0.580484C1.81062 0.909639 0.821741 1.89831 0.492584 3.12459C0 5.35849 0 10 0 10C0 10 0 14.6615 0.492584 16.8768C0.821741 18.103 1.78842 19.0697 3.01461 19.3989C5.26872 20 14.2324 20 14.2324 20C14.2324 20 23.2186 20 25.4505 19.4195C26.6768 19.0904 27.6435 18.1237 27.9727 16.8974C28.4652 14.6615 28.4652 10.0121 28.4652 10.0121C28.4652 10.0121 28.4873 5.35849 27.9727 3.12324Z" fill="#FF0000"/>
      <path d="M11.4162 14.2954L18.7989 9.99997L11.4162 5.70459V14.2954Z" fill="white"/>
      <path d="M36.1014 10.4948C35.2678 10.0594 34.7006 9.42952 34.3776 8.60548C34.0546 7.78144 33.9263 6.64498 33.9263 5.2196V4.71284C33.9263 3.26584 34.0766 2.10776 34.3776 1.26209C34.7006 0.416421 35.2678 -0.213442 36.1014 -0.648808C36.935 -1.06255 38.0783 -1.28583 39.5313 -1.28583H40.2367C41.7118 -1.28583 42.877 -1.06255 43.7106 -0.648808C44.5442 -0.213442 45.1115 0.416421 45.4344 1.26209C45.7574 2.10776 45.9077 3.26584 45.9077 4.71284V5.2196C45.9077 6.64498 45.7574 7.80306 45.4344 8.60548C45.1115 9.42952 44.5442 10.0594 43.7106 10.4948C42.877 10.9302 41.7118 11.1535 40.2367 11.1535H39.5313C38.0783 11.1535 36.935 10.9302 36.1014 10.4948ZM42.8549 8.27087C43.2 7.63882 43.3723 6.62335 43.3723 5.23122V4.70176C43.3723 3.33126 43.2 2.33741 42.8549 1.68374C42.5099 1.03007 41.8706 0.714233 40.9592 0.714233H38.831C37.9196 0.714233 37.2803 1.03007 36.9352 1.68374C36.5902 2.33741 36.4179 3.33126 36.4179 4.70176V5.23122C36.4179 6.62335 36.5902 7.63882 36.9352 8.27087C37.2803 8.90291 37.9196 9.21875 38.831 9.21875H40.9592C41.8706 9.21875 42.5099 8.90291 42.8549 8.27087Z" fill="currentColor"/>
    </svg>
  ),
};

const LOGOS: Record<string, string> = {
  "Portal Protagonistas do Brasil": "PROTAGONISTAS DO BRASIL",
  "Jornal dos Bairros": "JORNAL DOS BAIRROS",
};

function formatData(d: string) {
  try {
    return new Date(d).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return d;
  }
}

export default function ImprensaPage() {
  const imprensa = getImprensa();
  const materias = imprensa.filter((i) => i.tipo === "materia");
  const podcasts = imprensa.filter((i) => i.tipo === "podcast");

  return (
    <main style={{ fontFamily: "var(--font-inter), sans-serif" }}>
      {/* NAV */}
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
            <Link href="/#servicos" style={{ color: "#666", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none" }}>Serviços</Link>
            <Link href="/#setores" style={{ color: "#666", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none" }}>Setores</Link>
            <Link href="/blog" style={{ color: "#666", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none" }}>Blog</Link>
            <Link href="/imprensa" style={{ color: "#fff", fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", textDecoration: "none" }}>Imprensa</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{
              background: "#fff", color: "#0f0f0f", fontSize: 10, letterSpacing: "1.5px",
              textTransform: "uppercase", padding: "10px 20px", textDecoration: "none", fontWeight: 500,
            }}>Falar com especialista</a>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <section style={{ background: "#0f0f0f", paddingTop: 120, paddingBottom: 64, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 10, letterSpacing: "4px", textTransform: "uppercase", color: "#555", marginBottom: 16 }}>
            Na mídia
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300,
            color: "#fff", lineHeight: 1, margin: 0,
          }}>
            Matheus na <em style={{ fontStyle: "italic" }}>imprensa.</em>
          </h1>
        </div>
      </section>

      {/* MATÉRIAS */}
      {materias.length > 0 && (
        <section style={{ background: "#fff", padding: "64px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#888", marginBottom: 40 }}>
              Matérias & entrevistas
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#e5e5e5", border: "1px solid #e5e5e5" }}>
              {materias.map((item) => (
                <a
                  key={item.slug}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <div style={{
                    background: "#fff", padding: "32px",
                    display: "grid", gridTemplateColumns: "200px 1fr auto",
                    gap: 32, alignItems: "center",
                  }}>
                    {/* LOGO / VEÍCULO */}
                    <div style={{
                      border: "1px solid #e5e5e5", padding: "16px 20px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      minHeight: 64,
                    }}>
                      {LOGO_IMGS[item.veiculo] ? (
                        <Image
                          src={LOGO_IMGS[item.veiculo].src}
                          alt={item.veiculo}
                          width={LOGO_IMGS[item.veiculo].width}
                          height={LOGO_IMGS[item.veiculo].height}
                          style={{ objectFit: "contain", maxHeight: 44, width: "auto" }}
                        />
                      ) : LOGO_SVG[item.veiculo] ? (
                        <div style={{ color: "#0f0f0f" }}>{LOGO_SVG[item.veiculo]}</div>
                      ) : (
                        <span style={{
                          fontFamily: "var(--font-cormorant), serif",
                          fontSize: 13, fontWeight: 600, color: "#0f0f0f",
                          letterSpacing: "1px", textAlign: "center", lineHeight: 1.3,
                          textTransform: "uppercase",
                        }}>
                          {LOGOS[item.veiculo] ?? item.veiculo}
                        </span>
                      )}
                    </div>

                    {/* TÍTULO + RESUMO */}
                    <div>
                      <p style={{
                        fontFamily: "var(--font-cormorant), serif",
                        fontSize: 20, color: "#0f0f0f", lineHeight: 1.25, marginBottom: 8,
                      }}>{item.titulo}</p>
                      {item.resumo && (
                        <p style={{ fontSize: 13, color: "#888", lineHeight: 1.6 }}>{item.resumo}</p>
                      )}
                    </div>

                    {/* DATA + LINK */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12, flexShrink: 0 }}>
                      <p style={{ fontSize: 11, color: "#aaa", whiteSpace: "nowrap" }}>{formatData(item.data)}</p>
                      <span style={{
                        fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase",
                        color: "#0f0f0f", borderBottom: "1px solid #0f0f0f", paddingBottom: 1,
                        whiteSpace: "nowrap",
                      }}>Ler matéria →</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PODCASTS */}
      {podcasts.length > 0 && (
        <section style={{ background: "#f7f7f5", padding: "64px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#888", marginBottom: 40 }}>
              Podcasts & participações
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, background: "#e5e5e5", border: "1px solid #e5e5e5" }}>
              {podcasts.map((item) => (
                <a
                  key={item.slug}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <div style={{
                    background: "#f7f7f5", padding: "32px",
                    display: "flex", flexDirection: "column", gap: 16, height: "100%",
                  }}>
                    <div style={{
                      border: "1px solid #e5e5e5", padding: "12px 16px",
                      display: "inline-flex", alignItems: "center", justifyContent: "center",
                      alignSelf: "flex-start",
                    }}>
                      {LOGO_SVG[item.veiculo] ? (
                        <div style={{ color: "#0f0f0f" }}>{LOGO_SVG[item.veiculo]}</div>
                      ) : (
                        <span style={{
                          fontFamily: "var(--font-cormorant), serif",
                          fontSize: 11, fontWeight: 600, color: "#0f0f0f",
                          letterSpacing: "1px", textTransform: "uppercase",
                        }}>
                          {LOGOS[item.veiculo] ?? item.veiculo}
                        </span>
                      )}
                    </div>
                    <p style={{
                      fontFamily: "var(--font-cormorant), serif",
                      fontSize: 20, color: "#0f0f0f", lineHeight: 1.25, flex: 1,
                    }}>{item.titulo}</p>
                    {item.resumo && (
                      <p style={{ fontSize: 13, color: "#888", lineHeight: 1.6 }}>{item.resumo}</p>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <p style={{ fontSize: 11, color: "#aaa" }}>{formatData(item.data)}</p>
                      <span style={{
                        fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase",
                        color: "#0f0f0f", borderBottom: "1px solid #0f0f0f", paddingBottom: 1,
                      }}>Assistir →</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ background: "#0f0f0f", padding: "64px 32px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 300,
            color: "#fff", lineHeight: 1.1, marginBottom: 16,
          }}>
            Quer falar com <em style={{ fontStyle: "italic" }}>Matheus?</em>
          </h2>
          <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 32 }}>
            Para entrevistas, participações em podcasts ou assessoria de imprensa.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{
            background: "#fff", color: "#0f0f0f", fontSize: 11,
            letterSpacing: "2px", textTransform: "uppercase",
            padding: "14px 32px", textDecoration: "none", fontWeight: 500,
          }}>Entrar em contato</a>
        </div>
      </section>

      <footer style={{ background: "#0a0a0a", borderTop: "1px solid #1a1a1a", padding: "28px 32px" }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
        }}>
          <p style={{ fontSize: 11, color: "#444" }}>© {new Date().getFullYear()} Matheus Contador Gestão Empresarial</p>
          <div style={{ display: "flex", gap: 24 }}>
            <Link href="/blog" style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#444", textDecoration: "none" }}>Blog</Link>
            <Link href="/imprensa" style={{ fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#444", textDecoration: "none" }}>Imprensa</Link>
          </div>
          <p style={{ fontSize: 11, color: "#444" }}>Av. Rio Branco 173, sala 1102 · Rio de Janeiro</p>
        </div>
      </footer>
    </main>
  );
}
