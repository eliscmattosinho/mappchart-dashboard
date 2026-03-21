import { useDashboardMetrics } from "@hooks/useDashboardMetrics";
import DashboardLayout from "./DashboardLayout";
import EmptyState from "@components/EmptyState/EmptyState";

export default function WeeklyContent() {
  const { badges, charts, stats, hasData, setSelectedShelf } =
    useDashboardMetrics();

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
