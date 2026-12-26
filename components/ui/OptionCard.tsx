import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { useAppTheme } from "@/context/ThemeContext";
import * as haptics from "@/utils/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Medidas fixas do cartão, em dp. */
const MIN_HEIGHT = 60;
const BORDER = 1.5;
/** Borda da alternativa marcada: entra no lugar da fina, sem somar a ela. */
const SELECTED_BORDER = 2;
const PAD_X = 16;
const PAD_Y = 12;
const BADGE = 32;
const GAP = 14;
/** O mesmo cartão quando a pergunta não cabe na tela: 8 dp mais baixo, com 16 dp a mais para o texto. */
const COMPACT = { minHeight: 52, padX: 12, padY: 8, badge: 28, gap: 10 } as const;
/** Escala do "pop" ao tocar. */
const PRESSED_SCALE = 0.98;

interface OptionCardProps {
  /** A, B, C ou D. */
  letter: string;
  label: string;
  selected: boolean;
  compact?: boolean;
  onPress: () => void;
}

/**
 * Alternativa de texto: cartão sobre `surface` com badge de letra à esquerda.
 *
 * Marcada, ganha borda de 2 dp na cor da marca, fundo `primarySoft` e badge
 * preenchido. O fundo é uma camada cuja opacidade anima (`fastEffects`), e o
 * toque assenta e volta de mola (`fastSpatial`): só transform e opacity. O
 * padding compensa a borda mais grossa para o texto não pular 0,5 dp.
 */
export function OptionCard({ letter, label, selected, compact = false, onPress }: OptionCardProps) {
  const { colors, radius, motion } = useAppTheme();

  const scale = useSharedValue(1);
  const fill = useSharedValue(selected ? 1 : 0);
  const wasSelected = useRef(selected);

  useEffect(() => {
    fill.value = withSpring(selected ? 1 : 0, motion.fastEffects);
    // Pop só quando a seleção chega por este cartão ou por outro; o primeiro
    // render de uma alternativa já marcada (retomada) não pula.
    if (selected && !wasSelected.current) {
      scale.value = PRESSED_SCALE;
      scale.value = withSpring(1, motion.fastSpatial);
    }
    wasSelected.current = selected;
  }, [selected, fill, scale, motion]);

  const cardStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const fillStyle = useAnimatedStyle(() => ({ opacity: fill.value }));

  const borderWidth = selected ? SELECTED_BORDER : BORDER;

  const handlePress = () => {
    // Tocar de novo na alternativa já marcada não muda nada; sem vibração.
    if (!selected) haptics.tick();
    onPress();
  };

  return (
    <AnimatedPressable
      accessibilityRole="radio"
      aria-checked={selected}
      accessibilityLabel={`${letter}. ${label}`}
      onPress={handlePress}
      onPressIn={() => {
        scale.value = withSpring(PRESSED_SCALE, motion.fastSpatial);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, motion.fastSpatial);
      }}
      style={[
        styles.card,
        compact && styles.cardCompact,
        {
          borderWidth,
          paddingHorizontal: (compact ? COMPACT.padX : PAD_X) + BORDER - borderWidth,
          paddingVertical: (compact ? COMPACT.padY : PAD_Y) + BORDER - borderWidth,
          borderRadius: radius.lg,
          backgroundColor: colors.surface,
          borderColor: selected ? colors.primary : colors.outline,
        },
        cardStyle,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.fill, { backgroundColor: colors.primarySoft, borderRadius: radius.lg - borderWidth }, fillStyle]}
      />

      <View
        style={[
          styles.badge,
          compact && styles.badgeCompact,
          selected ? { backgroundColor: colors.primary } : { borderWidth: BORDER, borderColor: colors.outline },
        ]}
      >
        <ThemedText
          variant="captionStrong"
          color={selected ? colors.onPrimary : colors.textMuted}
          style={styles.letter}
          maxFontSizeMultiplier={1.3}
        >
          {letter}
        </ThemedText>
      </View>

      <ThemedText
        variant={selected ? "bodyStrong" : "body"}
        style={styles.label}
      >
        {label}
      </ThemedText>
    </AnimatedPressable>
  );
}

interface OptionAnswerProps {
  /** A, B, C ou D. */
  letter: string;
  label: string;
  chosen: boolean;
  correct: boolean;
  /** "Sua resposta", "Resposta certa"; ausente nas outras alternativas. */
  caption?: string;
}

/**
 * A mesma alternativa na revisão, só para leitura: a certa com fundo verde e
 * check, a marcada com a borda da marca. A legenda diz o mesmo em texto, então
 * a cor nunca é a única pista. O erro não ganha vermelho.
 */
export function OptionAnswer({ letter, label, chosen, correct, caption }: OptionAnswerProps) {
  const { colors, radius } = useAppTheme();

  const marked = chosen || correct;
  const borderWidth = marked ? SELECTED_BORDER : BORDER;

  return (
    <View
      accessible
      style={[
        styles.card,
        {
          borderWidth,
          paddingHorizontal: PAD_X + BORDER - borderWidth,
          paddingVertical: PAD_Y + BORDER - borderWidth,
          borderRadius: radius.lg,
          backgroundColor: correct ? colors.successSoft : colors.surface,
          borderColor: correct ? colors.success : chosen ? colors.primary : colors.outline,
        },
      ]}
    >
      <View
        style={[
          styles.badge,
          chosen ? { backgroundColor: colors.primary } : { borderWidth: BORDER, borderColor: correct ? colors.textMuted : colors.outline },
        ]}
      >
        <ThemedText
          variant="captionStrong"
          color={chosen ? colors.onPrimary : correct ? colors.text : colors.textMuted}
          style={styles.letter}
          maxFontSizeMultiplier={1.3}
        >
          {letter}
        </ThemedText>
      </View>

      <View style={styles.label}>
        <ThemedText variant={marked ? "bodyStrong" : "body"}>{label}</ThemedText>
        {caption && (
          <ThemedText
            variant="captionStrong"
            tone={correct ? "default" : "primary"}
          >
            {caption}
          </ThemedText>
        )}
      </View>

      {correct && (
        <Ionicons
          name="checkmark-circle"
          size={24}
          color={colors.success}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: GAP,
  },
  cardCompact: {
    minHeight: COMPACT.minHeight,
    gap: COMPACT.gap,
  },
  fill: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  badge: {
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeCompact: {
    width: COMPACT.badge,
    height: COMPACT.badge,
    borderRadius: COMPACT.badge / 2,
  },
  // A altura de linha segue a fonte do sistema além do teto de 1,3× da letra: no Android 10, a 2,0×, metade dela
  // saía do círculo.
  letter: {
    lineHeight: undefined,
    includeFontPadding: false,
  },
  label: {
    flex: 1,
  },
});
