import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  Easing,
  SharedValue,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle, Path, Polygon } from "react-native-svg";
import { foxColors } from "@/constants/theme";

/**
 * O que a raposa está fazendo. O humor nunca comenta a pontuação: um resultado
 * baixo e um alto recebem a mesma cara.
 *
 * - `wink`: a pose do ícone da loja; com animação, abre os olhos e pisca.
 * - `open`: olhos abertos, uma piscada depois de entrar.
 * - `happy`: os dois olhos sorrindo.
 * - `thinking`: as pupilas passeiam enquanto o app calcula.
 * - `resting`: olhos fechados, para a pausa.
 */
export type FoxMood = "wink" | "open" | "happy" | "thinking" | "resting";

/** O recorte do desenho de 512 (o mesmo do ícone) em volta da cabeça. */
export const FOX_VIEW = { x: 66, y: 60, width: 380, height: 396 };
/** Altura da raposa para cada dp de largura. */
export const FOX_RATIO = FOX_VIEW.height / FOX_VIEW.width;

const HEAD = "256,176 206,164 104,78 84,262 256,430";
const HEAD_MIRROR = "256,176 306,164 408,78 428,262 256,430";
const EAR = "122,118 114,214 178,170";
const EAR_MIRROR = "390,118 398,214 334,170";
const CHEEK = "M84 262 Q170 250 214 300 Q240 340 256 430 Z";
const CHEEK_MIRROR = "M428 262 Q342 250 298 300 Q272 340 256 430 Z";
const NOSE = "M230 404 L282 404 Q286 404 283 410 L262 434 Q256 440 250 434 L229 410 Q226 404 230 404 Z";

/** Centros das lentes dos óculos e a altura delas, no desenho de 512. */
const LEFT_LENS = 177;
const RIGHT_LENS = 335;
const LENS_Y = 256;
/** Metade do lado da janela de cada olho: cabe dentro do aro. */
const EYE_HALF = 44;

/** Uma piscada comum dura isto, fechada, em ms. */
const BLINK_MS = 130;
/** Quando a raposa pisca para a pessoa, depois de entrar. */
const WINK_AT_MS = 1100;

interface FoxProps {
  /** Largura em dp; a altura é `size × FOX_RATIO`. */
  size: number;
  mood?: FoxMood;
  /** `false` desenha a pose parada (listas, imagem compartilhada, miniatura). */
  animated?: boolean;
  style?: ViewStyle;
}

/**
 * A raposa do Astuto, desenhada com as mesmas formas do ícone da loja
 * (`scripts/store/fox.py`). A cabeça é um SVG parado; só os olhos têm
 * camadas próprias, e elas mudam por `opacity` e `transform`: no Android, prop
 * de SVG animada nem sempre repinta (ver `BellCurve`).
 *
 * Os movimentos têm fim, fora o `thinking`: uma animação eterna na Home
 * impediria o `uiautomator` de ler a tela (`scripts/device/`). É enfeite, então
 * o leitor de tela não a anuncia.
 */
