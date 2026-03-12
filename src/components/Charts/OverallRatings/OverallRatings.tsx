import ChartContainer from "@/components/ChartContainer/ChartContainer";
import ReactECharts from "echarts-for-react";
import { Ghost, Star } from "lucide-react";
import type { OverallRatingsProps } from "../charts.types";
import { useOverallRatingsConfig } from "./useOverallRatingsConfig";

const OverallRatings = ({ data }: OverallRatingsProps) => {
    const { option, abandoned } = useOverallRatingsConfig(data);

    return (
        <ChartContainer
            title="Distribuição de notas"
            icon={<Star size={22} strokeWidth="1.2" />}
            infoText="Visão geral das avaliações registradas no período"
        >
            {/* Gráfico */}
            <div className="h-48 w-full">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                    lazyUpdate={true}
                />
            </div>

            {/* Footer (Abandonados) */}
            <div className="flex items-start justify-between pt-4 border-t border-white/10 mt-auto">
                <div className="flex items-center justify-center gap-3">
                    <div className="p-2 bg-red-500/30 rounded-lg border border-red-500/20">
                        <Ghost size={20} className="text-red-200/60" />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-1">
                        <p className="text-white/45 text-[12px] uppercase font-mono tracking-widest leading-none">
                            Abandonados
                        </p>
                        <p className="text-white font-semibold text-sm leading-none">
                            {abandoned} obras
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-white/30 text-[12px] italic leading-tight">
                        Não contabilizados <br /> no gráfico
                    </p>
                </div>
            </div>
        </ChartContainer>
    );
};

export default OverallRatings;
