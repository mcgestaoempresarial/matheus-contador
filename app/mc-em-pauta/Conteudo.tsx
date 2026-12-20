import type { ReactNode } from "react";

const serif = "var(--font-cormorant), serif";

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCadernos(md: string) {
  return md
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const titulo = l.slice(3).trim();
      return { titulo, id: slugify(titulo) };
    });
}

function inline(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i} style={{ color: "#0f0f0f", fontWeight: 600 }}>{part}</strong> : part
  );
}

export default function Conteudo({ md }: { md: string }) {
  const lines = md.split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      const titulo = line.slice(3).trim();
      out.push(
        <h2 key={k++} id={slugify(titulo)} style={{
          fontFamily: serif, fontSize: "clamp(26px, 3.4vw, 36px)", fontWeight: 300,
          color: "#0f0f0f", lineHeight: 1.15, margin: "72px 0 8px",
          paddingTop: 24, borderTop: "2px solid #0f0f0f", scrollMarginTop: 88,
        }}>{titulo}</h2>
      );
    } else if (line.startsWith("### ")) {
      out.push(
        <h3 key={k++} style={{
          fontFamily: serif, fontSize: 24, fontWeight: 400, color: "#0f0f0f",
          lineHeight: 1.2, margin: "40px 0 6px",
        }}>{line.slice(4).trim()}</h3>
      );
    } else if (line.startsWith("@ ")) {
      out.push(
        <p key={k++} style={{
          fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase",
          color: "#888", margin: "0 0 18px",
        }}>{line.slice(2).trim()}</p>
      );
    } else if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      out.push(
        <p key={k++} style={{
          fontSize: 11, letterSpacing: "2px", textTransform: "uppercase",
          fontWeight: 600, color: "#0f0f0f", margin: "20px 0 6px",
        }}>{line.trim().replace(/\*\*/g, "")}</p>
      );
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      out.push(
        <ul key={k++} style={{ paddingLeft: 20, margin: "6px 0 8px" }}>
          {items.map((t, j) => (
            <li key={j} style={{ fontSize: 15, color: "#444", lineHeight: 1.75, marginBottom: 4 }}>{inline(t)}</li>
          ))}
        </ul>
      );
      continue;
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|[\s|:-]+\|?$/.test(lines[i])) {
          rows.push(lines[i].split("|").slice(1, -1).map((c) => c.trim()));
        }
        i++;
      }
      out.push(
        <div key={k++} style={{ overflowX: "auto", margin: "16px 0 20px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 560 }}>
            <thead>
              <tr>
                {rows[0].map((c, j) => (
                  <th key={j} style={{
                    textAlign: "left", padding: "10px 14px", background: "#0f0f0f", color: "#fff",
                    fontSize: 11, letterSpacing: "1px", textTransform: "uppercase", fontWeight: 500,
                  }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(1).map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci} style={{
                      padding: "10px 14px", borderBottom: "1px solid #eee",
                      color: ci === 0 ? "#0f0f0f" : "#555", fontWeight: ci === 0 ? 600 : 400,
                      lineHeight: 1.6, verticalAlign: "top",
                    }}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    } else if (line.startsWith("> ")) {
      const notes: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        notes.push(lines[i].slice(2));
        i++;
      }
      out.push(
        <div key={k++} style={{ borderLeft: "3px solid #0f0f0f", background: "#f7f7f5", padding: "12px 16px", margin: "18px 0 8px" }}>
          {notes.map((n, j) => {
            const [label, ...rest] = n.split(": ");
            return (
              <p key={j} style={{ fontSize: 13, color: "#666", lineHeight: 1.65, margin: j ? "6px 0 0" : 0 }}>
                <strong style={{ color: "#0f0f0f" }}>{label}:</strong> {rest.join(": ")}
              </p>
            );
          })}
        </div>
      );
      continue;
    } else if (line.trim() !== "") {
      out.push(
        <p key={k++} style={{ fontSize: 15, color: "#444", lineHeight: 1.8, margin: "6px 0 8px" }}>{inline(line)}</p>
      );
    }
    i++;
  }

  return <>{out}</>;
}
