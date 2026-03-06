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
}

/**
 * ReadingList props
 */
export interface ReadingListProps {
  items: ReadingListDisplayItem[];
}

/**
 * TotalPages Props
 */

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
 * Props para o componente de UI AuthorsByPeriod
 */
export interface AuthorsByPeriodProps {
  items: AuthorRankingItem[];
}

/**
 * Activity
 */

/**
 * GeneralRate
 */

/**
 * ProgressByFormat
 */
