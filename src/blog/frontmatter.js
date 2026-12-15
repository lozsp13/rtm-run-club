// Lê o cabeçalho (entre ---) de um post em Markdown. Usado pelo site e pelo script que gera as páginas.
export function parsePost(raw, slug) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  const meta = {};
  let body = raw;
  if (match) {
    body = match[2];
    for (const line of match[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: meta.title || slug,
    description: meta.description || "",
    date: meta.date || "",
    author: meta.author || "RTM Run Club",
    cover: meta.cover || "/assets/rpm-run-hero.jpg",
    draft: meta.draft === "true",
    readingMinutes: Math.max(1, Math.round(words / 200)),
    body,
  };
}

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y) return "";
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
}
