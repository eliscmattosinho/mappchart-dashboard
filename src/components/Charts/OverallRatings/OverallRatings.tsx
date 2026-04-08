import { memo } from "react";
import { Ghost, Star } from "lucide-react";

// Componentes de UI
import ChartContainer from "@/components/ChartContainer/ChartContainer";
import Chart from "@components/Charts/Chart";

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
            {/* Gráfico Otimizado */}
            <div className="h-48 w-full">
                <Chart
                    option={option}
                    height="100%"
                    width="100%"
                    lazyUpdate={true}
                    notMerge={true}
                />
            </div>

            {/* Footer (Abandonados) */}
            <div className="flex flex-col items-start justify-start gap-4 pt-4 border-t border-white/10 mt-auto min-[481px]:flex-row min-[481px]:justify-between min-[481px]:flex-nowrap min-[481px]:gap-16">
                <div className="flex items-center justify-center gap-3">
                    <div className="p-2 bg-red-500/30 rounded-lg border border-red-500/20">
                        <Ghost size={20} className="text-red-200/60" />
                    </div>
                    <div className="flex flex-col items-start justify-center gap-1">
                        <p className="text-white/45 text-xs uppercase font-mono tracking-widest leading-none text-left">
                            Abandonados
                        </p>
                        <p className="text-white font-semibold text-sm leading-none">
                            {abandoned} obras
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-white/30 text-xs italic leading-tight text-left">
                        Não contabilizados no gráfico
                    </p>
                </div>
            </div>
        </ChartContainer>
    );
};

export default memo(OverallRatings);
