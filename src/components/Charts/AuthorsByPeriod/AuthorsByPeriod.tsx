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
        <div className="flex flex-col gap-3">
            <div className="flex items-center justify-start gap-2 text-white philosopher-bold text-base min-[481px]:text-lg md:text-xl tracking-tight">
                <Award
                    className="text-white w-4 h-4 min-[481px]:w-5 min-[481px]:h-5"
                    strokeWidth={1.5}
                />

                <h3>Top 3 autores(as)</h3>

                <span
                    className="cursor-help opacity-75 transition-opacity hover:opacity-100"
                    title="Autores com mais obras no período"
                >
                    <Info className="w-4 h-4" />
                </span>
            </div>

            {/* Lista de cards */}
            <div className="flex flex-col gap-3">
                {items.map((item, index) => {
                    const style = medalStyles[index] || medalStyles[0];

                    return (
                        <div key={item.author} className="group relative">
                            <div
                                className={`absolute top-1/2 -translate-y-1/2 opacity-0 transition-all duration-500 ease-in-out group-hover:opacity-100 ${style.text}`}
                            >
                                <Award
                                    size={20}
                                    fill="currentColor"
                                    stroke="#fff"
                                    strokeWidth={1.2}
                                    className="opacity-80"
                                />
                            </div>

                            {/* CARD */}
                            <div className="relative z-10 flex items-center gap-3 min-[481px]:gap-4 bg-white/5 p-3 rounded-xl border border-white/10 transition-all duration-500 ease-in-out group-hover:translate-x-6 group-hover:bg-white/10 group-hover:border-white/65 shadow-lg cursor-pointer">
                                <div className="relative shrink-0">
                                    <div
                                        className={`w-10 h-10 min-[481px]:w-12 min-[481px]:h-12 rounded-full border-2 ${style.border} overflow-hidden shadow-inner shrink-0`}
                                    >
                                        <img
                                            src={getAuthorPhoto(item.author, index)}
                                            alt={item.author}
                                            className="w-full h-full object-cover block"
                                        />
                                    </div>

                                    {/* Badge de posição */}
                                    <span
                                        className={`pointer-events-none absolute -top-1 -left-1 z-20 flex h-4 w-4 min-[481px]:h-5 min-[481px]:w-5 items-center justify-center rounded-full ${style.badge} backdrop-blur-md text-[10px] min-[481px]:text-[12px] font-bold text-white shadow-xl border border-white/55`}
                                    >
                                        {item.position}
                                    </span>
                                </div>

                                {/* Informações do autor */}
                                <div className="flex flex-col items-start justify-center overflow-hidden">
                                    <span
                                        className="text-white philosopher-bold text-sm min-[481px]:text-base md:text-lg leading-tight truncate max-w-40"
                                        title={item.author}
                                    >
                                        {item.author}
                                    </span>
                                    <p className="text-white/55 text-[10px] min-[481px]:text-xs uppercase tracking-[0.15em] font-mono font-medium">
                                        {item.totalBooks} {item.totalBooks === 1 ? "obra" : "obras"}
                                    </p>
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
