import FolderTabs from "@components/Folder/FolderTabs/FolderTabs";
import { useActiveTab, type TabPeriod } from "@contexts/Dashboard/TabContext";
import React, { useMemo, useState, useEffect } from "react";

import MonthContent from "@/sections/Dashboard/Period/MonthContent";
import WeekContent from "@/sections/Dashboard/Period/WeekContent";
import YearContent from "@/sections/Dashboard/Period/YearContent";

const SECTION_STYLES = {
  hidden: {
    position: "absolute",
    visibility: "hidden",
    height: 0,
    width: "100%",
    overflow: "hidden",
    pointerEvents: "none",
    opacity: 0,
  } as React.CSSProperties,
  active: {
    position: "relative",
    visibility: "visible",
    height: "auto",
    width: "100%",
    opacity: 1,
  } as React.CSSProperties,
};

export const DashboardContent: React.FC = () => {
  const { activeTab, setActiveTab } = useActiveTab();

  // Controla quais abas já foram autorizadas a renderizar seu conteúdo interno
  const [readyTabs, setReadyTabs] = useState<Set<string>>(new Set());

  const handleTabChange = (id: string): void => {
    setActiveTab(id as TabPeriod);
    if (!readyTabs.has(id)) {
      setReadyTabs((prev) => new Set(prev).add(id));
    }
  };

  useEffect(() => {
    const allTabs: TabPeriod[] = ["week", "month", "year"];

    // Monta a aba ativa após um curto respiro para o layout inicial
    const initialTimeout = setTimeout(() => {
      setReadyTabs((prev) => new Set(prev).add(activeTab));

      // Monta o restante em background de forma escalonada (1.2s entre cada)
      // intervalo evita que dois ECharts tentem inicializar ao mesmo tempo
      const remaining = allTabs.filter((t) => t !== activeTab);
      remaining.forEach((tab, index) => {
        setTimeout(
          () => {
            setReadyTabs((prev) => new Set(prev).add(tab));
          },
          1200 * (index + 1),
        );
      });
    }, 150);

    return () => clearTimeout(initialTimeout);
  }, [activeTab]);

  const tabs = useMemo(
    () => [
      {
        id: "week" as const,
        label: "Semana",
        color: "darkblue",
        textColor: "#ECE4FF",
      },
      {
        id: "month" as const,
        label: "Mês",
        color: "#5B21B6",
        textColor: "#ECE4FF",
      },
      {
        id: "year" as const,
        label: "Ano",
        color: "#141414",
        textColor: "#ECE4FF",
      },
    ],
    [],
  );

  return (
    <div className={`dashboard-container py-5 theme-${activeTab}`}>
      <FolderTabs
        folderProps={{ width: "90vw", height: "auto" }}
        onChangeTab={handleTabChange}
        defaultActive={activeTab}
        tabs={tabs}
        customContent={
          <div className="tabs-static-container w-full relative">
            <section
              style={
                activeTab === "week"
                  ? SECTION_STYLES.active
                  : SECTION_STYLES.hidden
              }
            >
              {readyTabs.has("week") && <WeekContent />}
            </section>

            <section
              style={
                activeTab === "month"
                  ? SECTION_STYLES.active
                  : SECTION_STYLES.hidden
              }
            >
              {readyTabs.has("month") && <MonthContent />}
            </section>

            <section
              style={
                activeTab === "year"
                  ? SECTION_STYLES.active
                  : SECTION_STYLES.hidden
              }
            >
              {readyTabs.has("year") && <YearContent />}
            </section>
          </div>
        }
      />
    </div>
  );
};
