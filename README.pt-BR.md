# <img src="cowcat-icon.svg" alt="Kinzo icon" width="64" height="64" align="absmiddle"> CowCat — Trilha sem fim

CowCat é um jogo endless runner simples, executado no navegador. Guie um gato por uma trilha sinuosa, desvie dos obstáculos e tente chegar o mais longe possível. O jogo usa HTML, CSS e JavaScript puros, sem etapa de build ou dependências externas.

[Read in English](README.md).

## Executar localmente

Sirva a pasta do projeto com qualquer servidor estático. Por exemplo, usando Python:

```sh
python3 -m http.server 8000
```

Depois, abra <http://localhost:8000> no navegador.

## Controles

| Tecla | Ação |
| --- | --- |
| ← / → | Mover para a esquerda ou direita |
| ↑ / ↓ | Acelerar ou reduzir a velocidade |
| Espaço | Pular; mantenha pressionado para encadear saltos em rios longos |
| Esc | Pausar ou continuar |

Em dispositivos com tela sensível ao toque, use os controles na tela.

## Recursos

- Interface em inglês e português do Brasil. Escolha o idioma no seletor; a preferência fica salva no armazenamento do navegador.
- Indicadores de distância, velocidade, período do dia e recorde.
- O recorde de distância fica salvo no armazenamento do navegador.
- Mundo do jogo em SVG e ícone de favicon independente em `cowcat-icon.svg`.
- PWA instalável com suporte offline e visual independente no navegador.

## Arquivos do projeto

- `index.html` — estrutura da página e SVG do mundo do jogo.
- `style.css` — layout, estilos visuais e controles responsivos.
- `game.js` — lógica do jogo, renderização, controles e traduções.
- `cowcat-icon.svg` — favicon do navegador.
- `manifest.webmanifest` — metadados de instalação da PWA.
- `service-worker.js` — cache offline do aplicativo.
- `pwa.js` — registro do service worker e solicitação de instalação.