export function Fox({ size, mood = "wink", animated = true, style }: FoxProps) {
  const reducedMotion = useReducedMotion();
  const still = !animated || reducedMotion;

  // 0 = aberto, 1 = fechado.
  const leftLid = useSharedValue(restingLid(mood).left);
  const rightLid = useSharedValue(restingLid(mood).right);
  // Para onde as pupilas olham, de -1 a 1.
  const lookX = useSharedValue(0);
  const lookY = useSharedValue(0);

  useEffect(() => {
    const rest = restingLid(mood);
    const now = { duration: 0 };
    leftLid.value = rest.left;
    rightLid.value = rest.right;
    lookX.value = 0;
    lookY.value = 0;
    if (still) return;

    if (mood === "wink") {
      rightLid.value = 0;
      rightLid.value = withDelay(WINK_AT_MS, withTiming(1, now));
    }
    if (mood === "open") {
      const blink = () => withDelay(WINK_AT_MS, withSequence(withTiming(1, now), withDelay(BLINK_MS, withTiming(0, now))));
      leftLid.value = blink();
      rightLid.value = blink();
    }
    if (mood === "thinking") {
      const glide = { duration: 260, easing: Easing.inOut(Easing.quad) };
      lookY.value = withTiming(-1, glide);
      lookX.value = withRepeat(
        withSequence(withTiming(-1, glide), withDelay(320, withTiming(1, glide)), withDelay(320, withTiming(-1, glide))),
        -1,
        false
      );
    }
    return () => {
      cancelAnimation(leftLid);
      cancelAnimation(rightLid);
      cancelAnimation(lookX);
      cancelAnimation(lookY);
    };
  }, [mood, still, leftLid, rightLid, lookX, lookY]);

  const k = size / FOX_VIEW.width;

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[{ width: size, height: size * FOX_RATIO }, style]}
    >
      <Svg
        width={size}
        height={size * FOX_RATIO}
        viewBox={`${FOX_VIEW.x} ${FOX_VIEW.y} ${FOX_VIEW.width} ${FOX_VIEW.height}`}
      >
        <Polygon
          points={HEAD}
          fill={foxColors.furLight}
          stroke={foxColors.furLight}
          strokeWidth={22}
          strokeLinejoin="round"
        />
        <Polygon
          points={HEAD_MIRROR}
          fill={foxColors.furDark}
          stroke={foxColors.furDark}
          strokeWidth={22}
          strokeLinejoin="round"
        />
        <Polygon
          points={EAR}
          fill={foxColors.ink}
          stroke={foxColors.ink}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        <Polygon
          points={EAR_MIRROR}
          fill={foxColors.ink}
          stroke={foxColors.ink}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        <Path
          d={CHEEK}
          fill={foxColors.cheekLight}
          stroke={foxColors.cheekLight}
          strokeWidth={22}
          strokeLinejoin="round"
        />
        <Path
          d={CHEEK_MIRROR}
          fill={foxColors.cheekDark}
          stroke={foxColors.cheekDark}
          strokeWidth={22}
          strokeLinejoin="round"
        />
        <Path
          d={NOSE}
          fill={foxColors.ink}
          stroke={foxColors.ink}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        {[LEFT_LENS, RIGHT_LENS].map((cx) => (
          <Circle
            key={cx}
            cx={cx}
            cy={LENS_Y}
            r={52}
            fill={foxColors.lens}
            stroke={foxColors.ink}
            strokeWidth={15}
          />
        ))}
        <Path
          d="M229 248 Q256 232 283 248"
          fill="none"
          stroke={foxColors.ink}
          strokeWidth={15}
        />
      </Svg>
      <Eye
        cx={LEFT_LENS}
        k={k}
        lid={leftLid}
        lookX={lookX}
        lookY={lookY}
        smiling={mood !== "resting"}
      />
      <Eye
        cx={RIGHT_LENS}
        k={k}
        lid={rightLid}
        lookX={lookX}
        lookY={lookY}
        smiling={mood !== "resting"}
      />
    </View>
  );
}

/** Como os olhos ficam quando nada se move. */
function restingLid(mood: FoxMood): { left: number; right: number } {
  if (mood === "wink") return { left: 0, right: 1 };
  if (mood === "happy" || mood === "resting") return { left: 1, right: 1 };
  return { left: 0, right: 0 };
}

interface EyeProps {
  cx: number;
  /** dp por unidade do desenho de 512. */
  k: number;
  lid: SharedValue<number>;
  lookX: SharedValue<number>;
  lookY: SharedValue<number>;
  /** Fechado, o olho sorri (arco para cima) ou descansa (arco para baixo). */
  smiling: boolean;
}

/** Um olho dentro da lente: a pupila e o arco trocam de lugar na piscada. */
function Eye({ cx, k, lid, lookX, lookY, smiling }: EyeProps) {
  const side = EYE_HALF * 2 * k;
  const viewBox = `${cx - EYE_HALF} ${LENS_Y - EYE_HALF} ${EYE_HALF * 2} ${EYE_HALF * 2}`;
  const box = { position: "absolute" as const, left: (cx - EYE_HALF - FOX_VIEW.x) * k, top: (LENS_Y - EYE_HALF - FOX_VIEW.y) * k };

  const pupilStyle = useAnimatedStyle(() => ({
    opacity: lid.value > 0.5 ? 0 : 1,
    transform: [{ translateX: lookX.value * 12 * k }, { translateY: lookY.value * 12 * k }],
  }));
  const arcStyle = useAnimatedStyle(() => ({ opacity: lid.value > 0.5 ? 1 : 0 }));

  return (
    <View style={[box, { width: side, height: side }]}>
      <Animated.View style={[StyleSheet.absoluteFill, pupilStyle]}>
        <Svg
          width={side}
          height={side}
          viewBox={viewBox}
        >
          <Circle
            cx={cx + 7}
            cy={LENS_Y + 4}
            r={22}
            fill={foxColors.ink}
          />
          <Circle
            cx={cx + 15}
            cy={LENS_Y - 4}
            r={7}
            fill={foxColors.cheekLight}
          />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, arcStyle]}>
        <Svg
          width={side}
          height={side}
          viewBox={viewBox}
        >
          <Path
            d={
              smiling
                ? `M${cx - 26} ${LENS_Y + 9} Q${cx} ${LENS_Y - 18} ${cx + 26} ${LENS_Y + 8}`
                : `M${cx - 25} ${LENS_Y - 2} Q${cx} ${LENS_Y + 22} ${cx + 25} ${LENS_Y - 2}`
            }
            fill="none"
            stroke={foxColors.ink}
            strokeWidth={15}
            strokeLinecap="round"
          />
        </Svg>
      </Animated.View>
    </View>
  );
}
