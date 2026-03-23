import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import { selectEntriesByFormat } from "@data/selectors/byFormat";
import { selectEntriesByShelf } from "@data/selectors/byShelf";
import type { FormatType, NormalizedEntry } from "@data/types";
import type {
    ActivityLineItem,
    AuthorRankingItem,
    AverageProgressFormatItem,
    FormatDistributionItem,
    RatingDistributionItem,
    ReadingListDisplayItem,
    ReadingProgressDonut,
    ReadVsUnreadItem,
} from "./graphs.types";

import { getAudiobookProgressData } from "../stats/stats";

/**
 * Lista de leituras
 * Type: list
 * - Retorna os últimos 6 registros mais recentes (lidos ou em progresso)
 *
 * @param {NormalizedEntry[]} entries
 * @returns {ReadingListDisplayItem[]}
 */
export const getReadingListData = (
    entries: NormalizedEntry[],
): ReadingListDisplayItem[] => {
    return entries
        .filter((entry) => entry.isRead || entry.readPages > 0)
        .sort((a, b) => {
            // conversão para Date antes de extrair o tempo (ms)
            const dateA = new Date(a.historyDate).getTime();
            const dateB = new Date(b.historyDate).getTime();
            return dateB - dateA;
        })
        .slice(0, 6)
        .map((entry) => {
            const modeMap: Record<string, "percentage" | "pages" | "time"> = {
                ebook: "percentage",
                audio: "time",
                physical: "pages",
                unknown: "pages",
            };

            const mode = modeMap[entry.format] || "pages";

            let calculatedProgress = 0;

            if (mode === "percentage") {
                calculatedProgress = entry.readPages;
            } else if (entry.totalPages > 0) {
                calculatedProgress = (entry.readPages / entry.totalPages) * 100;
            }

            const normalizedProgress = Math.min(Math.max(calculatedProgress, 0), 100);

            return {
                read: entry.isRead,
                title: entry.title,
                author: entry.author,
                rate: !!(entry.ratingValue && entry.ratingValue > 0),
                review: entry.hasReview,

                progress: Math.round(normalizedProgress),

                progressCurrent: entry.readPages,
                progressTotal: entry.totalPages,
                readingMode: mode,
            };
        });
};

/**
 * Porcentagem de páginas lidas / total (Físicos e E-books)
 * -> Calcula o volume real de páginas lidas convertendo e-books de % para páginas
 */
export const getReadingProgressData = (
    entries: NormalizedEntry[],
): ReadingProgressDonut => {
    let sumReadsPage = 0;
    let sumTotalPages = 0;
    let inconsistencyCount = 0;

    // Sempre calcula o áudio, independente de ter páginas ou não
    const audioMetrics = getAudiobookProgressData(entries);

    entries.forEach((entry) => {
        // Ignora audiobooks
        if (entry.format === "audio" || String(entry.format) === "2") return;

        let current = Number(entry.readPages) || 0;
        const total = Number(entry.totalPages) || 0;

        // Para ebook, o 'current' é uma porcentagem bruta
        // Ent converte as páginas reais baseadas no total do livro
        if (entry.format === "ebook" && total > 0) {
            current = (current / 100) * total;
        }

        // lido nunca pode ser maior que o total do livro
        if (current > total) {
            inconsistencyCount++;
            current = total;
        }

        sumReadsPage += current;
        sumTotalPages += total;
    });

    // Cálculo da porcentagem de páginas
    const percentage = sumTotalPages > 0 ? (sumReadsPage / sumTotalPages) * 100 : 0;
    const finalPercentage = Math.round(percentage);

    return {
        percentage: finalPercentage,
        label: `${finalPercentage}%`,
        read: Math.round(sumReadsPage),
        total: Math.round(sumTotalPages),
        errorCount: inconsistencyCount,
        audioMetrics,
    };
};

/**
 * Distribuição por formato (%)
 * Type: insight
 * Enum: 0 -> físico, 1 -> ebook, 2 -> audiobook
 *
 * @param {NormalizedEntry[]} entries
 * @returns {FormatDistributionItem[]}
 */
