import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { AdEventType, RewardedAd, RewardedAdEventType } from "react-native-google-mobile-ads";
import { AD_UNITS, REWARDED_ENABLED } from "@/constants/ads";
import { useAds } from "@/context/AdsContext";
import { useStorage } from "@/hooks/useStorage";
import { explanationsUnlocked, unlockExplanations } from "@/utils/answerReview";
import { createRewardedGate, type RewardedAdapter, type RewardedOutcome } from "@/utils/rewardedGate";

const EVENTS = {
  loaded: RewardedAdEventType.LOADED,
  earned: RewardedAdEventType.EARNED_REWARD,
  opened: AdEventType.OPENED,
  closed: AdEventType.CLOSED,
  error: AdEventType.ERROR,
} as const;

function rewardedAd(): RewardedAdapter {
  const ad = RewardedAd.createForAdRequest(AD_UNITS.rewarded);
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
 * Um anúncio só, no módulo, como o intersticial: carregado numa questão, serve
 * na próxima se a pessoa não tocou em "Ver explicação" nesta.
 */
let gate: ReturnType<typeof createRewardedGate> | null = null;
const theGate = () => (gate ??= createRewardedGate(rewardedAd));

/**
 * As explicações do teste de `date`. O anúncio premiado assistido até a
 * recompensa libera todas as do teste, e isso fica guardado. Sem anúncio
 * (falhou, não carregou a tempo, sem consentimento, sem ID real) abre só a
 * explicação tocada, e o próximo toque tenta o anúncio de novo. O resultado e
 * a revisão não passam por aqui.
 */
export function useExplanations(date: string | undefined) {
  const storage = useStorage();
  const { ready } = useAds();
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [openedFree, setOpenedFree] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const mounted = useRef(true);
  const adsOn = ready && REWARDED_ENABLED;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    storage.getItem("testAnswers").then((rounds) => {
      if (active) setUnlocked(date ? explanationsUnlocked(rounds, date) : false);
    });
    return () => {
      active = false;
    };
  }, [date, storage]);

  // Carrega ao abrir a questão, enquanto a pessoa lê: no toque o anúncio já
  // costuma estar pronto.
  useEffect(() => {
    if (adsOn && unlocked === false) theGate().prepare();
  }, [adsOn, unlocked]);

  /** `null` enquanto lê o que está guardado. */
  const isOpen = useCallback((number: number) => (unlocked === null ? null : unlocked || openedFree.includes(number)), [openedFree, unlocked]);

  /** Pede a explicação da questão `number` e diz se ela abriu. */
  const request = useCallback(
    async (number: number) => {
      setBusy(true);
      let outcome: RewardedOutcome = "free";
      try {
        if (adsOn) outcome = await theGate().request(() => mounted.current && AppState.currentState === "active");
      } catch (error) {
        console.error("Error showing the rewarded ad:", error);
      } finally {
        setBusy(false);
      }
      if (outcome === "none") return false;
      if (outcome === "free") {
        setOpenedFree((numbers) => [...numbers, number]);
        return true;
      }
      setUnlocked(true);
      if (date) await storage.updateItem("testAnswers", (rounds) => unlockExplanations(rounds, date));
      return true;
    },
    [adsOn, date, storage]
  );

  return { isOpen, busy, adNotice: adsOn, request };
}
