import { router, useIsFocused, useLocalSearchParams, useNavigation } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LayoutRectangle, Share, StyleSheet, useWindowDimensions, View } from "react-native";
import RNShare from "react-native-share";
import { captureRef } from "react-native-view-shot";
import { useReducedMotion, useSharedValue } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HeroStatusBar, HERO_OVERLAP, ResultHero, ResultHeroTimeline } from "@/components/ResultHero";
import { SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, ShareCard } from "@/components/ShareCard";
import { ThemedText } from "@/components/ThemedText";
import { BellCurve } from "@/components/ui/BellCurve";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CategoryBars, CategoryBarRow } from "@/components/ui/CategoryBars";
import { Confetti } from "@/components/ui/Confetti";
import { Screen } from "@/components/ui/Screen";
import { SHARE_URL } from "@/constants/app";
import { CATEGORY_ICONS } from "@/constants/categories";
import { useAppTheme } from "@/context/ThemeContext";
import { useAnswerReview } from "@/hooks/useAnswerReview";
import { useStorage } from "@/hooks/useStorage";
import { IndexDomain } from "@/types";
import { HistoryItem } from "@/types/storage";
import * as haptics from "@/utils/haptics";
import { maybeAskForReview } from "@/utils/reviewPrompt";
import { getIQClassification } from "@/utils/iqCalculator";
import { DEFAULT_MODE } from "@/utils/scoring/blueprints";
import { PERCENTILE_LINE_MIN, shareMessage } from "@/utils/shareMessage";

/**
 * Linha do tempo da revelação, em ms a partir da montagem. Os números são os
 * da pesquisa (§5.5): a contagem termina em 1350, quando o chip pousa e o
 * aparelho vibra uma vez; a curva varre em seguida e as barras fecham.
 */
const TIMELINE: ResultHeroTimeline = { countDelayMs: 150, countMs: 1200, chipAtMs: 1350 };
const CURVE_AT_MS = 1400;
const BARS_AT_MS = 2200;

/** Primeiro resultado que já merece confete. */
const FIRST_SCORE_CELEBRATION = 110;

/** Altura da curva, em dp. */
const CURVE_HEIGHT = 116;

/** O pedido de avaliação espera a revelação inteira (barras incluídas) assentar. */
const REVIEW_AFTER_MS = BARS_AT_MS + 1500;

/** Ordem dos índices no perfil do Detalhado. */
const INDEX_ORDER: IndexDomain[] = ["reasoning", "verbal"];

