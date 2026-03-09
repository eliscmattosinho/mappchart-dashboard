import { Book, Tablet, AudioLines, Info } from "lucide-react";
import type { ReadByFormatProps } from "../charts.types";

/**
 * Mapeia as chaves brutas da lógica para labels e ícones
 * Ordem visual: Físico -> E-book -> Audiobook
 */
const FORMAT_CONFIG = [
    { key: "physical", label: "Físico", icon: Book },
    { key: "ebook", label: "E-book", icon: Tablet },
    { key: "audio", label: "Audiobook", icon: AudioLines },
];

const ReadByFormat = ({ items }: ReadByFormatProps) => {
    return (
        <div className="flex flex-col gap-1 w-full max-w-fit">
            <div className="flex items-center gap-2 text-[#F0E6FF] philosopher-bold text-2xl">
                <h2>Consumo por formato</h2>
                <span
                    className="cursor-help opacity-75 transition-opacity hover:opacity-100"
                    title="Distribuição de leitura por tipo de mídia no período"
                >
                    <Info size={16} />
                </span>
            </div>

            <div className="flex items-center gap-8">
                {FORMAT_CONFIG.map(({ key: configKey, label, icon: Icon }) => {
                    const foundItem = items.find(
                        (i) => i.key.toLowerCase() === configKey.toLowerCase(),
                    );

                    const percentage = foundItem ? Math.round(foundItem.value) : 0;

                    const countMatch = foundItem?.label.match(/\((\d+)\)/);
                    const countSuffix = countMatch ? ` ${countMatch[0]}` : " (0)";

                    return (
                        <div
                            key={configKey}
                            className="group flex items-center gap-2 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                            title={`${label}${countSuffix}`}
                        >
                            <Icon
                                size={25}
                                className="text-[#F0E6FF] opacity-75 group-hover:opacity-100 transition-opacity drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
                                strokeWidth={1.5}
                            />
                            <span className="text-[#F0E6FF] opacity-75 group-hover:opacity-100 text-md tracking-tight">
                                {percentage}%
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ReadByFormat;
