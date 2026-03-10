import ReactECharts from "echarts-for-react";
import { BookCheck, Info } from "lucide-react";
import type { ReadVsUnreadProps } from "../charts.types";
import { useReadingActivityConfig } from "./useReadingActivityConfig";

const ReadingActivity = ({ data }: ReadVsUnreadProps) => {
    const { option, read, unread, total, percentage } =
        useReadingActivityConfig(data);

    return (
        <div className="flex flex-col gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 shadow-xl w-full max-w-md transition-all hover:bg-white/[0.07]">
            {/* Header */}
            <div className="flex items-center justify-start gap-2 text-white">
                <BookCheck size={22} className="text-white" strokeWidth="1.2" />
                <h2 className="philosopher-bold text-xl tracking-tight text-nowrap">
                    Taxa de leitura
                </h2>
                <span title="Comparação entre livros concluídos e pendentes">
                    <Info
                        size={16}
                        className="opacity-50 cursor-help hover:opacity-100 transition-opacity"
                    />
                </span>
            </div>

            {/* Gráfico */}
            <div className="h-40 w-full relative">
                <ReactECharts
                    option={option}
                    style={{ height: "100%", width: "100%" }}
                    lazyUpdate={true}
                />
            </div>

            {/* Stats individuais */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 mt-auto">
                {/* Lidos */}
                <div className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:border-white/20">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-white/45 text-[12px] uppercase font-mono tracking-widest leading-none">
                            Lidos
                        </span>
                        <span className="text-white/85 text-xs font-bold">
                            {percentage}%
                        </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-white font-semibold text-xl">{read}</span>
                        <span className="text-white/40 text-xs">obras</span>
                    </div>
                </div>

                {/* Não lidos */}
                <div className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:border-white/20">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-white/45 text-[12px] uppercase font-mono tracking-widest leading-none">
                            Não lidos
                        </span>
                        <span className="text-white/85 text-xs font-semibold">
                            {100 - percentage}%
                        </span>
                    </div>
                    <div className="flex items-baseline gap-1">
                        <span className="text-white font-semibold text-xl">{unread}</span>
                        <span className="text-white/40 text-xs">obras</span>
                    </div>
                </div>
            </div>

            {/* Totalizador */}
            <div className="text-center">
                <p className="text-white/75 text-[10px] italic">
                    Total de{" "}
                    <span className="text-white font-semibold">{total} obras</span>{" "}
                    analisadas no período.
                </p>
            </div>
        </div>
    );
};

export default ReadingActivity;
