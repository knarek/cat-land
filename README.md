# <img src="cowcat-icon.svg" alt="Kinzo icon" width="64" height="64" align="absmiddle"> CowCat — Endless Trail

CowCat is a small, browser-based endless runner. Guide a cat along a winding trail, avoid hazards, and see how far you can travel. The game is built with plain HTML, CSS, and JavaScript; it has no build step or external dependencies.

[Leia em português (Brasil)](README.pt-BR.md).

## Play locally

Serve the project directory with any static web server. For example, with Python:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

## Controls

| Key | Action |
| --- | --- |
| ← / → | Move left or right |
| ↑ / ↓ | Speed up or slow down |
| Space | Jump; hold to chain jumps across long rivers |
| Esc | Pause or resume |

On touch devices, use the on-screen controls.

## Features

- English and Brazilian Portuguese interface. Choose a language from the selector; the preference is saved in browser storage.
- Distance, speed, time-of-day, and best-distance indicators.
- Best distance is saved in browser storage.
- SVG-based game world and a standalone `cowcat-icon.svg` favicon.
- Installable PWA with offline support and an app-style standalone view.

## Project files

- `index.html` — page structure and game world SVG.
- `style.css` — layout, visual styling, and responsive controls.
- `game.js` — gameplay, rendering, input, and translations.
- `cowcat-icon.svg` — browser favicon.
- `manifest.webmanifest` — PWA install metadata.
- `service-worker.js` — offline app cache.
- `pwa.js` — service-worker registration and install prompt.
