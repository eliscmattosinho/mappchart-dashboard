import ReactECharts from "echarts-for-react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import { BookOpen, Info } from "lucide-react";
import type { ReadingProgressProps } from "../charts.types";

const ReadingProgress = ({ data }: ReadingProgressProps) => {
    const { percentage, read, total } = data;

    // @TODO: implementar byShelf aqui

    const option = {
        tooltip: {
            trigger: "item",
            backgroundColor: "#1A1625",
            borderColor: "rgba(255, 255, 255, 0.75)",
            textStyle: { color: "#fff", fontSize: 12 },
            formatter: (params: CallbackDataParams) => {
                if (params.name === "Páginas lidas") {
                    return `✨ Lidas: ${read.toLocaleString()} págs`;
                }
                return `📚 Faltam: ${(total - read).toLocaleString()} págs`;
            },
        },
        series: [
            {
                name: "Progresso de leitura",
                type: "pie",
                radius: ["70%", "90%"],
                avoidLabelOverlap: false,
                startAngle: 90,
                itemStyle: {
                    borderRadius: 8,
                    borderColor: "transparent",
                    borderWidth: 2,
                },
                label: {
                    show: true,
                    position: "center",
                    formatter: () => `{value|${percentage}}{unit|%}`,
                    rich: {
                        value: {
                            fontSize: 32,
                            fontWeight: "bold",
                            color: "#fff",
                            fontFamily: "Philosopher",
                        },
                        unit: {
                            fontSize: 22,
                            color: "#fff",
                            padding: [0, 0, -6, 2],
                        },
                    },
                },
                emphasis: {
                    scale: false,
                },
                data: [
                    {
                        value: read,
                        name: "Páginas lidas",
                        itemStyle: {
                            color: {
                                type: "linear",
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    { offset: 0, color: "#A78BFA" },
                                    { offset: 1, color: "#6366F1" },
                                ],
                            },
                        },
                    },
                    {
                        value: total - read > 0 ? total - read : 0,
                        name: "Restante",
                        itemStyle: { color: "rgba(255, 255, 255, 0.05)" },
                        label: { show: false },
                        tooltip: { show: true },
                    },
                ],
            },
        ],
    };

    return (
        <div className="flex flex-col gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 shadow-xl min-w-70">
            <div className="flex items-center gap-2 text-white">
                <BookOpen size={22} className="text-white" strokeWidth="1.2" />
                <h2 className="philosopher-bold text-2xl tracking-tight">
                    Páginas lidas
                </h2>

                <span
                    className="cursor-help opacity-75 transition-opacity hover:opacity-100"
                    title="Progresso de leitura"
                >
                    <Info size={16} />
                </span>
            </div>

            <div className="h-38 w-full relative">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                />
            </div>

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
                        {total > 0 ? (total - read).toLocaleString() : 0} p. restantes
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ReadingProgress;
