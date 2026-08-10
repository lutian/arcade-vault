// ===== lib/data.ts — dados mock do catálogo e do ranking =====
// Portado de references/templates/data.jsx. Textos de UI traduzidos para
// português; ids e chaves de CSS (cover-*) permanecem como identificadores
// internos, sem tradução.

export type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";
export type GameColor = "cyan" | "magenta" | "yellow" | "green";

export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: string;
  color: GameColor;
  best: number;
  plays: string;
}

export const GAMES: Game[] = [
  {
    id: "bloque-buster",
    title: "QUEBRA-BLOCOS",
    short: "Rebata a bola e destrua muros de neon.",
    long: "Pilote uma nave-raquete e rebata um núcleo de plasma para pulverizar muros de blocos cromáticos. Cada nível reorganiza a grade em padrões impossíveis. Até onde vai sua sequência?",
    cat: "ARCADE",
    cover: "cover-bricks",
    color: "cyan",
    best: 28450,
    plays: "12.4K",
  },
  {
    id: "caida",
    title: "QUEDA",
    short: "Encaixe as peças antes que o teto te esmague.",
    long: "Peças geométricas descem da escuridão. Gire-as, encaixe-as e limpe linhas para sobreviver. A velocidade aumenta sem piedade a cada 10 linhas.",
    cat: "PUZZLE",
    cover: "cover-tetro",
    color: "magenta",
    best: 184220,
    plays: "31.8K",
  },
  {
    id: "serpentina",
    title: "COBRINHA",
    short: "Cresça sem morder o próprio rabo.",
    long: "Uma serpente de luz percorre a grade em busca de núcleos magenta. Cada mordida a alonga e a deixa mais veloz. Um movimento em falso e ela se devora.",
    cat: "ARCADE",
    cover: "cover-snake",
    color: "green",
    best: 7820,
    plays: "9.1K",
  },
  {
    id: "gloton",
    title: "COMILÃO",
    short: "Devore pontos e fuja dos fantasmas.",
    long: "Um círculo guloso patrulha um labirinto coletando pontos luminosos. Quatro espectros o perseguem, mas de vez em quando aparece uma pílula que inverte os papéis.",
    cat: "ARCADE",
    cover: "cover-glot",
    color: "yellow",
    best: 96400,
    plays: "27.2K",
  },
  {
    id: "invasores",
    title: "INVASORES",
    short: "Defenda o planeta de fileiras alienígenas.",
    long: "Ondas de pixels hostis descem formação após formação. Mova seu canhão na horizontal e abra fogo com precisão, antes que toquem a superfície.",
    cat: "SHOOTER",
    cover: "cover-invaders",
    color: "green",
    best: 54190,
    plays: "18.0K",
  },
  {
    id: "rocas",
    title: "ROCHAS",
    short: "Pulverize asteroides em gravidade zero.",
    long: "Sua nave triangular flutua no vácuo absoluto. Atire e gire para dividir rochas em fragmentos cada vez menores. Cuidado com os OVNIs no horizonte.",
    cat: "SHOOTER",
    cover: "cover-rocas",
    color: "yellow",
    best: 41200,
    plays: "15.6K",
  },
  {
    id: "ranaria",
    title: "SAPINHO",
    short: "Atravesse a rodovia de pixels.",
    long: "Pule entre pistas de carros em alta velocidade e troncos à deriva no rio. Chegue às vitórias-régias antes que o tempo acabe.",
    cat: "ARCADE",
    cover: "cover-rana",
    color: "green",
    best: 18900,
    plays: "6.4K",
  },
  {
    id: "duelo-pixel",
    title: "DUELO PIXEL",
    short: "Duas raquetes. Uma bola. Reflexos máximos.",
    long: "O duelo mais puro: duas raquetes verticais disputam para rebater uma bola luminosa. Modo solo contra a CPU ou partida local a dois jogadores.",
    cat: "VERSUS",
    cover: "cover-duelo",
    color: "cyan",
    best: 24,
    plays: "4.2K",
  },
];

export const CATS = ["TODOS", "ARCADE", "PUZZLE", "SHOOTER", "VERSUS"] as const;

export type Cat = (typeof CATS)[number];

const PLAYERS = [
  "PX_KAI", "NEONFOX", "Z3R0COOL", "M00NRYU", "VAULT_07", "GLITCHA",
  "ATARI_KID", "CYBER_LU", "MAGENTA88", "SCANLINE", "BIT_LORD", "ARKADYA",
  "DROID_X", "RGB_QUEEN", "PIXEL_DAD", "RETROVIRA", "VECTORX", "JOY_STK",
];

export interface ScoreRow {
  rank: number;
  name: string;
  score: number;
  date: string;
}

export function seededScores(seed: number, count = 12): ScoreRow[] {
  let s = seed;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const used = new Set<string>();
  const rows: Omit<ScoreRow, "rank">[] = [];
  for (let i = 0; i < count; i++) {
    let name: string;
    do {
      name = PLAYERS[Math.floor(rand() * PLAYERS.length)];
    } while (used.has(name) && used.size < PLAYERS.length);
    used.add(name);
    const base = Math.floor(50000 + rand() * 250000);
    const score = base - i * Math.floor(2000 + rand() * 4000);
    const day = String(1 + Math.floor(rand() * 28)).padStart(2, "0");
    const mon = String(1 + Math.floor(rand() * 12)).padStart(2, "0");
    rows.push({ name, score: Math.max(score, 1000), date: `${day}/${mon}/2026` });
  }
  return rows
    .sort((a, b) => b.score - a.score)
    .map((r, i) => ({ ...r, rank: i + 1 }));
}
