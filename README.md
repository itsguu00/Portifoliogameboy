# Portifoliogameboy

Esse foi o primeiro portifolio que eu vibe codei. Criei ele com uma pegada mais de gameboy para que eu use minha jornada como um jogo. Essa é a v1

Site estático com cara de jogo em pixel art colorido (HTML + CSS + JS, sem instalar nada).

## Como editar
Tudo que aparece no site está em **`data.js`**:

- **SITE** → nome, frase, nível (LV), classe (aparece embaixo do cavaleiro), ficha do player e bio
- **MISSAO** → a barra de missão principal. Mude `feita: false` para `true` quando conquistar uma etapa; a % é calculada sozinha. Em 100% aparece a tela de troféu (para testar antes: abra o site com `?100` no fim do link, ou digite ↑ ↑ ↓ ↓ ← → ← → B A)
- **REDES** → cole o link; deixe `""` para esconder
- **VIDEOS** → só o `id` do vídeo (o código depois de `watch?v=`). O primeiro vira o destaque da ficha do player
- **PROJETOS** → título, descrição, status (`pronto` / `fazendo` / `ideia`), tags, imagem (ou `icone`: arduino, site, jogo, app — ilustrações em `illustrations.js`) e links

Imagens de projetos vão em `img/`.

O mascote fica em `assets/`: `meu-mascote.png` é o original; o site usa as cópias menores `mascote-512.png` (topo, rodapé e tela de 100%) e `mascote-64.png` (logo e ícone da aba). Se trocar o mascote, gere as cópias de novo:
```bash
sips -Z 512 assets/meu-mascote.png --out assets/mascote-512.png
sips -Z 64  assets/meu-mascote.png --out assets/mascote-64.png
```

## Ver no computador
```bash
python3 -m http.server 5500
```
Abra http://localhost:5500

## Colocar no ar (grátis)
Suba a pasta num repositório do GitHub e ative **Settings → Pages**, ou arraste a pasta em vercel.com / netlify.com.
# Portifoliogameboy
