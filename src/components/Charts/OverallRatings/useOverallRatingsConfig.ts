import type { CallbackDataParams } from "echarts/types/dist/shared";
import { useMemo } from "react";
import type { OverallRatings } from "../charts.types";

// Labels constantes fora do hook para evitar re-renders desnecessários
const RATING_LABELS: Record<string, string> = {
    "1": "Não gostei",
    "2": "Neutro",
    "3": "Gostei",
    "4": "Adorei",
    "❤️‍🔥": "Favoritei",
};

export const useOverallRatingsConfig = (data: OverallRatings[]) => {
    // Lógica de extração de dados
    const { abandoned, chartData } = useMemo(() => {
        const abandonedCount = data.find((d) => d.rating === 0)?.count || 0;

        const filteredData = data
            .filter((d) => d.rating > 0)
            .sort((a, b) => a.rating - b.rating);

        return { abandoned: abandonedCount, chartData: filteredData };
    }, [data]);

    // ECharts
    const option = useMemo(
        () => ({
            hoverLayerThreshold: 1000,
            tooltip: {
                show: true,
                trigger: "axis",
                backgroundColor: "#1A1625",
                borderColor: "rgba(255, 255, 255, 0.75)",
                borderWidth: 1,
                confine: true,
                textStyle: {
                    color: "#F3E8FF",
                    fontSize: 12,
                    fontFamily: "Philosopher",
                },
                axisPointer: { type: "shadow" },
                formatter: (params: CallbackDataParams[]) => {
                    const item = params[0];
                    const description = RATING_LABELS[item.name as string] || "";
                    const labelTitle =
                        item.name === "❤️‍🔥" ? "Nota 5" : `Nota ${item.name}`;

                    const count = item.value as number;
                    const unitLabel = count === 1 ? "livro" : "livros";

                    return `
                    <div style="display: flex; flex-direction: column; gap: 2px; padding: 4px;">
                        <b style="color: #A78BFA; font-size: 13px;">⭐ ${labelTitle}</b>
                        <span style="opacity: 0.75; font-size: 11px; margin-bottom: 4px;">${description}</span>
                        <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 4px;">
                            <b>${count}</b> ${unitLabel}
                        </div>
                    </div>
                `;
                },
            },
            grid: {
                left: "5%",
                right: "5%",
                bottom: "5%",
                top: "15%",
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: chartData.map((d) =>
                    d.rating === 5 ? "❤️‍🔥" : d.rating.toString(),
                ),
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
                max: (value: { max: number }) => Math.ceil(value.max * 1.3) || 1,
            },
            series: [
                {
                    name: "Avaliações",
                    type: "bar",
                    data: chartData.map((d) => d.count),
                    barWidth: 30,
                    z: -1,
                    selectedMode: false,
                    emphasis: {
                        disabled: true,
                    },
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
        }),
        [chartData],
    );

    return { option, abandoned };
};
