import { useEffect, useState } from "react";
import { CheckCircle2, Check } from "lucide-react";
import type { ReadingListProps } from "../charts.types";
import BookProgress from "./BookProgress/BookProgress";

const ReadingList = ({ items }: ReadingListProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setIsMounted(true);
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex flex-col justify-start bg-[#F0E6FF] rounded-md p-5 shadow-xl w-full flex-1">
      <h2 className="philosopher-bold text-[#B35F44] text-2xl flex items-center gap-2 text-nowrap">
        Últimas leituras
        <span
          className="text-sm bg-[#B35F44]/15 px-2 py-0.5 rounded-full"
          title="Quantidade de leituras exibidas (máx. 6)"
        >
          ({items.length})
        </span>
      </h2>

      <table className="w-full border-separate border-spacing-y-4">
        <thead>
          <tr className="text-center">
            {/* Status */}
            <th className="w-10" title="Status de leitura ou progresso atual">
              <div className="w-8 h-8 rounded-full bg-[#B35F44] flex items-center justify-center text-white text-xs font-bold shadow-md mx-auto philosopher-bold">
                S
              </div>
            </th>
            {/* Book and author name */}
            <th className="text-left px-2" title="Informações da obra">
              <div className="flex items-center justify-start w-full max-w-fit bg-[#B35F44] text-white px-5 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-sm philosopher-bold">
                Título - Autor(a)
              </div>
            </th>
            {/* Rate */}
            <th className="w-10" title="Indica se você avaliou o livro">
              <div className="w-8 h-8 rounded-full bg-[#B35F44] flex items-center justify-center text-white text-xs font-bold shadow-md mx-auto philosopher-bold">
                A
              </div>
            </th>
            {/* Review */}
            <th className="w-10" title="Indica se você escreveu uma resenha">
              <div className="w-8 h-8 rounded-full bg-[#B35F44] flex items-center justify-center text-white text-xs font-bold shadow-md mx-auto philosopher-bold">
                R
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((book, index) => {
            const fullInfo = `${book.title} - ${book.author}`;

            return (
              <tr
                key={index}
                className="group transition-all hover:translate-x-1 cursor-pointer"
              >
                {/* Check || Progress bar */}
                <td
                  className="text-center align-middle"
                  title={
                    book.read ? "Concluído" : `Progresso: ${book.progress}%`
                  }
                >
                  <div
                    className={`transition-all duration-700 ${isMounted ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
                  >
                    {book.read ? (
                      <CheckCircle2
                        fill="currentColor"
                        className="w-7 h-7 text-[#5D3E8C] stroke-white/85 mx-auto"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <BookProgress progress={book.progress} />
                    )}
                  </div>
                </td>

                {/* Book and Author name */}
                <td className="px-2 align-middle max-w-0" title={fullInfo}>
                  <p className="text-[#B35F44] font-semibold truncate text-lg philosopher-regular leading-tight">
                    {book.title} -{" "}
                    <span className="opacity-80">{book.author}</span>
                  </p>
                </td>

                {/* Rate */}
                <td
                  className="text-center align-middle"
                  title={book.rate ? "Avaliado" : "Não avaliado"}
                >
                  <Check
                    className={`mx-auto transition-all duration-700 ease-out stroke-3 ${!isMounted
                        ? "w-0 h-0 opacity-0 scale-0"
                        : book.rate
                          ? "w-5 h-5 text-[#5D3E8C] opacity-100 scale-100"
                          : "w-5 h-5 text-black opacity-15 scale-100"
                      }`}
                  />
                </td>

                {/* Review */}
                <td
                  className="text-center align-middle"
                  title={book.review ? "Resenhado" : "Não resenhado"}
                >
                  <Check
                    className={`mx-auto transition-all duration-700 ease-out stroke-3 ${!isMounted
                        ? "w-0 h-0 opacity-0 scale-0"
                        : book.review
                          ? "w-5 h-5 text-[#5D3E8C] opacity-100 scale-100"
                          : "w-5 h-5 text-black opacity-15 scale-100"
                      }`}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ReadingList;
