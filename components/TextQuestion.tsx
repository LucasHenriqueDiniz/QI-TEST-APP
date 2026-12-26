import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useLayoutEffect, useRef, useState } from "react";
import { LayoutChangeEvent, Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { ThemedText } from "@/components/ThemedText";
import { OptionCard } from "@/components/ui/OptionCard";
import { useAppTheme } from "@/context/ThemeContext";

const LETTERS = ["A", "B", "C", "D"];
/** Sobra em dp a partir da qual vale avisar que há mais embaixo. */
const HIDDEN_MIN = 4;

interface TextQuestionProps {
  question: string;
  options: string[];
  selected: number | null;
  onSelect: (index: number) => void;
  /** O viewport medido, que a questão visual seguinte aproveita. */
  onLayout: (event: LayoutChangeEvent) => void;
}

/**
 * Pergunta de texto com as quatro alternativas.
 *
 * Num celular baixo (360×740 dp) uma em cada oito perguntas passava da tela, e
 * a D podia sumir inteira atrás do botão. Quando não cabe, a pergunta e os
 * cartões entram no tamanho compacto; o que ainda sobrar (letra grande, tela de
 * 640 dp) rola, e a borda de baixo esmaece com uma seta enquanto houver
 * alternativa escondida.
 */
export function TextQuestion({ question, options, selected, onSelect, onLayout }: TextQuestionProps) {
  const { colors, spacing, radius, motion } = useAppTheme();
  const scroll = useRef<ScrollView>(null);
  const frame = useRef<View>(null);
  const content = useRef<View>(null);
  const offset = useRef(0);
  const [compact, setCompact] = useState(false);
  const [more, setMore] = useState(false);

  const measure = () => {
    frame.current?.measure((_x, _y, _width, available) => {
      content.current?.measure((_cx, _cy, _cwidth, needed) => {
        if (needed > available && !compact) setCompact(true);
        else setMore(needed - offset.current - available > HIDDEN_MIN);
      });
    });
  };

  // No layout effect a medida é síncrona: a pergunta já entra no tamanho certo,
  // sem encolher depois de pintada.
  useLayoutEffect(measure, [compact, question]);

  return (
    <View
      ref={frame}
      style={styles.flex}
      onLayout={(event) => {
        // O banner pode crescer depois de carregar e tomar espaço daqui.
        measure();
        onLayout(event);
      }}
    >
      <ScrollView
        ref={scroll}
        style={styles.flex}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl }}
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          offset.current = event.nativeEvent.contentOffset.y;
          measure();
        }}
        scrollEventThrottle={32}
      >
        <View ref={content}>
          <ThemedText
            variant={compact ? "subheading" : "heading"}
            style={compact ? styles.promptCompact : styles.prompt}
          >
            {question}
          </ThemedText>

          <View style={compact ? styles.optionsCompact : styles.options}>
            {options.map((option, index) => (
              <OptionCard
                key={index}
                letter={LETTERS[index]}
                label={option}
                selected={selected === index}
                compact={compact}
                onPress={() => onSelect(index)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Só para quem vê: o leitor de tela já percorre as quatro. */}
      {more && (
        <Animated.View
          entering={FadeIn.duration(motion.durations.enter)}
          exiting={FadeOut.duration(motion.durations.exit)}
          pointerEvents="box-none"
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          style={styles.more}
        >
          <LinearGradient
            colors={[`${colors.background}00`, colors.background]}
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
          />
          <Pressable
            onPress={() => scroll.current?.scrollToEnd({ animated: true })}
            style={styles.moreTarget}
          >
            {/* No círculo, a seta não se mistura com o texto do cartão cortado. */}
            <View style={[styles.moreCircle, { backgroundColor: colors.primarySoft, borderRadius: radius.pill }]}>
              <Ionicons
                name="chevron-down"
                size={20}
                color={colors.primaryText}
              />
            </View>
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  prompt: {
    marginBottom: 20,
  },
  promptCompact: {
    marginBottom: 12,
  },
  options: {
    gap: 10,
  },
  optionsCompact: {
    gap: 8,
  },
  more: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  moreTarget: {
    width: 64,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  moreCircle: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
});
