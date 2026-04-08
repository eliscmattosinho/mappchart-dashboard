import { memo } from "react";
import { useDashboardMetrics } from "@hooks/useDashboardMetrics";
import DashboardLayout from "./DashboardLayout";
import EmptyState from "@components/EmptyState/EmptyState";

function WeekContent() {
  const { badges, charts, stats, hasData, setSelectedShelf } =
    useDashboardMetrics("week");

  if (!hasData) {
    return (
      <EmptyState message="Nenhum dado foi encontrado para esta semana." />
    );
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

export default memo(WeekContent);
