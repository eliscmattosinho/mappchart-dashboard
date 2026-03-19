/**
 * Remove espaços das extremidades e substitui múltiplos espaços internos por um único
 */
export const trim = (text: string): string => {
  if (!text) return "";
  return text.replace(/\s+/g, " ").trim();
};

export const toBoolean = (val: string | boolean): boolean => {
  if (typeof val === "boolean") return val;
  return (
    String(val || "")
      .trim()
      .toUpperCase() === "TRUE"
  );
};

/**
 * Converte qualquer entrada (string ou number) em um número válido
 */
export const toSafeNumber = (
  value: string | number | undefined | null,
): number => {
  if (value === undefined || value === null) return 0;

  const cleaned = trim(String(value || "0"));

  // padrão brasileiro/CSV (vírgula) -> para o padrão JS (ponto)
  const normalized = cleaned.replace(",", ".");

  const num = Number(normalized);

  return isNaN(num) ? 0 : num;
};

/**
 * Converte minutos em string legível (ex: 125 -> "2h 5m")
 */
export const formatMinutes = (min: number | string | undefined | null): string => {
  const totalMin = Number(min) || 0;
  
  if (totalMin <= 0) return "0m";

  const h = Math.floor(totalMin / 60);
  const m = Math.round(totalMin % 60);

  if (h > 0) {
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  }
  return `${m}m`;
};