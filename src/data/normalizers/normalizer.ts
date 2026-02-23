import { toNumber, toBoolean } from "@/utils/parsers";

import { normalizeAuthor } from "./author";
import { normalizeBookId } from "./bookId";
import { normalizeDate } from "./date";
import { normalizeFormat } from "./format";
import { normalizeRating } from "./rating";
import { normalizeReview } from "./review";
import { normalizeShelf } from "./shelf";
import { normalizeTitle } from "./title";

import type { RawRow, NormalizedEntry } from "../types";

/**
 * TRANSFORMATION LOGIC: Transforma linha bruta (RawRow) em uma entrada pronta para o Dashboard
 */
export const normalizeEntry = (row: RawRow): NormalizedEntry => {
  const ratingData = normalizeRating(row.avaliacao);
  const dateData = normalizeDate(row.historico_em);
  const reviewData = normalizeReview(row.resenha);

  return {
    id: row.edicao_id,
    bookId: normalizeBookId(row.isbn),
    title: normalizeTitle(row.titulo),
    author: normalizeAuthor(row.autoria),
    isRead: toBoolean(row.lido),
    readPages: toNumber(row.lidas),
    totalPages: toNumber(row.total),
    shelf: normalizeShelf(row.estante),
    position: toNumber(row.posicao),
    format: normalizeFormat(row.modo_leitura),
    
    // Unificando as métricas de data
    ...dateData,
    
    // Unificando as métricas de resenha
    ...reviewData,

    // Mapeando rating
    ratingLabel: ratingData?.label,
    ratingValue: ratingData?.value,
  };
};

export * from "./author";
export * from "./bookId";
export * from "./date";
export * from "./format";
export * from "./rating";
export * from "./review";
export * from "./shelf";
export * from "./title";