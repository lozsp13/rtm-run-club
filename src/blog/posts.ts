import { marked } from "marked";
// @ts-expect-error módulo JS compartilhado com o script de build
import { parsePost, formatDate } from "./frontmatter.js";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  cover: string;
  draft: boolean;
  readingMinutes: number;
  body: string;
  html: string;
  dateLabel: string;
};

// Para publicar um post novo, basta criar um arquivo .md em src/content/posts.
const files = import.meta.glob("../content/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const posts: Post[] = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    const p = parsePost(raw, slug);
    return { ...p, html: marked.parse(p.body, { async: false }) as string, dateLabel: formatDate(p.date) };
  })
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
