import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { Sparkline } from "@/components/ui/Sparkline";
import { useAppTheme } from "@/context/ThemeContext";
import type { HistoryItem } from "@/types/storage";
import { getIQClassification } from "@/utils/iqCalculator";

/** Testes mais recentes na linha de evolução. */
const SPARK_POINTS = 10;

interface RecordPanelProps {
  /** Histórico, do mais recente para o mais antigo (como é gravado). */
  history: HistoryItem[];
}

/**
 * "Seu recorde", direto sobre o palco violeta da Home: o melhor resultado em
 * número grande, a faixa, a evolução dos últimos testes e o último resultado.
 * É o motivo para quem volta tentar de novo. Texto todo branco sólido, como no
 * herói do resultado.
 */
export function RecordPanel({ history }: RecordPanelProps) {
  const { t } = useTranslation();
  const { colors, radius, spacing } = useAppTheme();
  const [width, setWidth] = useState(0);
  const white = colors.onPrimary;

  const best = history.reduce((max, item) => Math.max(max, item.iqScore), 0);
  const latest = history[0];
  const series = history
    .slice(0, SPARK_POINTS)
    .map((item) => item.iqScore)
    .reverse();

  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <ThemedText
        variant="overline"
        color={white}
      >
        {t("home.record.overline").toUpperCase()}
      </ThemedText>
      <View style={styles.row}>
        <ThemedText
          variant="display"
          color={white}
          style={styles.best}
          maxFontSizeMultiplier={1.2}
        >
          {best}
        </ThemedText>
        {series.length > 1 && width > 0 && (
          <Sparkline
            values={series}
            width={Math.min(170, width * 0.42)}
            height={72}
            color={colors.action}
            dotStroke={white}
          />
        )}
      </View>
      <View style={[styles.line, { gap: spacing.sm }]}>
        <View style={[styles.chip, { backgroundColor: colors.gradientChip, borderRadius: radius.pill }]}>
          <ThemedText
            variant="captionStrong"
            color={white}
          >
            {t(getIQClassification(best))}
          </ThemedText>
        </View>
        <ThemedText
          variant="caption"
          color={white}
        >
          {t("home.record.summary", { last: latest.iqScore, count: history.length })}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  best: {
    fontSize: 88,
    lineHeight: 96,
    letterSpacing: -2,
  },
  line: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
