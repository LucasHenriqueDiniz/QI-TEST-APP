import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";
import { FOX_VIEW, Fox } from "@/components/Fox";
import { splashColor } from "@/constants/theme";

// A raposa no lugar e no tamanho da splash: a figura de 512 aparece com 180 dp
// (`imageWidth`, no app.json) e o desenho entra nela em 500/440, com o ponto
// (256, 221) no meio (`scripts/store/icons.py`).
const DP_PER_UNIT = (180 / 512) * (500 / 440);
const FOX_SIZE = FOX_VIEW.width * DP_PER_UNIT;
const FOX_DROP = (FOX_VIEW.y + FOX_VIEW.height / 2 - 221) * DP_PER_UNIT;

/** Sai junto com a splash do sistema, que esmaece em 400 ms. */
const HOLD_MS = 250;
const FADE_MS = 150;

/**
 * A splash desenhada de novo, por baixo da do sistema. O Android troca a janela
 * da splash por uma cópia antes de esmaecer, e às vezes a cópia chega depois: a
 * Home aparecia por um instante e a splash voltava por cima dela.
 */
export function SplashCover() {
  const opacity = useSharedValue(1);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    opacity.value = withDelay(
      HOLD_MS,
      withTiming(0, { duration: FADE_MS }, (finished) => {
        if (finished) runOnJS(setGone)(true);
      })
    );
  }, [opacity]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  if (gone) return null;
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.cover, style]}
    >
      <Fox
        size={FOX_SIZE}
        animated={false}
        style={{ top: FOX_DROP }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cover: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: splashColor,
  },
});
