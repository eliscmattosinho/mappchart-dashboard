import { useState, type ReactNode } from "react";
import { TabContext, type TabPeriod } from "./TabContext";

interface TabProviderProps {
    children: ReactNode;
    initialTab?: TabPeriod;
}

export function TabProvider({
    children,
    initialTab = "week",
}: TabProviderProps) {
    const [activeTab, setActiveTab] = useState<TabPeriod>(initialTab);

    return (
        <TabContext.Provider value={{ activeTab, setActiveTab }}>
            {children}
        </TabContext.Provider>
    );
}
