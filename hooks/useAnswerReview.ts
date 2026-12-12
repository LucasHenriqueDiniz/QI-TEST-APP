import { useEffect, useState } from "react";
import { questions } from "@/data/questions";
import { useStorage } from "@/hooks/useStorage";
import { reviewSections, ReviewSection } from "@/utils/answerReview";

/**
 * As questões respondidas no teste de `date`, por área. `null` enquanto lê;
 * vazio quando o app não guardou as respostas (testes anteriores à revisão).
 */
export function useAnswerReview(date: string | undefined): ReviewSection[] | null {
  const storage = useStorage();
  const [sections, setSections] = useState<ReviewSection[] | null>(null);

  useEffect(() => {
    let active = true;
    storage
      .getItem("testAnswers")
      .then((rounds) => {
        if (active) setSections(date ? reviewSections(rounds, date, questions) : []);
      })
      .catch((error) => {
        console.error("Error loading the answers:", error);
        if (active) setSections([]);
      });
    return () => {
      active = false;
    };
  }, [date, storage]);

  return sections;
}
