# O ícone

A raposa Astuto, de óculos, piscando, sobre o violeta da marca (`#5B4FE9`).
Aprovada pelo dono em 25/12/2026, no lugar da grade 3×3. O motivo está em `ASO.md`.

O desenho é código, não imagem de gerador: `scripts/store/fox.py`. O app usa as
mesmas formas em `components/Fox.tsx`. Mudou um, mude o outro.

```bash
python3 scripts/store/icons.py    # refaz todos os arquivos abaixo
```

| Arquivo | Tamanho | Regra |
|---|---|---|
| `store/play-icon-512.png` | 512×512 | o que sobe na Play: 32 bits, sem transparência e sem cantos arredondados, que a loja arredonda |
| `assets/images/icon.png` | 1024×1024 | ícone completo |
| `assets/images/adaptive-icon.png` | 1024×1024 | só a raposa, fundo transparente; o violeta vem do `app.json` |
| `assets/images/adaptive-icon-mono.png` | 1024×1024 | uma cor só, para os ícones temáticos do Android 13+ |
| `assets/images/splash-icon.png` | 512×512 | abertura do app |
| `assets/images/favicon.png` | 48×48 | |

**O corte do Android é um círculo.** Dos 108 dp do ícone adaptativo, só um círculo
de 66 dp aparece em todo celular. O script encaixa nesse círculo a raposa inteira,
medida pelo raio e não pela largura.

**Teste decisivo:** reduza para 48×48 e olhe. Se virar borrão, simplifique.
