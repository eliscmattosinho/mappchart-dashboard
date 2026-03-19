import { toBoolean, toSafeNumber } from "@/utils/parseUtils";

import { normalizeAuthor } from "./author";
import { normalizeBookId } from "./bookId";
import { normalizeDate } from "./date";
import { normalizeFormat } from "./format";
import { normalizeRating } from "./rating";
import { normalizeReadPages } from "./readPages";
import { normalizeReview } from "./review";
import { normalizeShelf } from "./shelf";
import { normalizeTitle } from "./title";

import type { NormalizedEntry, RawRow } from "../types";

/**
 * TRANSFORMATION LOGIC: Transforma linha bruta (RawRow) em uma entrada pronta para o Dashboard
 */
export const normalizeEntry = (row: RawRow): NormalizedEntry => {
  const dateData = normalizeDate(row.historico_em);
  const ratingData = normalizeRating(row.avaliacao);
  const reviewData = normalizeReview(row.resenha);

  const progressData = normalizeReadPages(row.lidas, row.total);

  return {
    id: row.edicao_id,
    bookId: normalizeBookId(row.isbn),
    title: normalizeTitle(row.titulo),
    author: normalizeAuthor(row.autoria),
    isRead: toBoolean(row.lido),

    ...progressData,

    shelf: normalizeShelf(row.estante),
    position: toSafeNumber(row.posicao),
    format: normalizeFormat(row.modo_leitura),

    // Unificando as métricas de data
    ...dateData,

    // Mapeando rating
    ...ratingData,

    // Unificando as métricas de resenha
    ...reviewData,
  };
};

export * from "./author";
export * from "./bookId";
export * from "./date";
export * from "./format";
export * from "./rating";
export * from "./readPages";
export * from "./review";
export * from "./shelf";
export * from "./title";
