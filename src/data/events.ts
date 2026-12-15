// Treinos e provas do clube. Para atualizar o site, basta editar as listas abaixo.

export type Training = { day: string; week: string; title: string; detail: string; place: string; time: string }

// status: "aberta" | "esgotada" | "em-breve" (inscrições ainda não abertas) | "encerrada" | "confirmar"
export type RaceStatus = "aberta" | "esgotada" | "em-breve" | "encerrada" | "confirmar"

export type Race = {
  date: string // AAAA-MM-DD
  time?: string
  name: string
  place: string
  region: string
  km: number[] // distâncias de corrida, vazio = a confirmar
  priceMin: number | null // R$, menor valor encontrado
  priceMax: number | null
  priceNote?: string
  status: RaceStatus
  url?: string // link de inscrição ou site oficial
  info: string // página com detalhes da prova
  partner?: boolean
}

export const racesUpdatedAt = "15/12/2026"

const E = "https://esportividade.com.br/evento/"

export const trainings: Training[] = [
  { day: "06", week: "TER", title: "EASY RUN", detail: "5 KM · PACE LIVRE", place: "PRAÇA DO PÔR DO SOL", time: "19:30" },
  { day: "13", week: "TER", title: "SPEED NIGHT", detail: "TIROS · 8 × 400 M", place: "IBIRAPUERA, PORTÃO 7", time: "19:30" },
  { day: "20", week: "TER", title: "SOCIAL RUN", detail: "6 KM · TODOS OS NÍVEIS", place: "LARGO DA BATATA", time: "19:30" },
  { day: "27", week: "TER", title: "LONG & LOUD", detail: "10 KM · PACE 5:30–6:30", place: "PACAEMBU", time: "07:00" },
]

