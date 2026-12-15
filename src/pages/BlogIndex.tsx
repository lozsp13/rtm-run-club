import { useEffect } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { PostCard } from "../components/BlogTeaser";
import { SectionLabel } from "../components/ui";
import { posts } from "../blog/posts";

export default function BlogIndex() {
  useEffect(() => {
    document.title = "Blog | RTM Run Club";
  }, []);

  return (
    <main className="min-h-screen bg-[#f3f2ed] text-[#0a0a0a]">
      <SiteHeader />
      <section className="px-5 pb-24 pt-[152px] md:px-10 md:pb-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="RTM">BLOG / HISTÓRIAS E DICAS</SectionLabel>
          <h1 className="mb-14 text-[clamp(4.5rem,11vw,10rem)] leading-[.86]">BLOG<br /><span className="text-outline-dark">RTM.</span></h1>
          {posts.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <p className="text-zinc-600">Os primeiros posts chegam em breve.</p>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
