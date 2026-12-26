import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, Platform, Pressable, StyleSheet, Switch, View } from "react-native";
import { AboutSheet } from "@/components/AboutSheet";
import { ThemedText } from "@/components/ThemedText";
import { AgePicker } from "@/components/ui/AgePicker";
import { Card } from "@/components/ui/Card";
import { ConfirmSheet } from "@/components/ui/ConfirmSheet";
import { Screen } from "@/components/ui/Screen";
import { STORE_URL } from "@/constants/app";
import { useAds } from "@/context/AdsContext";
import { ThemePreference, useAppTheme } from "@/context/ThemeContext";
import { useStorage } from "@/hooks/useStorage";
import { isHapticsEnabled, setHapticsEnabled } from "@/utils/haptics";

const LANGUAGES = [
  { code: "pt", label: "Português" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { colors, radius, preference, setPreference } = useAppTheme();
  const { canShowPrivacyOptions, showPrivacyOptions } = useAds();
  const storage = useStorage();

  const [age, setAge] = useState<string | undefined>(undefined);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [haptics, setHaptics] = useState(isHapticsEnabled);
  const [confirmClear, setConfirmClear] = useState(false);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    storage
      .getItem("userData")
      .then((data) => setAge(data?.age))
      .catch((error) => console.error("Error loading user data:", error));
  }, [storage]);

  const handleAgeSelect = async (value: number) => {
    const next = String(value);
    setAge(next);
    setPickerOpen(false);
    await storage.setItem("userData", { age: next });
  };

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code).catch((error) => console.error("Error changing language:", error));
  };

  const toggleHaptics = (next: boolean) => {
    setHaptics(next);
    setHapticsEnabled(next);
  };

  const clearHistory = async () => {
    setConfirmClear(false);
    await storage.removeItem("testHistory");
    await storage.removeItem("testProgress");
    await storage.removeItem("testAnswers");
    setCleared(true);
  };

  const themeOptions: { value: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { value: "system", label: t("settings.theme.system"), icon: "phone-portrait-outline" },
    { value: "light", label: t("settings.theme.light"), icon: "sunny-outline" },
    { value: "dark", label: t("settings.theme.dark"), icon: "moon-outline" },
  ];

  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <Screen
      scroll
      adPlacement="settings-bottom"
      contentStyle={styles.content}
    >
      <Section title={t("settings.section.test")}>
        <Row
          icon="person-outline"
          label={t("settings.age.label")}
          value={age ? t("settings.age.value", { age }) : t("settings.age.unset")}
          onPress={() => setPickerOpen(true)}
        />
        <ThemedText
          variant="caption"
          tone="faint"
          style={styles.hint}
        >
          {t("settings.age.hint")}
        </ThemedText>
        <Card
          variant="outlined"
          padded={false}
          style={styles.below}
        >
          {/* A linha inteira é o switch: o alvo passa de 48 dp e o leitor de
              tela lê um controle só. O Switch de dentro só mostra o estado. */}
          <Pressable
            accessibilityRole="switch"
            aria-checked={haptics}
            accessibilityLabel={t("settings.haptics.label")}
            accessibilityHint={t("settings.haptics.hint")}
            onPress={() => toggleHaptics(!haptics)}
            style={styles.row}
          >
            <Ionicons
              name="phone-portrait-outline"
              size={20}
              color={colors.textMuted}
            />
            <View style={styles.flex}>
              <ThemedText>{t("settings.haptics.label")}</ThemedText>
              <ThemedText
                variant="caption"
                tone="faint"
              >
                {t("settings.haptics.hint")}
              </ThemedText>
            </View>
            <SwitchIndicator value={haptics} />
          </Pressable>
        </Card>
      </Section>

      <Section title={t("settings.section.appearance")}>
        <View style={[styles.segmented, { backgroundColor: colors.surfaceAlt, borderRadius: radius.lg }]}>
          {themeOptions.map((option) => {
            const active = preference === option.value;

            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                aria-checked={active}
                onPress={() => setPreference(option.value)}
                style={[
                  styles.segment,
                  {
                    borderRadius: radius.md,
                    backgroundColor: active ? colors.surface : "transparent",
                  },
                ]}
              >
                <Ionicons
                  name={option.icon}
                  size={18}
                  color={active ? colors.primaryText : colors.textMuted}
                />
                <ThemedText
                  variant="caption"
                  tone={active ? "primary" : "muted"}
                >
                  {option.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </Section>

      <Section title={t("settings.section.language")}>
        <Card
          variant="outlined"
          padded={false}
        >
          {LANGUAGES.map((language, index) => {
            const active = i18n.language?.startsWith(language.code);

            return (
              <Pressable
                key={language.code}
                accessibilityRole="radio"
                aria-checked={active}
                onPress={() => changeLanguage(language.code)}
                style={[styles.row, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border }]}
              >
                <ThemedText style={styles.flex}>{language.label}</ThemedText>
                {active && (
                  <Ionicons
                    name="checkmark"
                    size={20}
                    color={colors.primaryText}
                  />
                )}
              </Pressable>
            );
          })}
        </Card>
      </Section>

      <Section title={t("settings.section.about")}>
        <Card
          variant="outlined"
          padded={false}
        >
          <PlainRow
            icon="information-circle-outline"
            label={t("about.title")}
            onPress={() => setAboutOpen(true)}
          />
          <PlainRow
            icon="star-outline"
            label={t("settings.rate")}
            divided
            onPress={() => Linking.openURL(STORE_URL).catch(() => {})}
          />
          {/* Só aparece onde o UMP exige — fora do EEE/Reino Unido não há
              formulário a reabrir e a linha seria um beco sem saída. */}
          {canShowPrivacyOptions && (
            <PlainRow
              icon="options-outline"
              label={t("settings.privacyOptions")}
              divided
              onPress={() => {
                showPrivacyOptions();
              }}
            />
          )}
          <PlainRow
            icon="trash-outline"
            label={t("settings.clear.button")}
            tone="danger"
            divided
            onPress={() => setConfirmClear(true)}
          />
        </Card>

        {cleared && (
          <ThemedText
            variant="caption"
            tone="muted"
            center
            accessibilityLiveRegion="polite"
            style={styles.version}
          >
            {t("settings.clear.done")}
          </ThemedText>
        )}

        <ThemedText
          variant="caption"
          tone="faint"
          center
          style={styles.version}
        >
          {t("settings.version", { version })}
        </ThemedText>
      </Section>

      <AgePicker
        visible={pickerOpen}
        selected={age ? Number(age) : undefined}
        onSelect={handleAgeSelect}
        onClose={() => setPickerOpen(false)}
      />

      <AboutSheet
        visible={aboutOpen}
        onClose={() => setAboutOpen(false)}
      />
      <ConfirmSheet
        visible={confirmClear}
        title={t("settings.clear.title")}
        message={t("settings.clear.message")}
        confirmLabel={t("settings.clear.confirm")}
        cancelLabel={t("common.cancel")}
        onConfirm={clearHistory}
        onCancel={() => setConfirmClear(false)}
      />
    </Screen>
  );
}

/**
 * O estado de um switch cuja linha é o controle: não recebe toque nem foco.
 * No web o `Switch` vira um `<input>` focável que nada consegue esconder do
 * leitor de tela, então lá o trilho e o botão são desenhados à mão. O botão é
 * branco nos dois temas: na cor do cartão ele sumia no escuro.
 */
function SwitchIndicator({ value }: { value: boolean }) {
  const { colors } = useAppTheme();
  const track = value ? colors.primary : colors.outline;

  return (
    <View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {Platform.OS === "web" ? (
        <View style={[styles.webTrack, { backgroundColor: track }]}>
          <View
            style={[
              styles.webThumb,
              { backgroundColor: colors.onPrimary, shadowColor: colors.shadow },
              value && styles.webThumbOn,
            ]}
          />
        </View>
      ) : (
        <Switch
          value={value}
          trackColor={{ false: track, true: track }}
          thumbColor={colors.onPrimary}
        />
      )}
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <ThemedText
        variant="overline"
        tone="faint"
        style={styles.sectionTitle}
      >
        {title.toUpperCase()}
      </ThemedText>
      {children}
    </View>
  );
}

function Row({
  icon,
  label,
  value,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();

  return (
    <Card
      variant="outlined"
      padded={false}
    >
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.row}
      >
        <Ionicons
          name={icon}
          size={20}
          color={colors.textMuted}
        />
        {/* O rótulo nunca encolhe; o valor cede com "…". A 2,0× "Não
            informada" espremia "Idade" até uma letra por linha. */}
        <ThemedText style={styles.rowLabel}>{label}</ThemedText>
        <ThemedText
          tone="muted"
          numberOfLines={1}
          style={styles.rowValue}
        >
          {value}
        </ThemedText>
        <Ionicons
          name="chevron-forward"
          size={18}
          color={colors.textFaint}
        />
      </Pressable>
    </Card>
  );
}

function PlainRow({
  icon,
  label,
  onPress,
  tone = "default",
  divided,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  tone?: "default" | "danger";
  divided?: boolean;
}) {
  const { colors } = useAppTheme();
  const color = tone === "danger" ? colors.danger : colors.textMuted;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.row, divided && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border }]}
    >
      <Ionicons
        name={icon}
        size={20}
        color={color}
      />
      <ThemedText
        style={styles.flex}
        tone={tone === "danger" ? "danger" : "default"}
      >
        {label}
      </ThemedText>
      <Ionicons
        name="chevron-forward"
        size={18}
        color={colors.textFaint}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingTop: 12,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowLabel: {
    flexShrink: 0,
  },
  rowValue: {
    flex: 1,
    textAlign: "right",
  },
  hint: {
    marginTop: 8,
    paddingHorizontal: 4,
  },
  // Sistema · Claro · Escuro numa linha só, 48 dp, como o seletor de modo.
  segmented: {
    flexDirection: "row",
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    minHeight: 48,
  },
  below: {
    marginTop: 12,
  },
  // Mesmas medidas do Switch do react-native-web: trilho de 40×14, botão de 20.
  webTrack: {
    width: 40,
    height: 14,
    borderRadius: 7,
    justifyContent: "center",
  },
  webThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  webThumbOn: {
    alignSelf: "flex-end",
  },
  version: {
    marginTop: 16,
  },
});
