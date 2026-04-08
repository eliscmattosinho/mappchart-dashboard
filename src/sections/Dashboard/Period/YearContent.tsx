import { memo } from "react";
import { useDashboardMetrics } from "@hooks/useDashboardMetrics";
import DashboardLayout from "./DashboardLayout";
import EmptyState from "@components/EmptyState/EmptyState";

function YearContent() {
  const { badges, charts, stats, hasData, setSelectedShelf } =
    useDashboardMetrics("year");

  if (!hasData) {
    return <EmptyState message="Nenhum dado foi encontrado para este ano." />;
  }

  return (
    <DashboardLayout
      badges={badges}
      charts={charts}
      stats={stats}
      onShelfChange={setSelectedShelf}
    />
  );
}

export default memo(YearContent);
