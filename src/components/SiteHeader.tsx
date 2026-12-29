import { useState } from "react";
import { SHOW_PRODUCTS } from "./ui";

const LINKS = [
  { label: "TREINOS", href: "/#treinos" },
  { label: "PROVAS", href: "/#provas" },
  ...(SHOW_PRODUCTS ? [{ label: "PRODUTOS", href: "/#produtos" }] : []),
  { label: "DESAFIOS", href: "/desafios" },
  { label: "BLOG", href: "/blog" },
  { label: "SOBRE NÓS", href: "/#sobre" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-black/90 text-white backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        <a href="/" className="flex h-[62px] items-center" aria-label="RTM Run Club, início">
          <img src="/assets/rtm-logo-light.png" alt="RTM Run Club" className="w-[98px]" />
        </a>
        <nav className="hidden items-center gap-8 text-[11px] font-bold tracking-[.18em] lg:flex">
          {LINKS.map((l) => (
            <a key={l.label} className="nav-link" href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="/cadastro" className="hidden bg-accent px-5 py-3 text-[11px] font-bold tracking-[.14em] text-black transition hover:bg-white sm:block">
            CORRA COM A GENTE
          </a>
          <button
            className="relative z-20 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`h-0.5 w-6 bg-white transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-white transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-white/20 bg-black px-5 py-8 text-4xl font-display lg:hidden">
          {LINKS.map((l) => (
            <a key={l.label} className="block border-b border-white/20 py-4" href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="mt-6 block bg-accent px-5 py-4 text-center text-xs font-bold tracking-[.16em] text-black" href="/cadastro" onClick={() => setMenuOpen(false)}>
            CORRA COM A GENTE
          </a>
        </nav>
      )}
    </header>
  );
}
