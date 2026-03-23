import { useMemo } from "react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import type { ReadVsUnreadItem } from "../charts.types";

export const useReadingActivityConfig = (chartData: ReadVsUnreadItem[]) => {
    // Cálculos de negócio isolados
    const stats = useMemo(() => {
        const read = chartData.find((d) => d.name === "Lidos")?.value || 0;
        const unread = chartData.find((d) => d.name === "Não Lidos")?.value || 0;
        const total = read + unread;
        const percentage = total > 0 ? Math.round((read / total) * 100) : 0;

        return { read, unread, total, percentage };
    }, [chartData]);

    // Gráfico
    const option = useMemo(
        () => ({
            hoverLayerThreshold: 1000,
            tooltip: {
                trigger: "item",
                backgroundColor: "#1A1625",
                confine: true,
                textStyle: {
                    color: "#fff",
                    fontSize: 12,
                    fontFamily: "Philosopher",
                },
                formatter: (params: CallbackDataParams) =>
                    `<b>${params.name}</b>: ${params.value} obras (${params.percent}%)`,
            },
            series: [
                {
                    name: "Status de Leitura",
                    type: "pie",
                    radius: "90%",
                    avoidLabelOverlap: false,
                    startAngle: 90,
                    itemStyle: { borderRadius: 4 },
                    label: { show: false },
                    selectedMode: false,
                    emphasis: {
                        scale: false,
                        itemStyle: {
                            shadowBlur: 10,
                            shadowOffsetX: 0,
                            shadowColor: "rgba(0, 0, 0, 0.5)",
                        },
                    },
                    data: [
                        {
                            value: stats.read,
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
                            value: stats.unread,
                            name: "Não Lidos",
                            itemStyle: { color: "rgba(255, 255, 255, 0.1)" },
                        },
                    ],
                },
            ],
        }),
        [stats],
    );

    return { option, ...stats };
};
