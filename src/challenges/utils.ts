import type { Challenge, Participant } from "../data/challenges";

const WEEK = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

export function parseISO(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const pad = (n: number) => String(n).padStart(2, "0");
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function challengeDays(c: Challenge) {
  const days: { iso: string; day: string; week: string }[] = [];
  const end = parseISO(c.end);
  for (let d = parseISO(c.start); d <= end; d.setDate(d.getDate() + 1)) {
    days.push({ iso: toISO(d), day: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`, week: WEEK[d.getDay()] });
  }
  return days;
}

export function shortDate(iso: string) {
  const d = parseISO(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
}

export type ChallengeStatus = "em-breve" | "acontecendo" | "encerrado";

export function challengeStatus(c: Challenge, now = new Date()): ChallengeStatus {
  const today = toISO(now);
  if (today < c.start) return "em-breve";
  if (today > c.end) return "encerrado";
  return "acontecendo";
}

export const STATUS_LABEL: Record<ChallengeStatus, string> = {
  "em-breve": "COMEÇA EM BREVE",
  acontecendo: "ACONTECENDO AGORA",
  encerrado: "ENCERRADO",
};

export type RankRow = Participant & { validDays: number; total: number; done: boolean; pos: number };

export function ranking(c: Challenge): RankRow[] {
  const rows = c.participants.map((p) => {
    const values = Object.values(p.minutes);
    const validDays = values.filter((m) => m >= c.minMinutes).length;
    const total = values.reduce((a, b) => a + b, 0);
    return { ...p, validDays, total, done: validDays >= c.goalDays, pos: 0 };
  });
  rows.sort((a, b) => b.validDays - a.validDays || b.total - a.total || a.name.localeCompare(b.name, "pt-BR"));
  rows.forEach((r, i) => {
    const prev = rows[i - 1];
    r.pos = prev && prev.validDays === r.validDays && prev.total === r.total ? prev.pos : i + 1;
  });
  return rows;
}

export const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? pad(m % 60) : ""}` : `${m} min`);
