import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect, useIsFocused } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AboutSheet } from "@/components/AboutSheet";
import { Fox } from "@/components/Fox";
import { foxAbove, FoxSheet, foxSizeFor, SHEET_RADIUS } from "@/components/FoxSheet";
import { ModeChooser } from "@/components/ModeChooser";
import { PuzzleTiles } from "@/components/PuzzleTiles";
import { RecordPanel } from "@/components/RecordPanel";
import { SpeechBubble } from "@/components/SpeechBubble";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmSheet } from "@/components/ui/ConfirmSheet";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Screen } from "@/components/ui/Screen";
import { TOP_BAR_HEIGHT } from "@/components/ui/TopBar";
import { useAppTheme } from "@/context/ThemeContext";
import { useStorage } from "@/hooks/useStorage";
import type { TestMode } from "@/types";
import { HistoryItem, TestProgress } from "@/types/storage";
import { DEFAULT_MODE, roundLength } from "@/utils/scoring/blueprints";
import { MAX_IQ } from "@/utils/scoring/eap";

/** A raposa ocupa até esta fração da largura da tela, e nunca mais que o teto em dp. */
const FOX_WIDTH = 0.44;
const FOX_MAX = 220;
/**
 * Com menos que isto acima da folha, vezes o tamanho da letra, o balão ao lado
 * dela encosta no texto de cima: melhor sumir e deixar o texto inteiro.
 */
const FOX_MIN_ABOVE = 80;
/** Distância da raposa à borda direita, em dp. */
const FOX_RIGHT = 14;

/**
 * Até quanto da altura da tela a folha fixa pode tomar. Passando disso (fonte
 * grande, tela baixa), o que é só leitura (a linha sobre o modo e o aviso) vai
 * para a área que rola, e "Recomeçar" divide a linha com "Como funciona", para
 * o recorde não sair cortado.
 */
const SHEET_MAX = 0.44;

const TRUST: { icon: keyof typeof Ionicons.glyphMap; key: string }[] = [
  { icon: "lock-open-outline", key: "home.trust.complete" },
  { icon: "person-outline", key: "home.trust.noSignup" },
  { icon: "timer-outline", key: "home.trust.untimed" },
];

/**
 * Home em três variantes: primeira visita ("Descubra seu QI" e o que o app
 * promete), quem volta (o recorde, para tentar bater) e teste em andamento
 * (anel de progresso, continuar ou recomeçar). Em cima, o palco violeta; em
 * baixo, a folha com o modo e o botão, sempre à vista acima do banner, e a
 * raposa debruçada nela quando sobra altura.
 */
