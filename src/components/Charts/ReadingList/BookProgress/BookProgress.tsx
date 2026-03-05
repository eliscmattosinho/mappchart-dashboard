import { useEffect, useState } from "react";

interface BookProgressProps {
  progress: number;
  size?: number;
}

const BookProgress = ({ progress, size = 28 }: BookProgressProps) => {
  const radius = 12;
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
      className="relative flex items-center justify-center mx-auto"
      style={{ width: size, height: size }}
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Círculo de fundo (trilha) */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="3"
          fill="transparent"
          className="text-[#5D3E8C]/10"
        />
        {/* Círculo de progresso ativo */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth="3"
          fill="transparent"
          strokeDasharray={circumference}
          style={{
            strokeDashoffset: offset,
            transition: "stroke-dashoffset 1s ease-in-out",
          }}
          strokeLinecap="round"
          className="text-[#5D3E8C]"
        />
      </svg>

      <p className="absolute text-[8px] font-bold text-[#5D3E8C]/80 philosopher-bold">
        {progress}%
      </p>
    </div>
  );
};

export default BookProgress;
