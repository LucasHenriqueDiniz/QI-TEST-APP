# Estratégia da página na Play

Por que os textos de `listing-*.md` são como são. Leia antes de mudá-los.

Os números daqui foram medidos em 25/12/2026, na busca da Play pela web, sem
conta. A Play muda a ordem todo dia: servem para comparar, não como verdade fixa.

## 1. O que decide a posição

A Play não tem campo de palavras-chave (isso é da App Store). Ela lê o título, a
descrição curta e a completa, e o Google diz que também usa notas, resenhas e
downloads, sem contar o peso de cada um. De 224 apps de QI, estes aparecem entre
os 250 primeiros de "teste de qi":

| Instalações | Apps | Aparecem |
|---|---:|---:|
| até 50 | 53 | 11% |
| 51 a 200 | 26 | 31% |
| 201 a 1 mil | 34 | 47% |
| 1 mil a 5 mil | 28 | 71% |
| 5 mil a 50 mil | 37 | 89% |

O texto só abre a porta. Nenhuma descrição compensa um app que quase ninguém tem.

## 2. O nome: uma palavra própria e a busca exata

Formato: `Astuto: <o que as pessoas digitam naquele idioma>`.

```
pt-BR   Astuto: Teste de QI      (19 / 30)
en-US   Astuto: IQ Test          (15 / 30)
es-419  Astuto: Test de IQ       (18 / 30)
```

- **Palavra própria:** de 78 apps de QI pequenos, os que têm uma ficam entre os 10
  primeiros da busca pelo próprio nome 80% das vezes; os feitos só de palavras
  comuns, 48%. O nome antigo, "Teste de QI - Quiz de Lógica", era do segundo tipo.
- **Busca exata:** os mesmos apps, em 20 idiomas, aparecem 46% das vezes quando o
  nome contém a busca exata e 31% quando não contém.
- **"Quiz de Lógica" saiu:** quase ninguém digita isso, e entre os 20 primeiros
  dessa busca não há app com menos de 10 mil instalações.
- **"Astuto":** palavra que todo mundo conhece, igual em espanhol e italiano, que o
  ditado por voz acerta e que nenhum app de QI usa. A raposa vem daí.

## 3. O idioma padrão é o inglês

Quem abre a Play num idioma sem ficha própria vê a ficha padrão. Com o português
como padrão, a página aparecia em português em 15 idiomas testados (francês,
alemão, italiano, turco…), enquanto o app abre em inglês. No Brasil nada muda: a
ficha pt-BR continua existindo.

Se o app for traduzido um dia: `Astuto: Test QI Italiano`, `Astuto: IQ Test` (alemão),
`Astuto : Test de QI` (francês), `Astuto: IQ Testi` (turco). Das 188 questões, 90 são
só figuras e números e servem em qualquer idioma.

## 4. As palavras de cada ficha

| | Título | Descrição curta | Só na completa |
|---|---|---|---|
| pt-BR | teste de qi | descubra seu qi, teste de inteligência, em português, offline | raciocínio lógico, qual é o meu qi |
| en-US | iq test | logic, patterns, offline | intelligence test, logical reasoning, what is my iq |
| es-419 | test de iq | test de inteligencia, en español, descubre tu ci | coeficiente intelectual, cómo saber mi iq |

O espanhol usa "IQ" no nome e "CI" no resto: a Play do México sugere os dois.

## 5. O que não escrever

- **"oficial", "certificado", "profissional", "Mensa":** alegação enganosa.
- **"WAIS", "Wechsler", "Raven":** marcas de testes reais.
- **"melhor", "nº 1", "grátis":** a Play proíbe no título, no ícone e nas imagens, e a
  decisão D5 tira o preço também da descrição curta.
- **A mesma palavra muitas vezes:** a política de metadados pune.

`scripts/store/check_listings.py` confere os limites e estas palavras, e roda no CI.

## 6. Ícone e imagens

- **Ícone:** dos 30 primeiros em "teste de qi", 20 têm cérebro ou cabeça, dois usavam
  a mesma grade 3×3 do ícone antigo e nenhum tem bicho.
- **As três primeiras capturas** são as que aparecem sem rolar: o resultado (o que a
  pessoa ganha), uma questão que dá para resolver ali mesmo e a explicação das
  respostas, o que mais se pede nas avaliações dos concorrentes
  (`docs/research/ui-redesign/README.md` §5.7).
- Como refazer: `scripts/store/README.md`.

## 7. O que vale mais que texto

1. **Notas.** O app pede avaliação a todo mundo que termina um teste, sem olhar a
   pontuação (D11). Não ofereça nada em troca: as regras da Play proíbem.
2. **Compartilhamento.** A imagem do resultado desafia quem recebe, e o link leva um
   código de origem (`utm_source=app`, `utm_medium=share`): no Play Console dá para
   separar quem veio de amigos.
3. **Voltar.** O histórico com gráfico é o único motivo de hoje.

## 8. Depois de publicar

- **30 dias sem mexer em nome, ícone e textos.** Senão não dá para saber o que
  funcionou.
- **O nome do pacote** (`com.lhdiniz.testeqi`) não muda nunca. Trocar o nome do app não
  cria um app novo: instalações, notas e histórico continuam.
