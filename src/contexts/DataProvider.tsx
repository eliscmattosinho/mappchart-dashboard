import { useState } from "react";
import type { ReactNode } from "react";
import { DataContext } from "./DataContext";
import type { DataContextType } from "./DataContext";

export function DataProvider({ children }: { children: ReactNode }) {
  const [file, setFile] = useState<File | null>(null);

  const handleFileUpload: DataContextType["handleFileUpload"] = (event) => {
    const uploadedFile = event.target.files?.[0];

    if (uploadedFile) {
      setFile(uploadedFile);

      alert(`Sucesso! O arquivo "${uploadedFile.name}" foi carregado.`);
    }
  };

  return (
    <DataContext.Provider value={{ file, handleFileUpload }}>
      {children}
    </DataContext.Provider>
  );
}
