// Treinos e provas do clube. Para atualizar o site, basta editar as listas abaixo.

export type Training = { day: string; week: string; title: string; detail: string; place: string; time: string }
export type Race = { date: string; distance: string; name: string; city: string; partner: boolean }

export const trainings: Training[] = [
  { day: "06", week: "TER", title: "EASY RUN", detail: "5 KM · PACE LIVRE", place: "PRAÇA DO PÔR DO SOL", time: "19:30" },
  { day: "13", week: "TER", title: "SPEED NIGHT", detail: "TIROS · 8 × 400 M", place: "IBIRAPUERA — PORTÃO 7", time: "19:30" },
  { day: "20", week: "TER", title: "SOCIAL RUN", detail: "6 KM · TODOS OS NÍVEIS", place: "LARGO DA BATATA", time: "19:30" },
  { day: "27", week: "TER", title: "LONG & LOUD", detail: "10 KM · PACE 5:30–6:30", place: "PACAEMBU", time: "07:00" },
]

export const races: Race[] = [
  { date: "18 MAI", distance: "10K", name: "TRACK&FIELD RUN SERIES", city: "SÃO PAULO, SP", partner: true },
  { date: "15 JUN", distance: "21K", name: "MEIA DE SAMPA", city: "SÃO PAULO, SP", partner: false },
  { date: "27 JUL", distance: "42K", name: "MARATONA DO RIO", city: "RIO DE JANEIRO, RJ", partner: true },
  { date: "24 AGO", distance: "10K", name: "CITY NIGHT RUN", city: "SÃO PAULO, SP", partner: false },
]
