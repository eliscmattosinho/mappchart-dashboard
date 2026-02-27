import { useActiveTab, type TabPeriod } from "@contexts/Dashboard/TabContext";
import FolderTabs from "@components/Folder/FolderTabs/FolderTabs";

import "./themes.css";

import WeekContent from "@/sections/Dashboard/Period/WeekContent";
import MonthContent from "@/sections/Dashboard/Period/MonthContent";
import YearContent from "@/sections/Dashboard/Period/YearContent";

/**
 * DashboardContent
 * Gerencia a troca de abas e a aplicação do tema
 */
export const DashboardContent = () => {
    const { activeTab, setActiveTab } = useActiveTab();

    const handleTabChange = (id: string) => {
        setActiveTab(id as TabPeriod);
    };

    const themeClass = `theme-${activeTab}`;

    return (
        <div className={`dashboard-container py-5 ${themeClass}`}>
            <FolderTabs
                folderProps={{
                    width: "90vw",
                    height: "auto",
                }}
                onChangeTab={handleTabChange}
                defaultActive="week"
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
