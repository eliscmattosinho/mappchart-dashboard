import type { PipelineResult, NormalizedEntry } from "@data/types";
import type { Step } from "./DataContext";
import type { DataAction } from "./data.types";

export const setFile = (file: File): DataAction => ({
  type: "SET_FILE",
  payload: file,
});

export const startProcessing = (): DataAction => ({
  type: "START_PROCESSING",
});

export const setResult = (result: PipelineResult): DataAction => ({
  type: "SET_RESULT",
  payload: result,
});

export const hydrateData = (
  entries: NormalizedEntry[],
  stats: Omit<PipelineResult, "entries">,
): DataAction => ({
  type: "HYDRATE_DATA",
  payload: { entries, stats },
});

export const setError = (stepId: string): DataAction => ({
  type: "SET_ERROR",
  payload: { stepId },
});

export const updateStepStatus = (
  id: string,
  status: Step["status"],
): DataAction => ({
  type: "UPDATE_STEP_STATUS",
  payload: { id, status },
});
