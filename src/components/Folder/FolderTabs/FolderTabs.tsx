import React, { memo, useMemo, useState } from "react";
import type { FolderProps } from "../Folder";
import Folder from "../Folder";
import "./FolderTabs.scss";

export interface FolderTabItem {
  id: string;
  label: string;
  content?: React.ReactNode;
  color: string;
  textColor?: string;
}

interface FolderTabsProps {
  tabs: FolderTabItem[];
  defaultActive?: string;
  folderProps: Omit<FolderProps, "children" | "ear" | "color" | "textColor">;
  onChangeTab?: (id: string) => void;
  customContent?: React.ReactNode; 
}

const FolderTabs: React.FC<FolderTabsProps> = memo(
  ({ tabs, defaultActive, folderProps, onChangeTab, customContent }) => {
    const [active, setActive] = useState(defaultActive ?? tabs[0]?.id);

    const activeTab = useMemo(
      () => tabs.find((t) => t.id === active),
      [tabs, active],
    );

    const handleTabClick = (id: string) => {
      setActive(id);
      if (onChangeTab) {
        onChangeTab(id);
      }
    };

    if (!activeTab) return null;

    return (
      <div className="folder-tabs-wrapper">
        <div className="folder-tabs">
          {tabs.map((tab, index) => {
            const isActive = tab.id === active;

            let zIndex: number;
            if (isActive) {
              zIndex = 100;
            } else if (index === 0) {
              zIndex = tabs.length + 10;
            } else {
              zIndex = tabs.length - index;
            }

            return (
              <nav
                key={tab.id}
                className={`folder-ear-tab ${isActive ? "active" : ""}`}
                style={
                  {
                    "--folder-color": tab.color,
                    "--text-color": tab.textColor ?? "#141414",
                    left: `calc(${index} * clamp(100px, 22vw, 125px))`,
                    zIndex,
                  } as React.CSSProperties
                }
                onClick={() => handleTabClick(tab.id)}
              >
                <p className="folder-ear-text philosopher-regular">
                  {tab.label}
                </p>
              </nav>
            );
          })}
        </div>

        <Folder
          {...folderProps}
          color={activeTab.color}
          textColor={activeTab.textColor ?? "#efefef"}
          ear={null}
        >
          {customContent ?? activeTab.content}
        </Folder>
      </div>
    );
  },
);

FolderTabs.displayName = "FolderTabs";

export default FolderTabs;