export default function Results() {
  const { t } = useTranslation();
  const { colors, spacing, radius } = useAppTheme();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ entry?: string; mode?: string }>();
  const navigation = useNavigation();
  const focused = useIsFocused();
  const insets = useSafeAreaInsets();
  const [pastHero, setPastHero] = useState(false);
  const scrolled = useSharedValue(0);
  const storage = useStorage();
  const reducedMotion = useReducedMotion();

  const entry = useMemo<HistoryItem | null>(() => {
    if (!params.entry) return null;
    try {
      return JSON.parse(params.entry) as HistoryItem;
    } catch (error) {
      console.error("Error parsing result:", error);
      return null;
    }
  }, [params.entry]);

  // Vazia nos testes anteriores à revisão: sem respostas guardadas, sem botão.
  const review = useAnswerReview(entry?.date);

  // Do histórico a tela já abre pronta: nada a revelar, nada a comemorar.
  const historyMode = params.mode === "history";
  const revealing = !historyMode && !reducedMotion;

  const [skipped, setSkipped] = useState(false);
  const animate = revealing && !skipped;

  const hapticFired = useRef(false);
  const [celebrate, setCelebrate] = useState(false);
  const [confettiDue, setConfettiDue] = useState(false);
  const [heroLayout, setHeroLayout] = useState<LayoutRectangle | null>(null);
  const shareCard = useRef<View>(null);
  const [sharing, setSharing] = useState(false);

  // Uma vibração marca o resultado revelado: no fim da contagem, ou na hora
  // quando não há contagem. Do histórico, nenhuma.
  useEffect(() => {
    if (!entry || historyMode || hapticFired.current) return;
    if (!animate) {
      hapticFired.current = true;
      haptics.confirm();
      return;
    }
    const timer = setTimeout(() => {
      hapticFired.current = true;
      haptics.confirm();
    }, TIMELINE.chipAtMs);
    return () => clearTimeout(timer);
  }, [entry, historyMode, animate]);

  // Confete só para recorde pessoal com dois ou mais testes, ou para um
  // primeiro resultado alto. O teste já gravou esta entrada no histórico.
  useEffect(() => {
    if (!entry || !revealing) return;
    let active = true;
    storage
      .getItem("testHistory")
      .then((history) => {
        if (!active) return;
        const others = (history ?? []).filter((item) => item.date !== entry.date);
        const previousBest = others.reduce((best, item) => Math.max(best, item.iqScore), 0);
        const eligible = others.length >= 1 ? entry.iqScore > previousBest : entry.iqScore >= FIRST_SCORE_CELEBRATION;
        setCelebrate(eligible);
      })
      .catch((error) => console.error("Error reading history for the result:", error));
    return () => {
      active = false;
    };
  }, [entry, revealing, storage]);

  // Pedido de avaliação: depois de todo resultado novo, já no primeiro teste e
  // qualquer que seja a pontuação, nunca vindo do histórico, no máximo a cada
  // 30 dias (`maybeAskForReview`). Antes esperava um segundo teste, que quase
  // ninguém faz.
  useEffect(() => {
    if (!entry || historyMode) return;
    // Quem já foi revisar as respostas não é interrompido pelo pedido.
    const timer = setTimeout(() => {
      if (navigation.isFocused()) maybeAskForReview(storage);
    }, REVIEW_AFTER_MS);
    return () => clearTimeout(timer);
  }, [entry, historyMode, navigation, storage]);

  // O confete entra junto com o chip; pular antes disso cancela a festa.
  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(() => setConfettiDue(true), TIMELINE.chipAtMs);
    return () => clearTimeout(timer);
  }, [animate]);

  if (!entry) {
    return (
      <Screen contentStyle={styles.centered}>
        <ThemedText
          tone="muted"
          center
        >
          {t("results.missing")}
        </ThemedText>
        <Button
          title={t("common.home")}
          variant="outline"
          onPress={() => router.dismissTo("/")}
        />
      </Screen>
    );
  }

  const rows: CategoryBarRow[] = entry.categories.map((category) => ({
    key: category.category,
    label: t(`categories.${category.category}`),
    icon: CATEGORY_ICONS[category.category],
    colour: colors.category[category.category],
    correct: category.correct,
    total: category.total,
  }));

  const strongest = rows
    .filter((row) => row.total > 0)
    .reduce<CategoryBarRow | null>((best, row) => (!best || row.correct / row.total > best.correct / best.total ? row : best), null);

  const headline =
    entry.percentile >= PERCENTILE_LINE_MIN || !strongest
      ? t("results.betterThan", { percentile: entry.percentile })
      : t("results.strongest", { area: strongest.label, correct: strongest.correct, total: strongest.total });

  const indexRows = INDEX_ORDER.flatMap((domain) => {
    const index = entry.indices?.[domain];
    return index ? [{ domain, ...index }] : [];
  });

  const strip = [t("results.strip.correct", { correct: entry.correctAnswers, total: entry.totalQuestions })];
  if (entry.durationSeconds !== undefined) strip.push(formatDuration(entry.durationSeconds, t));
  strip.push(t("results.strip.areas", { count: entry.categories.length }));

  const skip = () => {
    if (!animate) return;
    setSkipped(true);
    if (!hapticFired.current) {
      hapticFired.current = true;
      haptics.confirm();
    }
  };

  // Volta à Home que já está embaixo. Trocar o resultado por outra Home empilhava uma a cada teste: o voltar do Android
  // passava por todas antes de sair, e cada uma guardava o próprio banner.
  const goHome = () => router.dismissTo("/");

  const message = shareMessage(entry, t, SHARE_URL);

  const shareText = () => {
    Share.share({ message }).catch((error) => console.error("Error sharing:", error));
  };

  // A imagem do cartão e a mensagem com o link da loja juntas, pela folha de
  // compartilhamento do Android (react-native-share põe o arquivo em
  // EXTRA_STREAM e o texto em EXTRA_TEXT; o expo-sharing só mandava o
  // arquivo). Se a captura ou o compartilhamento falhar, sai só o texto.
  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      if (shareCard.current) {
        const uri = await captureRef(shareCard, {
          format: "png",
          width: SHARE_CARD_WIDTH * 3,
          height: SHARE_CARD_HEIGHT * 3,
          result: "tmpfile",
          fileName: "astuto",
        });
        if (__DEV__) console.log(`[share] image ${uri}`);
        await RNShare.open({
          url: uri.startsWith("file://") ? uri : `file://${uri}`,
          type: "image/png",
          message,
          title: t("results.share"),
          failOnCancel: false,
        });
        return;
      }
    } catch (error) {
      console.error("Error sharing the image:", error);
    } finally {
      setSharing(false);
    }
    shareText();
  };

  const gutter = spacing.xl;
  const cardPadding = spacing.lg;

  return (
    <Screen
      scroll
      adPlacement="results-bottom"
      contentStyle={styles.content}
      onScroll={(y) => {
        scrolled.value = y;
        setPastHero(!!heroLayout && y > heroLayout.height - insets.top);
      }}
      cover={
        heroLayout && (
          <HeroStatusBar
            scrolled={scrolled}
            heroHeight={heroLayout.height}
          />
        )
      }
    >
      {/* O herói é violeta nos dois temas, e sobre ele os ícones do sistema
          ficam claros. Com o herói rolado para fora, ou com a revisão aberta
          por cima, volta a valer a cor do tema (app/_layout.tsx). */}
      {focused && !pastHero && <StatusBar style="light" />}

      {/* Fora da tela: só existe para virar a imagem compartilhada. */}
      <View
        style={styles.offscreen}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <ShareCard
          ref={shareCard}
          entry={entry}
          strongestArea={strongest?.label}
        />
      </View>

      <ResultHero
        score={entry.iqScore}
        bandLabel={entry.band ? t("results.band", { lower: entry.band.lower, upper: entry.band.upper }) : undefined}
        tierLabel={t(getIQClassification(entry.iqScore))}
        headline={headline}
        strip={strip}
        overline={t("results.overline")}
        closeLabel={t("common.close")}
        skipHint={t("results.skipReveal")}
        animate={animate}
        timeline={TIMELINE}
        onClose={goHome}
        onSkip={skip}
        onLayout={(event) => setHeroLayout(event.nativeEvent.layout)}
      >
        {confettiDue && celebrate && heroLayout && (
          <Confetti
            width={heroLayout.width}
            height={heroLayout.height}
            onDone={() => setConfettiDue(false)}
          />
        )}
      </ResultHero>

      <View style={[styles.below, { paddingHorizontal: gutter, marginTop: -HERO_OVERLAP }]}>
        <Card style={{ borderRadius: radius.xl }}>
          <ThemedText
            variant="bodyStrong"
            style={styles.cardTitle}
          >
            {t("results.whereYouAre")}
          </ThemedText>
          <BellCurve
            score={entry.iqScore}
            width={width - gutter * 2 - cardPadding * 2}
            height={CURVE_HEIGHT}
            label={t("results.you", { score: entry.iqScore })}
            animate={animate}
            delayMs={CURVE_AT_MS}
          />
          <ThemedText
            variant="caption"
            tone="faint"
            center
            style={styles.caption}
          >
            {t("results.populationMean")}
          </ThemedText>
        </Card>

        <View style={styles.actions}>
          <Button
            block
            size="large"
            icon="share-social-outline"
            title={t("results.share")}
            onPress={handleShare}
            loading={sharing}
          />
          <Button
            block
            variant="outline"
            icon="refresh-outline"
            title={t("results.retake")}
            onPress={() => router.replace({ pathname: "/test", params: { mode: entry.mode ?? DEFAULT_MODE } })}
          />
        </View>

        <Card style={{ borderRadius: radius.xl }}>
          <ThemedText
            variant="subheading"
            style={styles.profileTitle}
          >
            {t("results.profile")}
          </ThemedText>
          {indexRows.length > 0 && (
            <View style={[styles.indices, { gap: spacing.sm, marginBottom: spacing.lg }]}>
              {indexRows.map((index) => (
                <View
                  key={index.domain}
                  style={[styles.indexRow, { backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: spacing.md }]}
                >
                  <ThemedText variant="bodyStrong">{t(`results.indices.${index.domain}`)}</ThemedText>
                  <View style={styles.indexValue}>
                    <ThemedText
                      variant="subheading"
                      style={styles.tabular}
                    >
                      {index.score}
                    </ThemedText>
                    <ThemedText
                      variant="caption"
                      tone="muted"
                      style={styles.tabular}
                    >
                      {t("results.indices.value", { lower: index.band.lower, upper: index.band.upper })}
                    </ThemedText>
                  </View>
                </View>
              ))}
            </View>
          )}
          <CategoryBars
            rows={rows}
            strengthLabel={t("results.strength")}
            animate={animate}
            delayMs={BARS_AT_MS}
          />
        </Card>

        {!!review?.length && (
          <Button
            block
            variant="outline"
            icon="checkmark-done-outline"
            title={t("review.open")}
            onPress={() => router.push({ pathname: "/review", params: { date: entry.date } })}
          />
        )}

        {entry.speed && (
          <Card style={{ borderRadius: radius.xl }}>
            <ThemedText variant="bodyStrong">{t("results.speed.title")}</ThemedText>
            <ThemedText
              variant="subheading"
              style={[styles.tabular, { marginTop: spacing.xs }]}
            >
              {entry.speed.score}
            </ThemedText>
            <ThemedText
              variant="caption"
              tone="muted"
            >
              {t("results.speed.counts", { correct: entry.speed.correct, wrong: entry.speed.wrong, seconds: entry.speed.seconds })}
            </ThemedText>
            <ThemedText
              variant="caption"
              tone="faint"
              style={{ marginTop: spacing.sm }}
            >
              {t("results.speed.note")}
            </ThemedText>
          </Card>
        )}

        <ThemedText
          variant="caption"
          tone="faint"
          center
        >
          {t("about.disclaimerShort")}
        </ThemedText>
      </View>
    </Screen>
  );
}

/** "11 min" a partir de um minuto; abaixo disso, segundos. */
function formatDuration(seconds: number, t: (key: string, options: { count: number }) => string): string {
  if (seconds >= 60) return t("results.strip.minutes", { count: Math.round(seconds / 60) });
  return t("results.strip.seconds", { count: Math.max(1, Math.round(seconds)) });
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  offscreen: {
    position: "absolute",
    left: -10000,
    top: 0,
  },
  centered: {
    justifyContent: "center",
    gap: 16,
  },
  below: {
    gap: 16,
  },
  cardTitle: {
    marginBottom: 4,
  },
  caption: {
    marginTop: 2,
  },
  actions: {
    gap: 10,
  },
  profileTitle: {
    marginBottom: 14,
  },
  indices: {},
  // Com a letra grande, "Razonamiento" e a faixa não cabem lado a lado: a
  // faixa desce.
  indexRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 12,
  },
  indexValue: {
    marginLeft: "auto",
    alignItems: "flex-end",
  },
  tabular: {
    fontVariant: ["tabular-nums"],
  },
});
