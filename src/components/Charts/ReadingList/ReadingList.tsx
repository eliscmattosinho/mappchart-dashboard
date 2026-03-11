import ChartContainer from "@components/ChartContainer/ChartContainer";
import { Check, CheckCircle2, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReadingListProps } from "../charts.types";
import BookProgress from "./BookProgress/BookProgress";

const ReadingList = ({ items }: ReadingListProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Colunas para o header
  const columns = [
    {
      id: "status",
      label: "S",
      title: "Status de leitura",
      width: "w-10",
      align: "text-left",
    },
    {
      id: "info",
      label: "Título - Autor(a)",
      title: "Informações da obra",
      width: "",
      align: "text-left",
    },
    {
      id: "rate",
      label: "A",
      title: "Avaliação",
      width: "w-10",
      align: "text-center",
    },
    {
      id: "review",
      label: "R",
      title: "Resenha",
      width: "w-10",
      align: "text-center",
    },
  ];

  const ListBadge = (
    <span
      className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-white/60 font-mono tracking-tighter uppercase"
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
      <div className="w-full overflow-hidden -mt-3.5">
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

        <table className="w-full border-separate border-spacing-y-4 border-spacing-x-0">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.id}
                  className={`${col.width} ${col.align}`}
                  title={col.title}
                >
                  <div
                    className={`inline-flex items-center justify-center text-nowrap bg-white/5 border border-white/10 text-white/75 font-bold
                    ${col.id === "info"
                        ? "px-3 py-2 rounded-md text-[9px] uppercase tracking-widest"
                        : "w-7 h-7 rounded-lg text-[10px] font-mono"
                      }`}
                  >
                    {col.label}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {items.map((book, index) => (
              <tr
                key={index}
                className="group transition-all hover:bg-white/5 cursor-pointer"
              >
                <td
                  className="text-left align-middle"
                  title={
                    book.read ? "Concluído" : `Progresso: ${book.progress}%`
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
                        <BookProgress progress={book.progress} />
                      </div>
                    )}
                  </div>
                </td>

                {/* Info */}
                <td className="px-2 align-middle max-w-0">
                  <p className="text-white/80 text-left font-medium truncate text-base philosopher-regular leading-tight group-hover:text-white transition-colors">
                    {book.title} <span className="text-white/30 mx-1">—</span>{" "}
                    <span className="text-white/40 font-normal group-hover:text-white/60">
                      {book.author}
                    </span>
                  </p>
                </td>

                {/* Rate */}
                <td
                  className="text-center align-middle"
                  title={book.rate ? "Avaliado" : "Não avaliado"}
                >
                  <Check
                    className={`mx-auto transition-all duration-700 ease-out stroke-3 w-5 h-5 ${!isMounted
                        ? "opacity-0 scale-0"
                        : book.rate
                          ? "text-white/70"
                          : "text-white/35"
                      }`}
                  />
                </td>

                {/* Review */}
                <td
                  className="text-center align-middle"
                  title={book.review ? "Resenhado" : "Não resenhado"}
                >
                  <Check
                    className={`mx-auto transition-all duration-700 ease-out stroke-3 w-5 h-5 ${!isMounted
                        ? "opacity-0 scale-0"
                        : book.review
                          ? "text-white/70"
                          : "text-white/35"
                      }`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartContainer>
  );
};

export default ReadingList;
