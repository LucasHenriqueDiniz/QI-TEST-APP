import { useCallback, useEffect } from "react";
import { AdEventType, InterstitialAd } from "react-native-google-mobile-ads";
import { AD_UNITS, INTERSTITIAL_AFTER_TESTS, INTERSTITIAL_COOLDOWN_MS } from "@/constants/ads";
import { useAds } from "@/context/AdsContext";
import { createInterstitialGate, type InterstitialAdapter } from "@/utils/interstitialGate";

const EVENTS = {
  loaded: AdEventType.LOADED,
  opened: AdEventType.OPENED,
  closed: AdEventType.CLOSED,
  error: AdEventType.ERROR,
} as const;

function interstitialAd(): InterstitialAdapter {
  const ad = InterstitialAd.createForAdRequest(AD_UNITS.interstitial);
  return {
    load: () => ad.load(),
    // `async` faz um erro síncrono do SDK virar promessa rejeitada.
    show: async () => ad.show(),
    on: (event, listener) => {
      ad.addAdEventListener(EVENTS[event], () => listener());
    },
    dispose: () => ad.removeAllListeners(),
  };
}

/**
 * Um anúncio só, no módulo: o teste começa a carregar e a tela de conclusão
 * (`/finishing`) mostra. Com um anúncio por tela, como era com
 * `useInterstitialAd`, o de `/finishing` só começaria a carregar ali e
 * raramente estaria pronto nos ~2 s que a tela dura.
 *
 * O horário da última exibição também vive aqui: o limite de frequência vale
 * entre telas e remontagens, mas não entre execuções do app, o que é
 * intencional: reiniciar o app é uma sessão nova.
 */
const gate = createInterstitialGate(interstitialAd);

interface Options {
  /** Quantos testes o usuário já concluiu. */
  completedTests: number;
}

/**
 * Intersticial com trava de frequência.
 *
 * Carrega assim que os anúncios estão liberados e devolve `willShow()`, se
 * `run` mostraria o anúncio agora, e `run(action)`: mostra o anúncio e executa
 * `action` ao fechar, ou executa `action` na hora se o anúncio não estiver
 * liberado. A ação **nunca** é perdida: se o anúncio falhar ou não abrir em
 * 3 s, o usuário segue o fluxo normalmente.
 */
export function useGatedInterstitial({ completedTests }: Options) {
  const { ready } = useAds();

  useEffect(() => {
    if (ready) gate.prepare();
  }, [ready]);

  const willShow = useCallback(() => {
    const withinCooldown = Date.now() - gate.lastOpenedAt() < INTERSTITIAL_COOLDOWN_MS;
    const tooEarly = completedTests < INTERSTITIAL_AFTER_TESTS;
    return ready && gate.usable() && !withinCooldown && !tooEarly;
  }, [completedTests, ready]);

  const run = useCallback(
    (action: () => void) => {
      if (willShow()) gate.show(action);
      else action();
    },
    [willShow]
  );

  return { run, willShow };
}
