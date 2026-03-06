import { trim } from "@/utils/parseUtils";

export const normalizeAuthor = (rawAuthor: string): string => {
  let cleanAuthor = trim(rawAuthor);

  if (!cleanAuthor || cleanAuthor === '""' || cleanAuthor === '""')
    return "Autor Desconhecido";

  // Troca acentos agudos ou apóstrofos "tortos" por apóstrofo padrão
  cleanAuthor = cleanAuthor.replace(/[´`’‘]/g, "'");

  const hasUpperCase = /[A-Z]/.test(cleanAuthor);
  const hasLowerCase = /[a-z]/.test(cleanAuthor);

  // Se já estiver formatado (Mix Case), retorna o texto padronizado
  if (hasUpperCase && hasLowerCase) return cleanAuthor;

  return cleanAuthor
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => {
      const particles = ["de", "da", "do", "dos", "das", "von", "van"];
      if (particles.includes(word)) return word;

      //  apóstrofo padrão e o hífen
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

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ")
    .replace(/([a-z])\./gi, (match) => match.toUpperCase());
};
