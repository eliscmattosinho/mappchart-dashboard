import type { ReadingMode } from "@data/types";
import type { AudioMetrics } from "@data/calculations/stats/stats.types";

/**
 * Itens da lista de leitura na UI
 * -> Representação do estado processado de um livro para exibição rápida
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

/**
 * ReadingList props
 */
export interface ReadingListProps {
  items: ReadingListDisplayItem[];
}

/**
 * ReadingProgressDonut Props
 */
export interface ReadingProgressDonut {
  percentage: number;
  label: string;
  read: number;
  total: number;
  errorCount: number;
  audioMetrics?: AudioMetrics;
}

export interface ReadingProgressProps {
  data: ReadingProgressDonut;
}

/**
 * FormatConsume
 * -> Most consumed format props
 */
export interface FormatDistributionItem {
  key: string;
  value: number;
  label: string;
}

export interface ReadByFormatProps {
  items: FormatDistributionItem[];
}

/**
 * Author ranking
 */
export interface AuthorRankingItem {
  position: number;
  author: string;
  totalBooks: number;
  lastRead: Date;
}

/**
 * AuthorsByPeriod
 */
export interface AuthorsByPeriodProps {
  items: AuthorRankingItem[];
}

/**
 * ActivityHistory
 */
export interface ActivityLineItem {
  label: string;
  value: number;
  sortKey: number;
}

export interface ActivityHistoryProps {
  data: ActivityLineItem[];
}

/**
 * Read vs. Not Read
 */
export interface ReadVsUnreadItem {
  name: string;
  value: number;
  percentage: number;
  label: string;
}

/**
 * Estrutura de dados encapsulada
 */
export interface ReadVsUnreadData {
  chartData: ReadVsUnreadItem[];
  shelves: string[];
  selectedShelf: string;
}

/**
 * Props do Componente ReadingActivity
 */
export interface ReadVsUnreadProps {
  data: ReadVsUnreadData;
  onShelfChange: (shelf: string) => void;
}

/**
 * OverallRatings
 */
export interface OverallRatings {
  rating: number;
  label: string;
  count: number;
}

export interface OverallRatingsProps {
  data: OverallRatings[];
}

/**
 * AverageProgressByFormat
 */
export interface AverageProgressByFormat {
  format: string;
  average: number;
  label: string;
  fullLabel: string;
}

export interface AverageProgByFormatProps {
  data: AverageProgressByFormat[];
}

/**
 * DashboardCharts
 * Agrupador central de todos os dados de gráficos
 */
export interface DashboardCharts {
  readingProgress: ReadingProgressDonut;
  readingList: ReadingListDisplayItem[];
  formatDistribution: FormatDistributionItem[];
  authorRanking: AuthorRankingItem[];
  averageProgressByFormat: AverageProgressByFormat[];
  ratingDistribution: OverallRatings[];
  readVsUnread: ReadVsUnreadData;
  activityHistory: ActivityLineItem[];
}
