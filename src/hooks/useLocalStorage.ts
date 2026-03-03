import { useCallback } from "react";

export function useLocalStorage() {
  const setItem = useCallback((key: string, value: unknown) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`[LocalStorage] Erro ao salvar ${key}:`, error);
    }
  }, []);

  const getItem = useCallback((key: string) => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return null;

      return JSON.parse(item, (_key, value) => {
        // Regex para identificar o formato ISO 8601 (JSON.stringify -> é padrão para Dates)
        const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/;

        if (typeof value === "string" && isoDateRegex.test(value)) {
          return new Date(value);
        }
        return value;
      });
    } catch (error) {
      console.error(`[LocalStorage] Erro ao ler ou parsear ${key}:`, error);
      return null;
    }
  }, []);

  const removeItem = useCallback((key: string) => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`[LocalStorage] Erro ao remover ${key}:`, error);
    }
  }, []);

  return { setItem, getItem, removeItem };
}
