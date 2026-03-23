import { useMemo } from "react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import type { ActivityLineItem } from "../charts.types";

export const useActivityHistoryConfig = (data: ActivityLineItem[]) => {
    return useMemo(
        () => ({
            hoverLayerThreshold: 1000,
            tooltip: {
                trigger: "axis",
                backgroundColor: "#1A1625",
                borderColor: "rgba(255, 255, 255, 0.1)",
                borderWidth: 1,
                confine: true,
                textStyle: {
                    color: "#F3E8FF",
                    fontFamily: "Philosopher",
                    fontSize: 12,
                },
                formatter: (params: CallbackDataParams[]) => {
                    const item = params[0];
                    return `
                        <div style="padding: 4px;">
                            <b style="color: #A78BFA;">${item.name}</b><br/>
                            <span style="opacity: 0.8;">${item.value} páginas lidas</span>
                        </div>
                    `;
                },
            },
            grid: {
                left: "5%",
                right: "6%",
                bottom: "3%",
                top: "15%",
                containLabel: true,
            },
            xAxis: {
                type: "category",
                boundaryGap: false,
                data: data.map((d) => d.label),
                axisLine: { lineStyle: { color: "rgba(255,255,255,0.1)" } },
                axisLabel: {
                    color: "rgba(255,255,255,0.5)",
                    fontFamily: "Philosopher",
                    fontSize: 11,
                },
            },
            yAxis: {
                type: "value",
                splitLine: {
                    lineStyle: { color: "rgba(255,255,255,0.05)", type: "dashed" },
                },
                axisLabel: {
                    color: "rgba(255,255,255,0.3)",
                    fontFamily: "Philosopher",
                    fontSize: 10,
                },
            },
            series: [
                {
                    name: "Páginas lidas",
                    type: "line",
                    smooth: true,
                    showSymbol: data.length === 1,
                    connectNulls: true,
                    emphasis: {
                        disabled: true,
                    },
                    itemStyle: { color: "#A78BFA" },
                    lineStyle: {
                        width: 3,
                        color: {
                            type: "linear",
                            x: 0,
                            y: 0,
                            x2: 1,
                            y2: 0,
                            colorStops: [
                                { offset: 0, color: "#6366F1" },
                                { offset: 1, color: "#A78BFA" },
                            ],
                        },
                    },
                    areaStyle: {
                        color: {
                            type: "linear",
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                { offset: 0, color: "rgba(167, 139, 250, 0.2)" },
                                { offset: 1, color: "rgba(99, 102, 241, 0)" },
                            ],
                        },
                    },
                    data: data.map((d) => d.value),
                },
            ],
        }),
        [data],
    );
};
