import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import { BackHandler, StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Fox } from "@/components/Fox";
import { ThemedText } from "@/components/ThemedText";
import { useAppTheme } from "@/context/ThemeContext";
import { useGatedInterstitial } from "@/hooks/useGatedInterstitial";
import type { QuestionCategory } from "@/types";

/** As cinco áreas, na ordem em que aparecem marcadas. */
const AREAS: QuestionCategory[] = ["patterns", "matrix", "similarities", "vocabulary", "comprehension"];
/** Uma área marcada a cada 350 ms: as cinco em ~1,8 s. */
const AREA_STEP_MS = 350;
/** Quando a tela entrega para o anúncio (ou direto para o resultado). */
const LEAVE_AFTER_MS = 2000;

/**
 * Momento de conclusão, entre a última resposta e o resultado.
 *
 * O resultado já está salvo quando esta tela abre (o teste salva antes de
 * navegar); aqui nada é gravado. Mostra "Teste concluído!", a raposa pensando
 * e as cinco áreas sendo marcadas, sem banner e sem voltar, no mesmo violeta
 * do herói do resultado, que vem em seguida. Aos ~2 s mostra o intersticial
 * pré-carregado, se estiver pronto e liberado, e vai para o resultado quando
 * ele fecha; sem anúncio, vai direto. Nunca depois de o resultado aparecer.
 */
export default function FinishingScreen() {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ entry?: string; completed?: string }>();
  const { run, willShow } = useGatedInterstitial({ completedTests: Number(params.completed) || 0 });
  const [checked, setChecked] = useState(0);
  // Decidido uma vez, na abertura: a linha não pode aparecer e sumir.
  const [adNotice] = useState(willShow);
  const entry = useRef(params.entry);
  const white = colors.onPrimary;

  useEffect(() => {
    if (__DEV__) console.log("[finishing] shown");
    // Sem volta: o teste acabou e o resultado vem em seguida.
    const back = BackHandler.addEventListener("hardwareBackPress", () => true);
    const tick = setInterval(() => setChecked((count) => Math.min(count + 1, AREAS.length)), AREA_STEP_MS);
    const leave = setTimeout(() => {
      if (__DEV__) console.log(`[finishing] leaving ad=${willShow()}`);
      run(() => router.replace({ pathname: "/results", params: { entry: entry.current } }));
    }, LEAVE_AFTER_MS);
    return () => {
      back.remove();
      clearInterval(tick);
      clearTimeout(leave);
    };
    // Uma vez por abertura; `run` e `willShow` leem o estado do anúncio na hora.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <LinearGradient
      colors={colors.gradientBrand}
      style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom, paddingHorizontal: spacing.xl }]}
    >
      <StatusBar style="light" />

      <Fox
        size={148}
        mood={checked < AREAS.length ? "thinking" : "happy"}
      />

      <ThemedText
        variant="title"
        color={white}
        center
        accessibilityRole="header"
        accessibilityLiveRegion="polite"
        style={{ marginTop: spacing.xl }}
      >
        {t("finishing.title")}
      </ThemedText>

      <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
        {AREAS.map((area, index) => {
          const done = index < checked;
          return (
            <View
              key={area}
              style={[styles.area, { gap: spacing.sm }]}
            >
              <Ionicons
                name={done ? "checkmark-circle" : "ellipse-outline"}
                size={20}
                color={done ? colors.action : white}
              />
              <ThemedText color={white}>{t(`categories.${area}`)}</ThemedText>
            </View>
          );
        })}
      </View>

      {adNotice && (
        <ThemedText
          variant="caption"
          color={white}
          center
          style={{ marginTop: spacing.xl }}
        >
          {t("finishing.adNotice")}
        </ThemedText>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  area: {
    flexDirection: "row",
    alignItems: "center",
  },
});
