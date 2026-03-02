import type { NormalizedEntry } from "../types";
import type { FormatType } from "@data/normalizers/format";

export interface FormatCount {
    format: FormatType;
    count: number;
    percentage: number;
}

/**
 * Agrupa as entradas por formato e calcula o percentual
 */
export const selectEntriesByFormat = (
    entries: NormalizedEntry[],
): FormatCount[] => {
    const total = entries.length;

    if (total === 0) return [];

    // Inicializa o acumulador com todos os formatos (mesmo que estejam com 0)
    const counts: Record<FormatType, number> = {
        ebook: 0,
        physical: 0,
        audio: 0,
        unknown: 0,
    };

    // Conta as ocorrências
    entries.forEach((entry) => {
        const f = (entry.format as FormatType) || "unknown";
        counts[f]++;
    });

    // Transforma em array com percentual
    return (Object.keys(counts) as FormatType[])
        .map((key) => ({
            format: key,
            count: counts[key],
            percentage: Math.round((counts[key] / total) * 100),
        }))
        .filter((item) => item.count > 0);
};
