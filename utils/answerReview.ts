import type { Answer, Question, QuestionCategory } from "../types/index.ts";
import type { AnsweredRound } from "../types/storage.ts";
import { CATEGORIES } from "./scoring/blueprints.ts";
import { identityOrder, isPermutation, type RoundItem } from "./scoring/selection.ts";

/**
 * Revisão das respostas: o que guardar de uma rodada terminada e como montar
 * as linhas da tela a partir disso. Puro, sem React nem i18n.
 */

/**
 * Rodadas guardadas. O Android lê cada valor do AsyncStorage por uma janela
 * de 2 MB; 100 rodadas Detalhado dão cerca de 0,5 MB.
 */
export const ROUNDS_KEPT = 100;

export interface ReviewRow {
  /** Posição da questão no teste, a partir de 1. */
  number: number;
  question: Question;
  /** Ordem de exibição, para mostrar as alternativas como apareceram. */
  optionOrder: number[];
  /** Posição exibida da alternativa marcada; `null` se o app não a guardou. */
  chosen: number | null;
  /** Posição exibida da alternativa certa. */
  correct: number;
  isCorrect: boolean;
}

export interface ReviewSection {
  category: QuestionCategory;
  data: ReviewRow[];
}

/**
 * O que guardar de uma rodada. Uma resposta sem `chosen` vem de um teste
 * começado antes de o campo existir: se ela está certa, a marcada só pode ser
 * a correta; se está errada, não há como saber.
 */
export function answeredRound(date: string, answers: readonly Answer[], items: readonly RoundItem[]): AnsweredRound {
  const byId = new Map(items.map((item) => [item.question.id, item]));
  return {
    date,
    answers: answers.map(({ questionId, isCorrect, chosen }) => {
      const item = byId.get(questionId);
      const known = chosen ?? (isCorrect ? item?.question.correctAnswer : undefined);
      return {
        questionId,
        ...(known !== undefined && { chosen: known }),
        order: item?.optionOrder ?? identityOrder(),
      };
    }),
  };
}

/** Põe a rodada na frente das guardadas e descarta as que passam do limite. */
export function keepRound(rounds: readonly AnsweredRound[] | null, round: AnsweredRound): AnsweredRound[] {
  return [round, ...(rounds ?? [])].slice(0, ROUNDS_KEPT);
}

/**
 * As questões da rodada de `date`, por área, na ordem das áreas do app. Vazio
 * quando o teste é anterior à revisão. Uma questão que saiu do banco fica de
 * fora, e as outras mantêm o número que tinham no teste.
 */
export function reviewSections(rounds: readonly AnsweredRound[] | null, date: string, bank: readonly Question[]): ReviewSection[] {
  const round = rounds?.find((item) => item.date === date);
  if (!round) return [];

  const rows = round.answers.flatMap<ReviewRow>((answer, index) => {
    const question = bank.find((item) => item.id === answer.questionId);
    if (!question) return [];
    const optionOrder = isPermutation(answer.order) ? answer.order : identityOrder();
    return [
      {
        number: index + 1,
        question,
        optionOrder,
        chosen: answer.chosen === undefined ? null : optionOrder.indexOf(answer.chosen),
        correct: optionOrder.indexOf(question.correctAnswer),
        isCorrect: answer.chosen === question.correctAnswer,
      },
    ];
  });

  return CATEGORIES.map((category) => ({ category, data: rows.filter((row) => row.question.category === category) })).filter(
    (section) => section.data.length > 0
  );
}

/** As explicações do teste de `date` já foram liberadas. */
export function explanationsUnlocked(rounds: readonly AnsweredRound[] | null, date: string): boolean {
  return rounds?.find((round) => round.date === date)?.explanations === true;
}

/** Marca as explicações do teste de `date` como liberadas; as outras rodadas ficam como estão. */
export function unlockExplanations(rounds: readonly AnsweredRound[] | null, date: string): AnsweredRound[] {
  return (rounds ?? []).map((round) => (round.date === date ? { ...round, explanations: true } : round));
}

/** Chave da legenda de uma alternativa na revisão; nenhuma nas que não são a marcada nem a certa. */
export function answerCaption(chosen: boolean, correct: boolean): string | undefined {
  if (chosen && correct) return "review.yoursCorrect";
  if (correct) return "review.correct";
  return chosen ? "review.yours" : undefined;
}
