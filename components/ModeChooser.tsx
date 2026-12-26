import React from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useAppTheme } from "@/context/ThemeContext";
import { isModeAvailable } from "@/hooks/useQuestionSelection";
import type { TestMode } from "@/types";
import { MODES, roundLength } from "@/utils/scoring/blueprints";
import * as haptics from "@/utils/haptics";

interface ModeChooserProps {
  value: TestMode;
  onChange: (mode: TestMode) => void;
}

/**
 * Fica na folha fixa da Home: o texto cresce com a fonte do sistema só até
 * 1,3×. A 2,0× o rodapé inteiro tomava ~80% da tela do A15 e cortava
 * "Detalh…", "40 ques…".
 */
const FOOTER_TEXT_MAX = 1.3;

/**
 * Rápido 20 · Normal 40 · Detalhado 90, um cartão cada, com o número de
 * questões em destaque. O escolhido é violeta cheio. A linha sobre o modo é de
 * quem usa. Um modo que o banco não comporta aparece desligado.
 */
export function ModeChooser({ value, onChange }: ModeChooserProps) {
  const { t } = useTranslation();
  const { colors, radius, spacing } = useAppTheme();

  return (
    <View
      accessibilityRole="radiogroup"
      style={[styles.row, { gap: spacing.sm }]}
    >
      {MODES.map((mode) => {
        const selected = mode === value;
        const available = isModeAvailable(mode);
        return (
          <Pressable
            key={mode}
            accessibilityRole="radio"
            aria-checked={selected}
            accessibilityLabel={t(`home.modes.${mode}.a11y`, { count: roundLength(mode) })}
            disabled={!available}
            onPress={() => {
              if (selected) return;
              haptics.tick();
              onChange(mode);
            }}
            style={[
              styles.card,
              { borderRadius: radius.lg, paddingVertical: spacing.sm, backgroundColor: selected ? colors.primary : colors.surfaceAlt },
              !available && styles.disabled,
            ]}
          >
            <ThemedText
              variant="heading"
              color={selected ? colors.onPrimary : colors.text}
              center
              numberOfLines={1}
              maxFontSizeMultiplier={FOOTER_TEXT_MAX}
              style={styles.count}
            >
              {roundLength(mode)}
            </ThemedText>
            <ThemedText
              variant="captionStrong"
              color={selected ? colors.onPrimary : colors.textMuted}
              center
              numberOfLines={1}
              maxFontSizeMultiplier={FOOTER_TEXT_MAX}
            >
              {t(`home.modes.${mode}.label`)}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  card: {
    flex: 1,
    alignItems: "center",
  },
  count: {
    fontVariant: ["tabular-nums"],
  },
  disabled: {
    opacity: 0.4,
  },
});
