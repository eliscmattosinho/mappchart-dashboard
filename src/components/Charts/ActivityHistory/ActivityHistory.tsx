import ReactECharts from "echarts-for-react";
import type { CallbackDataParams } from "echarts/types/dist/shared";
import { Activity, Info } from "lucide-react";
import type { ActivityHistoryProps } from "../charts.types";

const ActivityHistory = ({ data }: ActivityHistoryProps) => {
    const option = {
        tooltip: {
            trigger: "axis",
            backgroundColor: "#1A1625",
            borderColor: "rgba(255, 255, 255, 0.1)",
            borderWidth: 1,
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
            left: "3%",
            right: "4%",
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
                name: "Páginas Lidas",
                type: "line",
                smooth: true, //linha curva
                showSymbol: false,
                symbol: "circle",
                symbolSize: 8,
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
    };

    return (
        <div className="flex flex-col gap-4 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full flex-1 transition-all hover:bg-white/[0.07]">
            <div className="flex items-center justify-between flex-wrap gap-1">
                <div className="flex items-center gap-2 text-white">
                    <Activity size={20} className="text-white" />
                    <h2 className="philosopher-bold text-xl tracking-tight">
                        Fluxo de leitura
                    </h2>
                    <span
                        title="Volume de páginas por período"
                        className="opacity-75 transition-opacity hover:opacity-100 cursor-help"
                    >
                        <Info size={14} />
                    </span>
                </div>
                <div className="flex items-center justify-center px-3 py-1 bg-purple-500/45 rounded-full border border-purple-500/50">
                    <span className="text-[10px] text-white/75 font-mono uppercase tracking-widest">
                        Páginas / Tempo
                    </span>
                </div>
            </div>

            <div className="h-64 w-full">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                    lazyUpdate={true}
                />
            </div>
        </div>
    );
};

export default ActivityHistory;
