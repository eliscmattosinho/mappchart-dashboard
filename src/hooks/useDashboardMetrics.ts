import { useMemo, useContext, useEffect } from "react";
import { DataContext } from "@contexts/DataContext";
import { TabContext } from "@contexts/Dashboard/TabContext";
import { getDashboardBadges } from "@data/calculations/badges/getDashboardBadges";
import { getDashboardCharts } from "@data/calculations/graphs/getDashboardCharts";
import { getDashboardStats } from "@data/calculations/stats/getDashboardStats";
import { filterEntriesByPeriod } from "@utils/filterEntriesByPeriod";

/**
 * Hook para extração de métricas
 * -> Consome os dados normalizados e o período ativo para gerar badges, gráficos e stats
 */
export const useDashboardMetrics = () => {
  const dataContext = useContext(DataContext);
  const tabContext = useContext(TabContext);

  if (!dataContext || !tabContext) {
    throw new Error(
      "useDashboardMetrics deve ser usado dentro de DataProvider e TabProvider",
    );
  }

  const { data: entries, updateStepStatus } = dataContext;
  const { activeTab: period } = tabContext;

  useEffect(() => {
    if (
      entries &&
      entries.length > 0 &&
      typeof updateStepStatus === "function"
    ) {
      updateStepStatus("metrics", "active");

      // Simula o tempo de geração visual (2.5s)
      const timer = setTimeout(() => {
        updateStepStatus("metrics", "completed");
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [entries, updateStepStatus]);

  // Filtra as entradas baseadas no utilitário de período (week, month, year)
  const filteredEntries = useMemo(() => {
    if (!entries || entries.length === 0) return [];
    return filterEntriesByPeriod(entries, period);
  }, [entries, period]);

  // Calcula os indicadores (Badges)
  const badges = useMemo(
    () => getDashboardBadges(filteredEntries, period),
    [filteredEntries, period],
  );

  // Calcula os dados brutos/cards (Stats)
  const stats = useMemo(
    () => getDashboardStats(filteredEntries),
    [filteredEntries],
  );

  // Calcula os dados dos gráficos e listas (Logic -> Charts UI)
  const charts = useMemo(
    () => getDashboardCharts(filteredEntries, period),
    [filteredEntries, period],
  );

  return {
    period,
    badges,
    stats,
    charts,
    totalEntries: entries?.length || 0,
    totalFiltered: filteredEntries.length,
    hasData: filteredEntries.length > 0,
  };
};
