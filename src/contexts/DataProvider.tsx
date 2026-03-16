import { useReducer, useEffect, useCallback, type ReactNode } from "react";
import { DataContext, type Step } from "./DataContext";
import { validateCSVFile, readFileAsText } from "@utils/fileUtils";
import { useDataPipeline } from "@hooks/useDataPipeline";
import { useLocalStorage } from "@hooks/useLocalStorage";

import { dataReducer } from "./data.reducer";
import { initialDataState } from "./data.initialState";
import {
  setFile,
  startProcessing,
  setResult,
  setError,
  hydrateData,
  updateStepStatus as updateStepStatusAction,
} from "./data.actions";

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, initialDataState);
  const { setItem, getItem } = useLocalStorage();

  // Memoiza a função de atualização para não causar re-renderizações infinitas na pipeline
  const updateStepStatus = useCallback((id: string, status: Step["status"]) => {
    dispatch(updateStepStatusAction(id, status));
  }, []);

  const { execute } = useDataPipeline({ updateStepStatus });

  // Hidrata o estado com dados do LocalStorage ao iniciar
  useEffect(() => {
    const savedData = getItem("mappchart_data");
    const savedStats = getItem("mappchart_stats");

    if (savedData && savedStats) {
      dispatch(hydrateData(savedData, savedStats));
    }
  }, [getItem]);

  // Persiste os dados sempre que houver mudança no resultado do processamento
  useEffect(() => {
    if (state.data && state.data.length > 0) {
      setItem("mappchart_data", state.data);
      setItem("mappchart_stats", state.pipelineStats);
    }
  }, [state.data, state.pipelineStats, setItem]);

  // Efeito principal de processamento do arquivo
  useEffect(() => {
    if (!state.file) return;

    const file = state.file;

    const process = async () => {
      dispatch(startProcessing());

      try {
        const text = await readFileAsText(file);
        const result = await execute(text);

        dispatch(setResult(result));
      } catch (err) {
        console.error("Erro no processamento:", err);
        dispatch(setError("parsing"));
      }
    };

    process();
  }, [state.file, execute]);

  /**
   * Valida se é um CSV antes de iniciar o fluxo
   */
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0];
    if (!uploadedFile) return;

    const error = validateCSVFile(uploadedFile);
    if (error) {
      alert(error);
      return;
    }

    dispatch(setFile(uploadedFile));
  };

  return (
    <DataContext.Provider
      value={{
        file: state.file,
        data: state.data,
        isLoading: state.isLoading,
        steps: state.steps,
        pipelineStats: state.pipelineStats,
        handleFileUpload,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
