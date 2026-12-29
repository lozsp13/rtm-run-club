import { SHOW_PRODUCTS } from "./ui";

export default function SiteFooter() {
  return (
    <footer className="bg-black px-5 pb-8 pt-16 text-white md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 border-b border-zinc-800 pb-14 md:grid-cols-[1.5fr_1fr]">
          <div>
            <img src="/assets/rtm-logo-light.png" alt="RTM Run Club" className="w-40" />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-500">RUNNING PEOPLE MATCH.<br />SÃO PAULO, BRASIL.</p>
          </div>
          <div className="grid grid-cols-2 gap-6 text-xs font-bold tracking-wider">
            <div className="space-y-3">
              <a className="block hover:text-accent" href="/#treinos">TREINOS</a>
              <a className="block hover:text-accent" href="/#provas">PROVAS</a>
              {SHOW_PRODUCTS && <a className="block hover:text-accent" href="/#produtos">LOJA</a>}
              <a className="block hover:text-accent" href="/desafios">DESAFIOS</a>
              <a className="block hover:text-accent" href="/cadastro">CADASTRO</a>
              <a className="block hover:text-accent" href="/blog">BLOG</a>
            </div>
            <div className="space-y-3">
              <a className="block hover:text-accent" href="/#sobre">SOBRE</a>
              <a className="block hover:text-accent" href="/#join">INSTAGRAM</a>
              <a className="block hover:text-accent" href="https://www.strava.com/clubs/rtmrunclub" target="_blank" rel="noopener noreferrer">STRAVA</a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-[9px] font-bold tracking-widest text-zinc-600">
          <span>© 2026 RTM RUN CLUB</span><span>PRIVACIDADE · TERMOS</span><span>FEITO EM MOVIMENTO</span>
        </div>
      </div>
    </footer>
  );
}
