import React, { useEffect } from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withSpring } from "react-native-reanimated";
import { SpeedGlyph } from "@/components/ui/SpeedGlyph";
import { fonts } from "@/constants/theme";
import { useAppTheme } from "@/context/ThemeContext";
import type { Glyph } from "@/utils/speed";

/** Largura e altura do desenho, em dp; as peças são posicionadas dentro dele. */
export const TILES_WIDTH = 112;
export const TILES_HEIGHT = 116;

interface Piece {
  x: number;
  y: number;
  side: number;
  turn: number;
  /** Sem símbolo é a peça que falta, tracejada, com "?". */
  glyph?: Glyph;
}

const PIECES: Piece[] = [
  { x: 12, y: 8, side: 40, turn: -10, glyph: { shape: "circle", filled: true } },
  { x: 62, y: 0, side: 48, turn: 9, glyph: { shape: "triangle", filled: true } },
  { x: 56, y: 58, side: 52, turn: -7 },
  { x: 14, y: 62, side: 34, turn: 12, glyph: { shape: "diamond", filled: false } },
];
const STAGGER_MS = 70;

/**
 * Peças soltas de uma matriz de figuras, como as das questões, com uma
 * faltando. Entram de mola uma atrás da outra e param. Só enfeite.
 */
export function PuzzleTiles({ style }: { style?: ViewStyle }) {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.box, style]}
    >
      {PIECES.map((piece, index) => (
        <Tile
          key={index}
          piece={piece}
          index={index}
        />
      ))}
    </View>
  );
}

function Tile({ piece, index }: { piece: Piece; index: number }) {
  const { colors, radius, motion } = useAppTheme();
  const still = useReducedMotion();
  const scale = useSharedValue(still ? 1 : 0);

  useEffect(() => {
    if (still) return;
    scale.value = withDelay(index * STAGGER_MS, withSpring(1, motion.defaultSpatial));
  }, [index, motion.defaultSpatial, scale, still]);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }, { rotate: `${piece.turn}deg` }] }));
  const { side } = piece;

  return (
    <Animated.View
      style={[
        styles.tile,
        { left: piece.x, top: piece.y, width: side, height: side, borderRadius: radius.md },
        piece.glyph
          ? { backgroundColor: colors.onBrandSoft }
          : { borderWidth: 2, borderStyle: "dashed", borderColor: colors.action },
        style,
      ]}
    >
      {piece.glyph ? (
        <SpeedGlyph
          glyph={piece.glyph}
          size={side * 0.46}
          color={colors.onPrimary}
        />
      ) : (
        <Text style={[styles.question, { color: colors.action, fontSize: side * 0.5, lineHeight: side * 0.64 }]}>?</Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: TILES_WIDTH,
    height: TILES_HEIGHT,
  },
  tile: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  question: {
    fontFamily: fonts.display,
    includeFontPadding: false,
  },
});
