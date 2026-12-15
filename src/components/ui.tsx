export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
      {diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

export function SectionLabel({ number, children, dark = false }: { number: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-8 flex items-center gap-3 font-mono text-[11px] font-bold tracking-[.18em] ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
      <span className={dark ? "text-accent" : "text-black"}>{number}</span>
      <span className={`h-px w-8 ${dark ? "bg-zinc-700" : "bg-zinc-300"}`} />
      {children}
    </div>
  );
}

// Mude para true para voltar a mostrar a seção de produtos (Run Gear).
export const SHOW_PRODUCTS = false;

export const WHATSAPP_URL = "https://chat.whatsapp.com/HBxFuYMHT5Q6We7sylOhgF";
