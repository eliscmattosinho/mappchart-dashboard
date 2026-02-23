import { trim } from "@/utils/parsers";
import type { DateMetrics } from "../types";

export const normalizeDate = (rawTimestamp: string): DateMetrics => {
  const cleaned = trim(rawTimestamp);
  const ts = parseInt(cleaned, 10);

  // Fallback "agora" pra timestamp inválido
  const date = isNaN(ts) ? new Date() : new Date(ts);

  const hour = date.getHours();

  return {
    historyDate: date,
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    week: getWeekNumber(date),
    day: date.getDate(),
    hour: hour,
    timeSlot: getTimeSlot(hour),
  };
};

function getTimeSlot(hour: number): string {
  if (hour >= 5 && hour < 12) return "Manhã";
  if (hour >= 12 && hour < 18) return "Tarde";
  if (hour >= 18 && hour < 24) return "Noite";
  return "Madrugada";
}

/**
 * Função auxiliar para calcular o número da semana no ano (ISO 8601)
 */
function getWeekNumber(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}
