import { useEffect, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Arrow, SectionLabel, WHATSAPP_URL } from "../components/ui";

// Cadastro de membros: as respostas vão para o Google Forms da conta do clube.
const FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSc_Q8pJcsPtJQY1yrzZFlP5mtoSOnwqT1XGYoz82VhQwuu5kw/formResponse",
  name: "entry.1108757273",
  whatsapp: "entry.1811055529",
  email: "entry.2041021515",
  cpf: "entry.1192221019",
  consent: "entry.1091803069",
  marketing: "entry.1755282297",
};

const digits = (v: string) => v.replace(/\D/g, "");

function maskPhone(v: string) {
  const d = digits(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function maskCpf(v: string) {
  const d = digits(v).slice(0, 11);
  return d
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

function validCpf(v: string) {
  const d = digits(v);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const calc = (len: number) => {
    let s = 0;
    for (let i = 0; i < len; i++) s += Number(d[i]) * (len + 1 - i);
    const r = (s * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10]);
}

export default function SignupPage() {
  const [f, setF] = useState({ name: "", whatsapp: "", email: "", cpf: "" });
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  useEffect(() => {
    document.title = "Cadastro | RTM Run Club";
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (f.name.trim().split(/\s+/).length < 2) e.name = "Coloque nome e sobrenome.";
    if (digits(f.whatsapp).length < 10) e.whatsapp = "Coloque o WhatsApp com DDD.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Confira o e-mail.";
    if (!validCpf(f.cpf)) e.cpf = "CPF inválido. Confira os números.";
    if (!consent) e.consent = "Precisamos da sua autorização para fazer o cadastro.";
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
      const body = new URLSearchParams({
        [FORM.name]: f.name.trim(),
        [FORM.whatsapp]: f.whatsapp,
        [FORM.email]: f.email.trim().toLowerCase(),
        [FORM.cpf]: maskCpf(f.cpf),
        [FORM.consent]: `Sim, em ${now}`,
        [FORM.marketing]: marketing ? `Sim, em ${now}` : "Não",
      });
      await fetch(FORM.action, { method: "POST", mode: "no-cors", body });
      setState("ok");
    } catch {
      setState("error");
    }
  }

  const input = "w-full border border-zinc-700 bg-transparent px-4 py-4 text-white placeholder:text-zinc-600 focus:border-accent focus:outline-none";
  const label = "mb-2 block text-[10px] font-bold tracking-[.18em] text-zinc-400";
  const err = (k: string) => (errors[k] ? <p className="mt-2 text-sm text-red-400">{errors[k]}</p> : null);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#f3f2ed] text-[#0a0a0a]">
      <SiteHeader />
      <section className="px-5 pb-24 pt-[152px] md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionLabel number="RTM">CADASTRO / MEMBROS</SectionLabel>
            <h1 className="mb-8 text-[clamp(4.5rem,11vw,10rem)] leading-[.86]">FAÇA PARTE<br /><span className="text-outline-dark">DO CLUBE.</span></h1>
            <p className="max-w-lg text-lg text-zinc-700">Preencha seus dados para entrar na lista de membros do RTM Run Club. É rápido, e depois é só cair no grupo e aparecer nos encontros.</p>
            <p className="mt-6 max-w-lg text-sm text-zinc-500">Seus dados ficam só com a organização do clube e são usados para o cadastro e para falar com você sobre treinos, provas e eventos do RTM. Newsletter e novidades só se você marcar a opção. Nada é vendido ou compartilhado.</p>
          </div>

          <div className="h-fit bg-black p-8 text-white md:p-12">
            {state === "ok" ? (
              <div>
                <p className="text-6xl leading-[.88] text-accent">CADASTRO<br />FEITO.</p>
                <p className="mt-6 text-zinc-300">Bem-vindo ao RTM, {f.name.trim().split(" ")[0]}! Agora entra na nossa comunidade no WhatsApp para saber dos próximos encontros.</p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-3 bg-accent px-6 py-4 text-xs font-bold tracking-[.16em] text-black transition hover:bg-white">
                  ENTRAR NA COMUNIDADE <Arrow diagonal />
                </a>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <label className="block">
                  <span className={label}>NOME COMPLETO</span>
                  <input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" placeholder="Seu nome e sobrenome" />
                  {err("name")}
                </label>
                <label className="block">
                  <span className={label}>WHATSAPP</span>
                  <input className={input} value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: maskPhone(e.target.value) })} inputMode="tel" autoComplete="tel" placeholder="(11) 90000-0000" />
                  {err("whatsapp")}
                </label>
                <label className="block">
                  <span className={label}>E-MAIL</span>
                  <input className={input} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} inputMode="email" autoComplete="email" placeholder="voce@email.com" />
                  {err("email")}
                </label>
                <label className="block">
                  <span className={label}>CPF</span>
                  <input className={input} value={f.cpf} onChange={(e) => setF({ ...f, cpf: maskCpf(e.target.value) })} inputMode="numeric" placeholder="000.000.000-00" />
                  {err("cpf")}
                </label>
                <label className="flex cursor-pointer gap-3 text-sm text-zinc-300">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#b89cff]" />
                  <span>Autorizo o RTM Run Club a guardar meus dados para o cadastro de membros e a falar comigo sobre as atividades do clube.</span>
                </label>
                {err("consent")}
                <label className="flex cursor-pointer gap-3 text-sm text-zinc-300">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#b89cff]" />
                  <span>Quero receber a newsletter do RTM e novidades sobre provas, descontos, parceiros e ações do clube por e-mail e WhatsApp. <span className="text-zinc-500">(Opcional. Dá para cancelar quando quiser.)</span></span>
                </label>
                {state === "error" && <p className="text-sm text-red-400">Não deu certo agora. Tente de novo em alguns segundos.</p>}
                <button disabled={state === "sending"} className="flex w-full items-center justify-center gap-3 bg-accent px-6 py-4 text-xs font-bold tracking-[.16em] text-black transition hover:bg-white disabled:opacity-60">
                  {state === "sending" ? "ENVIANDO..." : "QUERO ME CADASTRAR"} <Arrow />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
