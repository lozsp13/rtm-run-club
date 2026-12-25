import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Arrow, SectionLabel } from "../components/ui";
import { challenges, SIGNUP_FORM, STRAVA_CLUB_URL, type Challenge } from "../data/challenges";
import { challengeDays, challengeStatus, fmtMin, ranking, shortDate, STATUS_LABEL } from "../challenges/utils";

function SignupForm() {
  const [name, setName] = useState("");
  const [strava, setStrava] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const link = strava.trim();
    if (!name.trim()) return setError("Coloque seu nome.");
    if (!/strava\.(com|app\.link)/i.test(link)) return setError("Cole o link do seu perfil no Strava (ex.: strava.com/athletes/...).");
    setError("");
    setState("sending");
    try {
      const body = new URLSearchParams({ [SIGNUP_FORM.name]: name.trim(), [SIGNUP_FORM.strava]: link });
      await fetch(SIGNUP_FORM.action, { method: "POST", mode: "no-cors", body });
      setState("ok");
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className="border border-accent p-8">
        <p className="text-5xl leading-none text-accent">INSCRIÇÃO FEITA.</p>
        <p className="mt-4 text-zinc-300">Valeu, {name.trim().split(" ")[0]}! Agora é só registrar suas atividades no Strava. Seu nome entra no ranking na próxima atualização.</p>
      </div>
    );
  }

  const input = "w-full border border-zinc-700 bg-transparent px-4 py-4 text-white placeholder:text-zinc-600 focus:border-accent focus:outline-none";
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <label className="block">
        <span className="mb-2 block text-[10px] font-bold tracking-[.18em] text-zinc-400">NOME</span>
        <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Como você quer aparecer no ranking" autoComplete="name" />
      </label>
      <label className="block">
        <span className="mb-2 block text-[10px] font-bold tracking-[.18em] text-zinc-400">LINK DO SEU PERFIL NO STRAVA</span>
        <input className={input} value={strava} onChange={(e) => setStrava(e.target.value)} placeholder="https://www.strava.com/athletes/..." inputMode="url" />
      </label>
      {error && <p className="text-sm text-red-400">{error}</p>}
      {state === "error" && (
        <p className="text-sm text-red-400">
          Não deu certo agora. Tente de novo ou <a className="underline" href={SIGNUP_FORM.view} target="_blank" rel="noopener noreferrer">inscreva-se por aqui</a>.
        </p>
      )}
      <button disabled={state === "sending"} className="flex w-full items-center justify-center gap-3 bg-accent px-6 py-4 text-xs font-bold tracking-[.16em] text-black transition hover:bg-white disabled:opacity-60">
        {state === "sending" ? "ENVIANDO..." : "QUERO PARTICIPAR"} <Arrow />
      </button>
      <p className="text-xs text-zinc-500">No Strava: Perfil, depois Compartilhar, depois Copiar link.</p>
    </form>
  );
}

