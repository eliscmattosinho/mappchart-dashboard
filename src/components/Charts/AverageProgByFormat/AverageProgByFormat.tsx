import ReactECharts from "echarts-for-react";
import { AudioLines, Book, Info, Tablet } from "lucide-react";
import type { ReactNode } from "react";
import type { AverageProgByFormatProps } from "../charts.types";
import { useAverageProgConfig } from "./useAverageProgConfig";

const formatIcons: Record<string, ReactNode> = {
    "E-book": <Tablet size={22} strokeWidth={1.5} />,
    Audiobook: <AudioLines size={22} strokeWidth={1.5} />,
    Físico: <Book size={22} strokeWidth={1.5} />,
    unknown: <Info size={22} strokeWidth={1.5} />,
};

const AverageProgByFormat = ({ data }: AverageProgByFormatProps) => {
    const { option, sortedData } = useAverageProgConfig(data);

    return (
        <div className="flex flex-col gap-5 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl transition-all hover:bg-white/[0.07] w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white">
                <h2 className="philosopher-bold text-xl tracking-tight opacity-90">
                    Progresso médio por formato
                </h2>
                <span title="Média de progresso dos livros por formato">
                    <Info
                        size={16}
                        className="opacity-75 cursor-help hover:opacity-100 transition-opacity"
                    />
                </span>
            </div>

            <div className="relative flex">
                <div className="flex flex-col justify-around">
                    {sortedData.map((item) => (
                        <div
                            key={item.format}
                            className="text-[#F0E6FF] opacity-75 hover:opacity-100 cursor-pointer h-10 flex items-center justify-center 
                            transition-all duration-300 hover:scale-125 active:scale-95"
                            title={item.format}
                        >
                            {formatIcons[item.format] || formatIcons.unknown}
                        </div>
                    ))}
                </div>

                {/* Gráfico */}
                <div className="h-40 w-full">
                    <ReactECharts
                        option={option}
                        style={{ height: "100%", width: "100%" }}
                    />
                </div>
            </div>
        </div>
    );
};

export default AverageProgByFormat;
