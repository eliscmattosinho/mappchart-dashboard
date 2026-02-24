import { INITIAL_STEPS } from "./stepConfig";
import type { DataState } from "./data.types";

export const initialDataState: DataState = {
  file: null,
  data: [],
  isLoading: false,
  steps: INITIAL_STEPS,
  pipelineStats: null,
};
