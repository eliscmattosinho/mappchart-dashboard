import ChartContainer from "@/components/ChartContainer/ChartContainer";
import ReactECharts from "echarts-for-react";
import { BookOpen } from "lucide-react";
import type { ReadingProgressProps } from "../charts.types";
import { useReadingProgressConfig } from "./useReadingProgressConfig";

const ReadingProgress = ({ data }: ReadingProgressProps) => {
    const { read, total } = data;
    const { option } = useReadingProgressConfig(data);

    const remaining = total - read > 0 ? total - read : 0;

    return (
        <ChartContainer
            title="Páginas lidas"
            icon={<BookOpen size={22} strokeWidth="1.2" />}
            infoText="Progresso de leitura acumulado no período"
            className="flex-1 max-w-0"
        >
            {/* Chart Container */}
            <div className="h-38 w-full relative">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                    notMerge={true}
                    lazyUpdate={true}
                    opts={{ renderer: "canvas" }}
                />
            </div>

            {/* Footer metrics */}
            <div className="flex justify-between items-end gap-4 mt-auto">
                <div className="flex flex-col items-start gap-2 min-w-0">
                    <h4 className="text-white/65 text-[10px] text-left uppercase tracking-widest font-mono leading-none truncate w-full">
                        Total do período
                    </h4>
                    <p className="text-white font-bold text-sm whitespace-nowrap">
                        {read.toLocaleString()}{" "}
                        <span className="text-white/65 font-normal text-xs uppercase">
                            págs
                        </span>
                    </p>
                </div>

                <div className="text-right shrink-0">
                    <p className="text-white/65 text-[10px] font-mono font-medium italic whitespace-nowrap">
                        {remaining.toLocaleString()} p. restantes
                    </p>
                </div>
            </div>
        </ChartContainer>
    );
};

export default ReadingProgress;
