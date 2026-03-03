import { 
  getReadingListData, 
  getReadingProgressData,
  getFormatDistribution,
  getReadVsUnreadPieData,
  getActivityHistoryLineData,
  getRatingDistributionData,
  getAuthorRankingData,
  getAverageProgressByFormatData
} from "@data/calculations/graphs/graphs";

import {
  getReviewSummaryBadge,
  getRatingSummaryBadge,
  getMostActiveShelfBadge,
  getReadingRhythmStatus
} from "@data/calculations/badges/badges";

import type { NormalizedEntry } from "@data/types";
import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { DashboardBadges } from "@data/calculations/badges/badges.types";
import type { 
  ReadingListDisplayItem, 
  AuthorRankingItem, 
  AverageProgressFormatItem 
} from "@data/calculations/graphs/graphs.types";

/**
 * Executa o log detalhado de todos os outputs da Pipeline do Dashboard.
 * Utiliza as interfaces de exibição para garantir integridade no console.
 */
export const runDashboardDebug = (entries: NormalizedEntry[], period: TabPeriod) => {
  if (entries.length === 0) {
    console.warn(`[DEBUG] ⚠️ Nenhum dado disponível para processar no período: ${period}`);
    return;
  }

  console.group(`🚀 DASHBOARD DEBUG - Período: ${period.toUpperCase()}`);
  console.log(`Data do Debug: ${new Date().toLocaleString()}`);
  console.log(`Total de registros brutos: ${entries.length}`);

  // 1. BADGES (KPIs de Destaque)
  // Tipado com a interface DashboardBadges para garantir consistência com o PDF
  console.group("📌 SECTION: BADGES & STATUS");
  const badges: DashboardBadges = {
    reviewsCount: getReviewSummaryBadge(entries),
    ratingsCount: getRatingSummaryBadge(entries),
    mostActiveShelf: getMostActiveShelfBadge(entries),
    readingRhythm: getReadingRhythmStatus(entries, period)
  };
  
  // Exibição amigável para o log
  console.table({
    "4.4 Resenhas Qtd.": badges.reviewsCount,
    "4.5 Avaliações Qtd.": badges.ratingsCount,
    "4.7 Estante Ativa": badges.mostActiveShelf,
    "4.8 Ritmo Leitura": badges.readingRhythm
  });
  console.groupEnd();

  // 2. LISTAS E RANKINGS
  console.group("🏆 SECTION: RANKINGS & LISTS");
  
  const readingList: ReadingListDisplayItem[] = getReadingListData(entries);
  console.log("4.1 Lista de Leituras (Top 6):");
  console.table(readingList);

  const authorRanking: AuthorRankingItem[] = getAuthorRankingData(entries);
  console.log("4.11 Ranking de Autores (Top 3):");
  console.table(authorRanking);
  
  console.groupEnd();

  // 3. GRÁFICOS DE PROPORÇÃO (PIE/DONUT)
  console.group("📊 SECTION: PROPORTION CHARTS");
  
  console.log("4.2 Progresso de Páginas (Donut):", getReadingProgressData(entries));
  
  console.log("4.3 Distribuição por Formato:");
  console.table(getFormatDistribution(entries));

  console.log("4.6 Lidos vs Não Lidos:");
  console.table(getReadVsUnreadPieData(entries));
  
  console.groupEnd();

  // 4. GRÁFICOS DE DESEMPENHO (BAR/LINE)
  console.group("📈 SECTION: PERFORMANCE CHARTS");
  
  console.log("4.9 Histórico de Atividade (Linha):");
  console.table(getActivityHistoryLineData(entries, period));

  console.log("4.10 Avaliações Gerais (Barra):");
  console.table(getRatingDistributionData(entries));

  const avgProgress: AverageProgressFormatItem[] = getAverageProgressByFormatData(entries);
  console.log("4.12 Média de Progresso por Formato (Barra - Comportamento):");
  console.table(avgProgress);
  
  console.groupEnd();

  console.groupEnd();
  console.log("✅ Debug concluído com sucesso.");
};