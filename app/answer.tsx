import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AccessibilityInfo, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PatternQuestion } from "@/components/PatternQuestion";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CuedScroll } from "@/components/ui/CuedScroll";
import { OptionAnswer } from "@/components/ui/OptionCard";
import { Screen } from "@/components/ui/Screen";
import { CATEGORY_ICONS } from "@/constants/categories";
import { useAppTheme } from "@/context/ThemeContext";
import { useAnswerReview } from "@/hooks/useAnswerReview";
import { useExplanations } from "@/hooks/useExplanations";
import { useQuestionData } from "@/hooks/useQuestionData";
import { answerCaption } from "@/utils/answerReview";

const LETTERS = ["A", "B", "C", "D"];
/** Em dp, o que divide a tela com a figura: a linha da área (48), as duas legendas (48) e o botão da explicação com a folga (80). */
const AROUND_FIGURE = 176;
/** O aviso do anúncio, quando há, em duas linhas acima do botão. */
const AD_NOTICE = 48;

/**
 * Uma questão de um teste terminado, só para leitura: as alternativas na ordem
 * em que apareceram, com a marcada e a certa. "Anterior" e "Próxima" seguem a
 * ordem da lista de `/review`. "Ver explicação" mostra por que a certa é a
 * certa; o anúncio premiado, quando há, libera as explicações de todas as
 * questões do teste (`useExplanations`).
 */
export default function Answer() {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { getQuestionData } = useQuestionData();
  const params = useLocalSearchParams<{ date?: string; number?: string }>();
  const sections = useAnswerReview(params.date);
  const explanations = useExplanations(params.date);
  // Num celular baixo a figura encolhe para o botão da explicação ficar à vista.
  // Medido ao montar, antes de pintar: a figura já aparece no tamanho certo.
  const [viewport, setViewport] = useState<number>();
  const frame = useCallback((view: View | null) => {
    view?.measure((_x, _y, _width, height) => setViewport(height));
  }, []);
  const scroll = useRef<ScrollView>(null);
  const explanationTop = useRef(0);

  if (sections === null) return <Screen />;

  const rows = sections.flatMap((section) => section.data);
  const position = rows.findIndex((row) => row.number === Number(params.number));
  const row = rows[position];
  const question = row && getQuestionData(row.question.id, row.optionOrder);

  if (!question) {
    return (
      <Screen contentStyle={styles.missing}>
        <ThemedText
          tone="muted"
          center
        >
          {t("review.missing")}
        </ThemedText>
      </Screen>
    );
  }

  const { category, questionKey, type } = row.question;
  const title = t("review.question", { number: row.number });
  const area = t(`categories.${category}`);
  const go = (step: number) => router.setParams({ number: String(rows[position + step].number) });
  const explanation = t(`questions.items.${category}.${questionKey}.explanation`);
  // O cartão aparece onde estava o botão, quase sempre no pé da tela: a rolagem o
  // traz para cima assim que ele tem altura, e o leitor de tela lê a explicação.
  const explain = async () => {
    if (!(await explanations.request(row.number))) return;
    AccessibilityInfo.announceForAccessibility(explanation);
    setTimeout(() => scroll.current?.scrollTo({ y: explanationTop.current - spacing.md, animated: true }), 100);
  };
  const open = explanations.isOpen(row.number);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title }} />

      <View
        ref={frame}
        style={styles.flex}
        onLayout={(event) => setViewport(event.nativeEvent.layout.height)}
      >
        {/* A chave leva a próxima questão de volta ao topo. */}
        <CuedScroll
          key={row.number}
          ref={scroll}
          paddingTop={spacing.sm}
          paddingBottom={spacing.xl}
        >
          <View style={styles.area}>
            <Ionicons
              name={CATEGORY_ICONS[category]}
              size={16}
              color={colors.category[category]}
            />
            <ThemedText
              variant="captionStrong"
              color={colors.category[category]}
              style={styles.flex}
            >
              {area}
            </ThemedText>
          </View>

          {type === "image" ? (
            <PatternQuestion
              questionKey={questionKey}
              selected={row.chosen}
              correct={row.correct}
              availableHeight={viewport ? viewport - AROUND_FIGURE - (explanations.adNotice ? AD_NOTICE : 0) : undefined}
            />
          ) : (
            <>
              <ThemedText
                variant="heading"
                style={styles.prompt}
              >
                {question.question}
              </ThemedText>
              <View style={styles.options}>
                {question.options.map((option, index) => {
                  const caption = answerCaption(row.chosen === index, row.correct === index);
                  return (
                    <OptionAnswer
                      key={index}
                      letter={LETTERS[index]}
                      label={option}
                      chosen={row.chosen === index}
                      correct={row.correct === index}
                      caption={caption && t(caption)}
                    />
                  );
                })}
              </View>
            </>
          )}

          {row.chosen === null && (
            <ThemedText
              variant="caption"
              tone="muted"
              style={{ marginTop: spacing.lg }}
            >
              {t("review.unknown")}
            </ThemedText>
          )}

          <View
            style={{ marginTop: spacing.xl }}
            onLayout={(event) => (explanationTop.current = event.nativeEvent.layout.y)}
          >
            {open ? (
              <Card variant="soft">
                <ThemedText
                  variant="captionStrong"
                  tone="muted"
                  style={styles.explanationTitle}
                >
                  {t("review.explanation")}
                </ThemedText>
                <ThemedText>{explanation}</ThemedText>
              </Card>
            ) : (
              open === false && (
                <>
                  {/* Antes do botão, para o leitor de tela avisar do anúncio antes do toque. */}
                  {explanations.adNotice && (
                    <ThemedText
                      variant="caption"
                      tone="muted"
                      center
                      style={{ marginBottom: spacing.sm }}
                    >
                      {t("review.explainAd")}
                    </ThemedText>
                  )}
                  <Button
                    variant="secondary"
                    icon="bulb-outline"
                    title={t("review.explain")}
                    onPress={explain}
                    loading={explanations.busy}
                    block
                  />
                </>
              )
            )}
          </View>
        </CuedScroll>
      </View>

      <View style={[styles.footer, { paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          variant="outline"
          title={t("review.previous")}
          onPress={() => go(-1)}
          disabled={position === 0 || explanations.busy}
          style={styles.step}
        />
        <Button
          variant="outline"
          title={t("review.next")}
          onPress={() => go(1)}
          disabled={position === rows.length - 1 || explanations.busy}
          style={styles.step}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  missing: {
    justifyContent: "center",
  },
  area: {
    minHeight: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  prompt: {
    marginBottom: 20,
  },
  options: {
    gap: 10,
  },
  explanationTitle: {
    marginBottom: 4,
  },
  // Com a fonte grande, um botão desce para a linha de baixo em vez de cortar o rótulo.
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingTop: 12,
  },
  step: {
    flexGrow: 1,
    // A porcentagem conta a margem da tela junto: com 45% dois botões não cabiam na linha.
    minWidth: "40%",
  },
});
