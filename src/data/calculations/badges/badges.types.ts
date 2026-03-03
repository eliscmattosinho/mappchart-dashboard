import type { TabPeriod } from "@contexts/Dashboard/TabContext";

export interface DashboardBadges {
  reviewsCount: number;
  ratingsCount: number;
  mostActiveShelf: string;
  readingRhythm: string;
}

export interface RhythmThreshold {
  label: string;
  min: number;
}

export type RhythmTable = Record<TabPeriod, RhythmThreshold[]>;