export default function Home() {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const { height, width, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const focused = useIsFocused();
  const storage = useStorage();

  // `null` até ler o aparelho: sem isso, quem volta via a primeira visita
  // piscar antes do próprio recorde.
  const [history, setHistory] = useState<HistoryItem[] | null>(null);
  const [progress, setProgress] = useState<TestProgress | null>(null);
  const [mode, setMode] = useState<TestMode>(DEFAULT_MODE);
  const chosen = useRef(false);
  const [aboutVisible, setAboutVisible] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  // Altura da área rolável e do texto, para a raposa caber no que sobra. Zero
  // até a primeira medição.
  const [viewportHeight, setViewportHeight] = useState(0);
  const [textHeight, setTextHeight] = useState(0);
  const [tight, setTight] = useState(false);
  const [short, setShort] = useState(false);

  // Recarrega ao voltar de /test ou /settings, não só na montagem.
  useFocusEffect(
    useCallback(() => {
      let active = true;

      Promise.all([storage.getItem("testHistory"), storage.getItem("testProgress")])
        .then(([storedHistory, storedProgress]) => {
          if (!active) return;
          setHistory(storedHistory ?? []);
          setProgress(storedProgress && storedProgress.savedAnswers.length > 0 ? storedProgress : null);
          // Quem volta encontra o modo do último teste; um toque no seletor
          // manda mais que isso.
          if (!chosen.current) setMode(storedHistory?.[0]?.mode ?? DEFAULT_MODE);
        })
        .catch((error) => {
          console.error("Error loading home data:", error);
          if (active) setHistory((current) => current ?? []);
        });

      return () => {
        active = false;
      };
    }, [storage])
  );

  // Girou, dividiu a tela ou mudou a fonte: mede a folha inteira de novo.
  useEffect(() => {
    setTight(false);
    setShort(false);
  }, [height, width, fontScale]);

  // O convite em duas linhas, com as peças, só quando tudo cabe sem rolar.
  useEffect(() => {
    if (viewportHeight > 0 && textHeight > viewportHeight - spacing.sm) setShort(true);
  }, [viewportHeight, textHeight, spacing.sm]);

  const start = () => router.push({ pathname: "/test", params: { mode } });
  // A retomada não passa modo: o teste segue o que está salvo.
  const resume = () => router.push("/test");

  const restart = async () => {
    setConfirmRestart(false);
    await storage.removeItem("testProgress");
    setProgress(null);
  };

  const pickMode = (next: TestMode) => {
    chosen.current = true;
    setMode(next);
  };

  const returning = history !== null && history.length > 0;
  const best = history?.reduce((max, item) => Math.max(max, item.iqScore), 0) ?? 0;

  const measured = viewportHeight > 0 && textHeight > 0;
  const room = measured ? viewportHeight - textHeight - spacing.sm - spacing.md : 0;
  const fitted = Math.floor(Math.min(FOX_MAX, width * FOX_WIDTH, foxSizeFor(room)));
  const foxSize = foxAbove(fitted) >= FOX_MIN_ABOVE * Math.max(1, fontScale) ? fitted : 0;

  const newQuestions = best > 0 && best < MAX_IQ ? t("home.challenge", { best }) : t("home.newQuestions");
  const speech = progress ? t("home.progress.cheer") : returning ? newQuestions : t("home.hello");

  const description = (
    <ThemedText
      variant="caption"
      center
      color={tight ? colors.onPrimary : colors.textMuted}
      maxFontSizeMultiplier={tight ? undefined : 1.3}
    >
      {t(`home.modes.${mode}.description`, { count: roundLength(mode) })}
    </ThemedText>
  );
  const disclaimer = (
    <ThemedText
      variant="caption"
      color={tight ? colors.onPrimary : colors.textFaint}
      center={tight}
      style={tight ? undefined : styles.flex}
      // Na folha fixa cresce só até 1,3×: a 2,0× quebrava no meio da palavra
      // ("entreten / imento").
      maxFontSizeMultiplier={tight ? undefined : 1.3}
    >
      {t("about.disclaimerShort")}
    </ThemedText>
  );

  const restartButton = (
    <Button
      block={!tight}
      variant="ghost"
      title={t("home.progress.restart")}
      onPress={() => setConfirmRestart(true)}
    />
  );

  return (
    <Screen
      adPlacement="home-bottom"
      contentStyle={styles.bleed}
    >
      {/* O palco é violeta nos dois temas: ícones do sistema claros. */}
      {focused && <StatusBar style="light" />}

      <LinearGradient
        colors={colors.gradientBrand}
        style={[styles.flex, { paddingTop: insets.top, paddingBottom: SHEET_RADIUS }]}
      >
        <View style={[styles.topBar, { paddingHorizontal: spacing.xl }]}>
          <View style={styles.brand}>
            {measured && foxSize === 0 && (
              <Fox
                size={34}
                animated={false}
              />
            )}
            <ThemedText
              variant="heading"
              color={colors.onPrimary}
              accessibilityRole="header"
              maxFontSizeMultiplier={1.3}
              style={styles.wordmark}
            >
              {t("home.title")}
            </ThemedText>
          </View>

          <View style={styles.topActions}>
            <IconButton
              icon="stats-chart"
              label={t("history.title")}
              onPress={() => router.push("/history")}
            />
            <IconButton
              icon="settings-sharp"
              label={t("settings.title")}
              onPress={() => router.push("/settings")}
            />
          </View>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.scroll, { paddingHorizontal: spacing.xl, paddingTop: spacing.sm }]}
          showsVerticalScrollIndicator={false}
          onLayout={(event) => setViewportHeight(event.nativeEvent.layout.height)}
        >
          {history !== null && (
            <>
              <View style={styles.fill}>
                <View onLayout={(event) => setTextHeight(event.nativeEvent.layout.height)}>
                  {returning ? (
                    <RecordPanel history={history} />
                  ) : (
                    <FirstVisit
                      count={progress ? progress.questionIds.length : roundLength(mode)}
                      short={short || !!progress}
                    />
                  )}
                  {tight && (
                    <View style={{ gap: spacing.sm, paddingVertical: spacing.md }}>
                      {returning && foxSize === 0 && (
                        <ThemedText
                          color={colors.onPrimary}
                          center
                        >
                          {t("home.newQuestions")}
                        </ThemedText>
                      )}
                      {!progress && description}
                      {disclaimer}
                    </View>
                  )}
                </View>
              </View>
              {foxSize > 0 && (
                <View style={[styles.band, { minHeight: foxAbove(foxSize), paddingRight: foxSize + FOX_RIGHT - spacing.xl + spacing.xs, paddingBottom: spacing.xl }]}>
                  <SpeechBubble
                    text={speech}
                    style={styles.bubble}
                  />
                </View>
              )}
            </>
          )}
        </ScrollView>
      </LinearGradient>

      {history !== null && (
        <FoxSheet
          foxSize={foxSize}
          foxRight={FOX_RIGHT}
          style={{ marginTop: -SHEET_RADIUS }}
          contentStyle={{ gap: spacing.md, paddingHorizontal: spacing.xl, paddingTop: spacing.xl, paddingBottom: spacing.xs }}
          onLayout={(event) => {
            if (event.nativeEvent.layout.height > height * SHEET_MAX) setTight(true);
          }}
        >
          {progress ? (
            <>
              <Card
                variant="soft"
                style={[styles.progressCard, { gap: spacing.md }]}
              >
                <ProgressRing
                  done={progress.savedAnswers.length}
                  total={progress.questionIds.length}
                  accessibilityLabel={t("home.progress.a11y", { done: progress.savedAnswers.length, total: progress.questionIds.length })}
                />
                <ThemedText
                  variant="bodyStrong"
                  style={styles.flex}
                  maxFontSizeMultiplier={1.3}
                >
                  {t("home.progress.label")}
                </ThemedText>
              </Card>
              <Button
                block
                size="large"
                icon="play"
                title={t("home.resume.button")}
                onPress={resume}
              />
              {!tight && restartButton}
            </>
          ) : (
            <>
              <ModeChooser
                value={mode}
                onChange={pickMode}
              />
              {!tight && description}
              <Button
                block
                size="large"
                icon={returning ? "refresh" : "arrow-forward"}
                title={returning ? t("home.newTest") : t("home.start")}
                onPress={start}
              />
            </>
          )}

          <View style={[styles.footerLine, tight && styles.footerTight]}>
            {tight ? progress && restartButton : disclaimer}
            <Pressable
              accessibilityRole="button"
              onPress={() => setAboutVisible(true)}
              style={styles.link}
            >
              <ThemedText
                variant="captionStrong"
                tone="primary"
                maxFontSizeMultiplier={1.3}
              >
                {t("home.howItWorks")}
              </ThemedText>
            </Pressable>
          </View>
        </FoxSheet>
      )}

      <AboutSheet
        visible={aboutVisible}
        onClose={() => setAboutVisible(false)}
      />
      <ConfirmSheet
        visible={confirmRestart}
        title={t("home.progress.confirm.title")}
        message={t("home.progress.confirm.message")}
        confirmLabel={t("home.progress.confirm.confirm")}
        cancelLabel={t("home.progress.confirm.cancel")}
        onConfirm={restart}
        onCancel={() => setConfirmRestart(false)}
      />
    </Screen>
  );
}

