import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { Fox, FoxMood } from "@/components/Fox";
import { useAppTheme } from "@/context/ThemeContext";

interface FoxBadgeProps {
  /** Diâmetro em dp. */
  size: number;
  mood?: FoxMood;
  animated?: boolean;
  style?: ViewStyle;
}

/**
 * A raposa num círculo violeta, como no ícone da loja. É assim que ela aparece
 * fora do palco: sobre um fundo claro a bochecha branca sumia.
 */
export function FoxBadge({ size, mood, animated = false, style }: FoxBadgeProps) {
  const { colors } = useAppTheme();

  return (
    <LinearGradient
      colors={colors.gradientBrand}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }, style]}
    >
      <Fox
        size={size * 0.7}
        mood={mood}
        animated={animated}
        // O queixo é a ponta mais funda: um pouco para baixo centraliza o rosto.
        style={{ marginTop: size * 0.05 }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
});
