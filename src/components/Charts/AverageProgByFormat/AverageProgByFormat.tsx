import ReactECharts from "echarts-for-react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import { AudioLines, Book, Info, Tablet } from "lucide-react";
import type { ReactNode } from "react";
import type { AverageProgByFormatProps } from "../charts.types";

const formatIcons: Record<string, ReactNode> = {
    "E-book": <Tablet size={22} strokeWidth={1.5} />,
    Audiobook: <AudioLines size={22} strokeWidth={1.5} />,
    Físico: <Book size={22} strokeWidth={1.5} />,
    unknown: <Info size={22} strokeWidth={1.5} />,
};

const AverageProgByFormat = ({ data }: AverageProgByFormatProps) => {
    const displayOrder = ["Físico", "E-book", "Audiobook"];

    const sortedData = displayOrder.map(
        (label) =>
            data.find((d) => d.format === label) || { format: label, average: 0 },
    );

    const option = {
        tooltip: {
            show: true,
            trigger: "axis",
            backgroundColor: "#1A1625",
            borderColor: "rgba(255, 255, 255, 0.75)",
            borderWidth: 1,
            textStyle: {
                color: "#fff",
                fontSize: 12,
            },
            axisPointer: {
                type: "shadow",
            },
            formatter: (params: CallbackDataParams[]) => {
                const item = params[0];
                return `💖 ${item.name}: ${item.value}% médio`;
            },
        },
        grid: {
            left: "15",
            right: "60",
            bottom: "0%",
            top: "0%",
            containLabel: true,
        },
        xAxis: {
            type: "value",
            splitLine: { show: false },
            axisLabel: { show: false },
            axisTick: { show: false },
            axisLine: { show: false },
            max: 100,
        },
        yAxis: {
            type: "category",
            data: sortedData.map((item) => item.format),
            inverse: true,
            axisLine: {
                show: true,
                lineStyle: { color: "#fff", width: 1 },
            },
            axisTick: { show: false },
            axisLabel: { show: false },
        },
        series: [
            {
                name: "Progresso médio",
                type: "bar",
                data: sortedData.map((item) => item.average),
                barWidth: 24,
                z: -1,
                itemStyle: {
                    color: {
                        type: "linear",
                        x: 0,
                        y: 0,
                        x2: 1,
                        y2: 0,
                        colorStops: [
                            { offset: 0, color: "#A78BFA" },
                            { offset: 1, color: "#6366F1" },
                        ],
                    },
                    borderRadius: [0, 4, 4, 0],
                    shadowBlur: 10,
                    shadowColor: "rgba(0,0,0,0.4)",
                    shadowOffsetY: 4,
                },
                label: {
                    show: true,
                    position: "right",
                    formatter: "{c}%",
                    color: "#fff",
                    fontWeight: "bold",
                    fontSize: 15,
                    distance: 12,
                    fontFamily: "Philosopher, sans-serif",
                },
                animationDuration: 1000,
            },
        ],
    };

    return (
        <div className="flex flex-col gap-5 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl transition-all hover:bg-white/[0.07] w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white text-left">
                <h2 className="philosopher-bold text-2xl tracking-tight opacity-90">
                    Progresso médio por formato
                </h2>
                <span title="Média de progresso de dos livros por formato">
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
