import { createContext } from "react";
import type { NormalizedEntry, PipelineResult } from "../data/types";

export interface DataContextType {
  file: File | null;
  data: NormalizedEntry[];
  isLoading: boolean;
  pipelineStats: Omit<PipelineResult, "entries"> | null;
  handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DataContext = createContext<DataContextType | undefined>(
  undefined,
);
