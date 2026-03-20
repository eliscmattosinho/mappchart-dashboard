import { TabContext } from "@contexts/Dashboard/TabContext";
import { DataContext } from "@contexts/DataContext";
import { getDashboardBadges } from "@data/calculations/badges/getDashboardBadges";
import { getDashboardCharts } from "@data/calculations/graphs/getDashboardCharts";
import { getDashboardStats } from "@data/calculations/stats/getDashboardStats";
import { selectUniqueShelves } from "@data/selectors/byShelf";
import { filterEntriesByPeriod } from "@utils/filterEntriesByPeriod";
import { useContext, useEffect, useMemo, useState } from "react";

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

  const [selectedShelf, setSelectedShelf] = useState<string>("all");
  const [prevPeriod, setPrevPeriod] = useState(period);

  if (period !== prevPeriod) {
    setPrevPeriod(period);
    setSelectedShelf("all");
  }

  useEffect(() => {
    if (
      entries &&
      entries.length > 0 &&
      typeof updateStepStatus === "function"
    ) {
      updateStepStatus("metrics", "active");

      // Simula o tempo de geração visual (2.5s)
      const timer = setTimeout(
        () => updateStepStatus("metrics", "completed"),
        2500,
      );
      return () => clearTimeout(timer);
    }
  }, [entries, updateStepStatus]);

  // Filtra as entradas baseadas no utilitário de período (week, month, year)
  const filteredEntries = useMemo(() => {
    if (!entries || entries.length === 0) return [];
    return filterEntriesByPeriod(entries, period);
  }, [entries, period]);

  // Calcula os indicadores (Badges)
  const shelves = useMemo(
    () => selectUniqueShelves(filteredEntries),
    [filteredEntries],
  );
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
    () => getDashboardCharts(filteredEntries, period, selectedShelf, shelves),
    [filteredEntries, period, selectedShelf, shelves],
  );

  return {
    badges,
    stats,
    charts,
    setSelectedShelf,
    hasData: filteredEntries.length > 0,
  };
};
