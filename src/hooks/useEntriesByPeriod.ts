import { useMemo } from "react";
import { useData } from "@hooks/useData";
import { useActiveTab } from "@contexts/Dashboard/TabContext";
import { filterEntriesByPeriod } from "@utils/filterEntriesByPeriod";

export function useEntriesByPeriod() {
  const { data, isLoading } = useData();
  const { activeTab } = useActiveTab();

  const filteredEntries = useMemo(() => {
    if (!data || data.length === 0) return [];

    // const result = filterEntriesByPeriod(data, activeTab);

    // LOG DE DEPURAÇÃO
    // console.group(`📊 Filtro Aplicado: ${activeTab}`);
    // console.log("Total original:", data.length);
    // console.log("Total filtrado:", result.length);
    // console.table(result.slice(0, 6));
    // console.groupEnd();

    return filterEntriesByPeriod(data, activeTab);
  }, [data, activeTab]);

  return {
    entries: filteredEntries,
    activeTab,
    isLoading,
  };
}
