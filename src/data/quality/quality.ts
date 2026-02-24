import type { RawRow, ValidatedRow, NormalizedEntry } from "../types";

/**
 * VALIDAÇÃO: Verifica se os campos obrigatórios existem e não estão vazios
 * Transforma RawRow em ValidatedRow
 */
export const validateRow = (row: RawRow): ValidatedRow | null => {
    const requiredFields: (keyof RawRow)[] = [
        "edicao_id",
        "isbn",
        "titulo",
        "autoria",
        "lido",
        "total",
        "modo_leitura",
        "historico_em",
    ];

    const missingFields = requiredFields.filter((field) => !row[field]?.trim());

    if (missingFields.length > 0) {
        return null;
    }

    return {
        ...row,
        _is_validated: true,
    } as ValidatedRow;
};

/**
 * DEDUPLICAÇÃO: Remove entradas com o mesmo edicao_id
 * Mantém sempre a última ocorrência encontrada
 * P. S. Por enquanto, não faz sentido atenção a lidos mais de uma vez, porque todos os dados são substituídos pelo registro mais atual
 */
export const deduplicateEntries = (
    entries: NormalizedEntry[],
): {
    unique: NormalizedEntry[];
    removedCount: number;
} => {
    const initialCount = entries.length;

    // O Map usa o ID como chave, sobrescrevendo se houver duplicata
    const uniqueMap = new Map<string, NormalizedEntry>();

    entries.forEach((entry) => {
        uniqueMap.set(entry.id, entry);
    });

    const unique = Array.from(uniqueMap.values());

    return {
        unique,
        removedCount: initialCount - unique.length,
    };
};
