import { parseRawCSV } from "@/data/parseData/parseData";
import { normalizeEntry } from "@data/normalizers/normalizer";
import { validateRow, deduplicateEntries } from "@data/quality/quality";
import type { PipelineResult, NormalizedEntry } from "../types";

export type PipelineStepId =
  | "parsing"
  | "validation"
  | "normalization"
  | "deduplication";

/**
 * Executa o processamento de dados de forma modular
 * @param csvContent Conteúdo bruto do CSV
 * @param onStep Callback opcional para notificar a UI sobre a etapa atual
 */
export const runPipeline = async (
  csvContent: string,
  onStep?: (step: PipelineStepId) => Promise<void>,
): Promise<PipelineResult> => {
  // PARSING
  if (onStep) await onStep("parsing");
  const rawRows = parseRawCSV(csvContent);

  // VALIDAÇÃO
  if (onStep) await onStep("validation");
  const errors: PipelineResult["errors"] = [];
  const validatedRows = rawRows.filter((row, index) => {
    const isValid = validateRow(row);
    if (!isValid) {
      errors.push({
        line: index + 1,
        message: `Campos obrigatórios ausentes em: "${row.titulo || "Sem título"}"`,
      });
    }
    return !!isValid;
  });

  // NORMALIZAÇÃO
  if (onStep) await onStep("normalization");
  const validEntries: NormalizedEntry[] = [];
  validatedRows.forEach((row, index) => {
    try {
      validEntries.push(normalizeEntry(row));
    } catch (err) {
      errors.push({
        line: index + 1,
        message: err instanceof Error ? err.message : "Erro na normalização",
      });
    }
  });

  // DEDUPLICAÇÃO
  if (onStep) await onStep("deduplication");
  const { unique, removedCount } = deduplicateEntries(validEntries);

  return {
    entries: unique,
    errors,
    totalProcessed: rawRows.length,
    duplicatesRemoved: removedCount,
  };
};
