import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useAppTheme } from "@/context/ThemeContext";

/** Lado do quadradinho girado que faz a ponta do balão, em dp. */
const TAIL = 14;

interface SpeechBubbleProps {
  text: string;
  style?: ViewStyle;
}

/** Balão de fala com a ponta para a direita, onde a raposa está. */
export function SpeechBubble({ text, style }: SpeechBubbleProps) {
  const { colors, radius, spacing } = useAppTheme();

  return (
    <View style={style}>
      <View style={[styles.tail, { backgroundColor: colors.onPrimary }]} />
      <View style={{ backgroundColor: colors.onPrimary, borderRadius: radius.lg, paddingHorizontal: 14, paddingVertical: spacing.md }}>
        <ThemedText
          variant="captionStrong"
          color={colors.onAction}
          maxFontSizeMultiplier={1.3}
        >
          {text}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tail: {
    position: "absolute",
    right: -TAIL / 2 + 2,
    bottom: 22,
    width: TAIL,
    height: TAIL,
    borderRadius: 3,
    transform: [{ rotate: "45deg" }],
  },
});
