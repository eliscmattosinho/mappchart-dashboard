import { createContext } from "react";
import type { ChangeEvent } from "react";
import type { NormalizedEntry, PipelineResult } from "../data/types";

export type StepStatus = "pending" | "active" | "completed" | "error";

export interface Step {
  id: string;
  label: string;
  status: StepStatus;
}

export interface DataContextType {
  file: File | null;
  data: NormalizedEntry[];
  isLoading: boolean;
  steps: Step[];
  pipelineStats: Omit<PipelineResult, "entries"> | null;
  handleFileUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  updateStepStatus: (id: string, status: StepStatus) => void;
}

export const DataContext = createContext<DataContextType | undefined>(
  undefined,
);
