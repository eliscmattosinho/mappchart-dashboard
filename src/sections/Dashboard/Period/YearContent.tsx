import { useDashboardMetrics } from "@hooks/useDashboardMetrics";
import DashboardLayout from "./DashboardLayout";
import EmptyState from "@/components/EmptyState/EmptyState";

export default function MonthContent() {
  const { badges, charts, stats, hasData } = useDashboardMetrics();

  if (!hasData) {
    return <EmptyState message="Nenhum dado foi encontrado para este ano." />;
  }

  return <DashboardLayout badges={badges} charts={charts} stats={stats} />;
}
