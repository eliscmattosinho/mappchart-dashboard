import { createContext } from 'react';

export interface DataContextType {
  file: File | null;
  handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DataContext = createContext<DataContextType | undefined>(undefined);