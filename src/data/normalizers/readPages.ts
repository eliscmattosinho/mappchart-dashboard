import { toSafeNumber } from "@/utils/parseUtils";

/**
 * Normaliza o progresso de leitura mantendo a integridade dos dados originais
 */
export const normalizeReadPages = (
    rawCurrent: string | number,
    rawTotal: string | number,
) => {
    const current = toSafeNumber(rawCurrent);
    const total = toSafeNumber(rawTotal);

    return {
        readPages: Math.max(0, current),
        totalPages: Math.max(0, total),
    };
};
