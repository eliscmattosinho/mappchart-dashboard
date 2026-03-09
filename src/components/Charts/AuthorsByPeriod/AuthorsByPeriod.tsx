import { getAuthorPhoto } from "@utils/imageUtils";
import { Info, Award } from "lucide-react";
import type { AuthorsByPeriodProps } from "../charts.types";

const medalStyles = [
    {
        border: "border-[#D4AF37]/40",
        badge: "bg-[#D4AF37]/15",
        text: "text-[#D4AF37]",
    },
    {
        border: "border-[#C0C0C0]/40",
        badge: "bg-[#C0C0C0]/15",
        text: "text-[#C0C0C0]",
    },
    {
        border: "border-[#CD7F32]/40",
        badge: "bg-[#CD7F32]/15",
        text: "text-[#CD7F32]",
    },
];

export const AuthorsByPeriod = ({ items }: AuthorsByPeriodProps) => {
    if (!items?.length) return null;

    return (
        <div className="flex flex-col gap-2 min-w-70">
            {/* Header do ranking */}
            <div className="flex items-center justify-start gap-1 text-white philosopher-bold text-2xl">
                <Award className="text-white" size={22} strokeWidth={1.5} />

                <h3>Autores do período</h3>

                <span
                    className="cursor-help opacity-75 transition-opacity hover:opacity-100 mx-1"
                    title="Autores com mais leituras no período"
                >
                    <Info size={16} />
                </span>
            </div>

            {/* Lista de cards */}
            <div className="flex flex-col gap-3">
                {items.map((item, index) => {
                    const style = medalStyles[index] || medalStyles[0];

                    return (
                        <div key={item.author} className="group relative ">
                            {/* MEDALHA */}
                            <div
                                className={`absolute left-2 top-1/2 -translate-y-1/2 opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100 ${style.text}`}
                            >
                                <Award
                                    size={22}
                                    fill="currentColor"
                                    stroke="#fff"
                                    strokeWidth={1.2}
                                    className="opacity-80"
                                />
                            </div>

                            {/* CARD */}
                            <div className="relative z-10 flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/10 transition-all duration-500 ease-in-out group-hover:translate-x-10 group-hover:bg-white/10 group-hover:border-purple-500/30 shadow-lg cursor-pointer">
                                <div className="relative shrink-0">
                                    {/* Moldura da imagem */}
                                    <div
                                        className={`w-12 h-12 rounded-full border-2 ${style.border} overflow-hidden shadow-inner`}
                                    >
                                        <img
                                            src={getAuthorPhoto(item.author, index)}
                                            alt={item.author}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    {/* Badge de posição */}
                                    <span
                                        className={`pointer-events-none absolute -top-1 -left-1 z-20 flex h-5 w-5 items-center justify-center rounded-full ${style.badge} backdrop-blur-md text-[10px] font-bold text-white shadow-xl border border-white/30`}
                                    >
                                        {item.position}
                                    </span>
                                </div>

                                {/* Informações do autor */}
                                <div className="flex flex-col items-start justify-center">
                                    <span
                                        className="text-white philosopher-bold text-lg leading-tight truncate max-w-40"
                                        title={item.author}
                                    >
                                        {item.author}
                                    </span>
                                    <span className="text-white/55 text-xs uppercase tracking-[0.15em] font-medium">
                                        {item.totalBooks} {item.totalBooks === 1 ? "obra" : "obras"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AuthorsByPeriod;
