/** O que o app usa do `AdsConsent`. */
interface ConsentApi<Info> {
  gatherConsent(): Promise<Info>;
  getConsentInfo(): Promise<Info>;
}

/**
 * Mostra o formulário de consentimento (UMP), se a região exigir, e devolve a
 * situação do consentimento. Se a consulta falhar (sem rede, formulário fora
 * do ar), vale a que o UMP guardou da última abertura. `null` se nem essa
 * existir.
 */
export async function resolveConsent<Info>(consent: ConsentApi<Info>): Promise<Info | null> {
  try {
    return await consent.gatherConsent();
  } catch (error) {
    console.error("Error gathering ads consent:", error);
  }
  try {
    return await consent.getConsentInfo();
  } catch (error) {
    console.error("Error reading ads consent:", error);
    return null;
  }
}
