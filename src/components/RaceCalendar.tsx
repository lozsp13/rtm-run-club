import { useEffect, useMemo, useRef, useState } from "react";
import { races, racesUpdatedAt, type Race, type RaceStatus } from "../data/events";

const MONTHS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const WEEK = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

const KM_FILTERS = [
  { id: "all", label: "Todas", test: () => true },
  { id: "5", label: "Até 5 km", test: (k: number) => k <= 5 },
  { id: "10", label: "6 a 10 km", test: (k: number) => k > 5 && k <= 10 },
  { id: "21", label: "11 a 21 km", test: (k: number) => k > 10 && k <= 21.1 },
  { id: "42", label: "Acima de 21 km", test: (k: number) => k > 21.1 },
];

const PRICE_FILTERS = [
  { id: "all", label: "Todos", test: (_r: Race) => true },
  { id: "100", label: "Até R$ 100", test: (r: Race) => r.priceMin !== null && r.priceMin <= 100 },
  { id: "200", label: "R$ 100 a 200", test: (r: Race) => r.priceMin !== null && r.priceMin > 100 && r.priceMin <= 200 },
  { id: "200+", label: "Acima de R$ 200", test: (r: Race) => r.priceMin !== null && r.priceMin > 200 },
  { id: "tbd", label: "A definir", test: (r: Race) => r.priceMin === null },
];

const STATUS: Record<RaceStatus, { label: string; cls: string }> = {
  aberta: { label: "INSCRIÇÕES ABERTAS", cls: "border-accent text-accent" },
  esgotada: { label: "ESGOTADA", cls: "border-red-400 text-red-400" },
  "em-breve": { label: "INSCRIÇÕES EM BREVE", cls: "border-zinc-500 text-zinc-400" },
  encerrada: { label: "ENCERRADA", cls: "border-zinc-600 text-zinc-500" },
  confirmar: { label: "CONFIRA NO SITE", cls: "border-zinc-500 text-zinc-300" },
};

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtKm = (k: number) => `${String(k).replace(".", ",")}K`;

