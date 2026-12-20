import Link from "next/link";
import type { Metadata } from "next";
import { getEdicoes } from "@/lib/posts";
import { Nav, Footer, WHATSAPP } from "./Chrome";

export const metadata: Metadata = {
  title: "MC em Pauta: boletim fiscal, tributário e trabalhista — Matheus Contador",
  description:
    "Boletim do Matheus Contador Gestão Empresarial com Reforma Tributária (CBS e IBS), documentos fiscais, regimes tributários, folha e eSocial, regularização e jurisprudência, sempre com base legal e fonte oficial.",
};

function formatData(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("pt-BR", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  });
}

export default function McEmPautaPage() {
  const edicoes = getEdicoes();

  return (
    <main style={{ fontFamily: "var(--font-inter), sans-serif" }}>
      <Nav />

      <section style={{ background: "#0f0f0f", paddingTop: 120, paddingBottom: 64, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 10, letterSpacing: "4px", textTransform: "uppercase", color: "#555", marginBottom: 16 }}>
            Reforma · Fiscal · Folha · Gestão
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), serif",
            fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 300, color: "#fff", lineHeight: 1, margin: 0,
          }}>
            MC em <em style={{ fontStyle: "italic" }}>Pauta.</em>
          </h1>
          <p style={{ fontSize: 15, color: "#777", lineHeight: 1.8, marginTop: 24, maxWidth: 640 }}>
            O que mudou na legislação tributária, fiscal e trabalhista, direto das fontes oficiais.
            Cada item traz o contexto, o que mudou, o que fazer na prática e a base legal.
          </p>
        </div>
      </section>

      <section style={{ background: "#fff", padding: "64px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#888", marginBottom: 40 }}>
            Edições
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#e5e5e5", border: "1px solid #e5e5e5" }}>
            {edicoes.map((e) => (
              <Link key={e.slug} href={`/mc-em-pauta/${e.slug}`} style={{ textDecoration: "none" }}>
                <div style={{
                  background: "#fff", padding: "32px", display: "grid",
                  gridTemplateColumns: "120px 1fr auto", gap: 32, alignItems: "center",
                }}>
                  <div>
                    <p style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#aaa", margin: 0 }}>Edição</p>
                    <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 56, fontWeight: 300, color: "#0f0f0f", lineHeight: 1, margin: 0 }}>
                      {String(e.numero).padStart(2, "0")}
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", margin: "0 0 8px" }}>
                      {formatData(e.data)} · {e.periodo}
                    </p>
                    <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 22, color: "#0f0f0f", lineHeight: 1.25, margin: "0 0 8px" }}>
                      {e.titulo}
                    </p>
                    <p style={{ fontSize: 13, color: "#888", lineHeight: 1.6, margin: 0 }}>{e.resumo}</p>
                  </div>
                  <span style={{
                    fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase", color: "#0f0f0f",
                    borderBottom: "1px solid #0f0f0f", paddingBottom: 1, whiteSpace: "nowrap",
                  }}>Ler edição →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#0f0f0f", padding: "64px 32px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{
            fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 300, color: "#fff", lineHeight: 1.1, marginBottom: 16,
          }}>
            Quer receber o <em style={{ fontStyle: "italic" }}>MC em Pauta?</em>
          </h2>
          <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 32 }}>
            Fale com a nossa equipe e receba cada edição direto no seu WhatsApp.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{
            background: "#fff", color: "#0f0f0f", fontSize: 11, letterSpacing: "2px",
            textTransform: "uppercase", padding: "14px 32px", textDecoration: "none", fontWeight: 500,
          }}>Receber no WhatsApp</a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
