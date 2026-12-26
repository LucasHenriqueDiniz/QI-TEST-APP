import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ScrollView, StyleSheet, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "@/context/ThemeContext";
import { AdSlot } from "@/components/ui/AdSlot";

interface ScreenProps {
  /** Opcional para permitir uma tela vazia enquanto os dados carregam. */
  children?: React.ReactNode;
  /** Envolve o conteúdo num ScrollView. Desligue em telas que já rolam sozinhas. */
  scroll?: boolean;
  /** Brilho suave da cor de marca no topo. */
  glow?: boolean;
  /** Renderiza o slot de anúncio fixo no rodapé. */
  adPlacement?: string;
  /**
   * Reserva a altura da barra de status fora da área que rola. Para telas sem
   * cabeçalho: sem isso o conteúdo rolado passa por baixo dos ícones do sistema.
   */
  insetTop?: boolean;
  /**
   * Cobre a barra de status com a cor do fundo. Para telas que começam por
   * baixo dela com uma imagem e rolam: depois da imagem, o texto passava por
   * trás do relógio.
   */
  coverTop?: boolean;
  contentStyle?: ViewStyle;
  /** Quanto a tela rolou, em dp. Só com `scroll`. */
  onScroll?: (y: number) => void;
}

export function Screen({ children, scroll = false, glow = false, adPlacement, insetTop = false, coverTop = false, contentStyle, onScroll }: ScreenProps) {
  const { colors, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();

  const padding: ViewStyle = {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  };

  const body = scroll ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[styles.grow, padding, contentStyle]}
      showsVerticalScrollIndicator={false}
      onScroll={onScroll && ((event) => onScroll(event.nativeEvent.contentOffset.y))}
      scrollEventThrottle={16}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, padding, contentStyle]}>{children}</View>
  );

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }, insetTop && { paddingTop: insets.top }]}>
      {glow && (
        <LinearGradient
          colors={colors.gradientGlow}
          style={styles.glow}
          pointerEvents="none"
        />
      )}

      {body}

      {coverTop && (
        <View
          pointerEvents="none"
          style={[styles.cover, { height: insets.top, backgroundColor: colors.background }]}
        />
      )}

      {/* Fora do corpo (que pode rolar), na borda inferior; o slot cuida do
          inset do sistema e da faixa de 24 dp acima do banner. */}
      {adPlacement && <AdSlot placement={adPlacement} />}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  // O conteúdo ocupa ao menos a altura da tela, para que um espaçador com
  // `flex: 1` ainda empurre as ações para baixo quando sobra espaço — e role
  // quando não sobra.
  grow: {
    flexGrow: 1,
  },
  glow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 320,
  },
  cover: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
});
