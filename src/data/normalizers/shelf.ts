import { trim } from "@/utils/parseUtils";

/**
 * Preserva o nome da estante
 */
export const normalizeShelf = (shelf: string): string => {
    const name = trim(shelf);

    return name || "Sem Estante";
};

/**
 * Visibilidade
 */
export const normalizeVisibility = (
    visibility: string,
): "public" | "private" => {
    const val = trim(visibility).toLowerCase();

    if (val === "publico" || val === "public") return "public";

    return "private";
};
