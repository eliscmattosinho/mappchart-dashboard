import type { Step } from "./DataContext";
import type { PipelineStepId } from "../data/pipeline/pipeline";

export const INITIAL_STEPS: Step[] = [
  { id: "upload", label: "Recebendo arquivo CSV", status: "pending" },
  { id: "parsing", label: "Convertendo arquivo", status: "pending" },
  { id: "validation", label: "Validando dados", status: "pending" },
  { id: "normalization", label: "Normalizando campos", status: "pending" },
  { id: "deduplication", label: "Removendo duplicatas", status: "pending" },
  { id: "metrics", label: "Gerando indicadores e gráficos", status: "pending" },
];

export const STEP_DELAYS: Record<PipelineStepId | "metrics", number> = {
  parsing: 800,
  validation: 1000,
  normalization: 1200,
  deduplication: 1000,
  metrics: 800,
};
