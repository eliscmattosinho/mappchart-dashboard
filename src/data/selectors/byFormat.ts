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
        physical: 0,
        ebook: 0,
        audio: 0,
        unknown: 0,
    };

    // Conta as ocorrências
    entries.forEach((entry) => {
        const f = (entry.format as FormatType) || "unknown";

        // Verifica se a chave existe no mapa de contagem para evitar erros de runtime
        if (Object.prototype.hasOwnProperty.call(counts, f)) {
            counts[f]++;
        } else {
            counts.unknown++;
        }
    });

    /**
     * Ordem de saída fixa
     * 1. physical (0)
     * 2. ebook (1)
     * 3. audio (2)
     */
    const orderedKeys: FormatType[] = ["physical", "ebook", "audio"];

    return orderedKeys.map((key) => {
        const count = counts[key];
        const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

        return {
            format: key,
            count: count,
            percentage: percentage,
        };
    });
};
