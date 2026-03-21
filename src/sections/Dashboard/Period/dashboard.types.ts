import type { DashboardBadges } from "@badges/badges.types";
import type { DashboardCharts } from "@charts/charts.types";
import type { DashboardStatsData } from "@data/calculations/stats/stats.types";

/**
 * Interface que define o contrato de dados para o layout do dashboard.
 * Centraliza o que o DashboardLayout precisa para renderizar.
 */
export interface DashboardLayoutProps {
  badges: DashboardBadges;
  charts: DashboardCharts;
  stats: DashboardStatsData;
  onShelfChange: (shelf: string) => void;
}
