"use client";
import { useState } from "react";
import type { Imprensa } from "@/lib/posts";

const LOGO_SVG: Record<string, React.ReactNode> = {
  "Veja Negócios": (
    <svg height="24" viewBox="0 0 90 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="18" fontFamily="Georgia, serif" fontSize="20" fontWeight="900" fill="#cc0000" letterSpacing="-0.5">VEJA</text>
    </svg>
  ),
  "Istoé": (
    <svg height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="18" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="900" fill="#003399" letterSpacing="1">ISTOÉ</text>
    </svg>
  ),
  "Terra": (
    <svg height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="18" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700" fill="#ff6600">terra</text>
    </svg>
  ),
  "R7": (
    <svg height="28" viewBox="0 0 50 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="50" height="28" rx="4" fill="#cc0000"/>
      <text x="7" y="21" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="900" fill="white">R7</text>
    </svg>
  ),
  "Carta Capital": (
    <svg height="30" viewBox="0 0 110 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="13" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#0a0a0a" letterSpacing="0.5">CARTA</text>
      <text x="0" y="27" fontFamily="Georgia, serif" fontSize="12" fontWeight="700" fill="#0a0a0a" letterSpacing="0.5">CAPITAL</text>
    </svg>
  ),
  "Correio Braziliense": (
    <svg height="30" viewBox="0 0 130 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="13" fontFamily="Georgia, serif" fontSize="11" fontWeight="700" fill="#003366" letterSpacing="0.3">CORREIO</text>
      <text x="0" y="27" fontFamily="Georgia, serif" fontSize="11" fontWeight="700" fill="#003366" letterSpacing="0.3">BRAZILIENSE</text>
    </svg>
  ),
  "InvestNews": (
    <svg height="24" viewBox="0 0 110 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="17" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" fill="#0a0a0a">Invest</text>
      <text x="49" y="17" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="900" fill="#00aa44">News</text>
    </svg>
  ),
  "Medicina S/A": (
    <svg height="30" viewBox="0 0 110 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="13" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" fill="#cc0000" letterSpacing="0.5">MEDICINA</text>
      <text x="0" y="27" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="400" fill="#333" letterSpacing="0.5">S/A</text>
    </svg>
  ),
  "Super Rádio Tupi": (
    <svg height="30" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="13" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" fill="#0a0a0a" letterSpacing="1">SUPER RÁDIO</text>
      <text x="0" y="27" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="900" fill="#cc0000" letterSpacing="1">TUPI</text>
    </svg>
  ),
  "Repórter MT": (
    <svg height="24" viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="0" y="17" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" fill="#0a0a0a" letterSpacing="0.5">REPÓRTER MT</text>
    </svg>
  ),
};

const LOGOS_TEXT: Record<string, string> = {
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

const PAGE_SIZE = 5;

export default function MateriasLista({ materias }: { materias: Imprensa[] }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? materias : materias.slice(0, PAGE_SIZE);

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1, background: "#e5e5e5", border: "1px solid #e5e5e5" }}>
        {visible.map((item) => (
          <a
            key={item.slug}
            href={item.link || undefined}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", pointerEvents: item.link ? "auto" : "none" }}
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
                {LOGO_SVG[item.veiculo] ? (
                  <div style={{ color: "#0f0f0f" }}>{LOGO_SVG[item.veiculo]}</div>
                ) : (
                  <span style={{
                    fontFamily: "var(--font-cormorant), serif",
                    fontSize: 13, fontWeight: 600, color: "#0f0f0f",
                    letterSpacing: "1px", textAlign: "center", lineHeight: 1.3,
                    textTransform: "uppercase",
                  }}>
                    {LOGOS_TEXT[item.veiculo] ?? item.veiculo}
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
                {item.link && (
                  <span style={{
                    fontSize: 10, letterSpacing: "1.5px", textTransform: "uppercase",
                    color: "#0f0f0f", borderBottom: "1px solid #0f0f0f", paddingBottom: 1,
                    whiteSpace: "nowrap",
                  }}>Ler matéria →</span>
                )}
              </div>
            </div>
          </a>
        ))}
      </div>

      {materias.length > PAGE_SIZE && (
        <div style={{ marginTop: 24, textAlign: "center" }}>
          <button
            onClick={() => setShowAll(!showAll)}
            style={{
              background: "transparent", border: "1px solid #0f0f0f",
              color: "#0f0f0f", fontSize: 10, letterSpacing: "2px",
              textTransform: "uppercase", padding: "12px 32px",
              cursor: "pointer", fontFamily: "inherit",
            }}
          >
            {showAll
              ? `← Ver menos`
              : `Ver todas as ${materias.length} matérias`}
          </button>
        </div>
      )}
    </div>
  );
}
