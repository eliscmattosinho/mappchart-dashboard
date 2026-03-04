import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { NormalizedEntry } from "@data/types";
import type { RhythmTable } from "@data/calculations/badges/badges.types";

/**
 * Quantidade de resenhas [Period]
 * - Conta livros que possuem 'hasReview' como true
 */
export const getReviewSummaryBadge = (entries: NormalizedEntry[]): number => {
    return entries.filter((entry) => entry.hasReview).length;
};

/**
 * Quantidade de avaliações [Period]
 * - Inclui qualquer livro que possua uma nota atribuída
 * - livros abandonados podem ter avaliação (my reader profile ✨)
 *
 * @param {NormalizedEntry[]} entries
 * @returns {number}
 */
export const getRatingSummaryBadge = (entries: NormalizedEntry[]): number => {
    return entries.filter((entry) => {
        // Verifica se o ratingValue é um número válido (0 a 5)
        // Isso inclui todos que tiverem avaliação feita, independente se lidos, abandonados ou "lendo"
        const isRated =
            entry.ratingValue !== undefined &&
            entry.ratingValue !== null &&
            entry.ratingValue >= 0;

        return isRated;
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
