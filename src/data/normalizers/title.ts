import { trim } from "@/utils/parseUtils";

/**
 * Normaliza títulos de livros/obras:
 * - Remove termos técnicos e metadados (Volume, Edição, etc.)
 * - Aplica Title Case respeitando exceções (preposições, artigos)
 * - Garante maiúscula após pontuação de subtítulo (: ou —)
 */
export const normalizeTitle = (rawTitle: string): string => {
    let title = trim(rawTitle);
    if (!title || title === '""') return "Título Desconhecido";

    // Limpeza de subtítulos técnicos
    // Remove tudo após :, — ou - se for seguido de palavras-chave técnicas
    title = title.replace(/[:—-]\s*(Livro|Vol|Edição|Série|Book|#).*$/gi, "");
    
    // Remove parênteses que contenham termos técnicos
    title = title.replace(
        /\s*\([^)]*(Livro|Série|Coleção|Book|Vol|#)[^)]*\)/gi,
        "",
    );
    
    // Remove parênteses genéricos no final do título
    title = title.replace(/\s*\(.*?\)$/g, "");
    
    // Remove numeração estilo ", #123"
    title = title.replace(/,\s*#\d+/g, "");

    // Preparação para Title Case
    // split com filter(Boolean) remove espaços extras e evita índices vazios
    const words = title.toLowerCase().split(/\s+/).filter(Boolean);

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

    // Processamento de Capitalização
    const formattedTitle = words
        .map((word, index) => {
            // Primeira palavra sempre maiúscula
            if (index === 0) return capitalize(word);

            // Verifica se a palavra anterior termina com pontuação que exige maiúscula
            const previousWord = words[index - 1];
            const isAfterSubtitleMarker = /[:\-—]$/.test(previousWord);

            // Capitaliza se:
            // - Estiver logo após um marcador de subtítulo (ex: "Título: O Subtítulo")
            // - NÃO for uma das exceções (preposição, artigo, etc.)
            if (isAfterSubtitleMarker || !exceptions.includes(word)) {
                return capitalize(word);
            }

            return word;
        })
        .join(" ");

    return trim(formattedTitle);
};

/**
 * Helper capitalizer
 */
const capitalize = (word: string): string => {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
};