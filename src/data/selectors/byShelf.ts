import type { NormalizedEntry } from "../types";

/**
 * Filtra as entradas por estante.
 * Se shelf for "all" ou undefined, retorna tudo
 */
export const selectEntriesByShelf = (
  entries: NormalizedEntry[],
  selectedShelf?: string | "all",
): NormalizedEntry[] => {
  if (!selectedShelf || selectedShelf === "all") {
    return entries;
  }

  return entries.filter((entry) => entry.shelf === selectedShelf);
};

/**
 * Helper para pega a lista de todas as estantes únicas (para o seu Dropdown/Select)
 */
export const selectUniqueShelves = (entries: NormalizedEntry[]): string[] => {
  const shelves = entries.map((e) => e.shelf).filter(Boolean);
  return ["all", ...new Set(shelves)];
};
