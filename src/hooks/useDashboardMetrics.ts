import { TabContext, type TabPeriod } from "@contexts/Dashboard/TabContext";
import { DataContext } from "@contexts/DataContext";
import { getDashboardBadges } from "@data/calculations/badges/getDashboardBadges";
import { getDashboardCharts } from "@data/calculations/graphs/getDashboardCharts";
import { getDashboardStats } from "@data/calculations/stats/getDashboardStats";
import { selectUniqueShelves } from "@data/selectors/byShelf";
import { filterEntriesByPeriod } from "@utils/filterEntriesByPeriod";
import { useContext, useEffect, useMemo, useState } from "react";

export const useDashboardMetrics = (targetPeriod: TabPeriod) => {
  const dataContext = useContext(DataContext);
  const tabContext = useContext(TabContext);

  if (!dataContext || !tabContext) {
    throw new Error("useDashboardMetrics deve ser usado dentro de Providers");
  }

  const { data: entries, updateStepStatus } = dataContext;
  const { activeTab } = tabContext;

  const [selectedShelf, setSelectedShelf] = useState<string>("all");
  const [isProcessing, setIsProcessing] = useState(true);

  // Filtro inicial (rápido)
  const filteredEntries = useMemo(() => {
    if (!entries || entries.length === 0) return [];
    return filterEntriesByPeriod(entries, targetPeriod);
  }, [entries, targetPeriod]);

  // Cálculos pesados (Badges, Stats, Charts)
  const shelves = useMemo(
    () => selectUniqueShelves(filteredEntries),
    [filteredEntries],
  );

  const badges = useMemo(() => {
    return getDashboardBadges(filteredEntries, targetPeriod);
  }, [filteredEntries, targetPeriod]);

  const stats = useMemo(() => {
    return getDashboardStats(filteredEntries);
  }, [filteredEntries]);

  const charts = useMemo(() => {
    // maior gargalo. O ECharts gera opções complexas aqui.
    return getDashboardCharts(
      filteredEntries,
      targetPeriod,
      selectedShelf,
      shelves,
    );
  }, [filteredEntries, targetPeriod, selectedShelf, shelves]);

  // Efeito para reportar status sem travar a UI
  useEffect(() => {
    if (activeTab === targetPeriod && entries?.length > 0) {
      // garantir que a transição de aba terminou
      const timer = setTimeout(() => {
        updateStepStatus?.("metrics", "completed");
        setIsProcessing(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [activeTab, targetPeriod, entries, updateStepStatus]);

  return {
    badges,
    stats,
    charts,
    setSelectedShelf,
    isProcessing,
    hasData: filteredEntries.length > 0,
  };
};
