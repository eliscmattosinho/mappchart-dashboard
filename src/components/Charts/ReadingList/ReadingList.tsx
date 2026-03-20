import ChartContainer from "@components/ChartContainer/ChartContainer";
import { Check, CheckCircle2, Copy, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReadingListProps } from "../charts.types";
import BookProgress from "./BookProgress/BookProgress";

import "./ReadingList.css";

const ReadingList = ({ items }: ReadingListProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  /**
   * Helper para formatar o progresso do tooltip exatamente como o Hook faz
   */
  const formatProgressLabel = (
    current: number,
    total: number,
    mode: string,
  ) => {
    if (mode === "percentage" || total <= 0) {
      return `${current.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
    }
    const percentage = Math.min(Math.max((current / total) * 100, 0), 100);
    return `${percentage.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  };

  const ListBadge = (
    <span
      className="text-[12px] bg-white/10 px-2 py-0.5 rounded-full text-white/60 font-mono tracking-tighter uppercase"
      title="Quantidade de leituras exibidas (máx. 6)"
    >
      {items.length} itens
    </span>
  );

  return (
    <ChartContainer
      title="Últimas leituras"
      icon={<ListChecks size={22} strokeWidth="1.2" />}
      tag={ListBadge}
      className="flex-1 max-w-none"
    >
      <div className="w-full overflow-x-auto overflow-y-hidden -mt-3.5 scrollbar-hide scrollbar-white">
        <svg width="0" height="0" className="absolute">
          <defs>
            <linearGradient
              id="purpleGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>

        <div className="min-w-3/4 md:min-w-full flex flex-col mb-4">
          {/* Header */}
          <div className="grid grid-cols-[40px_40px_40px_1fr] md:grid-cols-[40px_1fr_40px_40px] items-center py-4">
            <div
              className="flex justify-start md:order-1"
              title="Status de leitura"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-white/75 font-bold text-[12px] font-mono flex items-center justify-center uppercase">
                S
              </div>
            </div>

            <div
              className="px-4 flex justify-start order-4 md:order-2"
              title="Informações da obra"
            >
              <div className="inline-flex px-3 py-2 rounded-md bg-white/5 border border-white/10 text-white/75 font-bold text-[9px] uppercase tracking-widest">
                Título - Autor(a)
              </div>
            </div>

            <div
              className="flex justify-center order-2 md:order-3"
              title="Avaliação"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-white/75 font-bold text-[12px] font-mono flex items-center justify-center uppercase">
                A
              </div>
            </div>

            <div
              className="flex justify-center order-3 md:order-4"
              title="Resenha"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 text-white/75 font-bold text-[12px] font-mono flex items-center justify-center uppercase">
                R
              </div>
            </div>
          </div>

          {/* Linhas de Dados */}
          <div className="flex flex-col gap-4">
            {items.map((book, index) => (
              <div
                key={index}
                className="grid grid-cols-[40px_40px_40px_1fr] md:grid-cols-[40px_1fr_40px_40px] items-center group transition-all hover:bg-white/5 cursor-pointer py-1 rounded-xl"
              >
                {/* Status */}
                <div
                  className="flex justify-start md:order-1"
                  title={
                    book.read
                      ? "Concluído"
                      : `Progresso: ${formatProgressLabel(book.progressCurrent, book.progressTotal, book.readingMode)}`
                  }
                >
                  <div
                    className={`transition-all duration-700 ${isMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                  >
                    {book.read ? (
                      <CheckCircle2
                        className="w-6 h-6 text-white/80"
                        stroke="white"
                        fill="url(#purpleGradient)"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <div className="w-6 h-6">
                        <BookProgress
                          current={book.progressCurrent}
                          total={book.progressTotal}
                          mode={book.readingMode}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="px-4 overflow-hidden order-4 md:order-2 flex items-center justify-between group/info">
                  <p
                    className="text-white/80 text-left font-medium truncate text-base philosopher-regular leading-tight group-hover:text-white transition-colors"
                    title={`${book.title} - ${book.author}`}
                  >
                    {book.title} <span className="text-white/30 mx-1">—</span>{" "}
                    <span className="text-white/40 font-normal group-hover:text-white/60">
                      {book.author}
                    </span>
                  </p>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(`${book.title} - ${book.author}`, index);
                    }}
                    className="ml-1 p-1.5 rounded-md hover:bg-white/10 text-white/20 hover:text-white/80 transition-all opacity-0 group-hover/info:opacity-100 cursor-pointer"
                    title="Copiar título e autor"
                  >
                    {copiedIndex === index ? (
                      <Check size={14} className="text-green-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>

                {/* Rate */}
                <div
                  className="flex justify-center order-2 md:order-3"
                  title={book.rate ? "Avaliado" : "Não avaliado"}
                >
                  <Check
                    className={`transition-all duration-700 ease-out stroke-3 w-5 h-5 ${!isMounted
                        ? "opacity-0 scale-0"
                        : book.rate
                          ? "text-white/70"
                          : "text-white/35"
                      }`}
                  />
                </div>

                {/* Review */}
                <div
                  className="flex justify-center order-3 md:order-4"
                  title={book.review ? "Resenhado" : "Não resenhado"}
                >
                  <Check
                    className={`transition-all duration-700 ease-out stroke-3 w-5 h-5 ${!isMounted
                        ? "opacity-0 scale-0"
                        : book.review
                          ? "text-white/70"
                          : "text-white/35"
                      }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ChartContainer>
  );
};

export default ReadingList;
