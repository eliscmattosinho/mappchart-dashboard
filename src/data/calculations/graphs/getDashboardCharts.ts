import type { DashboardCharts } from "@charts/charts.types";
import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { NormalizedEntry } from "@data/types";

import {
    getActivityHistoryLineData,
    getAuthorRankingData,
    getAverageProgressByFormatData,
    getFormatDistribution,
    getRatingDistributionData,
    getReadingListData,
    getReadingProgressData,
    getReadVsUnreadPieData,
} from "./graphs";

/**
 * Agregador de gráficos e listas
 * -> Consolida todos os cálculos visuais em um único objeto
 */
export const getDashboardCharts = (
    entries: NormalizedEntry[],
    period: TabPeriod,
    selectedShelf: string = "all",
    availableShelves: string[] = [],
): DashboardCharts => {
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
            readVsUnread: {
                chartData: [
                    { name: "Lidos", value: 0, percentage: 0, label: "0% Lidos" },
                    { name: "Não Lidos", value: 0, percentage: 0, label: "0% Não Lidos" },
                ],
                shelves: availableShelves,
                selectedShelf,
            },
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
        readVsUnread: {
            chartData: getReadVsUnreadPieData(entries, selectedShelf),
            shelves: availableShelves,
            selectedShelf,
        },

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
