import type { NormalizedEntry } from "@data/types";
import type { DashboardStatsData } from "./stats.types";
import { getAudiobookProgressData } from "./stats";

/**
 * Consolida todas as métricas numéricas para os cards do Dashboard
 */
export const getDashboardStats = (
  entries: NormalizedEntry[],
): DashboardStatsData => {
  // Estado inicial para lista vazia
  if (!entries || entries.length === 0) {
    return {
      totalBooks: 0,
      booksRead: 0,
      pagesRead: 0,
      averageRating: 0,
      totalReviews: 0,
      audioStats: {
        totalMinutesRead: 0,
        totalMinutesRemaining: 0,
        percentage: 0,
        formattedTime: "0m",
        formattedTotalTime: "0m",
      },
    };
  }

  // Métricas de Livros e Páginas (Exclui áudio do contador de páginas)
  const booksRead = entries.filter((e) => e.isRead).length;
  
  const pagesRead = entries
    .filter((e) => e.format !== "audio")
    .reduce((acc, curr) => acc + (Number(curr.readPages) || 0), 0);

  // Métrica de Avaliações
  const entriesWithRating = entries.filter((e) => e.ratingValue && e.ratingValue > 0);
  const averageRating = entriesWithRating.length > 0
    ? Number((entriesWithRating.reduce((acc, curr) => acc + (curr.ratingValue || 0), 0) / entriesWithRating.length).toFixed(1))
    : 0;

  const totalReviews = entries.filter((e) => e.hasReview).length;

  return {
    totalBooks: entries.length,
    booksRead,
    pagesRead,
    averageRating,
    totalReviews,
    // Delegando o cálculo complexo de áudio
    audioStats: getAudiobookProgressData(entries),
  };
};