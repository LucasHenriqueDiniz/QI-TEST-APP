import type { HistoryItem } from "../types/storage.ts";

/**
 * Abaixo deste percentil nada fala em "melhor que N%": o herói mostra o ponto
 * forte, e a imagem e o texto compartilhados só a pontuação.
 */
export const PERCENTILE_LINE_MIN = 30;

type Translate = (key: string, values?: Record<string, number>) => string;

/**
 * O texto que acompanha a imagem do resultado: a pontuação com a faixa (D6), o
 * percentil quando ele ajuda, o desafio e o link da loja. O link vai numa linha
 * própria para os apps de mensagem gerarem a prévia; quem recebe instala dali.
 */
export function shareMessage(entry: Pick<HistoryItem, "iqScore" | "percentile" | "band">, t: Translate, url: string): string {
  const sentences = [
    entry.band
      ? t("results.shareScoreBand", { score: entry.iqScore, lower: entry.band.lower, upper: entry.band.upper })
      : t("results.shareScore", { score: entry.iqScore }),
  ];
  if (entry.percentile >= PERCENTILE_LINE_MIN) sentences.push(t("results.sharePercentile", { percentile: entry.percentile }));
  sentences.push(t("results.shareDare"));
  return `${sentences.join(" ")}\n${url}`;
}
