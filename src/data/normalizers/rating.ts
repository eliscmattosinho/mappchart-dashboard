import { trim } from "@/utils/parseUtils";
import type { RatingMetrics } from "../types";

// Mapeamento interno para converter a string bruta
const RATING_MAP: Record<string, { label: string; value: number }> = {
  abandonei: { label: "Abandonei", value: 0 },
  nao_gostei: { label: "Não gostei", value: 1 },
  neutro: { label: "Neutro", value: 2 },
  gostei: { label: "Gostei", value: 3 },
  adorei: { label: "Adorei", value: 4 },
  favoritei: { label: "Favoritei", value: 5 },
};

/**
 * Normaliza a avaliação do livro
 */
export function normalizeRating(rawRating?: string): RatingMetrics | undefined {
  const cleaned = trim(rawRating || "").toLowerCase();

  if (!cleaned || !RATING_MAP[cleaned]) {
    return undefined;
  }

  const { label, value } = RATING_MAP[cleaned];

  return {
    ratingLabel: label,
    ratingValue: value,
    ratingFormatted: `${value} - ${label}`,
  };
}
