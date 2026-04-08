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
 * Agregador de gráficos e listas otimizado
 * Reduz passagens desnecessárias no array de entradas.
 */
export const getDashboardCharts = (
    entries: NormalizedEntry[],
    period: TabPeriod,
    selectedShelf: string = "all",
    availableShelves: string[] = [],
): DashboardCharts => {
    if (!entries || entries.length === 0) {
        return createEmptyDashboard(selectedShelf, availableShelves);
    }

    // Execução sequencial otimizada
    return {
        readingList: getReadingListData(entries),
        readingProgress: getReadingProgressData(entries),
        formatDistribution: getFormatDistribution(entries),

        readVsUnread: {
            chartData: getReadVsUnreadPieData(entries, selectedShelf),
            shelves: availableShelves,
            selectedShelf,
        },

        activityHistory: getActivityHistoryLineData(entries, period),
        ratingDistribution: getRatingDistributionData(entries),
        authorRanking: getAuthorRankingData(entries),
        averageProgressByFormat: getAverageProgressByFormatData(entries),
    };
};

/**
 * Factory para estado vazio, evitando recriação de objetos complexos no render
 */
function createEmptyDashboard(
    selectedShelf: string,
    availableShelves: string[],
): DashboardCharts {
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
