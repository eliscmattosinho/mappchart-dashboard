const MEDAL_COLORS = [
  "D4AF37", // Gold
  "C0C0C0", // Silver
  "CD7F32", // Bronze
];

/**
 * Gera a URL do avatar com a cor da medalha correspondente à posição
 */
export const getAuthorPhoto = (name: string, index: number): string => {
  // Garante que se o index for > 2, ele não quebre
  const bgColor = MEDAL_COLORS[index] || MEDAL_COLORS[0];

  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name,
  )}&background=${bgColor}&color=fff&bold=true`;
};
