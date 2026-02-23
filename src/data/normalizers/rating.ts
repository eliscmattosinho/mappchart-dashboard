import { trim } from "@/utils/parsers";

const RATING_MAP: Record<string, { label: string; value: number }> = {
  abandonei: { label: "Abandonei", value: 1 },
  nao_gostei: { label: "Não gostei", value: 2 },
  gostei: { label: "Gostei", value: 3 },
  adorei: { label: "Adorei", value: 4 },
  favorito: { label: "Favorito", value: 5 },
};

export function normalizeRating(rawRating?: string) {
  const cleaned = trim(rawRating || "").toLowerCase();

  if (!cleaned || !RATING_MAP[cleaned]) {
    return undefined;
  }

  const { label, value } = RATING_MAP[cleaned];

  return {
    label,
    value,
    formatted: `${value} - ${label}`,
  };
}
