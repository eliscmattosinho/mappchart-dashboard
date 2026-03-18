import { useReadingProgress } from "@hooks/useReadingProgress";
import { useEffect, useState } from "react";

import type { ReadingMode } from "@data/types";

interface BookProgressProps {
  current: number;
  total?: number;
  mode?: ReadingMode;
  size?: number;
}

const BookProgress = ({
  current,
  total,
  mode = "percentage",
  size = 24,
}: BookProgressProps) => {
  const { percentage, displayLabel } = useReadingProgress({
    current,
    total,
    mode,
  });

  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedProgress(percentage);
    }, 100);

    return () => clearTimeout(timeout);
  }, [percentage]);

  const offset = circumference - (animatedProgress / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center group/progress select-none"
      style={{ width: size, height: size }}
    >
      <svg
        className="transform -rotate-90 overflow-visible"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          className="text-white/15"
        />
        {/* Progresso ativo */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition:
              "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s ease",
          }}
          className="text-white/75 group-hover/progress:text-white/90"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/65 philosopher-bold tracking-tighter group-hover/progress:text-white/80 transition-colors pointer-events-none">
        {displayLabel}
      </span>
    </div>
  );
};

export default BookProgress;
