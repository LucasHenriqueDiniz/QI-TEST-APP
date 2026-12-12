import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PatternQuestion } from "@/components/PatternQuestion";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { OptionAnswer } from "@/components/ui/OptionCard";
import { Screen } from "@/components/ui/Screen";
import { CATEGORY_ICONS } from "@/constants/categories";
import { useAppTheme } from "@/context/ThemeContext";
import { useAnswerReview } from "@/hooks/useAnswerReview";
import { useQuestionData } from "@/hooks/useQuestionData";
import { answerCaption } from "@/utils/answerReview";

const LETTERS = ["A", "B", "C", "D"];

/**
 * Uma questão de um teste terminado, só para leitura: as alternativas na ordem
 * em que apareceram, com a marcada e a certa. "Anterior" e "Próxima" seguem a
 * ordem da lista de `/review`.
 */
export default function Answer() {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { getQuestionData } = useQuestionData();
  const params = useLocalSearchParams<{ date?: string; number?: string }>();
  const sections = useAnswerReview(params.date);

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

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title }} />

      {/* A chave leva a próxima questão de volta ao topo. */}
      <ScrollView
        key={row.number}
        style={styles.flex}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.xl }}
        showsVerticalScrollIndicator={false}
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
      </ScrollView>

      <View style={[styles.footer, { paddingHorizontal: spacing.xl, paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          variant="outline"
          title={t("review.previous")}
          onPress={() => go(-1)}
          disabled={position === 0}
          style={styles.step}
        />
        <Button
          variant="outline"
          title={t("review.next")}
          onPress={() => go(1)}
          disabled={position === rows.length - 1}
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
  // Com a fonte grande, um botão desce para a linha de baixo em vez de cortar o rótulo.
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    paddingTop: 12,
  },
  step: {
    flexGrow: 1,
    minWidth: "45%",
  },
});
