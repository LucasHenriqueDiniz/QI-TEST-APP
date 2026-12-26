import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { ReactNode, RefObject, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useAppTheme } from "@/context/ThemeContext";

/** Uma linha de texto, em dp: com menos que isso escondido, o que aparece cortado já se lê e se toca. */
const HIDDEN_MIN = 24;

interface CuedScrollProps {
  children: ReactNode;
  paddingTop?: number;
  /** Folga no fim da rolagem; escondida, não conta como conteúdo. */
  paddingBottom: number;
  /** Para a tela levar a rolagem até um ponto. */
  ref?: RefObject<ScrollView | null>;
}

/**
 * Rolagem que avisa quando algo ficou abaixo da tela: a borda de baixo esmaece
 * e mostra uma seta, que leva até o fim, enquanto houver conteúdo escondido.
 *
 * Existe para o que a pessoa não procuraria se não visse: a alternativa D de
 * uma pergunta longa e o botão da explicação, nos celulares baixos ou com
 * letra grande.
 */
export function CuedScroll({ children, paddingTop, paddingBottom, ref }: CuedScrollProps) {
  const { colors, spacing, radius, motion } = useAppTheme();
  const own = useRef<ScrollView>(null);
  const scroll = ref ?? own;
  const size = useRef({ viewport: 0, content: 0, offset: 0 });
  const [more, setMore] = useState(false);

  const update = (next: Partial<typeof size.current>) => {
    Object.assign(size.current, next);
    const { viewport, content, offset } = size.current;
    if (viewport && content) setMore(content - paddingBottom - offset - viewport > HIDDEN_MIN);
  };

  return (
    <View style={styles.flex}>
      <ScrollView
        ref={scroll}
        style={styles.flex}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingTop, paddingBottom }}
        showsVerticalScrollIndicator={false}
        onLayout={(event) => update({ viewport: event.nativeEvent.layout.height })}
        onContentSizeChange={(_width, content) => update({ content })}
        onScroll={(event) => update({ offset: event.nativeEvent.contentOffset.y })}
        scrollEventThrottle={32}
      >
        {children}
      </ScrollView>

      {/* Só para quem vê: o leitor de tela percorre o conteúdo inteiro. */}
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
            style={[styles.target, { marginRight: spacing.md }]}
          >
            {/* À direita e num círculo, para não se misturar com o texto cortado atrás dela. */}
            <View style={[styles.circle, { backgroundColor: colors.primarySoft, borderRadius: radius.pill }]}>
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
  more: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  target: {
    width: 64,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
});
