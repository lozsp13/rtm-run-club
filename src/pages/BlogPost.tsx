import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PostCard } from "../components/BlogTeaser";
import { Arrow, WHATSAPP_URL } from "../components/ui";
import { findPost, posts } from "../blog/posts";

export default function BlogPost({ slug }: { slug: string }) {
  const post = findPost(slug);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = post ? `${post.title} | RTM Run Club` : "Post não encontrado | RTM Run Club";
  }, [post]);

  if (!post) {
    return (
      <main className="min-h-screen bg-[#f3f2ed] text-[#0a0a0a]">
        <SiteHeader />
        <section className="mx-auto max-w-3xl px-5 pb-32 pt-[180px] text-center">
          <h1 className="text-[clamp(3.5rem,8vw,6rem)] leading-[.9]">POST NÃO ENCONTRADO.</h1>
          <a href="/blog" className="mt-10 inline-flex items-center gap-3 border-b border-black pb-2 text-[11px] font-bold tracking-widest">VOLTAR PARA O BLOG <Arrow /></a>
        </section>
        <SiteFooter />
      </main>
    );
  }

  const url = `${location.origin}/blog/${post.slug}`;
  const share = encodeURIComponent(`${post.title} ${url}`);
  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* navegador sem permissão para copiar */
    }
  };

  return (
    <main className="min-h-screen bg-[#f3f2ed] text-[#0a0a0a]">
      <SiteHeader />

      <header className="relative bg-black pt-[72px] text-white">
        <img src={post.cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-24 md:px-10 md:pb-20 md:pt-32">
          <a href="/blog" className="text-[11px] font-bold tracking-[.18em] text-accent hover:text-white">← BLOG RTM</a>
          <h1 className="mt-6 font-sans text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.08] tracking-[-.01em]">{post.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">{post.description}</p>
          <p className="mt-8 text-[10px] font-bold tracking-[.16em] text-zinc-400">
            {post.author.toUpperCase()} · {post.dateLabel.toUpperCase()} · {post.readingMinutes} MIN DE LEITURA
          </p>
        </div>
      </header>

      <article className="px-5 py-16 md:px-10 md:py-20">
        <div className="post-body mx-auto max-w-[68ch]" dangerouslySetInnerHTML={{ __html: post.html }} />

        <div className="mx-auto mt-14 flex max-w-[68ch] flex-wrap items-center gap-3 border-t border-zinc-300 pt-8">
          <span className="mr-2 text-[10px] font-bold tracking-[.16em] text-zinc-500">COMPARTILHE</span>
          <a href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener noreferrer" className="border border-black px-4 py-2 text-[10px] font-bold tracking-[.14em] transition hover:bg-black hover:text-white">
            WHATSAPP
          </a>
          <button onClick={copy} className="border border-black px-4 py-2 text-[10px] font-bold tracking-[.14em] transition hover:bg-black hover:text-white">
            {copied ? "LINK COPIADO ✓" : "COPIAR LINK"}
          </button>
        </div>
      </article>

      <section className="bg-accent px-5 py-16 text-center md:px-10">
        <p className="text-[11px] font-bold tracking-[.2em]">BORA CORRER JUNTO?</p>
        <h2 className="mt-3 text-[clamp(3rem,7vw,5.5rem)] leading-[.9]">VEM PRO RTM.</h2>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-4 bg-black px-8 py-5 text-xs font-bold tracking-[.16em] text-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#fff]">
          QUERO ENTRAR NO CLUBE <Arrow />
        </a>
      </section>

      {others.length > 0 && (
        <section className="px-5 py-20 md:px-10">
          <div className="mx-auto max-w-[1500px]">
            <h2 className="mb-10 text-[clamp(3rem,6vw,5rem)] leading-[.9]">LEIA TAMBÉM</h2>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {others.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </main>
  );
}
