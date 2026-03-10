import { useEffect, useState } from "react";

interface BookProgressProps {
  progress: number;
  size?: number;
}

const BookProgress = ({ progress, size = 24 }: BookProgressProps) => {
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);

    return () => clearTimeout(timeout);
  }, [progress]);

  const offset = circumference - (animatedProgress / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center group/progress"
      style={{ width: size, height: size }}
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Trilho */}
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
          style={{
            strokeDashoffset: offset,
            transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          strokeLinecap="round"
          className="text-white/70 group-hover/progress:text-white transition-colors"
        />
      </svg>

      <p className="absolute text-[7px] font-bold text-white/45 philosopher-bold tracking-tighter group-hover/progress:text-white/80 transition-colors">
        {progress}%
      </p>
    </div>
  );
};

export default BookProgress;
