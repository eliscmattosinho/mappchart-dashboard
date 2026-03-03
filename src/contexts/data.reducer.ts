import { INITIAL_STEPS } from "./stepConfig";
import type { DataState, DataAction } from "./data.types";

export function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case "SET_FILE":
      return {
        ...state,
        file: action.payload,
      };

    case "START_PROCESSING":
      return {
        ...state,
        isLoading: true,
        steps: INITIAL_STEPS,
        data: [],
        pipelineStats: null,
      };

    case "SET_RESULT":
      return {
        ...state,
        isLoading: false,
        data: action.payload.entries,
        pipelineStats: {
          errors: action.payload.errors,
          totalProcessed: action.payload.totalProcessed,
          duplicatesRemoved: action.payload.duplicatesRemoved,
        },
      };

    // carregar dados salvos do localStorage
    case "HYDRATE_DATA":
      return {
        ...state,
        isLoading: false,
        data: action.payload.entries,
        pipelineStats: action.payload.stats,
        steps: state.steps.map((s) => ({ ...s, status: "completed" })),
      };

    case "SET_ERROR":
      return {
        ...state,
        isLoading: false,
        steps: state.steps.map((s) =>
          s.id === action.payload.stepId ? { ...s, status: "error" } : s,
        ),
      };

    case "UPDATE_STEP_STATUS":
      return {
        ...state,
        steps: state.steps.map((s) =>
          s.id === action.payload.id
            ? { ...s, status: action.payload.status }
            : s,
        ),
      };

    case "RESET_STEPS":
      return {
        ...state,
        steps: INITIAL_STEPS,
      };

    default:
      return state;
  }
}
