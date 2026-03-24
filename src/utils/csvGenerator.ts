/**
 * Representa a estrutura de um registro de livro
 */
interface BookRecord {
  edicao_id: string;
  isbn: string;
  titulo: string;
  autoria: string;
  lido: boolean;
  lidas: number;
  modo_leitura: number;
  total: number;
  historico_em: number;
  estante: string;
  estante_visibilidade: "publico" | "privado";
  posicao: number;
  avaliacao:
  | "favoritei"
  | "adorei"
  | "gostei"
  | "neutro"
  | "nao_gostei"
  | "abandonei"
  | "";
  resenha: string;
}

const MOCK_CONFIG = {
  TITLES: [
    "O Eco do Silêncio",
    "Fragmentos de Código",
    "A Lógica do Caos",
    "Sombras Digitais",
    "Nexus",
    "O Labirinto de Dados",
    "Protocolo Fantasma",
  ],
  AUTHORS: [
    "Elena Cassani",
    "Marcos V. Lima",
    "Cassandra Clare",
    "B. P. Lovecraft",
    "T. J. Klune",
    "Isaac Asimov",
  ],
  SHELVES: ["💜 TBR", "🤎 [TT] Classics", "👩‍💻 Technical", "🩶 Dropped"],
  RATINGS: [
    "favoritei",
    "adorei",
    "gostei",
    "neutro",
    "nao_gostei",
    "abandonei",
    "",
  ] as const,
  TOTAL_RECORDS: 24,
  WEEKLY_MINIMUM: 4,
} as const;

/**
 * Gera um conjunto de dados fictícios baseados nas regras de negócio.
 */
const generateMockRecords = (): BookRecord[] => {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const twoMonthsAgo = new Date();
  twoMonthsAgo.setMonth(now.getMonth() - 2);

  return Array.from({ length: MOCK_CONFIG.TOTAL_RECORDS }).map((_, i) => {
    const modo = i % 3;
    const isReadInitial = Math.random() > 0.4;

    const avaliacao =
      MOCK_CONFIG.RATINGS[
      Math.floor(Math.random() * MOCK_CONFIG.RATINGS.length)
      ];

    let total: number;
    if (modo === 1) {
      total = 100; // Ebook
    } else if (modo === 2) {
      total = Math.floor(Math.random() * 420) + 180; // Audiobook (Minutos)
    } else {
      total = Math.floor(Math.random() * 380) + 120; // Físico (Páginas)
    }

    // Lógica de consistência: se abandonou ou não terminou, lidas < total
    const lido = isReadInitial && avaliacao !== "abandonei";
    const lidas = lido ? total : Math.floor(Math.random() * total);

    // Lógica de estante: abandonados vão para Dropped obrigatoriamente
    const estante =
      avaliacao === "abandonei"
        ? "🩶 Dropped"
        : MOCK_CONFIG.SHELVES[i % MOCK_CONFIG.SHELVES.length];

    // Data: prioriza semana atual para os primeiros registros
    const timestamp =
      i < MOCK_CONFIG.WEEKLY_MINIMUM
        ? Math.floor(
          startOfWeek.getTime() +
          Math.random() * (now.getTime() - startOfWeek.getTime()),
        )
        : Math.floor(
          twoMonthsAgo.getTime() +
          Math.random() * (now.getTime() - twoMonthsAgo.getTime()),
        );

    return {
      edicao_id: `clj${Math.random().toString(36).substring(2, 12)}`,
      isbn: `${9786550000000 + i}`,
      titulo: MOCK_CONFIG.TITLES[i % MOCK_CONFIG.TITLES.length],
      autoria: MOCK_CONFIG.AUTHORS[i % MOCK_CONFIG.AUTHORS.length],
      lido,
      lidas,
      modo_leitura: modo,
      total,
      historico_em: timestamp,
      estante,
      estante_visibilidade: "publico",
      posicao: i % 5,
      avaliacao,
      resenha:
        avaliacao !== ""
          ? "Leitura gerada automaticamente para teste de interface."
          : "",
    };
  });
};

/**
 * Converte BookRecord para formato CSV.
 */
const formatCSV = (records: BookRecord[]): string => {
  const headers = [
    "edicao_id",
    "isbn",
    "titulo",
    "autoria",
    "lido",
    "lidas",
    "modo_leitura",
    "total",
    "historico_em",
    "estante",
    "estante_visibilidade",
    "posicao",
    "avaliacao",
    "resenha",
  ];

  const rows = records.map((r) =>
    [
      `"${r.edicao_id}"`,
      `"${r.isbn}"`,
      `"${r.titulo}"`,
      `"${r.autoria}"`,
      r.lido,
      r.lidas,
      r.modo_leitura,
      r.total,
      r.historico_em,
      `"${r.estante}"`,
      `"${r.estante_visibilidade}"`,
      r.posicao,
      `"${r.avaliacao}"`,
      `"${r.resenha}"`,
    ].join(","),
  );

  return [headers.join(","), ...rows].join("\n");
};

/**
 * Dispara o download do CSV de demonstração.
 */
export const generateAndDownloadCSV = (): void => {
  try {
    const records = generateMockRecords();
    const csvContent = formatCSV(records);

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `mappchart_${new Date().getTime()}.csv`);

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Erro ao gerar CSV:", error);
  }
};
