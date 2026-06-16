# 🐍 Snake Game

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> O clássico jogo da cobrinha, feito em **HTML5 Canvas + JavaScript puro** (sem bibliotecas).
> Inclui placar, recorde salvo localmente, controle de velocidade e pausa.

## 🖼️ Demo

![Snake Game](docs/screenshot.png)

## ✨ Funcionalidades

- 🎮 Jogabilidade clássica em **Canvas** com grade 20×20
- 🏆 **Recorde** salvo no navegador (`localStorage`)
- ⏯️ **Pausar/continuar** a qualquer momento
- ⚡ **Velocidade ajustável** (slider de 1 a 10)
- 🚫 Proteção contra inversão de 180° (não morre voltando sobre si mesmo)
- 📱 Layout responsivo

## 🎮 Controles

| Ação | Tecla |
|------|-------|
| Mover | Setas ou `W` `A` `S` `D` |
| Pausar/continuar | `Espaço` |

## 🚀 Como rodar

Não precisa de build nem dependências — basta abrir o arquivo:

```bash
# Windows
start index.html
# macOS
open index.html
# Linux
xdg-open index.html
```

## 🛠️ Tecnologias

- **HTML5 Canvas**
- **CSS3** (variáveis, layout responsivo)
- **JavaScript** (game loop, colisões, estado e persistência)

## 📂 Estrutura

```
snake/
├─ index.html   # estrutura e canvas
├─ style.css    # estilos
└─ script.js    # lógica do jogo
```

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE).
