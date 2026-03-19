import type { ReadingMode } from "@data/types";
import type { AudioMetrics } from "@data/calculations/stats/stats.types";

/**
 * Tipos específicos para saída de cálculos e gráficos
 */
export interface ReadingListDisplayItem {
  read: boolean;
  title: string;
  author: string;
  rate: boolean;
  review: boolean;
  progress: number;
  progressCurrent: number;
  progressTotal: number;
  readingMode: ReadingMode;
}

export interface ReadingProgressDonut {
  percentage: number;
  label: string;
  read: number;
  total: number;
  errorCount: number;
  audioMetrics?: AudioMetrics;
}

export interface FormatDistributionItem {
  key: string;
  value: number;
  label: string;
}

export interface ReadVsUnreadItem {
  name: string;
  value: number;
  percentage: number;
  label: string;
}

export interface ActivityLineItem {
  label: string;
  value: number;
  sortKey: number;
}

export interface RatingDistributionItem {
  rating: number;
  label: string;
  count: number;
}

export interface AuthorRankingItem {
  position: number;
  author: string;
  totalBooks: number;
  lastRead: Date;
}

export interface AverageProgressFormatItem {
  format: string;
  average: number;
  label: string;
  fullLabel: string;
}
