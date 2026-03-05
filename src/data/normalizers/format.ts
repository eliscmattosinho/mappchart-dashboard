import { trim } from "@/utils/parseUtils";

export type FormatType = "physical" | "ebook" | "audio" | "unknown";

//@TODO dev Mapp: "pode ter a relação com físico, mas tem quem usa páginas mesmo lendo ebook, e tem quem usa porcentagem mesmo ouvindo áudiobook, então são informações distintas apesar de relacionadas". Fazer manual para MappChart? 

const FORMAT_MAP: Record<string, FormatType> = {
  "0": "physical", //páginas
  "1": "ebook", //porcentagem
  "2": "audio", //minutagem
};

export const normalizeFormat = (value: string): FormatType => {
  const cleaned = trim(value);
  return FORMAT_MAP[cleaned] ?? "unknown";
};