export const races: Race[] = [
  // DEZEMBRO 2026
  { date: "2026-12-19", time: "06:40", name: "Barbie Run", place: "Campo de Marte", region: "Zona Norte", km: [5, 10], priceMin: 156.8, priceMax: 190.4, status: "esgotada", url: "http://www.yescom.com.br/barbierun/2026/sp/index.html", info: E + "corrida-da-barbie-2026-barbie-run-sao-paulo/" },
  { date: "2026-12-19", time: "07:00", name: "Corrida do Bob Esponja de Natal", place: "Parque Villa-Lobos", region: "Zona Oeste", km: [5], priceMin: 177.49, priceMax: 177.49, status: "aberta", url: "https://www.ticketsports.com.br/e/corrida-do-bob-esponja-or-especial-de-natal-88613", info: E + "corrida-do-bob-esponja-de-natal-2026-sao-paulo/" },
  { date: "2026-12-19", time: "07:00", name: "Cão Silvestre", place: "Parque do Ibirapuera", region: "Zona Sul", km: [1.4], priceMin: 95.25, priceMax: 95.25, priceNote: "Caminhada com pets", status: "encerrada", url: "http://www.saosilvestre.com.br/cao-silvestre/", info: E + "cao-silvestre-2026-parque-do-ibirapuera-sao-paulo/" },
  { date: "2026-12-20", time: "05:30", name: "Track&Field Run Series · 3ª Shopping VillaLobos", place: "Shopping VillaLobos", region: "Zona Oeste", km: [5, 10, 15], priceMin: 189.9, priceMax: 189.9, status: "confirmar", url: "https://www.tfsports.com.br/", info: E + "3a-shopping-villalobos-de-2026-santander-trackfield-run-series/" },
  { date: "2026-12-20", time: "06:40", name: "Corrida 100% Você", place: "Parque do Ibirapuera", region: "Zona Sul", km: [5, 10], priceMin: 211.68, priceMax: 334.88, status: "esgotada", url: "https://cemporcentosports.com/2026-12-20-corrida-100-voce-sao-paulo/", info: E + "corrida-100-voce-2026-corrida-do-bell-marques-sao-paulo/" },
  { date: "2026-12-20", time: "05:30", name: "Giro Velocità 30 Anos", place: "Velocità Anália Franco → Moema", region: "Zona Leste / Sul", km: [7, 12, 22, 38], priceMin: 99.9, priceMax: 99.9, priceNote: "+ taxa", status: "confirmar", url: "https://www.sympla.com.br/evento/giro-velocita-30-anos/3666735", info: E + "giro-velocita-30-anos-2026-sao-paulo/" },
  { date: "2026-12-20", time: "06:20", name: "Circuito das Estações · Verão", place: "Praça Charles Miller", region: "Centro", km: [5, 10], priceMin: 195.89, priceMax: 205.89, status: "confirmar", url: "https://www.runningland.com.br/circuito-das-estacoes-2026-ver-o-s-o-paulo", info: E + "circuito-das-estacoes-2026-etapa-verao-sao-paulo/" },
  { date: "2026-12-20", time: "07:00", name: "Corrida do Naruto", place: "Parque Villa-Lobos", region: "Zona Oeste", km: [5], priceMin: 121.99, priceMax: 171.94, status: "confirmar", url: "https://www.ticketsports.com.br/e/corrida-do-naruto-sao-paulo-88258", info: E + "corrida-do-naruto-2026-parque-villa-lobos-sao-paulo/" },
  { date: "2026-12-20", time: "07:30", name: "Corrida de Natal no Ceret", place: "Ceret", region: "Zona Leste", km: [4, 8], priceMin: 64.9, priceMax: 96.64, status: "confirmar", url: "https://gominhasinscricoes.com.br/evento/corrida-de-natal-2026", info: E + "corrida-de-natal-no-ceret-2026-sao-paulo/" },
  { date: "2026-12-31", time: "08:05", name: "101ª São Silvestre", place: "Avenida Paulista", region: "Centro", km: [15], priceMin: 372.01, priceMax: 1151.69, status: "aberta", url: "http://www.saosilvestre.com.br/", info: E + "101a-corrida-de-sao-silvestre-2026-sao-paulo/" },

  // JANEIRO 2027
  { date: "2027-01-10", time: "05:30", name: "Track&Field Run Series · Vila Nova Conceição / Obelisco", place: "Parque do Ibirapuera", region: "Zona Sul", km: [5, 9, 18], priceMin: 109.8, priceMax: 109.8, status: "aberta", url: "http://www.tfsports.com.br/eventos/d0ac0556-97ed-4f7b-b54e-ab6a08807d49/", info: E + "vila-nova-conceicao-ibirapuera-obelisco-2027-santander-trackfield-run-series/" },
  { date: "2027-01-17", time: "05:45", name: "Track&Field Run Series · 1ª Shopping Vila Olímpia", place: "Shopping Vila Olímpia", region: "Zona Oeste", km: [5, 10, 21], priceMin: 189.9, priceMax: 189.9, status: "aberta", url: "http://www.tfsports.com.br/eventos/61e666ee-1f61-419e-98fe-d7076fc21951/", info: E + "1a-shopping-vila-olimpia-2027-santander-trackfield-run-series/" },
  { date: "2027-01-17", time: "07:00", name: "Storm Run · Summer Edition", place: "Praça Heróis da FEB, Santana", region: "Zona Norte", km: [6, 12], priceMin: 97.9, priceMax: 141.9, status: "aberta", url: "https://www.ticketsports.com.br/e/storm-run-summer-edition-2027-88713", info: E + "storm-run-2026-sao-paulo-santana/" },
  { date: "2027-01-17", time: "07:00", name: "Corrida de Santo Amaro", place: "Mais Shopping", region: "Zona Sul", km: [6], priceMin: 55, priceMax: 55, status: "confirmar", url: "https://www.promotickets.com.br/events/2-corrida-aniversario-de-santo-amaro-sao-paulo-2027-01-17", info: E + "corrida-de-santo-amaro-2027-mais-shopping-sao-paulo/" },
  { date: "2027-01-24", time: "06:00", name: "Circuito do Sol", place: "Parque do Povo", region: "Zona Oeste", km: [5, 10, 15], priceMin: 115.8, priceMax: 115.8, status: "confirmar", url: "https://beta.runningland.com.br/event/circuito-do-sol-2027-sao-paulo-99/register", info: E + "circuito-do-sol-2027-sao-paulo/" },
  { date: "2027-01-24", time: "06:35", name: "20ª Meia Maratona Internacional de São Paulo", place: "Shopping Metrô Itaquera", region: "Zona Leste", km: [5, 10, 21], priceMin: null, priceMax: null, status: "confirmar", url: "https://www.yescom.com.br/", info: E + "meia-maratona-internacional-de-sao-paulo-2027-itaquera/" },
  { date: "2027-01-25", time: "06:50", name: "29º Troféu Cidade de São Paulo Drogasil", place: "Obelisco do Ibirapuera", region: "Zona Sul", km: [6.1, 10], priceMin: 104.5, priceMax: 104.5, priceNote: "Feriado municipal", status: "aberta", url: "https://www.trofeucidadedesaopaulo.com.br/", info: E + "trofeu-cidade-de-sao-paulo-drogasil-2027/" },
  { date: "2027-01-25", name: "Comemora São Paulo", place: "Ceret", region: "Zona Leste", km: [5], priceMin: null, priceMax: null, status: "em-breve", info: E + "comemora-sao-paulo-2027-corrida-no-ceret/" },
  { date: "2027-01-30", name: "Circuito Sesc · Etapa Itaquera", place: "Sesc Itaquera", region: "Zona Leste", km: [5, 8], priceMin: 25, priceMax: 25, priceNote: "Credencial Sesc", status: "em-breve", url: "https://www.sescsp.org.br/", info: E + "etapa-do-sesc-itaquera-circuito-sesc-de-corridas-2027/" },

  // FEVEREIRO 2027
  { date: "2027-02-21", name: "Girl Power Run", place: "Parque do Ibirapuera", region: "Zona Sul", km: [5, 10], priceMin: null, priceMax: null, priceNote: "Corrida feminina", status: "em-breve", info: E + "girl-power-run-2027-sao-paulo-corrida-feminina/" },
  { date: "2027-02-21", time: "06:30", name: "Track&Field Run Series · 1ª Shopping VillaLobos", place: "Shopping VillaLobos", region: "Zona Oeste", km: [], priceMin: null, priceMax: null, status: "confirmar", url: "https://www.tfsports.com.br/", info: E + "1a-shopping-villalobos-de-2027-santander-trackfield-run-series/" },
  { date: "2027-02-28", name: "LIVE! RUN XP · Etapa Fevereiro", place: "Parque do Povo", region: "Zona Oeste", km: [5, 10, 30], priceMin: null, priceMax: null, status: "em-breve", url: "http://www.liverun.com.br/", info: E + "etapa-de-sao-paulo-de-fevereiro-de-2027-live-run-xp-2027/" },

  // MARÇO 2027
  { date: "2027-03-06", time: "18:00", name: "Hoka Sunset Run", place: "Cidade Universitária (USP)", region: "Zona Oeste", km: [5, 10], priceMin: 148.99, priceMax: 148.99, status: "confirmar", url: "https://www.ticketsports.com.br/e/hoka-sunset-run-2027-sao-paulo-89076", info: E + "hoka-sunset-run-2027-sao-paulo/" },
  { date: "2027-03-07", name: "Corrida Mulher-Maravilha", place: "Shopping Metrô Itaquera", region: "Zona Leste", km: [], priceMin: null, priceMax: null, status: "confirmar", info: E + "corrida-mulher-maravilha-2027-7-de-marco-sao-paulo/" },
  { date: "2027-03-07", time: "05:30", name: "Track&Field Run Series · 1ª Shopping Cidade Jardim", place: "Shopping Cidade Jardim", region: "Zona Oeste", km: [], priceMin: null, priceMax: null, status: "confirmar", url: "https://www.tfsports.com.br/", info: E + "1a-shopping-cidade-jardim-de-2027-santander-trackfield-run-series/" },
  { date: "2027-03-07", time: "07:00", name: "Corrida Top Run", place: "Ceret", region: "Zona Leste", km: [4, 8], priceMin: 77.59, priceMax: 110.89, status: "confirmar", url: "https://www.ticketsports.com.br/e/corrida-top-run-89289", info: E + "corrida-top-run-no-ceret-2027-sao-paulo/" },
  { date: "2027-03-13", name: "Corrida Granado Pink", place: "Parque Villa-Lobos", region: "Zona Oeste", km: [5], priceMin: 240.9, priceMax: 240.9, status: "confirmar", url: "https://www.ticketsports.com.br/e/corrida-granado-pink-sao-paulo-2027-88976", info: E + "corrida-granado-pink-sao-paulo-2027-parque-villa-lobos/" },
  { date: "2027-03-14", name: "Athenas Run Faster", place: "Parque do Povo", region: "Zona Oeste", km: [5, 10, 15, 21], priceMin: 192.49, priceMax: 224.59, status: "aberta", url: "https://iguanasports.com.br/products/athenas-run-faster-2027", info: E + "athenas-run-faster-2027-sao-paulo/" },
  { date: "2027-03-14", name: "Circuito das Estações · Outono", place: "Praça Charles Miller", region: "Centro", km: [5, 10, 13], priceMin: null, priceMax: null, status: "em-breve", url: "http://www.circuitodasestacoes.com.br/sao-paulo/outono/", info: E + "circuito-das-estacoes-2027-etapa-outono-sao-paulo/" },
  { date: "2027-03-21", name: "Corre Corinthians", place: "Neo Química Arena", region: "Zona Leste", km: [5, 10], priceMin: null, priceMax: null, status: "em-breve", info: E + "corre-corinthians-2027-itaquera/" },
  { date: "2027-03-21", time: "07:00", name: "Corrida Sírio-Libanês", place: "Parque do Povo", region: "Zona Oeste", km: [5, 10], priceMin: 148.5, priceMax: 148.5, status: "aberta", url: "https://www.sympla.com.br/evento/3-corrida-sirio-libanes/3658318", info: E + "corrida-sirio-libanes-2027-sao-paulo/" },
  { date: "2027-03-21", time: "07:00", name: "Circuito Sesc · Etapa São Bento", place: "Vale do Anhangabaú", region: "Centro", km: [5, 10], priceMin: 25, priceMax: 25, priceNote: "Credencial Sesc", status: "em-breve", url: "https://www.sescsp.org.br/", info: E + "etapa-sesc-sao-bento-circuito-sesc-de-corridas-2027/" },
  { date: "2027-03-28", time: "05:50", name: "Track&Field Run Series · 1ª MorumbiShopping", place: "MorumbiShopping", region: "Zona Sul", km: [5, 10, 21], priceMin: 229.8, priceMax: 229.8, status: "confirmar", url: "http://www.tfsports.com.br/eventos/25336739-180a-478a-941b-454c22d599fa/", info: E + "1a-morumbishopping-de-2027-santander-trackfield-run-series/" },
  { date: "2027-03-28", time: "06:00", name: "New Balance 15K", place: "Praça Charles Miller", region: "Centro", km: [7.5, 15], priceMin: 227.55, priceMax: 227.55, status: "confirmar", url: "https://site.ticketsports.com.br/Inscricao/Categoria.aspx?__idEvento=88774", info: E + "new-balance-15k-2027-sao-paulo/" },
  { date: "2027-03-28", time: "06:30", name: "Corrida e Caminhada pela Inclusão · Instituto Olga Kos", place: "Parque do Ibirapuera", region: "Zona Sul", km: [6.1, 9], priceMin: 57, priceMax: 57, status: "aberta", url: "https://www.ticketsports.com.br/e/corrida-e-caminhada-pela-inclusao-sp-2027-89052", info: E + "corrida-e-caminhada-pela-inclusao-2027-instituto-olga-kos-marco-de-2027/" },
]
