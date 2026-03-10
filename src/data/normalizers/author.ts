import { trim } from "@/utils/parseUtils";

/**
 * Normaliza o nome do autor para evitar duplicidade por acentuação,
 * espaços extras ou formatação inconsistente.
 */
export const normalizeAuthor = (rawAuthor: string): string => {
  let cleanAuthor = trim(rawAuthor);

  // Tratamento de valores vazios ou aspas residuais do CSV
  if (!cleanAuthor || cleanAuthor === '""' || cleanAuthor === "''") {
    return "Autor Desconhecido";
  }

  /**
   * -> REMOVE ACENTOS E DIACRÍTICOS (Autores com nomes chineses/estrangeiros)
   * -> O normalize("NFD") decompõe caracteres como 'ò' em 'o' + 'accent'
   * -> O replace/[\u0300-\u036f]/ remove esses acentos combinados
   */
  cleanAuthor = cleanAuthor.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Padroniza apóstrofos e remove caracteres especiais de pontuação
  cleanAuthor = cleanAuthor.replace(/[´`’‘]/g, "'");

  const hasUpperCase = /[A-Z]/.test(cleanAuthor);
  const hasLowerCase = /[a-z]/.test(cleanAuthor);

  // Se já estiver em Mix Case, retorna o texto limpo
  if (hasUpperCase && hasLowerCase) return cleanAuthor;

  // Capitalização para nomes em ALL CAPS ou all lowercase
  return (
    cleanAuthor
      .toLowerCase()
      .split(" ")
      .filter(Boolean)
      .map((word) => {
        // Partículas que devem permanecer em minúsculo
        const particles = ["de", "da", "do", "dos", "das", "von", "van"];
        if (particles.includes(word)) return word;

        // Trata nomes compostos com hífen ou apóstrofo (ex: O'Brian, Jean-Luc)
        if (/[-']/.test(word)) {
          return word
            .split(/([-'])/)
            .map((part) => {
              // Se a parte for o próprio separador, deixa
              if (/([-'])/.test(part)) return part;
              // se não, capitaliza a primeira letra
              return part.charAt(0).toUpperCase() + part.slice(1);
            })
            .join("");
        }

        // Capitaliza a primeira letra da palavra
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(" ")
      // Garante que iniciais (ex: J.R.R. Tolkien) fiquem em maiúsculo
      .replace(/([a-z])\./gi, (match) => match.toUpperCase())
  );
};
