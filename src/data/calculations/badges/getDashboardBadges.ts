import type { NormalizedEntry } from "@data/types";
import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { DashboardBadges } from "@data/calculations/badges/badges.types";

import {
    getReviewSummaryBadge,
    getRatingSummaryBadge,
    getMostActiveShelfBadge,
    getReadingRhythmStatus
} from "./badges";

// @TODO verificar se faz sentido um reduce ou unificar iterações para evitar múltiplas iterações sobre o array de entradas nos componentes

// @TODO fazer teste de estresse

/**
 * Agregador de KPIs (Badges) do dashboard
 * -> Centraliza os cálculos
 * @param {NormalizedEntry[]} entries
 * @param {TabPeriod} period
 * @returns {DashboardBadges}
 */
export const getDashboardBadges = (
    entries: NormalizedEntry[],
    period: TabPeriod
): DashboardBadges => {
    // estado inicial seguro
    if (entries.length === 0) {
        return {
            reviewsCount: 0,
            ratingsCount: 0,
            mostActiveShelf: "Nenhuma",
            readingRhythm: "Inativo"
        };
    }

    return {
        // Quantidade de resenhas
        reviewsCount: getReviewSummaryBadge(entries),

        // Quantidade de avaliações (Rating > 0)
        ratingsCount: getRatingSummaryBadge(entries),

        // Estante com mais registros
        mostActiveShelf: getMostActiveShelfBadge(entries),

        // Ritmo de leitura
        readingRhythm: getReadingRhythmStatus(entries, period)
    };
};