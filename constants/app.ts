/** Identidade do app usada em links externos e textos. */

export const PACKAGE_NAME = "com.lhdiniz.testeqi";

/** Abre direto na ficha da Play Store (ou no navegador, se a loja não estiver instalada). */
export const STORE_URL = `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`;

/**
 * A mesma página, no texto que sai com o resultado compartilhado. O `referrer`
 * faz o Play Console separar, em Aquisição, quem chegou por um resultado de
 * quem chegou pela busca. Não identifica ninguém: é igual em todo aparelho.
 */
export const SHARE_URL = `${STORE_URL}&referrer=utm_source%3Dapp%26utm_medium%3Dshare%26utm_campaign%3Dresult`;

/**
 * Política de privacidade — obrigatória na ficha da Play Store e linkada
 * dentro do app, na folha "Sobre o teste".
 *
 * A página pronta está em `store/privacy-page/index.html`. Ajuste este valor se
 * publicar em outro endereço; o link precisa continuar vivo enquanto o app
 * estiver na loja (link quebrado é violação de política).
 */
export const PRIVACY_POLICY_URL = "https://lucashdo.com/teste-de-qi/privacy";

/**
 * Termos de Serviço — o Google Play pede o link para quem se declara comerciante.
 * Linkado na folha "Sobre o teste", ao lado da política de privacidade.
 */
export const TERMS_OF_SERVICE_URL = "https://lucashdo.com/teste-de-qi/terms";
