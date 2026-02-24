import { trim } from "@/utils/parsers";

export type FormatType = "ebook" | "physical" | "audio" | "unknown";

const FORMAT_MAP: Record<string, FormatType> = {
  "0": "ebook",
  "1": "physical",
  "2": "audio",
};

export const normalizeFormat = (value: string): FormatType => {
  const cleaned = trim(value);
  return FORMAT_MAP[cleaned] ?? "unknown";
};
