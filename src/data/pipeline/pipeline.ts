import { parseRawCSV } from "../parsers/parseData";
import { normalizeEntry } from "../normalizers/normalizer";
import { validateRow, deduplicateEntries } from "../quality/quality";
import type { PipelineResult, NormalizedEntry } from "../types";

/**
 * ORQUESTRAÇÃO DO PROCESSO:
 * -> Upload (String)
 * -> Parse/Sanitize
 * -> Validate
 * -> Normalize
 * -> Deduplicate
 */
export const runPipeline = (csvContent: string): PipelineResult => {
  // PARSE + SANITIZAÇÃO ESTRUTURAL
  const rawRows = parseRawCSV(csvContent);

  const validEntries: NormalizedEntry[] = [];
  const errors: PipelineResult["errors"] = [];

  // VALIDAÇÃO E NORMALIZAÇÃO
  rawRows.forEach((row, index) => {
    const lineNumber = index + 1;

    // Valida se tem o NEED
    const validated = validateRow(row);

    if (!validated) {
      errors.push({
        line: lineNumber,
        message: `Campos obrigatórios ausentes em: "${row.titulo || "Livro sem título"}"`,
      });
      return;
    }

    // NORMALIZAÇÃO: Transforma em dado pronto para o gráfico (WANT)
    try {
      const normalized = normalizeEntry(validated);
      validEntries.push(normalized);
    } catch (err) {
      // Tratamento do erro (string)
      const message =
        err instanceof Error
          ? err.message
          : "Erro desconhecido na normalização";

      errors.push({
        line: lineNumber,
        message,
      });
    }
  });

  // DEDUPLICAÇÃO
  const { unique, removedCount } = deduplicateEntries(validEntries);

  // RESULTADO FINAL PARA O CONTEXTO/DASHBOARD
  return {
    entries: unique,
    errors,
    totalProcessed: rawRows.length,
    duplicatesRemoved: removedCount,
  };
};
