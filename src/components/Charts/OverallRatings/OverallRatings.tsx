import ReactECharts from "echarts-for-react";
import { Star, Info, Ghost } from "lucide-react";
import type { OverallRatingsProps } from "../charts.types";
import { useOverallRatingsConfig } from "./useOverallRatingsConfig";

const OverallRatings = ({ data }: OverallRatingsProps) => {
    const { option, abandoned } = useOverallRatingsConfig(data);

    return (
        <div className="flex flex-col gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full max-w-md transition-all hover:bg-white/[0.07]">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white">
                <div className="flex items-center gap-2">
                    <Star size={22} className="text-yellow-400 fill-yellow-400" />
                    <h2 className="philosopher-bold text-xl tracking-tight">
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
                    lazyUpdate={true}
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