/** O que a primeira visita lê: o convite e as três promessas, em branco sobre o palco. */
function FirstVisit({ count, short }: { count: number; short: boolean }) {
  const { t } = useTranslation();
  const { colors, spacing } = useAppTheme();
  const white = colors.onPrimary;

  return (
    <View style={{ gap: spacing.md }}>
      <View style={styles.headlineRow}>
        <ThemedText
          variant="display"
          color={white}
          style={[styles.flex, !short && styles.headline]}
          maxFontSizeMultiplier={1.2}
        >
          {t("home.tagline")}
        </ThemedText>
        {!short && <PuzzleTiles style={styles.tiles} />}
      </View>
      <ThemedText color={white}>{t("home.subtitle", { count })}</ThemedText>
      <View style={[styles.trust, { columnGap: spacing.lg, rowGap: spacing.xs }]}>
        {TRUST.map((item) => (
          <View
            key={item.key}
            style={styles.trustItem}
          >
            <Ionicons
              name={item.icon}
              size={16}
              color={white}
            />
            <ThemedText
              variant="caption"
              color={white}
              style={styles.shrink}
            >
              {t(item.key)}
            </ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

function IconButton({ icon, label, onPress }: { icon: keyof typeof Ionicons.glyphMap; label: string; onPress: () => void }) {
  const { colors, radius } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.iconButton,
        { backgroundColor: colors.onBrandSoft, borderRadius: radius.md },
        pressed && { opacity: 0.6 },
      ]}
    >
      <Ionicons
        name={icon}
        size={20}
        color={colors.onPrimary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  // O palco e a folha vão de borda a borda.
  bleed: {
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  topBar: {
    height: TOP_BAR_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  wordmark: {
    letterSpacing: -0.4,
  },
  topActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  scroll: {
    flexGrow: 1,
  },
  // O texto fica no meio do que sobra acima da raposa.
  fill: {
    flexGrow: 1,
    justifyContent: "center",
  },
  // O balão fala da altura da boca da raposa, que está presa na folha. Num
  // tablet ele não estica até a outra ponta da tela.
  band: {
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  bubble: {
    alignSelf: "flex-end",
    width: "100%",
    maxWidth: 320,
  },
  headlineRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  headline: {
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: -1,
  },
  // As peças encostam na borda da tela: soltas, não alinhadas ao texto.
  tiles: {
    marginRight: -12,
  },
  trust: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  trustItem: {
    maxWidth: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  shrink: {
    flexShrink: 1,
  },
  progressCard: {
    flexDirection: "row",
    alignItems: "center",
  },
  // 48 dp de alvo de toque, mesmo sendo um link de uma linha.
  link: {
    minHeight: 48,
    justifyContent: "center",
  },
  footerLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  footerTight: {
    justifyContent: "center",
    flexWrap: "wrap",
    rowGap: 0,
  },
});
