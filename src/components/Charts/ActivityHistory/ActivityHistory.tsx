import ReactECharts from "echarts-for-react";
import { Activity, Info } from "lucide-react";
import type { ActivityHistoryProps } from "../charts.types";
import { useActivityHistoryConfig } from "./useActivityHistoryConfig";

const ActivityHistory = ({ data }: ActivityHistoryProps) => {
    const option = useActivityHistoryConfig(data);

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
