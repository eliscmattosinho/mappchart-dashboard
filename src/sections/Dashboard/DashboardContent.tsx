import FolderTabs from "@components/Folder/FolderTabs/FolderTabs";
import { useActiveTab, type TabPeriod } from "@contexts/Dashboard/TabContext";
import React from "react";

// import { useEntriesByPeriod } from "@hooks/useEntriesByPeriod";
// import { runDashboardDebug } from "@/test/debug";

import MonthContent from "@/sections/Dashboard/Period/MonthContent";
import WeekContent from "@/sections/Dashboard/Period/WeekContent";
import YearContent from "@/sections/Dashboard/Period/YearContent";

/**
 * Gerencia apenas a orquestração de abas e a aplicação visual do tema
 */
export const DashboardContent: React.FC = () => {
    const { activeTab, setActiveTab } = useActiveTab();

    // const { entries, isLoading } = useEntriesByPeriod();

    const handleTabChange = (id: string): void => {
        setActiveTab(id as TabPeriod);
    };

    const themeClass: string = `theme-${activeTab}`;

    // if (!isLoading && entries.length > 0) {
    //     runDashboardDebug(entries, activeTab);
    // }

    const tabs = [
        {
            id: "week" as const,
            label: "Semana",
            color: "darkblue",
            textColor: "#ECE4FF",
            content: <WeekContent />,
        },
        {
            id: "month" as const,
            label: "Mês",
            color: "#5B21B6",
            textColor: "#ECE4FF",
            content: <MonthContent />,
        },
        {
            id: "year" as const,
            label: "Ano",
            color: "#141414",
            textColor: "#ECE4FF",
            content: <YearContent />,
        },
    ];

    return (
        <div className={`dashboard-container py-5 ${themeClass}`}>
            <FolderTabs
                folderProps={{
                    width: "90vw",
                    height: "auto",
                }}
                onChangeTab={handleTabChange}
                defaultActive={activeTab}
                tabs={tabs}
            />
        </div>
    );
};
