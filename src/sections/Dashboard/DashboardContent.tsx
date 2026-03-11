import { useActiveTab, type TabPeriod } from "@contexts/Dashboard/TabContext";
import FolderTabs from "@components/Folder/FolderTabs/FolderTabs";

// import { useEntriesByPeriod } from "@hooks/useEntriesByPeriod";
// import { runDashboardDebug } from "@/test/debug";

import "./themes.css";

import WeekContent from "@/sections/Dashboard/Period/WeekContent";
import MonthContent from "@/sections/Dashboard/Period/MonthContent";
import YearContent from "@/sections/Dashboard/Period/YearContent";

/**
 * Gerencia apenas a orquestração de abas e a aplicação visual do tema
 *
 * @returns {*}
 */
export const DashboardContent = () => {
    const { activeTab, setActiveTab } = useActiveTab();

    // const { entries, isLoading } = useEntriesByPeriod();

    const handleTabChange = (id: string) => {
        setActiveTab(id as TabPeriod);
    };

    const themeClass = `theme-${activeTab}`;

    // if (!isLoading && entries.length > 0) {
    //     runDashboardDebug(entries, activeTab);
    // }

    return (
        <div className={`dashboard-container py-5 ${themeClass}`}>
            <FolderTabs
                folderProps={{
                    width: window.innerWidth > 768 ? "75vw" : "90vw",
                    height: "auto",
                }}
                onChangeTab={handleTabChange}
                defaultActive={activeTab}
                tabs={[
                    {
                        id: "week",
                        label: "Semana",
                        color: "#553C84",
                        textColor: "#ECE4FF",
                        content: <WeekContent />,
                    },
                    {
                        id: "month",
                        label: "Mês",
                        color: "#ECE4FF",
                        textColor: "#553C84",
                        content: <MonthContent />,
                    },
                    {
                        id: "year",
                        label: "Ano",
                        color: "#B9532F",
                        textColor: "#ECE4FF",
                        content: <YearContent />,
                    },
                ]}
            />
        </div>
    );
};
