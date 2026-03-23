import { Info } from "lucide-react";
import React from "react";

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
      className={`flex flex-col gap-6 bg-white/5 p-4 min-[481px]:p-6 rounded-2xl border border-white/10 shadow-xl w-full max-w-full transition-all hover:bg-white/[0.07] ${className}`}
    >
      <div className="flex items-center justify-between text-white flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="text-white/80 [&>svg]:w-4 [&>svg]:h-4 min-[481px]:[&>svg]:w-5 min-[481px]:[&>svg]:h-5 md:[&>svg]:w-5 md:[&>svg]:h-5">
            {icon}
          </span>

          <h2 className="philosopher-bold text-base min-[481px]:text-lg md:text-xl tracking-tight text-nowrap">
            {title}
          </h2>

          {infoText && (
            <span title={infoText} className="flex items-center">
              <Info className="w-4 h-4 opacity-50 cursor-help hover:opacity-100 transition-opacity" />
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
