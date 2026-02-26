import { trim } from "@utils/parseUtils";
import { getWeekNumber, getTimeSlot } from "@utils/dateUtils";
import type { DateMetrics } from "../types";

export const normalizeDate = (rawTimestamp: string): DateMetrics => {
  const cleaned = trim(rawTimestamp);
  const ts = parseInt(cleaned, 10);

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
