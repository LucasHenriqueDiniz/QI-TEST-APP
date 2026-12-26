import React, { useEffect } from "react";
import { LayoutChangeEvent, StyleSheet, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import Svg, { Path, Rect } from "react-native-svg";
import { Fox, FoxMood, FOX_RATIO, FOX_VIEW } from "@/components/Fox";
import { foxColors } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";

/** Raio dos cantos de cima da folha, em dp. */
export const SHEET_RADIUS = 28;

/** Onde a borda da folha corta o desenho de 512: logo abaixo do nariz. */
const EDGE = 444;
/** As patas, no desenho de 512: centros, largura, altura e o topo. */
const PAWS = [146, 366];
const PAW = { width: 86, height: 60, top: EDGE - 26 };
/** Janela do desenho das patas, um pouco maior que elas. */
const PAW_VIEW = { x: FOX_VIEW.x, y: PAW.top - 2, width: FOX_VIEW.width, height: PAW.height + 4 };

/** As patas agarram a borda e a cabeça sobe logo depois. */
const PAWS_AT_MS = 120;
const HEAD_AT_MS = 260;

/** Quanto da raposa aparece acima da folha, em dp, para uma largura `size`. */
export function foxAbove(size: number): number {
  return ((EDGE - FOX_VIEW.y) * size) / FOX_VIEW.width;
}

/** A maior raposa que mostra no máximo `room` dp acima da folha. */
export function foxSizeFor(room: number): number {
  return (room * FOX_VIEW.width) / (EDGE - FOX_VIEW.y);
}

interface FoxSheetProps {
  /** Largura da raposa em dp; 0 mostra só a folha. */
  foxSize: number;
  mood?: FoxMood;
  /** Distância da raposa à borda direita, em dp; sem valor, no centro. */
  foxRight?: number;
  /** Margem de dentro da folha. */
  contentStyle?: ViewStyle;
  style?: ViewStyle;
  onLayout?: (event: LayoutChangeEvent) => void;
  children: React.ReactNode;
}

/**
 * Folha branca de ações com a raposa debruçada na borda de cima: a cabeça fica
 * atrás da folha e as patas na frente. A raposa não ocupa altura: quem usa
 * reserva `foxAbove(size)` acima da folha.
 */
export function FoxSheet({ foxSize, mood = "wink", foxRight, contentStyle, style, onLayout, children }: FoxSheetProps) {
  const { colors, motion } = useAppTheme();
  const reducedMotion = useReducedMotion();
  const shown = foxSize > 0;
  const above = foxAbove(foxSize);

  const head = useSharedValue(reducedMotion ? 1 : 0);
  const paws = useSharedValue(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (!shown || reducedMotion) {
      head.value = 1;
      paws.value = 1;
      return;
    }
    head.value = 0;
    paws.value = 0;
    paws.value = withDelay(PAWS_AT_MS, withSpring(1, motion.fastSpatial));
    head.value = withDelay(HEAD_AT_MS, withSpring(1, motion.slowSpatial));
  }, [shown, reducedMotion, head, paws, motion]);

  const headStyle = useAnimatedStyle(() => ({ transform: [{ translateY: (1 - head.value) * above }] }));
  const pawsStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, paws.value * 2),
    transform: [{ translateY: (1 - paws.value) * 10 }],
  }));

  const k = foxSize / FOX_VIEW.width;
  const place: ViewStyle = foxRight === undefined ? { alignSelf: "center" } : { right: foxRight };

  return (
    <View
      style={style}
      onLayout={onLayout}
    >
      {shown && (
        <Animated.View
          pointerEvents="none"
          style={[styles.absolute, place, { top: -above, height: foxSize * FOX_RATIO }, headStyle]}
        >
          <Fox
            size={foxSize}
            mood={mood}
          />
        </Animated.View>
      )}

      <View style={[StyleSheet.absoluteFill, styles.sheet, { backgroundColor: colors.background }]} />

      {shown && (
        <Animated.View
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[styles.absolute, place, { top: (PAW_VIEW.y - EDGE) * k }, pawsStyle]}
        >
          <Paws k={k} />
        </Animated.View>
      )}

      <View style={contentStyle}>{children}</View>
    </View>
  );
}

function Paws({ k }: { k: number }) {
  return (
    <Svg
      width={PAW_VIEW.width * k}
      height={PAW_VIEW.height * k}
      viewBox={`${PAW_VIEW.x} ${PAW_VIEW.y} ${PAW_VIEW.width} ${PAW_VIEW.height}`}
    >
      {PAWS.map((cx, index) => (
        <React.Fragment key={cx}>
          <Rect
            x={cx - PAW.width / 2}
            y={PAW.top}
            width={PAW.width}
            height={PAW.height}
            rx={29}
            fill={index === 0 ? foxColors.furLight : foxColors.furDark}
          />
          {[-14, 14].map((dx) => (
            <Path
              key={dx}
              d={`M${cx + dx} ${PAW.top + PAW.height - 9} v-15`}
              stroke={foxColors.ink}
              strokeWidth={7}
              strokeLinecap="round"
            />
          ))}
        </React.Fragment>
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  absolute: {
    position: "absolute",
  },
  sheet: {
    borderTopLeftRadius: SHEET_RADIUS,
    borderTopRightRadius: SHEET_RADIUS,
  },
});
