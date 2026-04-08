import { memo } from "react";
import { BookOpen, Headphones } from "lucide-react";

// Componentes de UI
import ChartContainer from "@/components/ChartContainer/ChartContainer";
import Chart from "@components/Charts/Chart";

import type { ReadingProgressProps } from "../charts.types";
import { useReadingProgressConfig } from "./useReadingProgressConfig";

const ReadingProgress = ({ data }: ReadingProgressProps) => {
    const { read, total, audioMetrics } = data;
    const { option } = useReadingProgressConfig(data);

    // Cálculo de páginas restantes (apenas para físico/ebook)
    const remaining = Math.max(0, (total || 0) - (read || 0));

    const audioTime = audioMetrics?.formattedTime || "0m";
    const audioPercent = audioMetrics?.percentage || 0;
    const audioTotal = audioMetrics?.formattedTotalTime || "0m";

    return (
        <ChartContainer
            title="Progresso de leitura"
            icon={<BookOpen size={22} strokeWidth="1.2" />}
            infoText="Visão geral do progresso acumulado (Páginas e Áudio)"
            className="flex-1 max-w-none"
        >
            {/* Gráfico donut central otimizado */}
            <div className="h-38 w-full relative">
                <Chart
                    option={option}
                    height="100%"
                    width="100%"
                    notMerge={true}
                    lazyUpdate={true}
                />
            </div>

            {/* Audio insight - separador visual entre gráfico e footer */}
            <div className="mt-4 py-2 border-y border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/80">
                    <Headphones size={14} strokeWidth={2} />
                    <p className="text-sm uppercase tracking-widest font-mono font-bold">
                        Tempo de áudio
                    </p>
                </div>

                <p
                    className="text-white text-sm font-bold font-mono cursor-help"
                    title={`Duração total: ${audioTotal}`}
                >
                    {audioTime}
                    <span className="ml-2 text-white/75 font-normal italic">
                        ({audioPercent}%)
                    </span>
                </p>
            </div>

            {/* Footer metrics (Físico / E-book) */}
            <div className="flex justify-between items-end gap-4 mt-6">
                <div className="flex flex-col items-start gap-1 min-w-0">
                    <h4 className="text-white/45 text-left text-xs uppercase tracking-widest font-mono leading-none w-full">
                        Lidas
                    </h4>
                    <p
                        className="text-white font-bold text-xs whitespace-nowrap cursor-help"
                        title={`Total do acervo: ${total.toLocaleString()} páginas`}
                    >
                        {(read || 0).toLocaleString()}{" "}
                        <span className="text-white/45 font-normal text-xs uppercase">
                            págs
                        </span>
                    </p>
                </div>

                <div className="text-right shrink-0">
                    <p
                        className="text-white/65 text-xs font-mono font-medium italic whitespace-nowrap cursor-help"
                        title={`Faltam ${remaining.toLocaleString()} de ${total.toLocaleString()} páginas`}
                    >
                        {remaining.toLocaleString()} p. restantes
                    </p>
                </div>
            </div>
        </ChartContainer>
    );
};

export default memo(ReadingProgress);
