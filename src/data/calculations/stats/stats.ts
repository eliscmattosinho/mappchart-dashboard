import { formatMinutes } from "@/utils/parseUtils";
import type { NormalizedEntry } from "@data/types";
import type { AudioMetrics } from "./stats.types";

/**
 * IMPLEMENTAÇÃO LIMITADA: A precisão depende do preenchimento correto do CSV - para que funcionasse o usuário teria que sempre marcar o progresso de um audiobook (modo de leitura) por minutagem/2
 * -> Atualmente, o MappChart assume que entradas marcadas como 'audio'/2 utilizam minutos tanto para 'readPages' quanto para 'totalPages'.
 * * @TODO: Validar se outro formato de exportação oferece campos nativos de duração/formato
 */

/**
 * Calcula métricas específicas para audiobooks (progresso em minutos)
 */
export const getAudiobookProgressData = (
  entries: NormalizedEntry[],
): AudioMetrics => {
  // Filtra apenas entradas de áudio
  const audioEntries = entries.filter((e) => e.format === "audio");

  // Acumula tempo lido e duração total (tratando como minutos)
  const totalListened = audioEntries.reduce(
    (acc, curr) => acc + (Number(curr.readPages) || 0),
    0,
  );

  const totalDuration = audioEntries.reduce(
    (acc, curr) => acc + (Number(curr.totalPages) || 0),
    0,
  );

  const percentage =
    totalDuration > 0 ? Math.round((totalListened / totalDuration) * 100) : 0;

  return {
    totalMinutesRead: Math.round(totalListened),
    totalMinutesRemaining: Math.max(
      0,
      Math.round(totalDuration - totalListened),
    ),
    percentage: Math.min(percentage, 100),
    formattedTime: formatMinutes(totalListened),
    formattedTotalTime: formatMinutes(totalDuration),
  };
};
