import { useData } from "@hooks/useData";
import { TabProvider } from "@contexts/Dashboard/TabProvider";
import { useScroll } from "@/hooks/useScroll";

import { DashboardContent } from "./DashboardContent";
import Maboo from "/maboo.png";
import "./Dashboard.css";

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
        className="flex flex-col items-center justify-center bg-[linear-gradient(180deg,#432F69_0%,#2E204C_100%)] py-5"
      >
        {/* Header */}
        <div className="w-full flex items-center justify-center text-center gap-2 py-10">
          <figure className="flex justify-center items-center">
            <img src={Maboo} alt="Logo MappChart" width={30} />
          </figure>
          <p className="dashboard-title philosopher-regular text-white">
            MappChart — Dashboard
          </p>
        </div>

        <DashboardContent />
      </section>
    </TabProvider>
  );
}