function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap border px-3 py-2 text-[10px] font-bold tracking-[.14em] transition ${
        active ? "border-accent bg-accent text-black" : "border-zinc-700 text-zinc-300 hover:border-zinc-400"
      }`}
    >
      {children}
    </button>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <span className="w-28 shrink-0 font-mono text-[10px] font-bold tracking-[.18em] text-zinc-500">{label}</span>
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">{children}</div>
    </div>
  );
}

function RaceCard({ race }: { race: Race }) {
  const d = parseDate(race.date);
  const status = STATUS[race.status];
  const price =
    race.priceMin === null
      ? "Valor a definir"
      : race.priceMax && race.priceMax !== race.priceMin
        ? `${brl(race.priceMin)} a ${brl(race.priceMax)}`
        : brl(race.priceMin);
  const canRegister = race.url && race.status !== "esgotada" && race.status !== "encerrada";

  return (
    <article className="group flex min-h-[300px] flex-col border-b border-r border-zinc-700 p-6 transition-colors hover:bg-zinc-950 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-6xl leading-none">{String(d.getDate()).padStart(2, "0")}</span>
          <div className="text-[10px] font-bold leading-tight tracking-[.14em]">
            <p className="text-accent">{MONTHS[d.getMonth()]} {d.getFullYear()}</p>
            <p className="text-zinc-500">{WEEK[d.getDay()]}{race.time ? ` · ${race.time}` : ""}</p>
          </div>
        </div>
        <span className={`shrink-0 border px-2 py-1 text-[9px] font-bold tracking-wider ${status.cls}`}>{status.label}</span>
      </div>

      <h3 className="mt-6 text-xl font-bold leading-snug">{race.name}</h3>
      <p className="mt-2 text-[10px] font-bold tracking-[.15em] text-zinc-500">
        {race.place.toUpperCase()} · {race.region.toUpperCase()}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {race.km.length ? (
          race.km.map((k) => (
            <span key={k} className="border border-zinc-600 px-2 py-1 font-mono text-[11px] font-bold">
              {fmtKm(k)}
            </span>
          ))
        ) : (
          <span className="border border-dashed border-zinc-600 px-2 py-1 text-[10px] font-bold text-zinc-400">DISTÂNCIAS A CONFIRMAR</span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
        <div>
          <p className="text-sm font-bold">{price}</p>
          {race.priceNote && <p className="mt-1 text-[10px] text-zinc-500">{race.priceNote}</p>}
        </div>
        <div className="flex items-center gap-3">
          <a href={race.info} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-widest text-zinc-400 underline-offset-4 hover:text-white hover:underline">
            DETALHES
          </a>
          {canRegister ? (
            <a
              href={race.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent px-4 py-3 text-[10px] font-bold tracking-[.14em] text-black transition hover:bg-white"
            >
              INSCREVA-SE ↗
            </a>
          ) : (
            <span className="border border-zinc-700 px-4 py-3 text-[10px] font-bold tracking-[.14em] text-zinc-500">
              {race.status === "esgotada" ? "ESGOTADA" : race.status === "encerrada" ? "ENCERRADA" : "EM BREVE"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function RaceCalendar() {
  const today = useMemo(() => {
    const t = new Date();
    return new Date(t.getFullYear(), t.getMonth(), t.getDate());
  }, []);

  const upcoming = useMemo(
    () => races.filter((r) => parseDate(r.date) >= today).sort((a, b) => a.date.localeCompare(b.date)),
    [today],
  );

  const monthOptions = useMemo(() => {
    const keys = Array.from(new Set(upcoming.map((r) => r.date.slice(0, 7))));
    return keys.map((k) => {
      const [y, m] = k.split("-").map(Number);
      return { id: k, label: `${MONTHS[m - 1]} ${String(y).slice(2)}` };
    });
  }, [upcoming]);

  const [month, setMonth] = useState("all");
  const [km, setKm] = useState("all");
  const [price, setPrice] = useState("all");

  const filtered = upcoming.filter((r) => {
    if (month !== "all" && !r.date.startsWith(month)) return false;
    const kmTest = KM_FILTERS.find((f) => f.id === km)!;
    if (km !== "all" && !r.km.some((k) => kmTest.test(k))) return false;
    const priceTest = PRICE_FILTERS.find((f) => f.id === price)!;
    if (!priceTest.test(r)) return false;
    return true;
  });

  const hasFilter = month !== "all" || km !== "all" || price !== "all";

  const PER_PAGE = 9;
  const [page, setPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * PER_PAGE, current * PER_PAGE + PER_PAGE);

  useEffect(() => setPage(0), [month, km, price]);

  const go = (next: number) => {
    setPage(next);
    const top = gridRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) window.scrollBy({ top: top - 120, behavior: "smooth" });
  };

  return (
    <>
      <div className="mb-10 space-y-4 border-y border-zinc-800 py-6">
        <FilterRow label="MÊS">
          <Chip active={month === "all"} onClick={() => setMonth("all")}>Todos</Chip>
          {monthOptions.map((m) => (
            <Chip key={m.id} active={month === m.id} onClick={() => setMonth(m.id)}>{m.label}</Chip>
          ))}
        </FilterRow>
        <FilterRow label="DISTÂNCIA">
          {KM_FILTERS.map((f) => (
            <Chip key={f.id} active={km === f.id} onClick={() => setKm(f.id)}>{f.label}</Chip>
          ))}
        </FilterRow>
        <FilterRow label="VALOR">
          {PRICE_FILTERS.map((f) => (
            <Chip key={f.id} active={price === f.id} onClick={() => setPrice(f.id)}>{f.label}</Chip>
          ))}
        </FilterRow>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[10px] font-bold tracking-[.14em] text-zinc-500">
          <span>
            <span className="text-white">{filtered.length}</span> {filtered.length === 1 ? "PROVA" : "PROVAS"} EM SÃO PAULO
          </span>
          {hasFilter && (
            <button onClick={() => { setMonth("all"); setKm("all"); setPrice("all"); }} className="text-accent hover:text-white">
              LIMPAR FILTROS ✕
            </button>
          )}
        </div>
      </div>

      {filtered.length ? (
        <>
          <div ref={gridRef} className="grid scroll-mt-28 border-l border-t border-zinc-700 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((r) => (
              <RaceCard key={r.date + r.name} race={r} />
            ))}
          </div>
          {pages > 1 && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <button
                onClick={() => go(current - 1)}
                disabled={current === 0}
                aria-label="Provas anteriores"
                className="grid h-14 w-14 place-items-center rounded-full border border-zinc-600 text-xl transition hover:border-accent hover:bg-accent hover:text-black disabled:pointer-events-none disabled:opacity-25"
              >
                ←
              </button>
              <div className="flex items-center gap-3">
                {Array.from({ length: pages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    aria-label={`Página ${i + 1}`}
                    aria-current={i === current}
                    className={`h-2 rounded-full transition-all ${i === current ? "w-8 bg-accent" : "w-2 bg-zinc-600 hover:bg-zinc-400"}`}
                  />
                ))}
                <span className="ml-2 font-mono text-[11px] font-bold tracking-widest text-zinc-400">
                  {current * PER_PAGE + 1} A {Math.min(filtered.length, (current + 1) * PER_PAGE)} DE {filtered.length}
                </span>
              </div>
              <button
                onClick={() => go(current + 1)}
                disabled={current === pages - 1}
                aria-label="Próximas provas"
                className="grid h-14 w-14 place-items-center rounded-full border border-zinc-600 text-xl transition hover:border-accent hover:bg-accent hover:text-black disabled:pointer-events-none disabled:opacity-25"
              >
                →
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="border border-zinc-700 px-6 py-16 text-center">
          <p className="font-display text-4xl">NENHUMA PROVA AQUI.</p>
          <p className="mt-3 text-sm text-zinc-400">Tente outro mês, distância ou faixa de valor.</p>
        </div>
      )}

      <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-zinc-500">
        Valores e situação das inscrições levantados em {racesUpdatedAt} e podem mudar a cada lote. Confirme sempre no site oficial de cada prova antes de se inscrever.
      </p>
    </>
  );
}