export const getFormatDistribution = (
    entries: NormalizedEntry[],
): FormatDistributionItem[] => {
    // Filtro: apenas o que foi lido ou está sendo lido
    const validEntries = entries.filter(
        (entry) => entry.isRead || (entry.readPages && entry.readPages > 0),
    );

    const distribution = selectEntriesByFormat(validEntries);

    return distribution.map((item) => ({
        key: item.format,
        value: item.percentage,
        label: `${item.format} (${item.count})`,
    }));
};

/**
 * Lidos vs Não Lidos
 * Type: Pie Chart
 *
 * @param {NormalizedEntry[]} entries
 * @returns {ReadVsUnreadItem[]}
 */
export const getReadVsUnreadPieData = (
    entries: NormalizedEntry[],
    selectedShelf?: string | "all",
): ReadVsUnreadItem[] => {
    const filteredEntries = selectEntriesByShelf(entries, selectedShelf);
    const total = filteredEntries.length;

    if (total === 0) {
        return [
            { name: "Lidos", value: 0, percentage: 0, label: "0% Lidos" },
            { name: "Não Lidos", value: 0, percentage: 0, label: "0% Não Lidos" },
        ];
    }

    const readCount = filteredEntries.filter((e) => e.isRead).length;
    const unreadCount = total - readCount;

    const readPercentage = Math.round((readCount / total) * 100);
    const unreadPercentage = 100 - readPercentage;

    return [
        {
            name: "Lidos",
            value: readCount,
            percentage: readPercentage,
            label: `${readPercentage}% Lidos`,
        },
        {
            name: "Não Lidos",
            value: unreadCount,
            percentage: unreadPercentage,
            label: `${unreadPercentage}% Não Lidos`,
        },
    ];
};

/**
 * Registro de atividade [Period]
 * Type: Line Chart
 * - Granularidade dinâmica baseada no período selecionado
 */
export const getActivityHistoryLineData = (
    entries: NormalizedEntry[],
    period: TabPeriod,
): ActivityLineItem[] => {
    const activityMap: Record<string, ActivityLineItem> = {};
    const now = new Date();

    // Definição de eixos
    if (period === "week") {
        const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
        const currentDayOfWeek = now.getDay(); // 0 a 6

        // Apenas até o dia atual da semana
        for (let i = 0; i <= currentDayOfWeek; i++) {
            activityMap[`day-${i}`] = { label: days[i], value: 0, sortKey: i };
        }
    } else if (period === "year") {
        const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        const currentMonth = now.getMonth() + 1; // 1 a 12

        // Apenas até o mês atual
        for (let i = 1; i <= currentMonth; i++) {
            activityMap[`month-${i}`] = {
                label: months[i - 1],
                value: 0,
                sortKey: i,
            };
        }
    }

    // Processamento de entradas
    entries.forEach((entry) => {
        let key = "";
        if (period === "week") key = `day-${entry.day}`;
        else if (period === "month") key = `week-${entry.week}`;
        else if (period === "year") key = `month-${entry.month}`;

        if (activityMap[key]) {
            activityMap[key].value += entry.readPages || 0;
        } else if (period === "month") {
            activityMap[key] = {
                label: `Sem. ${entry.week}`,
                value: entry.readPages || 0,
                sortKey: entry.week,
            };
        }
    });

    return Object.values(activityMap).sort((a, b) => a.sortKey - b.sortKey);
};

/**
 * Distribuição de avaliações gerais
 * Type: Bar Chart
 * - Agrupa a contagem por valor de avaliação (0 a 5)
 *
 * @param {NormalizedEntry[]} entries
 * @returns {RatingDistributionItem[]}
 */
