import { trim } from "@/utils/parseUtils";
import type { ReviewMetrics } from "../types";

/**
 * Normaliza o campo de resenha.
 * Foco inicial é booleano (hasReview),
 */
export const normalizeReview = (rawReview?: string): ReviewMetrics => {
  const cleaned = trim(rawReview || "");

  return {
    review: cleaned.length > 0 ? cleaned : undefined,

    hasReview: cleaned.length > 0
  };
};