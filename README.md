<p align="center">
  <img src="store/feature-graphic-pt-BR.png" alt="Astuto, a raposa de óculos: descubra seu QI" width="100%">
</p>

# Astuto: Teste de QI

Aplicativo de teste de QI em React Native (Expo Router), com três modos (20, 40
ou 90 questões) sorteados de um banco de 188, resultado com faixa, percentil e
desempenho por área, revisão das respostas, histórico de evolução e três idiomas.
Quem recebe a pessoa é o Astuto, uma raposa de óculos.

Gratuito e sem compras. O teste funciona offline e as respostas ficam no
aparelho; só os anúncios usam a internet.

**[Baixar na Google Play](https://play.google.com/store/apps/details?id=com.lhdiniz.testeqi)**

<p align="center">
  <img src="store/screenshots/pt-BR/1-result.png" alt="Resultado: pontuação, faixa provável e lugar na curva" width="24%">
  <img src="store/screenshots/pt-BR/2-question.png" alt="Questão de figuras com quatro alternativas" width="24%">
  <img src="store/screenshots/pt-BR/3-answer.png" alt="Revisão de uma resposta com a explicação" width="24%">
  <img src="store/screenshots/pt-BR/6-progress.png" alt="Histórico com a evolução dos testes" width="24%">
</p>

| | |
|---|---|
| **Package** | `com.lhdiniz.testeqi` (imutável após o 1º upload) |
| **Expo SDK** | 57 |
| **Idiomas** | pt · en · es |

## Rodando localmente

```bash
yarn install
git config core.hooksPath .githooks         # uma vez por clone: tira atribuição de IA das mensagens de commit
npx expo start --dev-client --localhost     # Metro
```

O app não abre no Expo Go, porque o AdMob é um módulo nativo: instale antes o
build `development` do EAS (`store/CHECKLIST.md`, "Build").

Verificações:

```bash
yarn test                                 # banco, sorteio, pontuação, armazenamento
npx tsc --noEmit                          # tipos
npx expo export --platform android        # confirma que o bundle fecha
```

O CI (`.github/workflows/ci.yml`) roda isto em todo pull request.

## Estrutura

```
app/                 Uma tela por rota (expo-router)
  _layout.tsx        Stack raiz + ThemeProvider + AdsProvider
  index.tsx          Home e seletor de modo
  test.tsx           Teste
  speed.tsx          Tarefa de velocidade, opcional (Normal e Detalhado)
  finishing.tsx      Conclusão, antes do intersticial
  results.tsx        Resultado
  review.tsx         Lista das respostas de um teste
  answer.tsx         Uma questão respondida, com a certa
  history.tsx        Histórico
  settings.tsx       Ajustes

components/ui/       Primitivas (Button, Card, Screen, AdSlot, BellCurve…)
constants/theme.ts   Tokens de design — fonte única de cor/espaço/tipografia
context/             Tema (claro/escuro/sistema) e anúncios (consentimento + SDK)
data/questions.ts    Metadados das questões (categoria, peso, dificuldade)
assets/i18n/         Textos das questões e da interface, por idioma
assets/questions/    270 SVGs das matrizes de padrão
utils/               Lógica sem React: pontuação, sorteio, armazenamento, revisão
tests/               Testes em Node puro
scripts/device/      Conferências num celular ou emulador
scripts/store/       Ícones e imagens da loja, desenhados por código
docs/architecture/   Decisões de produto (D1–D11) e por que foram tomadas
store/               Material de publicação (ASO, fichas, privacidade)
```

### Convenções

- **Cores só via `useAppTheme()`.** Nada de hex solto nas telas — os tokens
  ficam em `constants/theme.ts` e existem em claro e escuro.
- **Texto só via `<ThemedText variant="…">`.** A escala tipográfica define
  `lineHeight` explicitamente porque o padrão do Android corta acentos.
- **Todo texto visível passa por `t()`.** Chaves novas vão nos três arquivos de
  `assets/i18n/translations/`.

## Como a pontuação é calculada

`utils/scoring/eap.ts` estima a habilidade (EAP, modelo de item de três
parâmetros) a partir da dificuldade de cada questão **respondida** — um teste
interrompido não é penalizado — e mapeia para a escala de média 100 e desvio 15,
com uma faixa em volta do número. O percentil sai da CDF normal. Os índices
Verbal e Raciocínio só aparecem no Detalhado, e a tarefa de velocidade fica fora
do QI. A escolha está em `docs/architecture/ARCHITECTURE.md` (D6 a D8).

Não é um teste normatizado — não há amostra populacional. As constantes de
calibração (`GUESSING`, `SLOPE`, `LOCATION`) são o único ponto a ajustar se um
dia houver dados reais.

## Publicação

Todo o material está em `store/`:

- `ASO.md` — por que o nome, os textos e o ícone são o que são
- `listing-pt-BR.md`, `listing-es-419.md`, `listing-en-US.md` — prontos para colar
- `privacy-page/` — política de privacidade em HTML, pronta para hospedar
- `ADMOB.md` — integração de anúncios e passo a passo do console
- `ICON-BRIEF.md` — o ícone: arquivos, regras e como refazer
- `CHECKLIST.md` — o que falta até a produção, no topo, e o registro do que já foi feito
- `screenshots/` — as 8 capturas por idioma (como refazer: `scripts/store/README.md`)

## Anúncios

AdMob integrado via `react-native-google-mobile-ads`, com App ID real no
`app.json` e ad unit IDs em `.env.local` (ignorado pelo git) — detalhes em
`store/ADMOB.md`.

> Uma trava mantém o build nativo de pé: o plugin
> `plugins/withKotlinMetadataCheck.js` é **obrigatório**. A incompatibilidade
> não aparece no `tsc` nem no `expo export` — só num build nativo. Leia o aviso
> no topo de `store/ADMOB.md` antes de atualizar qualquer coisa.

Em `__DEV__` o app usa IDs de teste mesmo com os reais configurados: servir
anúncio real em build de desenvolvimento é violação dos termos do AdMob.

| Peça | Onde |
|---|---|
| Inicialização + consentimento UMP | `context/AdsContext.tsx` |
| Banner ancorado adaptativo | `components/ui/AdSlot.tsx` |
| Intersticial com trava de frequência | `hooks/useGatedInterstitial.ts` |
| IDs e limites | `constants/ads.ts` |

Banner ancorado no rodapé de Início, Teste, Resultado, Histórico e Ajustes, com a
altura reservada antes de carregar, para o layout não pular (decisão D2). Sem
consentimento resolvido pelo UMP, nenhum anúncio é pedido.

O intersticial aparece entre o fim do teste e o resultado, inclusive no primeiro
teste — decisão deliberada para um app de sessão única, explicada em
`store/ADMOB.md`. O resultado é gravado no histórico antes do anúncio, então
nada se perde se ele falhar.