export const getRatingDistributionData = (
    entries: NormalizedEntry[],
): RatingDistributionItem[] => {
    // Filtro de Relevância:
    // - Tem páginas lidas OU
    // - Foi marcado como lido OU
    // - Tem uma nota atribuída (incluindo 0 - Abandonei)
    const validEntries = entries.filter(
        (entry) =>
            entry.isRead ||
            (entry.readPages && entry.readPages > 0) ||
            (entry.ratingValue !== undefined && entry.ratingValue !== null),
    );

    const distribution: Record<number, RatingDistributionItem> = {
        0: { rating: 0, label: "Abandonei", count: 0 },
        1: { rating: 1, label: "Não gostei", count: 0 },
        2: { rating: 2, label: "Neutro", count: 0 },
        3: { rating: 3, label: "Gostei", count: 0 },
        4: { rating: 4, label: "Adorei", count: 0 },
        5: { rating: 5, label: "Favoritei", count: 0 },
    };

    validEntries.forEach((entry) => {
        const val = entry.ratingValue;

        // Se val for 0, o JavaScript entende como 'falsy',
        // por isso checamos explicitamente se não é undefined
        if (val !== undefined && val !== null && distribution[val] !== undefined) {
            distribution[val].count++;
        }
    });

    return Object.values(distribution);
};

/**
 * Ranking de autores
 * - Filtra autores com livros lidos ou em progresso no período
 *
 * @param {NormalizedEntry[]} entries
 * @returns {AuthorRankingItem[]}
 */
export const getAuthorRankingData = (
    entries: NormalizedEntry[],
): AuthorRankingItem[] => {
    // Relevância: spenas o que foi lido ou está sendo lido
    const validEntries = entries.filter(
        (entry) => entry.isRead || (entry.readPages && entry.readPages > 0),
    );

    if (validEntries.length === 0) return [];

    const authorMap: Record<
        string,
        { author: string; count: number; lastDate: Date }
    > = {};

    validEntries.forEach((entry) => {
        const name = entry.author || "Autor Desconhecido";

        if (!authorMap[name]) {
            authorMap[name] = {
                author: name,
                count: 0,
                lastDate: new Date(entry.historyDate),
            };
        }

        authorMap[name].count += 1;

        const entryDate = new Date(entry.historyDate);
        if (entryDate > authorMap[name].lastDate) {
            authorMap[name].lastDate = entryDate;
        }
    });

    return Object.values(authorMap)
        .sort(
            (a, b) =>
                b.count - a.count || b.lastDate.getTime() - a.lastDate.getTime(),
        )
        .slice(0, 3)
        .map((item, index) => ({
            position: index + 1,
            author: item.author,
            totalBooks: item.count,
            lastRead: item.lastDate,
        }));
};

/**
 * Progresso médio por formato
 * Type: Bar Chart
 * Formula: Progresso_m = (1/n) * sum(lidas/total) * 100
 *
 * @param {NormalizedEntry[]} entries
 * @returns {AverageProgressFormatItem[]}
 */
export const getAverageProgressByFormatData = (
    entries: NormalizedEntry[],
): AverageProgressFormatItem[] => {
    // Relevância: apenas o que foi lido ou está sendo lido
    const validEntries = entries.filter(
        (entry) => entry.isRead || (entry.readPages && entry.readPages > 0),
    );

    if (!validEntries || validEntries.length === 0) return [];

    const displayKeys: FormatType[] = ["physical", "ebook", "audio"];

    const labelMap: Record<FormatType, string> = {
        physical: "Físico",
        ebook: "E-book",
        audio: "Audiobook",
        unknown: "Outros",
    };

    const stats: Record<FormatType, { total: number; count: number }> = {
        physical: { total: 0, count: 0 },
        ebook: { total: 0, count: 0 },
        audio: { total: 0, count: 0 },
        unknown: { total: 0, count: 0 },
    };

    validEntries.forEach(({ format, readPages, totalPages }) => {
        const key = stats[format] ? format : "unknown";

        let progress = 0;

        if (format === "ebook") {
            progress = Math.min(readPages, 100);
        } else if (totalPages > 0) {
            progress = Math.min((readPages / totalPages) * 100, 100);
        }

        stats[key].total += progress;
        stats[key].count++;
    });

    return displayKeys.map((k) => {
        const { total, count } = stats[k];
        const avg = count > 0 ? Math.round(total / count) : 0;
        const name = labelMap[k];

        return {
            format: name,
            average: avg,
            label: `${avg}%`,
            fullLabel: `${name}: ${avg}% médio`,
        };
    });
};
