export type Editorial = {
  slug: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  excerpt: string;
  content: string;
  image?: string; // optional
};

export const editoriais: Editorial[] = [
  {
    slug: "primeiro-artigo",
    title: "Primeiro artigo",
    date: "2026-12-01",
    excerpt: "Uma breve introdução…",
    content: "Texto completo do artigo…",
  },
  {
    slug: "segundo-artigo",
    title: "Segundo artigo",
    date: "2026-12-08",
    excerpt: "Outro resumo…",
    content: "Mais texto…",
  },
];