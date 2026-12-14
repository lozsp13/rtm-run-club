import { useState } from "react";
import { trainings, races } from "./data/events";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
      {diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

function SectionLabel({ number, children, dark = false }: { number: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-8 flex items-center gap-3 font-mono text-[11px] font-bold tracking-[.18em] ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
      <span className={dark ? "text-accent" : "text-black"}>{number}</span>
      <span className={`h-px w-8 ${dark ? "bg-zinc-700" : "bg-zinc-300"}`} />
      {children}
    </div>
  );
}

const base = import.meta.env.BASE_URL;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [joined, setJoined] = useState(false);

  const scrollToJoin = () => document.getElementById("join")?.scrollIntoView({ behavior: "smooth" });

  return (
    <main className="overflow-hidden bg-[#f3f2ed] text-[#0a0a0a]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-black/90 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a href="#top" className="flex h-[62px] items-center" aria-label="RTM Run Club — início">
            <img src={`${base}assets/rtm-logo-light.png`} alt="RTM Run Club" className="w-[98px]" />
          </a>
          <nav className="hidden items-center gap-8 text-[11px] font-bold tracking-[.18em] lg:flex">
            <a className="nav-link" href="#treinos">TREINOS</a>
            <a className="nav-link" href="#provas">PROVAS</a>
            <a className="nav-link" href="#produtos">PRODUTOS</a>
            <a className="nav-link" href="#sobre">SOBRE NÓS</a>
          </nav>
          <div className="flex items-center gap-5">
            <button onClick={scrollToJoin} className="hidden bg-accent px-5 py-3 text-[11px] font-black tracking-[.14em] text-black transition hover:bg-white sm:block">
              CORRA COM A GENTE
            </button>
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
            {["TREINOS", "PROVAS", "PRODUTOS", "SOBRE"].map((item) => (
              <a key={item} className="block border-b border-white/20 py-4" href={`#${item === "SOBRE" ? "sobre" : item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="relative min-h-[820px] bg-black pt-[72px] text-white">
        <img src={`${base}assets/rpm-run-hero.jpg`} alt="Grupo do RTM Run Club correndo junto pelas ruas de São Paulo" className="absolute inset-0 h-full w-full object-cover object-[60%_center] opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.94)_0%,rgba(0,0,0,.6)_43%,rgba(0,0,0,.1)_78%),linear-gradient(0deg,rgba(0,0,0,.75)_0%,transparent_50%)]" />
        <div className="grain absolute inset-0 opacity-30" />
        <div className="relative mx-auto flex min-h-[748px] max-w-[1500px] flex-col justify-center px-5 py-20 md:px-10">
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[.22em] text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            SÃO PAULO · DESDE 2026
          </div>
          <h1 className="max-w-[900px] text-[clamp(5.3rem,14vw,13.5rem)] leading-[.72] tracking-[-.035em]">
            Your<br />Pace<br /><span className="text-outline">No matter.</span>
          </h1>
          <div className="mt-10 grid max-w-3xl gap-8 border-t border-white/30 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-xl text-base font-medium leading-relaxed text-zinc-200 md:text-lg">
              Não é sobre correr mais rápido. É sobre não correr sozinho. Um clube para suar, criar histórias e encontrar sua próxima pessoa favorita.
            </p>
            <button onClick={scrollToJoin} className="group flex items-center gap-5 text-left text-xs font-black tracking-[.15em] text-accent">
              ENTRAR NO CLUBE <span className="grid h-11 w-11 place-items-center rounded-full border border-accent transition group-hover:bg-accent group-hover:text-black"><Arrow /></span>
            </button>
          </div>
        </div>
        <div className="ticker absolute bottom-0 flex w-full overflow-hidden border-y border-white/20 bg-accent py-3 text-black">
          <div className="ticker-content flex min-w-max items-center gap-8 text-sm font-black tracking-[.16em]">
            <span>CORRA JUNTO</span><b>✦</b><span>CHEGUE JUNTO</span><b>✦</b><span>SEM PACE MÍNIMO</span><b>✦</b><span>TODA TERÇA</span><b>✦</b>
            <span>CORRA JUNTO</span><b>✦</b><span>CHEGUE JUNTO</span><b>✦</b><span>SEM PACE MÍNIMO</span><b>✦</b><span>TODA TERÇA</span><b>✦</b>
          </div>
        </div>
      </section>

      <section id="treinos" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="01">AGENDA / MAIO 2025</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-4xl text-[clamp(4rem,9vw,8.5rem)] leading-[.78]">TREINOS<br />DO MÊS</h2>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
              Chegue como você é. A gente divide os grupos por ritmo e ninguém fica para trás. Só precisa aparecer.
            </p>
          </div>
          <div className="border-t-2 border-black">
            {trainings.map((training, index) => (
              <article key={training.day} className="training-row group grid cursor-pointer grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-zinc-400 py-6 md:grid-cols-[120px_1.2fr_1fr_100px] md:gap-8 md:py-8">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl md:text-7xl">{training.day}</span>
                  <span className="text-[10px] font-bold tracking-widest text-zinc-500">{training.week}</span>
                </div>
                <div>
                  <p className="text-xl font-black tracking-tight md:text-3xl">{training.title}</p>
                  <p className="mt-1 text-[10px] font-bold tracking-[.12em] text-zinc-500">{training.detail}</p>
                </div>
                <div className="hidden md:block">
                  <p className="text-xs font-bold tracking-wide">{training.place}</p>
                  <p className="mt-1 text-[10px] text-zinc-500">ENCONTRO 15 MIN ANTES</p>
                </div>
                <div className="flex items-center justify-end gap-3">
                  <span className="hidden font-mono text-xs font-bold sm:block">{training.time}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-black transition group-hover:rotate-[-45deg] group-hover:bg-black group-hover:text-white"><Arrow /></span>
                </div>
                {index === 2 && <span className="col-span-3 -mt-2 w-max rotate-[-2deg] bg-black px-2 py-1 text-[9px] font-black tracking-[.12em] text-accent md:col-start-2 md:col-span-1">DEPOIS TEM CERVEJA ↗</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="provas" className="bg-black px-5 py-24 text-white md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="02" dark>RACE CALENDAR / 2025</SectionLabel>
          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <h2 className="text-[clamp(4rem,9vw,8.5rem)] leading-[.78]">PRÓXIMAS<br /><span className="text-outline-white">PROVAS</span></h2>
            <div className="max-w-xs border-l border-accent pl-5">
              <p className="text-xs font-bold leading-relaxed text-zinc-300">ESCOLHA O DESAFIO. A GENTE FAZ O RESTO JUNTO — TREINO, CARONA E GRITO NA CHEGADA.</p>
            </div>
          </div>
          <div className="grid border-l border-t border-zinc-700 md:grid-cols-2">
            {races.map((race) => (
              <article key={race.name} className="race-card group relative min-h-[270px] border-b border-r border-zinc-700 p-7 md:p-9">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-xs font-bold text-accent">{race.date}</p>
                    <p className="mt-1 font-display text-6xl">{race.distance}</p>
                  </div>
                  {race.partner && <span className="rotate-3 rounded-full border border-accent px-3 py-2 text-[9px] font-black tracking-wider text-accent">PARCEIRA RTM ✦</span>}
                </div>
                <div className="absolute inset-x-7 bottom-7 flex items-end justify-between md:inset-x-9">
                  <div>
                    <h3 className="text-xl font-black">{race.name}</h3>
                    <p className="mt-2 text-[10px] font-bold tracking-[.15em] text-zinc-500">{race.city}</p>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-zinc-600 transition group-hover:border-accent group-hover:bg-accent group-hover:text-black"><Arrow diagonal /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="03">UNIFORME NÃO. IDENTIDADE.</SectionLabel>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-[clamp(4rem,9vw,8.5rem)] leading-[.78]">RUN GEAR</h2>
            <a href="#join" className="flex items-center gap-3 border-b border-black pb-2 text-[11px] font-black tracking-widest">VER A COLEÇÃO <Arrow diagonal /></a>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="product-card group relative aspect-[8/9] overflow-hidden bg-[#ececec]">
              <img
                src={`${base}assets/rtm-shirt-front.jpg`}
                alt="Camiseta oficial RTM Run Club vista de frente"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-accent px-3 py-2 text-[9px] font-black">NOVO DROP</span>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black px-6 py-5 text-xs font-black text-white">
                <span>RACE TEE 001 / FRENTE</span><span>R$ 149</span>
              </div>
            </article>
            <article className="product-card group relative aspect-[8/9] overflow-hidden bg-[#ececec]">
              <img
                src={`${base}assets/rtm-shirt-back.jpg`}
                alt="Camiseta oficial RTM Run Club vista de costas"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]"
              />
              <span className="absolute right-5 top-5 rotate-2 border border-black bg-white px-3 py-2 text-[9px] font-black tracking-wider">FIND YOUR MATCH</span>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black px-6 py-5 text-xs font-black text-white">
                <span>RACE TEE 001 / COSTAS</span><span>EDIÇÃO 01</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="sobre" className="relative bg-[#deddd7] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[520px] overflow-hidden bg-black">
            <img src={`${base}assets/rpm-run-hero.jpg`} alt="" className="h-full w-full object-cover object-[72%_center] grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute bottom-6 left-6 rotate-[-3deg] bg-accent px-4 py-2 text-xs font-black tracking-widest">MATCH. RUN. REPEAT.</span>
          </div>
          <div className="flex flex-col justify-center">
            <SectionLabel number="04">SOBRE NÓS</SectionLabel>
            <h2 className="text-[clamp(4rem,7vw,7rem)] leading-[.78]">COMEÇOU<br />COM UM<br /><span className="text-outline-dark">MATCH.</span></h2>
            <div className="mt-10 max-w-xl space-y-5 text-base leading-relaxed text-zinc-700">
              <p className="text-xl font-bold leading-snug text-black">O RTM nasceu de um app de encontros para pessoas que se movimentam. A química saiu da tela e foi para a rua.</p>
              <p>Hoje somos um clube feito para criar conexões reais — sem pressão, sem pose e sem precisar fingir que você ama acordar às 5 da manhã.</p>
              <p>Performance importa. Mas o que faz a gente voltar é quem corre do lado.</p>
            </div>
            <div className="mt-10 flex gap-10 border-t border-zinc-400 pt-6">
              <div><b className="font-display text-5xl">480+</b><p className="text-[9px] font-bold tracking-widest text-zinc-500">MEMBROS</p></div>
              <div><b className="font-display text-5xl">42</b><p className="text-[9px] font-bold tracking-widest text-zinc-500">TREINOS</p></div>
              <div><b className="font-display text-5xl">?</b><p className="text-[9px] font-bold tracking-widest text-zinc-500">MATCHES</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="relative overflow-hidden bg-accent px-5 py-24 text-center md:px-10 md:py-32">
        <div className="absolute -left-16 top-10 rotate-[-12deg] font-display text-[9rem] text-black/5 md:text-[16rem]">RTM</div>
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-5 text-[11px] font-black tracking-[.2em]">NÃO PRECISA DE CONVITE · SÓ VONTADE</p>
          <h2 className="text-[clamp(5rem,13vw,12rem)] leading-[.72]">VEM<br />CORRER.</h2>
          <p className="mx-auto mt-8 max-w-xl text-base font-semibold">Entre no grupo, escolha o próximo treino e apareça. Seu pace, sua história e sua vida amorosa são problema seu. Por enquanto.</p>
          <button
            onClick={() => setJoined(true)}
            className="mt-10 inline-flex min-w-64 items-center justify-center gap-4 bg-black px-8 py-5 text-xs font-black tracking-[.16em] text-white transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#fff]"
          >
            {joined ? "TAMO JUNTO. ATÉ TERÇA!" : "QUERO ENTRAR NO CLUBE"} {!joined && <Arrow />}
          </button>
        </div>
      </section>

      <footer className="bg-black px-5 pb-8 pt-16 text-white md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-10 border-b border-zinc-800 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <img src={`${base}assets/rtm-logo-light.png`} alt="RTM Run Club" className="w-40" />
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-500">RUNNING PEOPLE MATCH.<br />SÃO PAULO, BRASIL.</p>
            </div>
            <div className="grid grid-cols-2 gap-6 text-xs font-bold tracking-wider">
              <div className="space-y-3"><a className="block hover:text-accent" href="#treinos">TREINOS</a><a className="block hover:text-accent" href="#provas">PROVAS</a><a className="block hover:text-accent" href="#produtos">LOJA</a></div>
              <div className="space-y-3"><a className="block hover:text-accent" href="#sobre">SOBRE</a><a className="block hover:text-accent" href="#join">INSTAGRAM</a><a className="block hover:text-accent" href="#join">STRAVA</a></div>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-zinc-500">RECEBA O PRÓXIMO TREINO</p>
              <div className="mt-4 flex border-b border-zinc-600 pb-2">
                <input aria-label="Seu e-mail" type="email" placeholder="SEU@EMAIL.COM" className="min-w-0 flex-1 bg-transparent text-xs font-bold outline-none placeholder:text-zinc-600" />
                <button aria-label="Cadastrar e-mail" className="text-accent"><Arrow /></button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-3 pt-6 text-[9px] font-bold tracking-widest text-zinc-600">
            <span>© 2025 RTM RUN CLUB</span><span>PRIVACIDADE · TERMOS</span><span>FEITO EM MOVIMENTO</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
