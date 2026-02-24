import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { DataContext } from "./DataContext";
import { runPipeline } from "../data/pipeline/pipeline";
import type { DataContextType } from "./DataContext";
import type { NormalizedEntry, PipelineResult } from "../data/types";

export function DataProvider({ children }: { children: ReactNode }) {
  const [file, setFile] = useState<File | null>(null);

  // Estados para armazenar o resultado do processamento
  const [data, setData] = useState<NormalizedEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pipelineStats, setPipelineStats] = useState<Omit<
    PipelineResult,
    "entries"
  > | null>(null);

  // Observa o arquivo e dispara o pipeline
  useEffect(() => {
    if (!file) return;

    const reader = new FileReader();
    setIsLoading(true);

    reader.onload = (e) => {
      const text = e.target?.result as string;

      try {
        const result = runPipeline(text);

        // Guarda os livros normalizados
        setData(result.entries);

        // Guarda as estatísticas (erros, duplicatas, etc) para usar no dashboard
        setPipelineStats({
          errors: result.errors,
          duplicatesRemoved: result.duplicatesRemoved,
          totalProcessed: result.totalProcessed,
        });

        console.log(`🦖 OK: ${result.entries.length} livros prontos.`);
      } catch (err) {
        console.error("💔 Erro:", err);
        alert("Ocorreu um erro inesperado ao processar o arquivo.");
      } finally {
        setIsLoading(false);
      }
    };

    reader.onerror = () => {
      alert("Erro ao ler o arquivo do disco.");
      setIsLoading(false);
    };

    reader.readAsText(file);
  }, [file]);

  const handleFileUpload: DataContextType["handleFileUpload"] = (event) => {
    const uploadedFile = event.target.files?.[0];

    // PROTEÇÃO
    if (!uploadedFile) return;

    // Validar extensão/tipo (MIME type)
    const isCSV =
      uploadedFile.type === "text/csv" || uploadedFile.name.endsWith(".csv");
    if (!isCSV) {
      alert("Por favor, carregue um arquivo no formato .csv");
      return;
    }

    // Validar tamanho (máx. 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (uploadedFile.size > maxSize) {
      alert("Arquivo muito grande! O limite é de 5MB.");
      return;
    }

    // Se passou nas proteções, salva no estado
    setFile(uploadedFile);
  };

  return (
    <DataContext.Provider
      value={{
        file,
        data,
        isLoading,
        pipelineStats,
        handleFileUpload,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
