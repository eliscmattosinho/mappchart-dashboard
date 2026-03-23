import { useMemo } from "react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import type { ReadingProgressProps } from "../charts.types";

export const useReadingProgressConfig = (
    data: ReadingProgressProps["data"],
) => {
    const { percentage, read, total } = data;

    const hasData = total > 0;

    const option = useMemo(
        () => ({
            hoverLayerThreshold: 1000,
            tooltip: {
                trigger: "item",
                backgroundColor: "#1A1625",
                borderColor: "rgba(255, 255, 255, 0.75)",
                confine: true,
                textStyle: { color: "#fff", fontSize: 12 },
                show: hasData,
                formatter: (params: CallbackDataParams) => {
                    if (params.name === "Páginas lidas") {
                        return `✨ Lidas: ${read.toLocaleString()} págs`;
                    }
                    const remaining = total - read > 0 ? total - read : 0;
                    return `📚 Faltam: ${remaining.toLocaleString()} págs`;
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
                    emphasis: { scale: false },
                    data: [
                        {
                            value: hasData ? read : 0,
                            name: "Páginas lidas",
                            itemStyle: {
                                color: hasData
                                    ? {
                                        type: "linear",
                                        x: 0,
                                        y: 0,
                                        x2: 0,
                                        y2: 1,
                                        colorStops: [
                                            { offset: 0, color: "#A78BFA" },
                                            { offset: 1, color: "#6366F1" },
                                        ],
                                    }
                                    : "transparent",
                            },
                        },
                        {
                            value: hasData ? (total - read > 0 ? total - read : 0) : 1,
                            name: "Restante",
                            itemStyle: { color: "rgba(255, 255, 255, 0.05)" },
                            label: { show: false },
                            tooltip: { show: hasData },
                        },
                    ],
                },
            ],
        }),
        [percentage, read, total, hasData],
    );

    return { option };
};
