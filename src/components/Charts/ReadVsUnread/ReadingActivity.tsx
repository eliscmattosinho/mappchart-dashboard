import ReactECharts from "echarts-for-react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import { BookCheck, Info } from "lucide-react";
import type { ReadVsUnreadProps } from "../charts.types";

const ReadingActivity = ({ data }: ReadVsUnreadProps) => {
    const read = data.find((d) => d.name === "Lidos")?.value || 0;
    const unread = data.find((d) => d.name === "Não Lidos")?.value || 0;
    const total = read + unread;
    const percentage = total > 0 ? Math.round((read / total) * 100) : 0;

    const option = {
        tooltip: {
            trigger: "item",
            backgroundColor: "#1A1625",
            textStyle: { color: "#fff", fontSize: 12, fontFamily: "Philosopher" },
            formatter: (params: CallbackDataParams) => {
                return `<b>${params.name}</b>: ${params.value} obras (${params.percent}%)`;
            },
        },
        series: [
            {
                name: "Status de Leitura",
                type: "pie",
                radius: "90%",
                avoidLabelOverlap: false,
                startAngle: 90,
                itemStyle: {
                    borderRadius: 4,
                },
                label: {
                    show: false,
                },
                emphasis: {
                    scale: true,
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: "rgba(0, 0, 0, 0.5)",
                    },
                },
                data: [
                    {
                        value: read,
                        name: "Lidos",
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
                        value: unread,
                        name: "Não Lidos",
                        itemStyle: { color: "rgba(255, 255, 255, 0.1)" },
                    },
                ],
            },
        ],
    };

    return (
        <div className="flex flex-col gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full max-w-md transition-all hover:bg-white/[0.07]">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white">
                <BookCheck size={22} className="text-white" strokeWidth="1.2" />
                <h2 className="philosopher-bold text-2xl tracking-tight text-nowrap">
                    Taxa de leitura
                </h2>
                <span title="Comparação entre livros concluídos e pendentes">
                    <Info
                        size={16}
                        className="opacity-50 cursor-help hover:opacity-100 transition-opacity"
                    />
                </span>
            </div>

            {/* Gráfico Pie Chart Sólido */}
            <div className="h-40 w-full relative">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                />
            </div>

            {/* Stats Individuais com porcentagem de destaque */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 mt-auto">
                <div className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:border-white/20">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-white/45 text-[12px] uppercase font-mono tracking-widest leading-none">
                            Lidos
                        </span>
                        <span className="text-white/85 text-xs font-bold">
                            {percentage}%
                        </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-white font-semibold text-xl">{read}</span>
                        <span className="text-white/40 text-xs">obras</span>
                    </div>
                </div>

                <div className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:border-white/20">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-white/45 text-[12px] uppercase font-mono tracking-widest leading-none">
                            Não Lidos
                        </span>
                        <span className="text-white/85 text-xs font-semibold">
                            {100 - percentage}%
                        </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-white font-semibold text-xl">{unread}</span>
                        <span className="text-white/40 text-xs">obras</span>
                    </div>
                </div>
            </div>

            {/* Totalizador */}
            <div className="text-center">
                <p className="text-white/75 text-[10px] italic">
                    Total de{" "}
                    <span className="text-white font-semibold">{total} obras</span>{" "}
                    analisadas no período.
                </p>
            </div>
        </div>
    );
};

export default ReadingActivity;
