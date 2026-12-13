/**
 * O anúncio premiado que libera as explicações de um teste, sem React nem SDK:
 * o hook liga isto ao `RewardedAd`, e os testes, a um anúncio de mentira.
 *
 * A regra é nunca prender a explicação atrás de um anúncio que não veio. Um
 * pedido termina de um de três jeitos:
 * - `rewarded`: o anúncio foi assistido até a recompensa, e o teste inteiro
 *   fica liberado;
 * - `free`: não houve anúncio (falhou ao carregar ou ao abrir, ou não carregou
 *   a tempo), e a explicação desta questão abre mesmo assim;
 * - `none`: nada abre, porque a pessoa fechou o anúncio antes da recompensa ou
 *   já saiu da tela.
 */

export type RewardedEvent = "loaded" | "earned" | "opened" | "closed" | "error";
export type RewardedOutcome = "rewarded" | "free" | "none";

/** O que o gate usa de um anúncio premiado. */
export interface RewardedAdapter {
  load(): void;
  show(): Promise<void>;
  on(event: RewardedEvent, listener: () => void): void;
  /** Para de ouvir este anúncio; o gate cria outro no lugar. */
  dispose(): void;
}

export interface RewardedTiming {
  /** Quanto o toque espera um anúncio que ainda está carregando. */
  waitMs: number;
  /**
   * Quanto o anúncio tem para abrir depois de `show()`. No Android, `show()`
   * resolve mesmo quando o anúncio não consegue abrir, e nenhum evento chega.
   */
  openMs: number;
  /** O anúncio carregado vence em 1 h; mais velho que isto, é trocado em vez de mostrado. */
  maxAgeMs: number;
}

export const REWARDED_TIMING: RewardedTiming = { waitMs: 5000, openMs: 3000, maxAgeMs: 50 * 60 * 1000 };

type State = "idle" | "loading" | "loaded" | "showing";

export function createRewardedGate(create: () => RewardedAdapter, timing: RewardedTiming = REWARDED_TIMING) {
  let ad: RewardedAdapter | null = null;
  let state: State = "idle";
  let loadedAt = 0;
  let earned = false;
  let opened = false;
  let openTimer: ReturnType<typeof setTimeout> | undefined;
  let loadWaiters: ((loaded: boolean) => void)[] = [];
  let showDone: ((outcome: RewardedOutcome) => void) | null = null;

  const settleLoad = (loaded: boolean) => {
    const waiters = loadWaiters;
    loadWaiters = [];
    waiters.forEach((resolve) => resolve(loaded));
  };

  const finishShow = (outcome: RewardedOutcome) => {
    clearTimeout(openTimer);
    const done = showDone;
    showDone = null;
    done?.(outcome);
  };

  /** Larga o anúncio atual, que pode ter ficado inutilizável; o próximo `prepare` cria outro. */
  const discard = () => {
    ad?.dispose();
    ad = null;
    state = "idle";
  };

  function fresh(): RewardedAdapter {
    const current = create();
    const mine = (listener: () => void) => () => {
      if (current === ad) listener();
    };
    current.on(
      "loaded",
      mine(() => {
        state = "loaded";
        loadedAt = Date.now();
        settleLoad(true);
      })
    );
    current.on(
      "earned",
      mine(() => {
        earned = true;
      })
    );
    current.on(
      "opened",
      mine(() => {
        opened = true;
      })
    );
    current.on(
      "error",
      mine(() => {
        const wasShowing = state === "showing";
        state = "idle";
        settleLoad(false);
        if (wasShowing) finishShow("free");
      })
    );
    current.on(
      "closed",
      mine(() => {
        state = "idle";
        finishShow(earned ? "rewarded" : "none");
        // Fechou antes da recompensa: já começa a carregar o anúncio do
        // próximo toque.
        if (!earned) prepare();
      })
    );
    ad = current;
    return current;
  }

  function prepare() {
    if (state === "loaded" && Date.now() - loadedAt > timing.maxAgeMs) discard();
    if (state !== "idle") return;
    state = "loading";
    (ad ?? fresh()).load();
  }

  function loadedWithin(ms: number): Promise<boolean> {
    if (state === "loaded") return Promise.resolve(true);
    if (state !== "loading") return Promise.resolve(false);
    return new Promise((resolve) => {
      const finish = (loaded: boolean) => {
        clearTimeout(timer);
        resolve(loaded);
      };
      const timer = setTimeout(() => {
        loadWaiters = loadWaiters.filter((waiter) => waiter !== finish);
        resolve(false);
      }, ms);
      loadWaiters.push(finish);
    });
  }

  return {
    /** Começa a carregar, se não há anúncio carregado e válido nem carregando. */
    prepare,

    /**
     * Mostra o anúncio, se houver um a tempo. `stillWanted` é consultado logo
     * antes de mostrar: quem saiu da tela durante a espera não recebe um
     * anúncio em outro lugar.
     */
    async request(stillWanted: () => boolean = () => true): Promise<RewardedOutcome> {
      if (state === "showing") return "none";
      prepare();
      if (!(await loadedWithin(timing.waitMs))) return "free";
      // Dois toques seguidos esperam o mesmo anúncio; só o primeiro o mostra.
      if (state !== "loaded" || !ad) return "none";
      if (!stillWanted()) return "none";
      const current = ad;
      state = "showing";
      earned = false;
      opened = false;
      return new Promise<RewardedOutcome>((resolve) => {
        showDone = resolve;
        const failed = () => {
          finishShow("free");
          discard();
        };
        current.show().then(() => {
          if (opened || !showDone) return;
          openTimer = setTimeout(() => {
            if (!opened && current === ad) failed();
          }, timing.openMs);
        }, failed);
      });
    },
  };
}
