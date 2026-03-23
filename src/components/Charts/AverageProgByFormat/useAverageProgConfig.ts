import { useMemo } from "react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import type { AverageProgressByFormat } from "../charts.types";

const displayOrder = ["Físico", "E-book", "Audiobook"];

export const useAverageProgConfig = (data: AverageProgressByFormat[]) => {
    const sortedData = useMemo(() => {
        return displayOrder.map(
            (label) =>
                data.find((d) => d.format === label) || { format: label, average: 0 },
        );
    }, [data]);

    const option = useMemo(
        () => ({
            hoverLayerThreshold: 1000,
            tooltip: {
                show: true,
                trigger: "axis",
                backgroundColor: "#1A1625",
                borderColor: "rgba(255, 255, 255, 0.75)",
                borderWidth: 1,
                textStyle: { color: "#fff", fontSize: 12 },
                axisPointer: { type: "shadow" },
                confine: true,
                enterable: false,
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
                max: 100,
            },
            yAxis: {
                type: "category",
                data: sortedData.map((item) => item.format),
                inverse: true,
                axisLine: { show: true, lineStyle: { color: "#fff", width: 1 } },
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
                    selectedMode: false,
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
        }),
        [sortedData],
    );

    return { option, sortedData };
};
