import { createContext, useContext } from "react";

export type TabPeriod = "week" | "month" | "year";

interface TabContextType {
  activeTab: TabPeriod;
  setActiveTab: (tab: TabPeriod) => void;
}

export const TabContext = createContext<TabContextType | undefined>(undefined);

export const useActiveTab = () => {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error("useActiveTab deve ser usado dentro de um TabProvider");
  }
  return context;
};
