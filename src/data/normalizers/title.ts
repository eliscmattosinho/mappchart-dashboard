import { trim } from "@/utils/parsers";

export const normalizeTitle = (rawTitle: string): string => {
    let title = trim(rawTitle);
    if (!title || title === '""') return "Título Desconhecido";

    // Remove subtítulos técnicos (Livro, Vol, etc)
    title = title.replace(/[:—-]\s*(Livro|Vol|Edição|Série|Book|#).*$/gi, "");
    title = title.replace(
        /\s*\([^)]*(Livro|Série|Coleção|Book|Vol|#)[^)]*\)/gi,
        "",
    );
    title = title.replace(/\s*\(.*?\)$/g, "");
    title = title.replace(/,\s*#\d+/g, "");

    // Title Case
    const words = title.toLowerCase().split(/\s+/);

    const exceptions = [
        // Português
        "a", "o", "as", "os", 
        "de", "do", "da", "dos", "das", 
        "em", "no", "na", "nos", "nas",
        "um", "uma", "uns", "umas",
        "e", "com", "por", "pelo", "pela", "pelos", "pelas",
        "para", "pra", "até",

        // Inglês
        "a", "an", "the",
        "and", "but", "for", "or", "nor",
        "as", "at", "by", "for", "from", "in", "of", "on", "per", "to", "with"
    ];

    const formattedTitle = words
        .map((word, index) => {
            if (index === 0) return word.charAt(0).toUpperCase() + word.slice(1);

            if (exceptions.includes(word)) return word;

            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");

    return trim(formattedTitle);
};
