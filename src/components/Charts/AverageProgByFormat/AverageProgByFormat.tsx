import ChartContainer from "@/components/ChartContainer/ChartContainer";
import ReactECharts from "echarts-for-react";
import { AudioLines, BarChart3, Book, Info, Tablet } from "lucide-react";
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
        <ChartContainer
            title="Progresso médio por formato"
            icon={<BarChart3 size={22} strokeWidth="1.2" />}
            infoText="Média de progresso dos livros por formato"
        >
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
                        lazyUpdate={true}
                    />
                </div>
            </div>
        </ChartContainer>
    );
};

export default AverageProgByFormat;
