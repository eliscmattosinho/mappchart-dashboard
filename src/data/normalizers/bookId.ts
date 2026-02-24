import { trim } from "@/utils/parsers";

/**
 * Normaliza o identificador do livro
 * ISBN-10, ISBN-13 ou ASIN da Amazon
 */
export const normalizeBookId = (rawId: string): string => {
  let cleanId = trim(rawId);

  cleanId = cleanId.replace(/-/g, '');

  if (!cleanId) {
    throw new Error("Missing BookId");
  }

  return cleanId;
};