function Ranking({ c }: { c: Challenge }) {
  const days = challengeDays(c);
  const rows = ranking(c);
  const done = rows.filter((r) => r.done).length;
  const ended = c.updatedAt?.includes("resultado final") ?? false;

  return (
    <section id="ranking" className="px-5 py-24 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <SectionLabel number="02">{ended ? "RANKING / RESULTADO FINAL" : "RANKING / ATUALIZADO A CADA 6 HORAS"}</SectionLabel>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(3.5rem,8vw,7rem)] leading-[.86]">RANKING<br /><span className="text-outline-dark">DO DESAFIO.</span></h2>
          <div className="flex gap-8 text-right">
            <div><p className="text-5xl leading-none">{rows.length}</p><p className="text-[10px] font-bold tracking-[.16em] text-zinc-500">PARTICIPANTES</p></div>
            <div><p className="text-5xl leading-none">{done}</p><p className="text-[10px] font-bold tracking-[.16em] text-zinc-500">COMPLETARAM</p></div>
          </div>
        </div>

        {rows.length === 0 ? (
          <div className="border border-dashed border-zinc-400 px-6 py-16 text-center">
            <p className="text-4xl leading-none">O RANKING ABRE EM {shortDate(c.start)}.</p>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-600">Os resultados entram aqui a cada 6 horas. Faça sua inscrição e registre suas atividades no Strava.</p>
          </div>
        ) : (
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-black text-[10px] font-bold tracking-[.14em] text-zinc-500">
                  <th className="py-3 pr-3">#</th>
                  <th className="py-3 pr-3">NOME</th>
                  {days.map((d) => (
                    <th key={d.iso} className="px-1 py-3 text-center">{d.week}<br /><span className="text-black">{d.day}</span></th>
                  ))}
                  <th className="px-3 py-3 text-center">DIAS</th>
                  <th className="px-3 py-3 text-right">TOTAL</th>
                  <th className="px-3 py-3 text-right">KCAL</th>
                  <th className="py-3 pl-3 text-right">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name} className="border-b border-zinc-300">
                    <td className="py-4 pr-3 font-display text-3xl">{r.pos}</td>
                    <td className="py-4 pr-3 font-bold">
                      {r.strava ? <a href={r.strava} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{r.name}</a> : r.name}
                    </td>
                    {days.map((d) => {
                      const m = r.minutes[d.iso];
                      const ok = m !== undefined && m >= c.minMinutes;
                      return (
                        <td key={d.iso} className="px-1 py-4 text-center">
                          <span
                            title={m !== undefined ? `${m} min` : "Sem atividade"}
                            className={`mx-auto flex h-10 w-12 flex-col items-center justify-center text-[10px] font-bold ${ok ? "bg-black text-accent" : m ? "border border-zinc-400 text-zinc-500" : "border border-zinc-300 text-zinc-300"}`}
                          >
                            {ok ? <span className="text-base leading-none">✓</span> : <span className="leading-none">{m ? "" : "·"}</span>}
                            {m ? <span>{m}′</span> : null}
                          </span>
                        </td>
                      );
                    })}
                    <td className="px-3 py-4 text-center font-display text-3xl">{r.validDays}<span className="text-lg text-zinc-400">/{c.goalDays}</span></td>
                    <td className="px-3 py-4 text-right text-sm font-bold">{fmtMin(r.total)}</td>
                    <td className="px-3 py-4 text-right text-sm font-bold">{r.calories && Object.keys(r.calories).length ? Object.values(r.calories).reduce((a, b) => a + b, 0) : "-"}</td>
                    <td className="py-4 pl-3 text-right">
                      <span className={`whitespace-nowrap px-2 py-1 text-[10px] font-bold tracking-[.14em] ${r.done ? "bg-accent text-black" : "border border-zinc-400 text-zinc-500"}`}>{r.done ? "COMPLETOU" : ended ? "NÃO COMPLETOU" : "EM ANDAMENTO"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-6 flex flex-wrap justify-between gap-3 text-xs text-zinc-500">
          <span>✓ = dia com {c.minMinutes} minutos ou mais, somando todas as atividades do dia. O número mostra os minutos do dia.</span>
          <span>{c.updatedAt ? `Atualizado em ${c.updatedAt}` : "O ranking é atualizado a cada 6 horas."}</span>
        </div>
      </div>
    </section>
  );
}

export default function ChallengePage({ slug }: { slug: string }) {
  const c = challenges.find((x) => x.slug === slug);

  useEffect(() => {
    document.title = c ? `Desafio ${c.title} | RTM Run Club` : "Desafio não encontrado | RTM Run Club";
  }, [c]);

  if (!c) {
    return (
      <main className="min-h-screen bg-[#f3f2ed]">
        <SiteHeader />
        <div className="px-5 pt-[152px] text-center">
          <h1 className="text-7xl">DESAFIO NÃO ENCONTRADO.</h1>
          <a href="/desafios" className="mt-6 inline-block underline">Ver todos os desafios</a>
        </div>
      </main>
    );
  }

  const st = challengeStatus(c);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f3f2ed] text-[#0a0a0a]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-black px-5 pb-20 pt-[152px] text-white md:px-10">
        <img src={c.cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
        <div className="relative mx-auto max-w-[1500px]">
          <a href="/desafios" className="mb-8 inline-block text-[11px] font-bold tracking-[.18em] text-zinc-400 hover:text-accent">← DESAFIOS</a>
          <span className="mb-6 block w-fit border border-accent px-3 py-1.5 text-[10px] font-bold tracking-[.16em] text-accent">{STATUS_LABEL[st]}</span>
          <h1 className="text-[clamp(4.5rem,12vw,11rem)] leading-[.84]">{c.title.toUpperCase().split(" ")[0]}<br /><span className="text-accent">{c.title.toUpperCase().split(" ").slice(1).join(" ")}.</span></h1>
          <p className="mt-8 max-w-xl text-lg text-zinc-300">{c.intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#participar" className="flex items-center gap-3 bg-accent px-6 py-4 text-xs font-bold tracking-[.16em] text-black transition hover:bg-white">PARTICIPAR <Arrow /></a>
            <a href="#ranking" className="flex items-center gap-3 border border-white/40 px-6 py-4 text-xs font-bold tracking-[.16em] transition hover:border-accent hover:text-accent">VER RANKING</a>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionLabel number="01">REGRAS</SectionLabel>
            <h2 className="mb-10 text-[clamp(3.5rem,8vw,7rem)] leading-[.86]">SIMPLES<br /><span className="text-outline-dark">ASSIM.</span></h2>
            <div className="grid grid-cols-3 border-y-2 border-black [&>div]:min-w-0">
              <div className="border-r border-zinc-300 py-6 pr-4"><p className="text-5xl leading-none md:text-6xl">{c.goalDays}</p><p className="mt-2 text-[10px] font-bold tracking-[.16em] text-zinc-500">DIAS ATIVOS</p></div>
              <div className="border-r border-zinc-300 px-4 py-6"><p className="text-5xl leading-none md:text-6xl">{c.minMinutes}′</p><p className="mt-2 text-[10px] font-bold tracking-[.16em] text-zinc-500">MÍNIMO POR DIA</p></div>
              <div className="py-6 pl-4"><p className="text-5xl leading-none md:text-6xl">{shortDate(c.start)}</p><p className="mt-2 text-[10px] font-bold tracking-[.16em] text-zinc-500">ATÉ {shortDate(c.end)}</p></div>
            </div>
            <ol className="mt-10 space-y-6">
              {[
                ["Entre no clube RTM no Strava.", <a key="l" href={STRAVA_CLUB_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-2 text-sm font-bold underline decoration-accent decoration-2 underline-offset-4">strava.com/clubs/rtmrunclub <Arrow diagonal /></a>],
                ["Faça sua inscrição com seu nome e o link do seu perfil no Strava.", null],
                [`Seja ativo em ${c.goalDays} dias, com no mínimo ${c.minMinutes} minutos de atividade em cada um. Vale somar todas as atividades do mesmo dia. ${c.activities}`, null],
                ["Registre as atividades no Strava durante o desafio. O ranking é atualizado a cada 6 horas.", null],
              ].map(([t, extra], i) => (
                <li key={i} className="flex gap-5">
                  <span className="font-display text-4xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div><p className="text-lg">{t}</p>{extra}</div>
                </li>
              ))}
            </ol>
            <p className="mt-10 border-l-4 border-accent pl-5 text-lg font-bold">{c.outro} 💜</p>
          </div>

          <div id="participar" className="h-fit scroll-mt-24 bg-black p-8 text-white md:p-12">
            <SectionLabel number="→" dark>INSCRIÇÃO</SectionLabel>
            <h2 className="mb-3 text-6xl leading-[.88]">BORA GUARDAR<br />O BALDE?</h2>
            <p className="mb-8 text-zinc-400">Primeiro entre no clube do Strava, depois deixe seu nome aqui.</p>
            <a href={STRAVA_CLUB_URL} target="_blank" rel="noopener noreferrer" className="mb-8 flex items-center justify-between border border-zinc-700 px-5 py-4 text-xs font-bold tracking-[.16em] transition hover:border-accent hover:text-accent">
              1. ENTRAR NO CLUBE NO STRAVA <Arrow diagonal />
            </a>
            <p className="mb-4 text-xs font-bold tracking-[.16em] text-zinc-400">2. FAZER A INSCRIÇÃO</p>
            <SignupForm />
          </div>
        </div>
      </section>

      <Ranking c={c} />
      <SiteFooter />
    </main>
  );
}
