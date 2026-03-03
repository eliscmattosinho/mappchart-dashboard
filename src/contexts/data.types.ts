import type { Step } from "./DataContext";
import type { NormalizedEntry, PipelineResult } from "@data/types";

export type DataState = {
  file: File | null;
  data: NormalizedEntry[];
  isLoading: boolean;
  steps: Step[];
  pipelineStats: Omit<PipelineResult, "entries"> | null;
};

export type DataAction =
  | { type: "SET_FILE"; payload: File }
  | { type: "START_PROCESSING" }
  | { type: "SET_RESULT"; payload: PipelineResult }
  | {
    type: "HYDRATE_DATA";
    payload: {
      entries: NormalizedEntry[];
      stats: Omit<PipelineResult, "entries">;
    };
  }
  | { type: "SET_ERROR"; payload: { stepId: string } }
  | {
    type: "UPDATE_STEP_STATUS";
    payload: { id: string; status: Step["status"] };
  }
  | { type: "RESET_STEPS" };
