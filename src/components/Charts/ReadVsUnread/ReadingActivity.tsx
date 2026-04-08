import { memo } from "react";
import { BookCheck } from "lucide-react";

// Componentes de UI
import ChartContainer from "@components/ChartContainer/ChartContainer";
import ShelfFilter from "@components/FilterBar/ShelfFilter";
import Chart from "@components/Charts/Chart";

import type { ReadVsUnreadProps } from "../charts.types";
import { useReadingActivityConfig } from "./useReadingActivityConfig";

const ReadingActivity = ({ data, onShelfChange }: ReadVsUnreadProps) => {
    const { chartData, shelves, selectedShelf } = data;

    const { option, read, unread, total, percentage } =
        useReadingActivityConfig(chartData);

    return (
        <ChartContainer
            title="Taxa de leitura"
            icon={<BookCheck size={22} strokeWidth="1.2" />}
            infoText="Comparação entre livros concluídos e pendentes"
        >
            <div className="flex justify-center min-[481px]:justify-end">
                <ShelfFilter
                    shelves={shelves}
                    selected={selectedShelf}
                    onChange={onShelfChange}
                />
            </div>

            <div className="h-40 w-full relative">
                <Chart
                    option={option}
                    height="100%"
                    width="100%"
                    lazyUpdate={true}
                    notMerge={true}
                />
            </div>

            {/* Stats individuais */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 mt-auto">
                {/* Lidos */}
                <div className="flex flex-col p-3 bg-white/5 rounded-xl border border-white/5 transition-colors hover:border-white/20">
                    <div className="flex items-center flex-wrap justify-between gap-2 mb-2">
                        <span className="text-white/45 text-xs uppercase font-mono tracking-widest text-left leading-normal">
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
                    <div className="flex items-center flex-wrap justify-between gap-2 mb-2">
                        <span className="text-white/45 text-xs uppercase font-mono tracking-widest text-left leading-normal">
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

            {/* Rodapé informativo */}
            <div className="text-center mt-2">
                <p className="text-white/75 text-[12px] italic font-mono">
                    Total de{" "}
                    <span className="text-white font-semibold">{total} obras</span>{" "}
                    analisadas
                    {selectedShelf !== "all" && (
                        <>
                            {" "}
                            na estante{" "}
                            <span className="text-white font-semibold">
                                "{selectedShelf}"
                            </span>
                        </>
                    )}
                    .
                </p>
            </div>
        </ChartContainer>
    );
};

export default memo(ReadingActivity);
