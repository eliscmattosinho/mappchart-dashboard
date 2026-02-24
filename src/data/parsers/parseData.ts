import type { RawRow } from "../types";

/**
 * CSV bruto -> RawRow[]
 * Sanitização de headers e limpeza de aspas
 */
export const parseRawCSV = (csvContent: string): RawRow[] => {
  // Divide em linhas e remove as vazias
  const lines = csvContent.split(/\r?\n/).filter(line => line.trim() !== "");
  
  if (lines.length < 2) return [];

  // Sanitiza os headers (primeira linha)
  // Remove aspas e espaços e coloca em minúsculo
  const headers = lines[0]
    .split(",")
    .map(h => h.replace(/"/g, "").trim().toLowerCase());

  // Processa os dados
  const rows = lines.slice(1).map(line => {
    // Regex para separar por vírgula, mas ignorar vírgulas dentro de aspas
    const values = line.match(/(".*?"|[^",\s][^",]*|(?<=,|^)(?=,|$))/g) || [];
    
    return headers.reduce((obj, header, index) => {
      let val = values[index] || "";
      
      // Sanitização: remove aspas extras que o CSV coloca em volta de textos
      val = val.trim().replace(/^"|"$/g, "");
      
      obj[header as keyof RawRow] = val;
      return obj;
    }, {} as RawRow);
  });

  return rows;
};