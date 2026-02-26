import type { TabPeriod } from "@contexts/Dashboard/TabContext";
import type { NormalizedEntry } from "@/data/types";
import { getWeekNumber } from "./dateUtils";

export function filterEntriesByPeriod(
  entries: NormalizedEntry[],
  period: TabPeriod,
): NormalizedEntry[] {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentWeek = getWeekNumber(now);

  return entries.filter((entry) => {
    if (entry.year !== currentYear) return false;
    if (period === "month" && entry.month !== currentMonth) return false;
    if (period === "week" && entry.week !== currentWeek) return false;

    return true;
  });
}
