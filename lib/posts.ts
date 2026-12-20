import fs from "fs";
import path from "path";
import matter from "gray-matter";

function toDateStr(val: unknown): string {
  if (!val) return "";
  if (val instanceof Date) return val.toISOString().slice(0, 10);
  return String(val);
}

const blogDir = path.join(process.cwd(), "content/blog");
const imprensaDir = path.join(process.cwd(), "content/imprensa");

export type Post = {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  autor: string;
  destaque: boolean;
  conteudo: string;
};

export type Imprensa = {
  slug: string;
  titulo: string;
  veiculo: string;
  data: string;
  link: string;
  tipo: string;
  resumo: string;
  audiencia: number;
};

export function getPosts(): Post[] {
  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(blogDir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: data.slug || file.replace(".md", ""),
        titulo: data.titulo,
        resumo: data.resumo,
        categoria: data.categoria,
        data: toDateStr(data.data),
        autor: data.autor,
        destaque: data.destaque ?? false,
        conteudo: content,
      };
    })
    .filter((p) => p.data <= new Date().toISOString().slice(0, 10))
    .sort((a, b) => (a.data > b.data ? -1 : 1));
}

export function getPost(slug: string): Post | undefined {
  // getPost busca em todos os posts, incluindo futuros, para o slug funcionar
  const files = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
  const all = files.map((file) => {
    const raw = fs.readFileSync(path.join(blogDir, file), "utf8");
    const { data, content } = matter(raw);
    return {
      slug: data.slug || file.replace(".md", ""),
      titulo: data.titulo,
      resumo: data.resumo,
      categoria: data.categoria,
      data: toDateStr(data.data),
      autor: data.autor,
      destaque: data.destaque ?? false,
      conteudo: content,
    };
  });
  return all.find((p) => p.slug === slug);
}

export function getImprensa(): Imprensa[] {
  if (!fs.existsSync(imprensaDir)) return [];
  const files = fs.readdirSync(imprensaDir).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(imprensaDir, file), "utf8");
      const { data } = matter(raw);
      return {
        slug: file.replace(".md", ""),
        titulo: data.titulo,
        veiculo: data.veiculo,
        data: toDateStr(data.data),
        link: data.link ?? "",
        tipo: data.tipo ?? "materia",
        resumo: data.resumo,
        audiencia: data.audiencia ?? 0,
      };
    })
    .sort((a, b) => {
      if (b.audiencia !== a.audiencia) return b.audiencia - a.audiencia;
      return a.data > b.data ? -1 : 1;
    });
}

export type Edicao = {
  slug: string;
  numero: number;
  titulo: string;
  resumo: string;
  periodo: string;
  data: string;
  pdf: string;
  conteudo: string;
};

const edicoesDir = path.join(process.cwd(), "content/mc-em-pauta");

export function getEdicoes(): Edicao[] {
  if (!fs.existsSync(edicoesDir)) return [];
  return fs
    .readdirSync(edicoesDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(edicoesDir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(".md", ""),
        numero: Number(data.numero),
        titulo: data.titulo,
        resumo: data.resumo,
        periodo: data.periodo ?? "",
        data: toDateStr(data.data),
        pdf: data.pdf ?? "",
        conteudo: content,
      };
    })
    .sort((a, b) => b.numero - a.numero);
}

export function getEdicao(slug: string): Edicao | undefined {
  return getEdicoes().find((e) => e.slug === slug);
}
