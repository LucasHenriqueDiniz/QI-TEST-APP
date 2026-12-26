import React, { useLayoutEffect, useRef, useState } from "react";
import { LayoutChangeEvent, StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { CuedScroll } from "@/components/ui/CuedScroll";
import { OptionCard } from "@/components/ui/OptionCard";
import { useAppTheme } from "@/context/ThemeContext";

const LETTERS = ["A", "B", "C", "D"];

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
 * 640 dp) rola, com a seta de `CuedScroll`.
 */
export function TextQuestion({ question, options, selected, onSelect, onLayout }: TextQuestionProps) {
  const { spacing } = useAppTheme();
  const frame = useRef<View>(null);
  const content = useRef<View>(null);
  const [compact, setCompact] = useState(false);

  const measure = () => {
    frame.current?.measure((_x, _y, _width, available) => {
      content.current?.measure((_cx, _cy, _cwidth, needed) => {
        if (needed > available) setCompact(true);
      });
    });
  };

  // No layout effect a medida é síncrona: a pergunta já entra no tamanho certo,
  // sem encolher depois de pintada.
  useLayoutEffect(measure, [question]);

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
      <CuedScroll paddingBottom={spacing.xxl}>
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
      </CuedScroll>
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
});
