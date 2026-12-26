import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, SectionList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { CATEGORY_ICONS } from "@/constants/categories";
import { useAppTheme } from "@/context/ThemeContext";
import { useAnswerReview } from "@/hooks/useAnswerReview";
import { ReviewRow } from "@/utils/answerReview";

/**
 * Revisão de um teste: as questões por área, na ordem em que apareceram, cada
 * uma com "Acertou" ou "Ver resposta". Tocar abre a questão em `/answer`.
 */
export default function Review() {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { date } = useLocalSearchParams<{ date?: string }>();
  const sections = useAnswerReview(date);

  if (sections === null) return <Screen />;

  if (sections.length === 0) {
    return (
      <Screen contentStyle={styles.missing}>
        <ThemedText
          tone="muted"
          center
        >
          {t("review.missing")}
        </ThemedText>
        <Button
          title={t("common.home")}
          variant="outline"
          onPress={() => router.dismissTo("/")}
        />
      </Screen>
    );
  }

  const rows = sections.flatMap((section) => section.data);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <SectionList
        sections={sections}
        keyExtractor={(row) => String(row.number)}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: insets.bottom + spacing.xl }}
        ListHeaderComponent={
          <ThemedText tone="muted">
            {t("review.summary", { correct: rows.filter((row) => row.isCorrect).length, total: rows.length })}
          </ThemedText>
        }
        renderSectionHeader={({ section }) => (
          <View style={[styles.area, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
            <Ionicons
              name={CATEGORY_ICONS[section.category]}
              size={18}
              color={colors.category[section.category]}
            />
            <ThemedText
              variant="bodyStrong"
              accessibilityRole="header"
            >
              {t(`categories.${section.category}`)}
            </ThemedText>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <QuestionRow
            row={item}
            onPress={() => router.push({ pathname: "/answer", params: { date, number: item.number } })}
          />
        )}
      />
      {/* A lista vai até a borda da tela: sem isto, na barra de três botões os ícones do sistema caíam em cima do texto. */}
      <LinearGradient
        colors={[`${colors.background}00`, colors.background]}
        locations={[0, 0.4]}
        pointerEvents="none"
        style={[styles.edge, { height: insets.bottom + spacing.xl }]}
      />
    </View>
  );
}

function QuestionRow({ row, onPress }: { row: ReviewRow; onPress: () => void }) {
  const { t } = useTranslation();
  const { colors, radius, spacing } = useAppTheme();
  const name = t("review.question", { number: row.number });
  const status = t(row.isCorrect ? "review.right" : "review.see");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}, ${status}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
        pressed && { opacity: 0.7 },
      ]}
    >
      <ThemedText
        variant="bodyStrong"
        style={styles.name}
      >
        {/* O espaço separa o nome do status no texto corrido da linha; sem ele, "Questão 1Ver resposta" não bate com o rótulo. */}
        {`${name} `}
      </ThemedText>
      <View style={[styles.status, { gap: spacing.sm }]}>
        {row.isCorrect && (
          <Ionicons
            name="checkmark-circle"
            size={18}
            color={colors.success}
          />
        )}
        <ThemedText
          variant="captionStrong"
          tone={row.isCorrect ? "muted" : "primary"}
        >
          {status}
        </ThemedText>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.textFaint}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  edge: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  missing: {
    justifyContent: "center",
    gap: 16,
  },
  area: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  // Com a letra muito grande, o status desce para a linha de baixo em vez de
  // espremer "Questão 3" até quebrar no meio da palavra.
  row: {
    minHeight: 56,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  name: {
    flexGrow: 1,
  },
  status: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
  },
});
