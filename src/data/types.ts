export type FormatType = "physical" | "ebook" | "audio" | "unknown";

// Para cálculo de progresso
export type ReadingMode = "percentage" | "pages" | "time";

// Interfaces auxiliares
export interface DateMetrics {
  historyDate: Date;
  year: number;
  month: number;
  week: number;
  day: number;
  hour: number;
  timeSlot: string;
}

export interface RatingMetrics {
  ratingLabel?: string;
  ratingValue?: number;
  ratingFormatted?: string;
}

export interface ReviewMetrics {
  review?: string;
  hasReview: boolean;
}

// Interfaces de dados

// HAVE
export interface RawRow {
  edicao_id: string;
  isbn: string;
  titulo: string;
  autoria: string;
  lido: string;
  lidas: string;
  modo_leitura: string;
  total: string;
  historico_em: string;
  estante: string;
  estante_visibilidade: string;
  posicao: string;
  avaliacao?: string;
  resenha?: string;
}

// NEED
export interface ValidatedRow extends RawRow {
  readonly _is_validated: true;
  // not null or empty
  edicao_id: string;
  isbn: string;
  titulo: string;
  autoria: string;
  lido: string;
  total: string;
  modo_leitura: string;
  historico_em: string;
}

// WANT
export interface NormalizedEntry {
  id: string;

  bookId: string; //isbn or asin
  title: string;
  author: string;

  isRead: boolean;

  readPages: number;
  totalPages: number;

  // Date and hours
  historyDate: Date;
  // Decompose
  year: number;
  month: number;
  week: number;
  day: number;
  hour: number;
  timeSlot: string;

  format: FormatType;
  readingMode?: ReadingMode;

  shelf: string;
  position: number;

  rating?: string;
  // Decompose
  ratingLabel?: string;
  ratingValue?: number;
  ratingFormatted?: string;

  review?: string;
  hasReview: boolean;
}

// Resultado final do processamento para controle de qualidade
export interface PipelineResult {
  entries: NormalizedEntry[];
  errors: Array<{ line: number; message: string }>;
  duplicatesRemoved: number;
  totalProcessed: number;
}
