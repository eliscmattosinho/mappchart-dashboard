import type { TabPeriod } from "@contexts/Dashboard/TabContext";

/**
 * Lógica de Ritmo
 */
export interface RhythmThreshold {
  label: string;
  min: number;
}

export type RhythmTable = Record<TabPeriod, RhythmThreshold[]>;

/**
 * Estante mais ativa
 */
export type MostActiveShelfData = string;

/**
 * Ritmo de leitura
 */
export type ReadingPaceData = string;

/**
 * Contagens (Avaliações e Resenhas)
 */
export type BadgeCountData = number;

/**
 * DashboardBadges
 * -> Agrupador central que utiliza os tipos definidos acima
 */
export interface DashboardBadges {
  reviewsCount: BadgeCountData;
  ratingsCount: BadgeCountData;
  mostActiveShelf: MostActiveShelfData;
  readingRhythm: ReadingPaceData;
}

export interface MostActiveShelfProps {
  value: MostActiveShelfData;
}

export interface ReadingPaceProps {
  status: ReadingPaceData;
}

export interface RatingsCountProps {
  count: BadgeCountData;
}

export interface ReviewsCountProps {
  count: BadgeCountData;
}