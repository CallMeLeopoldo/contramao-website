export type Dossier = {
  slug: string;
  title: string;
  date: string; // "YYYY-MM-DD"
  excerpt: string;
  content: string;
  image?: string; // optional
};

export const dossiers: Dossier[] = []