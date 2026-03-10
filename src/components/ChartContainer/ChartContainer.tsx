import { Info } from "lucide-react";
import React from "react";

import "./ChartContainer.css";

interface ChartContainerProps {
  title: string;
  icon: React.ReactNode;
  infoText?: string;
  tag?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const ChartContainer = ({
  title,
  icon,
  infoText,
  tag,
  children,
  className = "",
}: ChartContainerProps) => {
  return (
    <div
      className={`chart-container flex flex-col gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full transition-all hover:bg-white/[0.07] ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          {/* Renderiza o ícone */}
          <span className="text-white/80">{icon}</span>

          <h2 className="philosopher-bold text-xl tracking-tight text-nowrap">
            {title}
          </h2>

          {infoText && (
            <span title={infoText}>
              <Info
                size={16}
                className="opacity-50 cursor-help hover:opacity-100 transition-opacity"
              />
            </span>
          )}
        </div>

        {/* Slot para componente extra (Tag, Badge) */}
        {tag && <div className="flex items-center">{tag}</div>}
      </div>

      {/* Content */}
      {children}
    </div>
  );
};

export default ChartContainer;
