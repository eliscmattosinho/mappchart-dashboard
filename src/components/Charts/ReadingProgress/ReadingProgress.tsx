import ReactECharts from "echarts-for-react";
import { BookOpen, Info } from "lucide-react";
import type { ReadingProgressProps } from "../charts.types";
import { useReadingProgressConfig } from "./useReadingProgressConfig";

const ReadingProgress = ({ data }: ReadingProgressProps) => {
    const { read, total } = data;
    const { option } = useReadingProgressConfig(data);

    const remaining = total - read > 0 ? total - read : 0;

    return (
        <div className="flex flex-col gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 shadow-xl min-w-70">
            {/* Header */}
            <div className="flex items-center gap-2 text-white">
                <BookOpen size={22} className="text-white" strokeWidth="1.2" />
                <h2 className="philosopher-bold text-xl tracking-tight">
                    Páginas lidas
                </h2>
                <span
                    className="cursor-help opacity-75 transition-opacity hover:opacity-100"
                    title="Progresso de leitura"
                >
                    <Info size={16} />
                </span>
            </div>

            {/* Chart */}
            <div className="h-38 w-full relative">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                    lazyUpdate={true}
                />
            </div>

            {/* Footer metrics */}
            <div className="flex justify-between items-end mt-2">
                <div className="flex flex-col gap-0.5">
                    <h4 className="text-white/60 text-[10px] uppercase tracking-widest text-nowrap">
                        Total do período
                    </h4>
                    <p className="w-full max-w-fit text-white font-bold text-lg">
                        {read.toLocaleString()}{" "}
                        <span className="text-white/60 font-normal text-sm">págs</span>
                    </p>
                </div>

                <div className="text-right">
                    <span className="text-white/80 text-xs font-medium">
                        {remaining.toLocaleString()} p. restantes
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ReadingProgress;
