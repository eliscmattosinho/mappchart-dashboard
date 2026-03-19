import type { NormalizedEntry } from "@data/types";
import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type {
    ReadingListDisplayItem,
    ReadingProgressDonut,
    FormatDistributionItem,
    ReadVsUnreadItem,
    ActivityLineItem,
    RatingDistributionItem,
    AuthorRankingItem,
    AverageProgressFormatItem,
} from "./graphs.types";

import {
    getReadingListData,
    getReadingProgressData,
    getFormatDistribution,
    getReadVsUnreadPieData,
    getActivityHistoryLineData,
    getRatingDistributionData,
    getAuthorRankingData,
    getAverageProgressByFormatData,
} from "./graphs";

export interface DashboardChartsData {
    readingList: ReadingListDisplayItem[];
    readingProgress: ReadingProgressDonut;
    formatDistribution: FormatDistributionItem[];
    readVsUnread: ReadVsUnreadItem[];
    activityHistory: ActivityLineItem[];
    ratingDistribution: RatingDistributionItem[];
    authorRanking: AuthorRankingItem[];
    averageProgressByFormat: AverageProgressFormatItem[];
}

// @TODO: verificar se faz sentido um reduce
// @TODO fazer teste de estresse

/**
 * Agregador de gráficos e listas
 * -> Consolida todos os cálculos visuais em um único objeto
 * @param {NormalizedEntry[]} entries
 * @param {TabPeriod} period
 * @returns {DashboardChartsData}
 */
export const getDashboardCharts = (
    entries: NormalizedEntry[],
    period: TabPeriod,
): DashboardChartsData => {
    // estrutura inicial segura
    if (entries.length === 0) {
        return {
            readingList: [],
            readingProgress: {
                percentage: 0,
                label: "0%",
                read: 0,
                total: 0,
                errorCount: 0,
                audioMetrics: {
                    totalMinutesRead: 0,
                    totalMinutesRemaining: 0,
                    percentage: 0,
                    formattedTime: "0m",
                    formattedTotalTime: "0m",
                },
            },
            formatDistribution: [],
            readVsUnread: [
                { name: "Lidos", value: 0, percentage: 0, label: "0% Lidos" },
                { name: "Não Lidos", value: 0, percentage: 0, label: "0% Não Lidos" },
            ],
            activityHistory: [],
            ratingDistribution: [],
            authorRanking: [],
            averageProgressByFormat: [],
        };
    }

    return {
        // Lista de leituras recentes
        readingList: getReadingListData(entries),

        // Progresso de páginas
        readingProgress: getReadingProgressData(entries),

        // Distribuição percentual por formato
        formatDistribution: getFormatDistribution(entries),

        // Proporção de livros concluídos
        readVsUnread: getReadVsUnreadPieData(entries),

        // Histórico dinâmico (Dia, Semana ou Mês)
        activityHistory: getActivityHistoryLineData(entries, period),

        // Barras de satisfação (0-5)
        ratingDistribution: getRatingDistributionData(entries),

        // Top 3 autores
        authorRanking: getAuthorRankingData(entries),

        // Média de progresso por tipo de livro
        averageProgressByFormat: getAverageProgressByFormatData(entries),
    };
};
