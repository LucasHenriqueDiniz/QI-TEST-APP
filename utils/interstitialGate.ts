/**
 * O intersticial do fim do teste, sem React nem SDK: o hook liga isto ao
 * `InterstitialAd`, e os testes, a um anúncio de mentira.
 *
 * A regra é nunca prender quem terminou o teste: a ação de `show` roda uma vez
 * só, quando o anúncio fecha ou quando fica claro que ele não vai abrir.
 */

export type InterstitialEvent = "loaded" | "opened" | "closed" | "error";

/** O que o gate usa de um intersticial. */
export interface InterstitialAdapter {
  load(): void;
  show(): Promise<void>;
  on(event: InterstitialEvent, listener: () => void): void;
  /** Para de ouvir este anúncio; o gate cria outro no lugar. */
  dispose(): void;
}

export interface InterstitialTiming {
  /**
   * Quanto o anúncio tem para abrir depois de `show()`. No Android, `show()`
   * resolve mesmo quando o anúncio não consegue abrir, e nenhum evento chega.
   */
  openMs: number;
  /** O anúncio carregado vence em 1 h, menos que um Detalhado com pausa; mais velho que isto, é trocado. */
  maxAgeMs: number;
}

export const INTERSTITIAL_TIMING: InterstitialTiming = { openMs: 3000, maxAgeMs: 50 * 60 * 1000 };

export function createInterstitialGate(create: () => InterstitialAdapter, timing: InterstitialTiming = INTERSTITIAL_TIMING) {
  let ad: InterstitialAdapter | null = null;
  let state: "idle" | "loading" | "loaded" | "showing" = "idle";
  let loadedAt = 0;
  let opened = false;
  let openedAt = 0;
  let openTimer: ReturnType<typeof setTimeout> | undefined;
  /** A navegação represada enquanto o anúncio está na tela. */
  let pending: (() => void) | null = null;

  const release = () => {
    clearTimeout(openTimer);
    const action = pending;
    pending = null;
    action?.();
  };

  const discard = () => {
    ad?.dispose();
    ad = null;
    state = "idle";
  };

  const fresh = (): InterstitialAdapter => {
    const current = create();
    const listen = (event: InterstitialEvent, listener: () => void) =>
      current.on(event, () => {
        if (current === ad) listener();
      });
    listen("loaded", () => {
      state = "loaded";
      loadedAt = Date.now();
    });
    listen("opened", () => {
      opened = true;
      openedAt = Date.now();
    });
    listen("error", () => {
      state = "idle";
      release();
    });
    listen("closed", () => {
      state = "idle";
      release();
      // Pré-carrega o próximo para a exibição seguinte não ter espera.
      prepare();
    });
    ad = current;
    return current;
  };

  const usable = () => state === "loaded" && Date.now() - loadedAt <= timing.maxAgeMs;

  function prepare() {
    if (state === "loaded" && !usable()) discard();
    if (state !== "idle") return;
    state = "loading";
    (ad ?? fresh()).load();
  }

  return {
    /** Começa a carregar, se não há anúncio carregado e válido nem carregando. */
    prepare,
    /** Há um anúncio carregado e dentro da validade. */
    usable,
    /** Quando um anúncio abriu pela última vez, em ms desde a época; 0 se nenhum abriu. */
    lastOpenedAt: () => openedAt,

    /** Mostra o anúncio e roda `action` quando ele fecha, ou logo que se sabe que não abriu. */
    show(action: () => void) {
      if (!ad || !usable()) {
        action();
        return;
      }
      const current = ad;
      state = "showing";
      opened = false;
      pending = action;
      const failed = () => {
        if (current !== ad || opened) return;
        discard();
        release();
      };
      current.show().then(() => {
        if (pending && !opened) openTimer = setTimeout(failed, timing.openMs);
      }, failed);
    },
  };
}
