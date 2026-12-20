import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getEdicao, getEdicoes } from "@/lib/posts";
import { Nav, Footer, WHATSAPP } from "../Chrome";
import Conteudo, { getCadernos } from "../Conteudo";

export async function generateStaticParams() {
  return getEdicoes().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getEdicao(slug);
  if (!e) return {};
  return {
    title: `${e.titulo} | Matheus Contador`,
    description: e.resumo,
    alternates: { canonical: `/mc-em-pauta/${e.slug}` },
  };
}

function formatData(d: string) {
  return new Date(d + "T12:00:00").toLocaleDateString("pt-BR", {
    weekday: "long", day: "2-digit", month: "long", year: "numeric",
  });
}

export default async function EdicaoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEdicao(slug);
  if (!e) notFound();

  const todas = getEdicoes();
  const idx = todas.findIndex((x) => x.slug === slug);
  const anterior = todas[idx - 1];
  const proxima = todas[idx + 1];
  const cadernos = getCadernos(e.conteudo);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: e.titulo,
    description: e.resumo,
    datePublished: e.data,
    author: { "@type": "Organization", name: "Matheus Contador Gestão Empresarial" },
    publisher: { "@type": "Organization", name: "Matheus Contador Gestão Empresarial" },
  };

  const btn = {
    background: "#fff", color: "#0f0f0f", fontSize: 10, letterSpacing: "1.5px",
    textTransform: "uppercase" as const, padding: "12px 24px", textDecoration: "none", fontWeight: 500,
  };

  return (
    <main style={{ fontFamily: "var(--font-inter), sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />

      <section style={{ background: "#0f0f0f", paddingTop: 120, paddingBottom: 56, paddingLeft: 32, paddingRight: 32 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#555", marginBottom: 20 }}>
            <Link href="/mc-em-pauta" style={{ color: "#555", textDecoration: "none" }}>MC em Pauta</Link> · Edição nº {e.numero}
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(30px, 4.6vw, 52px)",
            fontWeight: 300, color: "#fff", lineHeight: 1.1, marginBottom: 20,
          }}>{e.titulo}</h1>
          <p style={{ fontSize: 15, color: "#777", lineHeight: 1.8, marginBottom: 24 }}>{e.resumo}</p>
          <p style={{ fontSize: 12, color: "#555", marginBottom: 28 }}>
            {formatData(e.data)} · {e.periodo}
          </p>
          {e.pdf && (
            <a href={e.pdf} download style={btn}>Baixar edição em PDF</a>
          )}
        </div>
      </section>

      <section style={{ background: "#fff", padding: "56px 32px 64px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "#888", marginBottom: 16 }}>
            Nesta edição
          </p>
          <ol style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 8 }}>
            {cadernos.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} style={{
                  display: "block", padding: "10px 14px", border: "1px solid #e5e5e5",
                  fontSize: 13, color: "#0f0f0f", textDecoration: "none", lineHeight: 1.4,
                }}>{c.titulo}</a>
              </li>
            ))}
          </ol>

          <Conteudo md={e.conteudo} />

          <div style={{
            margin: "64px 0 0", background: "#f7f7f5", border: "1px solid #e5e5e5", padding: "36px 32px",
            display: "flex", gap: 24, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap",
          }}>
            <div>
              <p style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 20, color: "#0f0f0f", marginBottom: 6 }}>
                Algum item afeta o seu negócio?
              </p>
              <p style={{ fontSize: 13, color: "#888", margin: 0 }}>
                Nossa equipe avalia o impacto na sua empresa, sem compromisso.
              </p>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: "#0f0f0f", color: "#fff", flexShrink: 0 }}>
              Falar no WhatsApp
            </a>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginTop: 32 }}>
            {anterior ? (
              <Link href={`/mc-em-pauta/${anterior.slug}`} style={{ fontSize: 12, color: "#0f0f0f", textDecoration: "none" }}>← Edição nº {anterior.numero}</Link>
            ) : <span />}
            {proxima ? (
              <Link href={`/mc-em-pauta/${proxima.slug}`} style={{ fontSize: 12, color: "#0f0f0f", textDecoration: "none" }}>Edição nº {proxima.numero} →</Link>
            ) : <span />}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
