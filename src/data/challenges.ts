// Desafios do clube. Para atualizar o ranking, preencha "participants":
// cada pessoa tem o nome, o link do Strava (opcional) e os minutos por dia,
// com a data no formato "AAAA-MM-DD". Exemplo:
// { name: "Leandro", strava: "https://www.strava.com/athletes/123", minutes: { "2026-12-17": 45, "2026-12-18": 32 } }
// Um dia vale quando tem pelo menos "minMinutes" minutos, somando todas as atividades do dia.
// Calorias também são a soma do dia.
// "calories" é opcional: calorias por dia, só quando aparecem no Strava.
// O ranking é atualizado a cada 6 horas.

export type Participant = {
  name: string;
  strava?: string;
  minutes: Record<string, number>;
  calories?: Record<string, number>; // calorias por dia, quando o Strava mostra
};

export type Challenge = {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  start: string; // AAAA-MM-DD
  end: string; // AAAA-MM-DD
  goalDays: number;
  minMinutes: number;
  activities: string;
  outro: string;
  cover: string;
  updatedAt: string | null; // ex.: "18/12/2026 às 00h00"
  participants: Participant[];
};

export const STRAVA_CLUB_URL = "https://www.strava.com/clubs/rtmrunclub";

// Inscrição (Google Forms da conta do clube)
export const SIGNUP_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSfstHApHZQvtdg91Y6PtJcfWvVzqikUCmlu-0-wTP8oGsmLGw/formResponse",
  view: "https://docs.google.com/forms/d/e/1FAIpQLSfstHApHZQvtdg91Y6PtJcfWvVzqikUCmlu-0-wTP8oGsmLGw/viewform",
  name: "entry.1244672990",
  strava: "entry.4630026",
};

export const challenges: Challenge[] = [
  {
    slug: "guarda-o-balde",
    title: "Guarda o Balde",
    tagline: "5 dias ativos antes da ceia",
    intro: "O fim de ano chegou, e todo mundo sabe que o balde vai ser chutado. Então bora guardar ele antes.",
    start: "2026-12-17",
    end: "2026-12-24",
    goalDays: 5,
    minMinutes: 40,
    activities: "Vale corrida, caminhada, bike, academia, natação, o que te fizer se movimentar.",
    outro: "Depois disso a ceia está liberada, e o balde pode ser chutado sem culpa.",
    cover: "/assets/rpm-run-hero.jpg",
    updatedAt: "25/12/2026 às 10h00 (resultado final)",
    participants: [
      { name: "Amanda Araújo", minutes: { "2026-12-20": 71, "2026-12-21": 27, "2026-12-24": 40 } },
      { name: "Andrea Greco", minutes: { "2026-12-17": 53, "2026-12-18": 47, "2026-12-19": 51, "2026-12-20": 66, "2026-12-21": 51, "2026-12-22": 46, "2026-12-23": 43, "2026-12-24": 59 } },
      { name: "Lucas Correia Oliveira", minutes: { "2026-12-17": 52, "2026-12-18": 3, "2026-12-19": 44, "2026-12-20": 36, "2026-12-21": 47, "2026-12-22": 41 }, calories: { "2026-12-17": 390, "2026-12-18": 18, "2026-12-19": 292, "2026-12-21": 278, "2026-12-22": 284 } },
      { name: "Valmira Amanajas pinheiro", minutes: {} },
      { name: "TATHIANA SANTOS JANUARIO", minutes: { "2026-12-17": 44, "2026-12-19": 67 } },
      { name: "FERNANDA RIBEIRO LOBAO FACHAS", minutes: { "2026-12-19": 71 } },
      { name: "Margareth Janduci", minutes: { "2026-12-17": 48, "2026-12-18": 43, "2026-12-20": 37, "2026-12-21": 44, "2026-12-22": 38, "2026-12-23": 50 } },
      { name: "Cláudia Patty", minutes: { "2026-12-17": 52, "2026-12-18": 53, "2026-12-23": 71 }, calories: { "2026-12-17": 299 } },
      { name: "Amanda Godoy", minutes: { "2026-12-17": 51, "2026-12-18": 61, "2026-12-19": 56, "2026-12-20": 55, "2026-12-21": 56, "2026-12-22": 65, "2026-12-23": 55, "2026-12-24": 55 } },
      { name: "Adriana", minutes: { "2026-12-18": 16, "2026-12-19": 65, "2026-12-20": 81, "2026-12-21": 44, "2026-12-22": 71, "2026-12-23": 67, "2026-12-24": 40 }, calories: { "2026-12-20": 272, "2026-12-21": 270, "2026-12-22": 189, "2026-12-23": 55, "2026-12-24": 92 } },
      { name: "Rafael Silva", minutes: { "2026-12-17": 47, "2026-12-20": 26, "2026-12-21": 51, "2026-12-24": 84 }, calories: { "2026-12-17": 312 } },
    ],
  },
];
