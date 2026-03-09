import ReactECharts from "echarts-for-react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import { Star, Info, Ghost } from "lucide-react";
import type { OverallRatingsProps } from "../charts.types";

const OverallRatings = ({ data }: OverallRatingsProps) => {
    // Separa o "Abandonei" (rating 0) do restante para o rodapé
    const abandoned = data.find((d) => d.rating === 0)?.count || 0;

    // Filtra apenas de 1 a 5 para as barras do gráfico e ordena
    const chartData = data
        .filter((d) => d.rating > 0)
        .sort((a, b) => a.rating - b.rating);

    // Mapeamento de descrições para o tooltip
    const ratingLabels: Record<string, string> = {
        "1": "Não gostei",
        "2": "Neutro",
        "3": "Gostei",
        "4": "Adorei",
        "❤️‍🔥": "Favoritei",
    };

    const option = {
        tooltip: {
            show: true,
            trigger: "axis",
            backgroundColor: "#1A1625",
            borderColor: "rgba(255, 255, 255, 0.75)",
            borderWidth: 1,
            textStyle: {
                color: "#F3E8FF",
                fontSize: 12,
                fontFamily: "Philosopher",
            },
            axisPointer: { type: "shadow" },
            formatter: (params: CallbackDataParams[]) => {
                const item = params[0];
                const description = ratingLabels[item.name as string] || "";

                // Se o nome for o emoji, no Tooltip mostra "Nota 5"
                const labelTitle = item.name === "❤️‍🔥" ? "Nota 5" : `Nota ${item.name}`;

                return `
                    <div style="display: flex; flex-direction: column; gap: 2px; padding: 4px;">
                        <b style="color: #A78BFA; font-size: 13px;">⭐ ${labelTitle}</b>
                        <span style="opacity: 0.75; font-size: 11px; margin-bottom: 4px;">${description}</span>
                        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 4px;">
                            <b>${item.value}</b> livros
                        </div>
                    </div>
                `;
            },
        },
        grid: {
            left: "5%",
            right: "5%",
            bottom: "5%",
            top: "5%",
            containLabel: true,
        },
        xAxis: {
            type: "category",
            data: chartData.map((d) => (d.rating === 5 ? "❤️‍🔥" : d.rating.toString())),
            axisLine: { lineStyle: { color: "#fff", width: 1 } },
            axisTick: { show: false },
            axisLabel: {
                color: "rgba(255,255,255,0.8)",
                fontFamily: "Philosopher",
                fontSize: 14,
            },
        },
        yAxis: {
            type: "value",
            splitLine: { show: false },
            axisLabel: { show: false },
            axisLine: { show: false },
            max: (value: { max: number }) => Math.ceil(value.max * 1.2) || 1,
        },
        series: [
            {
                name: "Avaliações",
                type: "bar",
                data: chartData.map((d) => d.count),
                barWidth: 30,
                z: -1,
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
                    borderRadius: [4, 4, 0, 0],
                    shadowBlur: 8,
                    shadowColor: "rgba(0,0,0,0.3)",
                },
                label: {
                    show: true,
                    position: "top",
                    color: "#fff",
                    fontWeight: "bold",
                    fontFamily: "Philosopher",
                    distance: 5,
                },
            },
        ],
    };

    return (
        <div className="flex flex-col gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full max-w-md transition-all hover:bg-white/[0.07]">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white">
                <div className="flex items-center gap-2">
                    <Star size={22} className="text-yellow-400 fill-yellow-400" />
                    <h2 className="philosopher-bold text-2xl tracking-tight">
                        Distribuição de notas
                    </h2>
                    <span
                        title="Visão geral das avaliações registradas no período"
                        className="opacity-75 cursor-help hover:opacity-100 transition-opacity"
                    >
                        <Info size={16} />
                    </span>
                </div>
            </div>

            {/* Gráfico */}
            <div className="h-48 w-full">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                />
            </div>

            {/* Footer - Abandonados */}
            <div className="flex items-start justify-between pt-4 border-t border-white/10 mt-auto">
                <div className="flex items-center justify-center gap-3">
                    <div className="p-2 bg-red-500/35 rounded-lg">
                        <Ghost size={20} className="text-white/55" />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-1">
                        <p className="text-white/45 text-xs uppercase tracking-widest leading-none">
                            Abandonados
                        </p>
                        <p className="text-white font-mono text-sm leading-none">
                            {abandoned}
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-white/45 text-[10px] italic">
                        Não contabilizados no gráfico
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OverallRatings;
