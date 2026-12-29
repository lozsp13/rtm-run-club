// Depois do build, gera uma página HTML própria para o blog e para cada post,
// já com título, descrição e prévia de link (Google, WhatsApp, Instagram).
// Também gera o sitemap.xml e o robots.txt.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";
import { parsePost, formatDate } from "../src/blog/frontmatter.js";

const SITE = "https://www.rtmrunclub.com.br";
const DIST = "dist";
const POSTS_DIR = "src/content/posts";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (u) => (u.startsWith("http") ? u : SITE + u);

const template = readFileSync(join(DIST, "index.html"), "utf8");

const posts = readdirSync(POSTS_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => parsePost(readFileSync(join(POSTS_DIR, f), "utf8"), f.replace(/\.md$/, "")))
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

function page({ title, description, path, image, type = "website", body, jsonLd }) {
  const url = SITE + path;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="RTM Run Club" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : "",
  ].join("\n    ");

  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/\s*<meta name="description"[^>]*>/, "")
    .replace(/\s*<meta property="og:[^>]*>/g, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

function write(path, html) {
  const dir = join(DIST, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

// Páginas dos posts
for (const p of posts) {
  const html = marked.parse(p.body);
  const body = `<article><a href="/blog">Blog RTM</a><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><p>${esc(p.author)} · ${formatDate(p.date)}</p>${html}</article>`;
  write(`blog/${p.slug}`, page({
    title: `${p.title} | RTM Run Club`,
    description: p.description,
    path: `/blog/${p.slug}`,
    image: p.cover,
    type: "article",
    body,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      description: p.description,
      datePublished: p.date,
      author: { "@type": "Organization", name: p.author },
      publisher: { "@type": "Organization", name: "RTM Run Club" },
      image: abs(p.cover),
      mainEntityOfPage: `${SITE}/blog/${p.slug}`,
    },
  }));
}

// Página do blog
const list = posts.map((p) => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a><p>${esc(p.description)}</p></li>`).join("");
write("blog", page({
  title: "Blog | RTM Run Club",
  description: "Histórias, dicas de corrida e guias de provas em São Paulo, do RTM Run Club.",
  path: "/blog",
  image: "/assets/rpm-run-hero.jpg",
  body: `<h1>Blog RTM</h1><ul>${list}</ul>`,
}));

// Desafios (lidos de src/data/challenges.ts)
const chSrc = readFileSync("src/data/challenges.ts", "utf8");
const field = (block, k) => (new RegExp(`${k}: "([^"]*)"`).exec(block) || [])[1] || "";
const chBlocks = chSrc.split(/\n  \{\n/).slice(1);
const challenges = chBlocks.map((b) => ({ slug: field(b, "slug"), title: field(b, "title"), tagline: field(b, "tagline"), intro: field(b, "intro"), cover: field(b, "cover") })).filter((c) => c.slug);
for (const c of challenges) {
  write(`desafios/${c.slug}`, page({
    title: `Desafio ${c.title} | RTM Run Club`,
    description: `${c.tagline}. ${c.intro}`,
    path: `/desafios/${c.slug}`,
    image: c.cover || "/assets/rpm-run-hero.jpg",
    body: `<h1>Desafio ${esc(c.title)}</h1><p>${esc(c.tagline)}</p><p>${esc(c.intro)}</p>`,
  }));
}
write("desafios", page({
  title: "Desafios | RTM Run Club",
  description: "Desafios do RTM Run Club no Strava: regras, inscrição e ranking atualizado todo dia.",
  path: "/desafios",
  image: "/assets/rpm-run-hero.jpg",
  body: `<h1>Desafios RTM</h1><ul>${challenges.map((c) => `<li><a href="/desafios/${c.slug}">${esc(c.title)}</a></li>`).join("")}</ul>`,
}));

// Cadastro
write("cadastro", page({
  title: "Cadastro | RTM Run Club",
  description: "Faça seu cadastro de membro do RTM Run Club, clube de corrida de São Paulo.",
  path: "/cadastro",
  image: "/assets/rpm-run-hero.jpg",
  body: `<h1>Cadastro de membros</h1><p>Faça parte do RTM Run Club.</p>`,
}));

// Sitemap e robots
const urls = ["/", "/blog", ...posts.map((p) => `/blog/${p.slug}`), "/desafios", ...challenges.map((c) => `/desafios/${c.slug}`), "/cadastro"];
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u === "/" ? "" : u}</loc></url>`).join("\n")}\n</urlset>\n`,
);
writeFileSync(join(DIST, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`prerender: ${posts.length} post(s), ${challenges.length} desafio(s), sitemap e robots gerados`);
