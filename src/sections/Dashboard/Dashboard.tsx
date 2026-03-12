import { TabProvider } from "@contexts/Dashboard/TabProvider";
import { useData } from "@hooks/useData";
import { useScroll } from "@hooks/useScroll";

import "./Dashboard.css";
import { DashboardContent } from "./DashboardContent";
import Maboo from "/maboo.png";

export default function Dashboard() {
  const { data, isLoading } = useData();

  const dashboardRef = useScroll({
    isLoading,
    hasData: !!(data && data.length > 0),
  });

  return (
    <TabProvider initialTab="week">
      <section
        id="dashboard-section"
        ref={dashboardRef}
        className="dashboard-glass-theme relative flex flex-col items-center pt-12 pb-20 overflow-hidden"
      >
        <header className="mb-16 flex flex-col items-center gap-4">
          <figure className="maboo-wrapper p-3 rounded-2xl">
            <img
              src={Maboo}
              alt="Logo MappChart"
              width={40}
              className="maboo-icon"
            />
          </figure>
          <div className="text-center">
            <h1 className="dashboard-main-title philosopher-bold text-white uppercase tracking-widest">
              MappChart
            </h1>
            <p className="dashboard-subtitle font-mono text-purple-200 opacity-60">
              Visualização de dados e insights
            </p>
          </div>
        </header>

        <DashboardContent />
      </section>
    </TabProvider>
  );
}
