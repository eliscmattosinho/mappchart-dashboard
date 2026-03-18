import type { ReadingMode } from "@data/types";

interface ProgressData {
    current: number;
    total?: number;
    mode: ReadingMode;
}

export const useReadingProgress = ({
    current,
    total = 0,
    mode,
}: ProgressData) => {
    const calculatePercentage = (): number => {
        if (mode === "percentage") return current;

        if (total > 0) {
            return (current / total) * 100;
        }

        return 0;
    };

    const rawPercentage = calculatePercentage();
    const normalized = Math.min(Math.max(rawPercentage, 0), 100);

    return {
        percentage: normalized,
        displayLabel: `${normalized.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`,
    };
};
