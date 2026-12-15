import { posts, type Post } from "../blog/posts";
import { Arrow, SectionLabel } from "./ui";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <a href={`/blog/${post.slug}`} className="group flex flex-col border border-zinc-300 bg-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#0a0a0a]">
      <div className={`overflow-hidden bg-black ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[10px] font-bold tracking-[.16em] text-zinc-500">
          {post.dateLabel.toUpperCase()} · {post.readingMinutes} MIN DE LEITURA
        </p>
        <h3 className={`mt-3 font-bold leading-snug ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>{post.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{post.description}</p>
        <span className="mt-auto flex items-center gap-2 pt-6 text-[11px] font-bold tracking-widest">
          LER POST <span className="transition group-hover:translate-x-1"><Arrow /></span>
        </span>
      </div>
    </a>
  );
}

export default function BlogTeaser() {
  if (!posts.length) return null;
  const latest = posts.slice(0, 3);

  return (
    <section id="blog" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionLabel number="03">BLOG / HISTÓRIAS E DICAS</SectionLabel>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(4rem,9vw,8.5rem)] leading-[.88]">DO<br />BLOG</h2>
          <a href="/blog" className="flex items-center gap-3 border-b border-black pb-2 text-[11px] font-bold tracking-widest">
            VER TODOS OS POSTS <Arrow diagonal />
          </a>
        </div>
        <div className={`grid gap-6 ${latest.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : "max-w-3xl"}`}>
          {latest.map((p) => (
            <PostCard key={p.slug} post={p} featured={latest.length === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
