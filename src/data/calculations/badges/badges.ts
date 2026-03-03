import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { NormalizedEntry } from "@data/types";
import type { RhythmTable } from "@data/calculations/badges/badges.types";

/**
 * Quantidade de resenhas [Period]
 * - Incluir registros onde 'isRead == true' OU 'readPages > 0'
 * - AND que possuam o campo 'hasReview' como true
 *
 * @param {NormalizedEntry[]} entries
 * @returns {number}
 */
export const getReviewSummaryBadge = (entries: NormalizedEntry[]): number => {
    return entries.filter(
        (entry) => (entry.isRead || entry.readPages > 0) && entry.hasReview,
    ).length;
};

/**
 * Quantidade de avaliações [Period]
 * - Incluir apenas onde 'isRead == true' AND 'readPages > 0'
 * - AND que possuam uma nota atribuída (ratingValue > 0).
 *
 * @param {NormalizedEntry[]} entries
 * @returns {number}
 */
export const getRatingSummaryBadge = (entries: NormalizedEntry[]): number => {
    return entries.filter((entry) => {
        const hasRead = entry.isRead === true;
        const hasProgress = entry.readPages > 0;

        // 0 = Abandonei, 1-5 = Avaliações positivas
        // ratingValue == undefined, não entra no count
        const hasValidRating =
            entry.ratingValue !== undefined && entry.ratingValue > 0;

        return hasRead && hasProgress && hasValidRating;
    }).length;
};

/**
 * Estante mais ativa
 * - A coleção (shelf) com maior número de entradas no período
 *
 * @param {NormalizedEntry[]} entries
 * @returns {string}
 */
export const getMostActiveShelfBadge = (entries: NormalizedEntry[]): string => {
    if (entries.length === 0) return "Nenhuma";

    const shelfCounts = entries.reduce(
        (acc, entry) => {
            const shelf = entry.shelf || "Outros";
            acc[shelf] = (acc[shelf] || 0) + 1;
            return acc;
        },
        {} as Record<string, number>,
    );

    return Object.entries(shelfCounts).reduce((a, b) => (b[1] > a[1] ? b : a))[0];
};

/**
 * Ritmo de leitura
 * - Classificação baseada na tabela de Reading Rhythm
 *
 * @param {NormalizedEntry[]} entries
 * @param {TabPeriod} period
 * @returns {string}
 */
export const getReadingRhythmStatus = (
    entries: NormalizedEntry[],
    period: TabPeriod,
): string => {
    const booksRead = entries.filter((e) => e.isRead).length;

    const rhythmTable: RhythmTable = {
        week: [
            { label: "Exagerado", min: 4 },
            { label: "Intenso", min: 2 },
            { label: "Equilibrado", min: 1.1 },
            { label: "Sóbrio", min: 1 },
            { label: "Moderado", min: 0 },
        ],
        month: [
            { label: "Exagerado", min: 11 },
            { label: "Intenso", min: 7 },
            { label: "Equilibrado", min: 4 },
            { label: "Sóbrio", min: 2 },
            { label: "Moderado", min: 0 },
        ],
        year: [
            { label: "Exagerado", min: 101 },
            { label: "Intenso", min: 51 },
            { label: "Equilibrado", min: 25 },
            { label: "Sóbrio", min: 13 },
            { label: "Moderado", min: 0 },
        ],
    };

    const thresholds = rhythmTable[period];
    const rhythm = thresholds.find((t) => booksRead >= t.min);

    return rhythm ? rhythm.label : "Inativo";
};
