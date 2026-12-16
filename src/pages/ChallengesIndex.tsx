import { useEffect } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Arrow, SectionLabel } from "../components/ui";
import { challenges } from "../data/challenges";
import { challengeStatus, shortDate, STATUS_LABEL } from "../challenges/utils";

export default function ChallengesIndex() {
  useEffect(() => {
    document.title = "Desafios | RTM Run Club";
  }, []);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f3f2ed] text-[#0a0a0a]">
      <SiteHeader />
      <section className="px-5 pb-24 pt-[152px] md:px-10 md:pb-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="RTM">DESAFIOS / NO STRAVA</SectionLabel>
          <h1 className="mb-6 text-[clamp(4.5rem,11vw,10rem)] leading-[.86]">DESAFIOS<br /><span className="text-outline-dark">RTM.</span></h1>
          <p className="mb-14 max-w-xl text-zinc-600">Desafios curtos para o clube se mexer junto. Escolha um, leia as regras, faça sua inscrição e acompanhe o ranking.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {challenges.map((c) => {
              const st = challengeStatus(c);
              return (
                <a key={c.slug} href={`/desafios/${c.slug}`} className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-black p-7 text-white">
                  <img src={c.cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  <div className="relative">
                    <span className={`mb-5 inline-block border px-3 py-1.5 text-[10px] font-bold tracking-[.16em] ${st === "encerrado" ? "border-zinc-500 text-zinc-400" : "border-accent text-accent"}`}>{STATUS_LABEL[st]}</span>
                    <h2 className="text-6xl leading-[.88]">{c.title.toUpperCase()}</h2>
                    <p className="mt-3 text-sm text-zinc-300">{c.tagline}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5 text-[11px] font-bold tracking-[.16em]">
                      <span>{shortDate(c.start)} A {shortDate(c.end)}</span>
                      <span className="flex items-center gap-2 text-accent">VER DESAFIO <Arrow /></span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
