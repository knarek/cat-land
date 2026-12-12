const svg = document.querySelector("#world");
const farScenery = document.querySelector("#far-scenery");
const nearScenery = document.querySelector("#near-scenery");
const trail = document.querySelector("#trail");
const hazardsLayer = document.querySelector("#hazards");
const cat = document.querySelector("#cat");
const catShadow = document.querySelector("#cat-shadow");
const nightTint = document.querySelector("#night-tint");
const overlay = document.querySelector("#overlay");
const distanceDisplay = document.querySelector("#distance");
const speedDisplay = document.querySelector("#speed");
const timeDisplay = document.querySelector("#time-of-day");
const recordDisplay = document.querySelector("#record-distance");
const hint = document.querySelector("#hint");
const languageSelect = document.querySelector("#language-select");

const SVG_NS = "http://www.w3.org/2000/svg";
const playerY = 520;
const METERS_PER_WORLD_UNIT = 0.01;
const RECORD_STORAGE_KEY = "manchinha-best-distance";
const LANGUAGE_STORAGE_KEY = "manchinha-language";
const RIVER_STONE_OFFSETS = [-210, -70, 70, 210];
const RIVER_STONE_LANES = [0.5, 0.52, 0.48, 0.5];
const ROAD_POSITIONS = [0.25, 0.55, 0.82];
const EVENT_TYPES = ["bridge", "water", "rocks", "pit", "water", "rocks", "stone-river"];
const DOG_CROSSING_HALF_DISTANCE = 600 / 0.9;
const DOG_SCALE = 1.65;
const DOG_COLLISION_DISTANCE = 126;
const translations = {
  pt: {
    htmlLang: "pt-BR",
    pageTitle: "Manchinha — Trilha sem fim",
    brandName: "MANCHINHA",
    brandSubtitle: "TRILHA SEM FIM",
    creditsMade: "feito com carinho para o Gatuncio",
    creditsGameName: "Manchinha — Trilha sem fim",
    homeLabel: "Manchinha, início",
    languageLabel: "Idioma",
    pauseLabel: "Pausar jogo",
    resumeLabel: "Continuar jogo",
    pauseTitle: "Pausar (Esc)",
    resumeTitle: "Continuar (Esc)",
    gameLabel: "Jogo Manchinha",
    worldLabel: "Trilha vista de cima, com um gatinho caminhando",
    statLabels: ["DISTÂNCIA", "RITMO", "TEMPO", "RECORDE"],
    touchControlsLabel: "Controles do jogo",
    touchLabels: {
      ArrowLeft: "Mover para a esquerda",
      ArrowDown: "Reduzir velocidade",
      ArrowRight: "Mover para a direita",
      ArrowUp: "Acelerar",
    },
    jump: "PULAR",
    controls: {
      move: "mover",
      accelerate: "acelerar",
      slow: "reduzir",
      space: "Espaço",
      jump: "pular",
      pause: "pausar",
    },
    startEyebrow: "UMA AVENTURA DE PATAS",
    startTitle: "Bora, Manchinha!",
    startCopy: "Siga pela trilha, desvie das pedras e atravesse os rios saltando ou pelas pontes. Nos rios longos, segure Espaço para encadear saltos entre as pedras. A noite chega conforme você avança. Cuidado com o Kinzo!",
    startButton: "Começar a aventura",
    pauseEyebrow: "UM RESPIRO NA TRILHA",
    pauseTitle: "Pausa para as patinhas",
    pauseCopy: "A trilha fica quietinha enquanto você descansa. Quando estiver pronto, é só continuar.",
    continueButton: "Continuar aventura",
    finishEyebrow: "FIM DE PASSEIO",
    finishTitle: (name) => `Ops, ${name}!`,
    finishCopy: (message, meters) => `${message} Você explorou ${meters} metros. Vamos tentar de novo?`,
    tryAgainButton: "Tentar novamente",
    hints: {
      initial: "A trilha está chamando…",
      start: (name) => `Encontre seu ritmo, ${name}, e fique de olho na trilha!`,
      dogWarning: (name) => `Cuidado ${name}! o Kinzo quer te pegar...`,
      dogPassed: (name) => `O cãozinho passou! Boa, ${name}!`,
      bridgePassed: (name) => `Ponte segura, ${name} — pode seguir!`,
      obstaclePassed: (name) => `Boa, ${name}! Passou pelo obstáculo.`,
      stonePassed: (name) => `Boa, ${name}! Pouse na pedra e prepare o próximo salto.`,
    },
    errors: {
      bridge: "A ponte era estreita demais por esse lado. Tente alinhar-se ou pular o rio.",
      water: "A água estava funda demais sem um pulinho.",
      pit: "Esse buraco precisava de um salto!",
      rocks: "Uma pedra apareceu bem no caminho.",
      dog: "Um cãozinho ruivo cruzou a trilha! Pule para evitar a colisão.",
      stoneRiver: "Pule de pedra em pedra para atravessar o rio comprido.",
      stoneLanding: "Acerte a pedra para pousar e preparar o próximo salto.",
    },
    obstacleLabels: {
      pit: "PULE!",
      rocks: "DESVIE!",
      bridge: "PONTE",
      stones: "PULE NAS PEDRAS",
      river: "PULE O RIO!",
    },
    timesOfDay: ["DIA", "ENTARDECER", "CREPÚSCULO", "NOITE"],
    formatDistance: (meters) => `${meters} m`,
    formatSpeed: (speed) => `${speed} km/h`,
  },
  en: {
    htmlLang: "en",
    pageTitle: "CowCat — Endless Trail",
    brandName: "COWCAT",
    brandSubtitle: "ENDLESS TRAIL",
    creditsMade: "Made with love for CowCat",
    creditsGameName: "CowCat — Endless Trail",
    homeLabel: "CowCat, home",
    languageLabel: "Language",
    pauseLabel: "Pause game",
    resumeLabel: "Resume game",
    pauseTitle: "Pause (Esc)",
    resumeTitle: "Resume (Esc)",
    gameLabel: "CowCat game",
    worldLabel: "Top-down trail with a walking cat",
    statLabels: ["DISTANCE", "SPEED", "TIME", "BEST"],
    touchControlsLabel: "Game controls",
    touchLabels: {
      ArrowLeft: "Move left",
      ArrowDown: "Slow down",
      ArrowRight: "Move right",
      ArrowUp: "Speed up",
    },
    jump: "JUMP",
    controls: {
      move: "move",
      accelerate: "speed up",
      slow: "slow down",
      space: "Space",
      jump: "jump",
      pause: "pause",
    },
    startEyebrow: "A PAW-SOME ADVENTURE",
    startTitle: "Let's go, CowCat!",
    startCopy: "Follow the trail, dodge rocks, and cross rivers by jumping or using bridges. On long rivers, hold Space to chain jumps between stones. Night falls as you travel. Watch out for Kinzo!",
    startButton: "Start adventure",
    pauseEyebrow: "A PAW-SOME BREAK",
    pauseTitle: "Paw break",
    pauseCopy: "The trail will wait while you rest. When you're ready, pick up where you left off.",
    continueButton: "Resume adventure",
    finishEyebrow: "END OF THE TRAIL",
    finishTitle: (name) => `Oops, ${name}!`,
    finishCopy: (message, meters) => `${message} You traveled ${meters} meters. Try again?`,
    tryAgainButton: "Try again",
    hints: {
      initial: "The trail is calling…",
      start: (name) => `Find your pace, ${name}, and keep an eye on the trail!`,
      dogWarning: (name) => `Watch out, ${name}... Kinzo's coming for you!`,
      dogPassed: (name) => `Kinzo ran past! Nice one, ${name}!`,
      bridgePassed: (name) => `Safe bridge, ${name} — keep going!`,
      obstaclePassed: (name) => `Nice one, ${name}! You cleared the obstacle.`,
      stonePassed: (name) => `Good job, ${name}! Land on the stone and get ready for the next jump.`,
    },
    errors: {
      bridge: "That bridge was too narrow on this side. Line up or jump over the river.",
      water: "The water was too deep without a jump.",
      pit: "That pit needed a jump!",
      rocks: "A rock appeared right in your way.",
      dog: "Kinzo crossed the trail! Jump to avoid the collision.",
      stoneRiver: "Jump from stone to stone to cross the long river.",
      stoneLanding: "Aim for the stone to land and prepare for the next jump.",
    },
    obstacleLabels: {
      pit: "JUMP!",
      rocks: "DODGE!",
      bridge: "BRIDGE",
      stones: "JUMP THE STONES",
      river: "JUMP THE RIVER!",
    },
    timesOfDay: ["DAY", "SUNSET", "TWILIGHT", "NIGHT"],
    formatDistance: (meters) => `${meters} m`,
    formatSpeed: (speed) => `${speed} km/h`,
  },
};
const worldEvents = [];
const heldKeys = new Set();
const storedRecord = Number(localStorage.getItem(RECORD_STORAGE_KEY));
let recordDistance = Number.isSafeInteger(storedRecord) && storedRecord > 0 ? storedRecord : 0;
let language = localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "pt";
const state = {
  started: false,
  paused: false,
  ended: false,
  distance: 0,
  speed: 0,
  playerX: 500,
  jumpTime: 0,
  jumpQueued: false,
  lastTime: 0,
  eventIndex: 0,
  hintKey: "initial",
  hintName: null,
  endReason: null,
  finishNames: null,
};

function element(name, attributes = {}) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function seeded(index, salt = 0) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function randomCatName(languageCode = language) {
  if (languageCode === "en") return "CowCat";
  return Math.random() < 0.45 ? "Gatuncio" : "Manchinha";
}

function showHint(key, name) {
  state.hintKey = key;
  state.hintName = name ?? (typeof translations.pt.hints[key] === "function" ? randomCatName("pt") : null);
  hint.classList.toggle("dog-warning", key === "dogWarning");
  renderHint();
}

function renderHint() {
  const message = translations[language].hints[state.hintKey];
  hint.textContent = typeof message === "function"
    ? message(language === "en" ? "CowCat" : state.hintName)
    : message;
}

function alignBrandText() {
  const name = document.querySelector("#brand-name");
  const subtitle = document.querySelector("#brand-subtitle");
  name.style.fontSize = "";
  subtitle.style.fontSize = "";

  const nameWidth = name.getBoundingClientRect().width;
  const subtitleWidth = subtitle.getBoundingClientRect().width;
  if (Math.abs(nameWidth - subtitleWidth) < 0.5) return;

  const shorter = nameWidth < subtitleWidth ? name : subtitle;
  const style = getComputedStyle(shorter);
  const letterSpacing = parseFloat(style.letterSpacing) || 0;
  const spacingWidth = letterSpacing * (shorter.textContent.length - 1);
  const glyphWidth = shorter.getBoundingClientRect().width - spacingWidth;
  const targetWidth = Math.max(nameWidth, subtitleWidth);
  if (glyphWidth <= 0) return;

  const size = parseFloat(style.fontSize) * (targetWidth - spacingWidth) / glyphWidth;
  shorter.style.fontSize = `${size}px`;
}

function renderOverlay() {
  const copy = translations[language];
  const eyebrow = document.querySelector("#overlay-eyebrow");
  const title = document.querySelector("#overlay-title");
  const body = document.querySelector("#overlay-copy");
  const startButton = document.querySelector("#start-button");

  if (state.ended) {
    eyebrow.textContent = copy.finishEyebrow;
    title.textContent = copy.finishTitle(state.finishNames[language]);
    body.textContent = copy.finishCopy(copy.errors[state.endReason], Math.floor(state.distance * METERS_PER_WORLD_UNIT));
    startButton.textContent = `${copy.tryAgainButton} →`;
    overlay.classList.remove("hidden");
  } else if (state.paused) {
    eyebrow.textContent = copy.pauseEyebrow;
    title.textContent = copy.pauseTitle;
    body.textContent = copy.pauseCopy;
    startButton.textContent = `${copy.continueButton} →`;
    overlay.classList.remove("hidden");
  } else if (state.started) {
    overlay.classList.add("hidden");
  } else {
    eyebrow.textContent = copy.startEyebrow;
    title.textContent = copy.startTitle;
    body.textContent = copy.startCopy;
    startButton.textContent = `${copy.startButton} →`;
    overlay.classList.remove("hidden");
  }

  const pauseButton = document.querySelector("#pause-button");
  pauseButton.setAttribute("aria-label", state.paused ? copy.resumeLabel : copy.pauseLabel);
  pauseButton.title = state.paused ? copy.resumeTitle : copy.pauseTitle;
}

function applyLanguage() {
  const copy = translations[language];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.pageTitle;
  document.querySelector(".brand").setAttribute("aria-label", copy.homeLabel);
  document.querySelector("#brand-name").textContent = copy.brandName;
  document.querySelector("#brand-subtitle").textContent = copy.brandSubtitle;
  alignBrandText();
  document.querySelector("#credits-made").textContent = copy.creditsMade;
  document.querySelector("#credits-game-name").textContent = copy.creditsGameName;
  languageSelect.value = language;
  languageSelect.setAttribute("aria-label", copy.languageLabel);
  document.querySelectorAll(".stat-label").forEach((label, index) => {
    label.textContent = copy.statLabels[index];
  });
  document.querySelector("#game-frame").setAttribute("aria-label", copy.gameLabel);
  document.querySelector("#world").setAttribute("aria-label", copy.worldLabel);
  document.querySelector(".touch-controls").setAttribute("aria-label", copy.touchControlsLabel);
  for (const button of document.querySelectorAll("[data-key]")) {
    if (button.dataset.key === "Space") {
      button.textContent = copy.jump;
    } else {
      button.setAttribute("aria-label", copy.touchLabels[button.dataset.key]);
    }
  }
  document.querySelector("#control-move").textContent = copy.controls.move;
  document.querySelector("#control-accelerate").textContent = copy.controls.accelerate;
  document.querySelector("#control-slow").textContent = copy.controls.slow;
  document.querySelector("#control-space").textContent = copy.controls.space;
  document.querySelector("#control-jump").textContent = copy.controls.jump;
  document.querySelector("#control-pause").textContent = copy.controls.pause;
  renderOverlay();
  renderHint();
  setNight();
  updateHud();
  drawScenery();
}

function wrap(value, range) {
  return ((value % range) + range) % range;
}

function centerAt(y, distance = state.distance) {
  return 500 + Math.sin(distance * 0.00032 + y * 0.008) * 42 + Math.sin(y * 0.017) * 8;
}

function widthAt(y) {
  return 100 + (y / 700) * 275;
}

function roadBounds(y) {
  const center = centerAt(y);
  const half = widthAt(y) / 2;
  return [center - half, center + half];
}

function addTree(group, x, y, scale, variant) {
  const tree = element("g", { transform: `translate(${x} ${y}) scale(${scale})` });
  tree.append(
    element("ellipse", { cx: 5, cy: 12, rx: 30, ry: 12, fill: "#263d29", opacity: ".2" }),
    element("circle", { cx: 0, cy: 0, r: 27, fill: variant ? "#4c8b52" : "#568f4b" }),
    element("circle", { cx: -12, cy: -8, r: 16, fill: variant ? "#67a65b" : "#70ad60" }),
    element("circle", { cx: 13, cy: -9, r: 15, fill: variant ? "#3d7746" : "#468344" }),
    element("circle", { cx: 2, cy: 8, r: 14, fill: variant ? "#5b9a55" : "#5c9b50" }),
  );
  group.append(tree);
}

function drawScenery() {
  farScenery.replaceChildren();
  nearScenery.replaceChildren();
  trail.replaceChildren();

  const roadPointsLeft = [];
  const roadPointsRight = [];
  for (let y = -50; y <= 750; y += 50) {
    const [left, right] = roadBounds(y);
    roadPointsLeft.push(`${left},${y}`);
    roadPointsRight.unshift(`${right},${y}`);
  }
  const roadPath = `M ${roadPointsLeft.join(" L ")} L ${roadPointsRight.join(" L ")} Z`;
  trail.append(
    element("path", { d: roadPath, fill: "url(#trailGradient)" }),
    element("path", { d: roadPath, fill: "none", stroke: "#ebce9d", "stroke-width": "5", opacity: ".72" }),
  );

  for (let i = 0; i < 20; i++) {
    const y = wrap(i * 95 + state.distance * 0.48, 1900) - 125;
    const center = centerAt(y);
    const half = widthAt(y) * 0.37;
    const dash = element("path", {
      d: `M ${center - half} ${y} Q ${center} ${y + 6} ${center + half} ${y}`,
      fill: "none",
      stroke: "#e5c38e",
      "stroke-width": Math.max(1, y / 100),
      opacity: ".34",
    });
    trail.append(dash);
  }

  for (let index = 0; index < 12; index++) {
    const y = wrap(index * 210 + state.distance * 0.27, 2520) - 160;
    if (y < -100 || y > 800) continue;
    const scale = 0.42 + Math.max(0, y) / 900;
    const x = 25 + seeded(index, 3) * 110;
    const rightX = 975 - seeded(index, 7) * 110;
    addTree(farScenery, x, y, scale, index % 2);
    addTree(farScenery, rightX, y + 85, scale * 0.85, (index + 1) % 2);
  }

  for (let index = 0; index < 20; index++) {
    const y = wrap(index * 72 + state.distance * 0.94, 1440) - 110;
    if (y < -110 || y > 810) continue;
    const [left, right] = roadBounds(y);
    const edge = 25 + seeded(index, 11) * Math.max(10, left - 40);
    const opposite = 975 - seeded(index, 17) * Math.max(10, 960 - right);
    const sprig = element("g", { opacity: y > 640 ? ".45" : ".8" });
    sprig.append(
      element("path", { d: `M ${edge} ${y + 5} q -3 -12 -10 -15 m 10 15 q 5 -14 12 -17`, fill: "none", stroke: "#4b8c48", "stroke-width": "3", "stroke-linecap": "round" }),
      element("circle", { cx: opposite, cy: y, r: 2 + seeded(index, 4) * 2, fill: index % 3 ? "#d9d38c" : "#f2ddd0", opacity: ".8" }),
    );
    nearScenery.append(sprig);
  }

  drawHazards();
}

function makeEvent(index) {
  const regularType = eventTypeAt(index);
  const isDogEvent = index % 23 === 11 && ![-1, 0, 1].some((offset) => eventTypeAt(index + offset) === "stone-river");
  const type = isDogEvent ? "dog" : regularType;
  const removedRockIndex = type === "rocks" ? Math.floor(Math.random() * ROAD_POSITIONS.length) : null;
  return {
    index,
    type,
    distance: 1050 + index * 1160,
    bridgeFraction: 0.34 + seeded(index, 29) * 0.5,
    riverLength: type === "stone-river" ? 660 : 130,
    stonesPassed: 0,
    removedRockIndex,
    tallRock: type === "rocks" && [0, 2].includes(removedRockIndex) && Math.random() < 0.1,
    pitPositions: type === "pit" ? makePitPositions() : [],
    warningShown: false,
  };
}

function makePitPositions() {
  const variation = Math.random();
  if (variation < 0.25) return [Math.floor(Math.random() * ROAD_POSITIONS.length)];
  if (variation < 0.95) {
    const pair = Math.random();
    if (pair < 1 / 3) return [0, 2];
    return pair < 2 / 3 ? [0, 1] : [1, 2];
  }
  return [0, 1, 2];
}

function eventTypeAt(index) {
  const typeIndex = ((index % EVENT_TYPES.length) + EVENT_TYPES.length) % EVENT_TYPES.length;
  return EVENT_TYPES[typeIndex];
}

function eventAt(index) {
  if (!worldEvents[index]) worldEvents[index] = makeEvent(index);
  return worldEvents[index];
}

function dogProgress(event, distance = state.distance) {
  return (distance - (event.distance - DOG_CROSSING_HALF_DISTANCE)) / (DOG_CROSSING_HALF_DISTANCE * 2);
}

function dogXAt(progress) {
  return -50 + progress * 1100;
}

function drawHazards() {
  hazardsLayer.replaceChildren();
  const first = Math.max(0, Math.floor((state.distance - 800) / 1160));
  for (let i = first; i < first + 4; i++) {
    const event = eventAt(i);
    const y = playerY - (event.distance - state.distance) * 0.56;
    if (event.type === "bridge" || event.type === "water" || event.type === "stone-river") {
      const halfHeight = event.riverLength * 0.56 / 2;
      if (y + halfHeight < -100 || y - halfHeight > 800) continue;
      drawRiver(event, y);
      continue;
    }
    if (event.type === "dog") {
      const progress = dogProgress(event);
      if (progress < 0 || progress > 1) continue;
      if (!event.warningShown) {
        showHint("dogWarning", "Gatuncio");
        event.warningShown = true;
      }
      drawDog(dogXAt(progress), progress);
      continue;
    }
    if (y < -100 || y > 800) continue;

    const [left, right] = roadBounds(y);
    const width = right - left;
    const group = element("g", { transform: `translate(${left} ${y})` });

    if (event.type === "pit") {
      for (const positionIndex of event.pitPositions) {
        const position = ROAD_POSITIONS[positionIndex];
        const x = width * position + (seeded(i, position * 10) - .5) * 24;
        const rx = width * .115 + seeded(i, position * 4) * 10;
        const ry = 30 + seeded(i, position * 7) * 8;
        group.append(
          element("path", {
            d: `M ${x - rx * .82} ${-ry * .2} C ${x - rx * .98} ${-ry * .9} ${x - rx * .22} ${-ry} ${x + rx * .34} ${-ry * .86} C ${x + rx} ${-ry * .66} ${x + rx * .94} ${-ry * .15} ${x + rx * .74} ${ry * .46} C ${x + rx * .54} ${ry * .94} ${x - rx * .12} ${ry} ${x - rx * .82} ${ry * .68} C ${x - rx * 1.08} ${ry * .44} ${x - rx * .96} ${-ry * .04} ${x - rx * .82} ${-ry * .2} Z`,
            fill: "#574637", stroke: "#d5b484", "stroke-width": "5",
          }),
          element("path", {
            d: `M ${x - rx * .55} ${-ry * .25} Q ${x} ${-ry * .7} ${x + rx * .48} ${-ry * .22} M ${x - rx * .5} ${ry * .34} Q ${x} ${ry * .7} ${x + rx * .45} ${ry * .28}`,
            fill: "none", stroke: "#372e29", "stroke-width": "3", opacity: ".8",
          }),
        );
      }
      addLabel(group, width, translations[language].obstacleLabels.pit);
    } else {
      const visibleRockIndices = ROAD_POSITIONS
        .map((_, rockIndex) => rockIndex)
        .filter((rockIndex) => rockIndex !== event.removedRockIndex);
      if (visibleRockIndices[1] === visibleRockIndices[0] + 1) {
        const rockPositions = visibleRockIndices.map((rockIndex) => {
          const rock = ROAD_POSITIONS[rockIndex];
          return {
            x: width * rock + (seeded(i, rock * 10) - .5) * 24,
            size: 14 + seeded(i, rock * 4) * 7,
          };
        });
        drawMergedRock(group, rockPositions[0], rockPositions[1], event.tallRock);
      } else {
        for (const rockIndex of visibleRockIndices) {
          const rock = ROAD_POSITIONS[rockIndex];
          const x = width * rock + (seeded(i, rock * 10) - .5) * 24;
          const size = 14 + seeded(i, rock * 4) * 7;
          drawRock(group, x, size);
        }
      }
      addLabel(group, width, translations[language].obstacleLabels.rocks);
    }
    hazardsLayer.append(group);
  }
}

function drawRock(group, x, size) {
  group.append(
    element("ellipse", { cx: x, cy: 4, rx: size * 1.1, ry: size * .72, fill: "#665d50", opacity: ".3" }),
    element("path", { d: `M ${x - size} 0 Q ${x - size * .7} ${-size * 1.2} ${x + size * .2} ${-size} Q ${x + size * 1.2} ${-size * .6} ${x + size} ${size * .2} Q ${x + size * .3} ${size} ${x - size} 0 Z`, fill: "#8e9287", stroke: "#62685f", "stroke-width": "2" }),
    element("path", { d: `M ${x - size * .45} ${-size * .35} Q ${x} ${-size * .8} ${x + size * .35} ${-size * .45}`, fill: "none", stroke: "#b9b9a8", "stroke-width": "2", opacity: ".75" }),
  );
}

function drawMergedRock(group, first, second, tall) {
  const left = Math.min(first.x, second.x);
  const right = Math.max(first.x, second.x);
  const size = (first.size + second.size) / 2;
  const height = size * (tall ? 2.2 : 1.2);
  const center = (left + right) / 2;
  group.append(
    element("ellipse", { cx: center, cy: 4, rx: (right - left) / 2 + size * 1.1, ry: size * .72, fill: "#665d50", opacity: ".3" }),
    element("path", {
      d: `M ${left - size} 0 Q ${left - size * .7} ${-height * .8} ${left + size * .2} ${-height} Q ${center} ${-height * 1.15} ${right + size * .2} ${-height} Q ${right + size * 1.2} ${-height * .6} ${right + size} ${size * .2} Q ${right + size * .3} ${size} ${left - size} 0 Z`,
      fill: "#8e9287", stroke: "#62685f", "stroke-width": "2",
    }),
    element("path", {
      d: `M ${left - size * .45} ${-height * .35} Q ${center} ${-height * 1.05} ${right + size * .35} ${-height * .45}`,
      fill: "none", stroke: "#b9b9a8", "stroke-width": "2", opacity: ".75",
    }),
  );
}

function drawDog(x, progress) {
  const stride = Math.sin(progress * Math.PI * 12) * 4;
  const dog = element("g", { transform: `translate(${x} ${playerY}) scale(${DOG_SCALE})` });
  dog.append(
    element("ellipse", { cx: "-3", cy: "14", rx: "37", ry: "14", fill: "#263d29", opacity: ".28" }),
    element("path", { d: "M -32 0 Q -45 -3 -53 -14", fill: "none", stroke: "#773d24", "stroke-width": "9", "stroke-linecap": "round" }),
    element("path", { d: "M -32 0 Q -45 -3 -53 -14", fill: "none", stroke: "#c96d37", "stroke-width": "6", "stroke-linecap": "round" }),
    element("path", {
      d: `M -18 -10 L ${-18 + stride} -18 M 11 -10 L ${11 - stride} -18 M -18 10 L ${-18 - stride} 18 M 11 10 L ${11 + stride} 18`,
      fill: "none", stroke: "#773d24", "stroke-width": "9", "stroke-linecap": "round",
    }),
    element("ellipse", { cx: "-5", cy: "0", rx: "31", ry: "16", fill: "#c96d37", stroke: "#773d24", "stroke-width": "2" }),
    element("ellipse", { cx: "-9", cy: "-4", rx: "13", ry: "7", fill: "#e18b4c", opacity: ".8" }),
    element("ellipse", { cx: "18", cy: "-11", rx: "7", ry: "5", transform: "rotate(-28 18 -11)", fill: "#a84f2b", stroke: "#773d24", "stroke-width": "1.5" }),
    element("ellipse", { cx: "18", cy: "11", rx: "7", ry: "5", transform: "rotate(28 18 11)", fill: "#a84f2b", stroke: "#773d24", "stroke-width": "1.5" }),
    element("ellipse", { cx: "24", cy: "0", rx: "16", ry: "15", fill: "#cf7138", stroke: "#773d24", "stroke-width": "2" }),
    element("ellipse", { cx: "39", cy: "0", rx: "9", ry: "6", fill: "#e6a267" }),
    element("circle", { cx: "46", cy: "0", r: "3.2", fill: "#171717" }),
    element("circle", { cx: "29", cy: "-7", r: "1.5", fill: "#30231d" }),
    element("circle", { cx: "29", cy: "7", r: "1.5", fill: "#30231d" }),
  );
  hazardsLayer.append(dog);
}

function drawRiver(event, y) {
  const halfHeight = event.riverLength * 0.56 / 2;
  const group = element("g", { transform: `translate(0 ${y})` });
  const riverPath = `M 0 ${-halfHeight} C 150 ${-halfHeight - 9} 290 ${-halfHeight + 8} 440 ${-halfHeight} S 760 ${-halfHeight + 9} 1000 ${-halfHeight + 2} L 1000 ${halfHeight - 3} C 820 ${halfHeight + 8} 690 ${halfHeight - 8} 500 ${halfHeight} S 180 ${halfHeight - 8} 0 ${halfHeight + 3} Z`;
  group.append(
    element("path", { d: riverPath, fill: "url(#waterGradient)", stroke: "#d0d48e", "stroke-width": "9" }),
  );
  for (const fraction of [-0.38, 0.12, 0.55]) {
    const waveY = halfHeight * fraction;
    group.append(element("path", {
      d: `M 24 ${waveY} C 160 ${waveY - 7} 260 ${waveY + 7} 390 ${waveY} S 650 ${waveY - 7} 760 ${waveY} S 900 ${waveY + 6} 980 ${waveY}`,
      fill: "none", stroke: "#a9e3dc", "stroke-width": "3", opacity: ".62",
    }));
  }

  if (event.type === "bridge") {
    const bridgeWidth = widthAt(y) * event.bridgeFraction;
    const bridgeX = centerAt(y) - bridgeWidth / 2;
    const bridgeTop = -halfHeight - 17;
    const bridgeHeight = halfHeight * 2 + 34;
    group.append(element("rect", {
      x: bridgeX, y: bridgeTop, width: bridgeWidth, height: bridgeHeight,
      rx: "3", fill: "#9b6944", stroke: "#68472f", "stroke-width": "4",
    }));
    for (let plankY = bridgeTop + 15; plankY < bridgeTop + bridgeHeight; plankY += 18) {
      group.append(element("path", {
        d: `M ${bridgeX + 3} ${plankY} H ${bridgeX + bridgeWidth - 3}`,
        stroke: "#d1a16d", "stroke-width": "3", opacity: ".82",
      }));
    }
    addRiverLabel(group, bridgeX + bridgeWidth / 2, bridgeTop - 8, translations[language].obstacleLabels.bridge);
  } else if (event.type === "stone-river") {
    RIVER_STONE_OFFSETS.forEach((offset, index) => {
      const stoneY = -offset * 0.56;
      const [left, right] = roadBounds(y + stoneY);
      const stoneX = left + (right - left) * RIVER_STONE_LANES[index];
      drawSteppingStone(group, stoneX, stoneY);
    });
    addRiverLabel(group, 500, -halfHeight - 10, translations[language].obstacleLabels.stones);
  } else {
    addRiverLabel(group, 500, -halfHeight - 10, translations[language].obstacleLabels.river);
  }
  hazardsLayer.append(group);
}

function drawSteppingStone(group, x, y) {
  const stone = element("g", { transform: `translate(${x} ${y})` });
  stone.append(
    element("ellipse", { cx: "2", cy: "8", rx: "42", ry: "27", fill: "#235e69", opacity: ".45" }),
    element("path", {
      d: "M -41 0 Q -35 -26 -10 -24 Q 5 -34 20 -21 Q 43 -17 40 5 Q 35 26 9 23 Q -9 31 -28 18 Q -44 14 -41 0 Z",
      fill: "#8f9990", stroke: "#58645f", "stroke-width": "3",
    }),
    element("path", { d: "M -17 -8 Q -4 -19 7 -12 M 9 2 Q 19 -5 26 -1", fill: "none", stroke: "#c5c6b7", "stroke-width": "3", "stroke-linecap": "round", opacity: ".8" }),
  );
  group.append(stone);
}

function addRiverLabel(group, x, y, text) {
  const label = element("text", {
    x, y, "text-anchor": "middle", fill: "#fff",
    "font-size": "11", "font-family": "Segoe UI, sans-serif", "font-weight": "700",
    stroke: "#334238", "stroke-width": "3", "paint-order": "stroke",
  });
  label.textContent = text;
  group.append(label);
}

function addLabel(group, width, text) {
  const label = element("text", {
    x: width / 2, y: -43, "text-anchor": "middle", fill: "#fff",
    "font-size": "11", "font-family": "Segoe UI, sans-serif", "font-weight": "700",
    stroke: "#334238", "stroke-width": "3", "paint-order": "stroke",
  });
  label.textContent = text;
  group.append(label);
}

function setNight() {
  const progress = Math.min(1, state.distance / 24000);
  const opacity = progress < .72 ? progress * .19 : .137 + (progress - .72) * .66;
  nightTint.setAttribute("opacity", String(Math.min(.32, opacity)));
  const red = Math.round(120 - progress * 76);
  const green = Math.round(185 - progress * 103);
  const blue = Math.round(109 - progress * 26);
  document.querySelector("#grass").setAttribute("fill", `rgb(${red} ${green} ${blue})`);
  const times = translations[language].timesOfDay;
  timeDisplay.textContent = progress < .22 ? times[0] : progress < .52 ? times[1] : progress < .82 ? times[2] : times[3];
}

function updateHud() {
  const distanceMeters = Math.floor(state.distance * METERS_PER_WORLD_UNIT);
  const copy = translations[language];
  distanceDisplay.textContent = copy.formatDistance(distanceMeters);
  speedDisplay.textContent = copy.formatSpeed(Math.round(state.speed * METERS_PER_WORLD_UNIT * 3.6));
  if (distanceMeters > recordDistance) {
    recordDistance = distanceMeters;
    localStorage.setItem(RECORD_STORAGE_KEY, String(recordDistance));
  }
  recordDisplay.textContent = copy.formatDistance(recordDistance);
}

function startGame() {
  state.started = true;
  state.paused = false;
  state.ended = false;
  state.distance = 0;
  state.speed = 120;
  state.playerX = 500;
  state.jumpTime = 0;
  state.jumpQueued = false;
  state.eventIndex = 0;
  state.endReason = null;
  state.finishNames = null;
  state.hintKey = "initial";
  state.hintName = null;
  worldEvents.length = 0;
  state.lastTime = performance.now();
  showHint("start");
  renderOverlay();
  updateHud();
}

function pauseGame() {
  if (!state.started || state.ended) return;
  state.paused = !state.paused;
  renderOverlay();
  if (!state.paused) state.lastTime = performance.now();
}

function finishGame(reason) {
  state.ended = true;
  state.started = false;
  state.endReason = reason;
  state.finishNames = {
    pt: randomCatName("pt"),
    en: randomCatName("en"),
  };
  renderOverlay();
}

function eventPassed(event) {
  const airborne = state.jumpTime > 0.18;
  if (event.type === "bridge" && !airborne) {
    const bridgeWidth = widthAt(playerY) * event.bridgeFraction;
    const safeHalfWidth = Math.max(24, bridgeWidth / 2 - 18);
    if (Math.abs(state.playerX - centerAt(playerY)) > safeHalfWidth) {
      finishGame("bridge");
      return;
    }
  }
  if (event.type === "water" && !airborne) {
    finishGame(event.type);
    return;
  }
  if (event.type === "pit" && !airborne) {
    const [left, right] = roadBounds(playerY);
    const fraction = (state.playerX - left) / (right - left);
    const hit = ROAD_POSITIONS.some((position, positionIndex) =>
      event.pitPositions.includes(positionIndex) && Math.abs(fraction - position) < 0.105
    );
    if (hit) finishGame("pit");
  }
  if (event.type === "rocks" && (!airborne || event.tallRock)) {
    const [left, right] = roadBounds(playerY);
    const fraction = (state.playerX - left) / (right - left);
    const hit = ROAD_POSITIONS.some((rockX, rockIndex) =>
      rockIndex !== event.removedRockIndex && Math.abs(fraction - rockX) < 0.105
    );
    if (hit) finishGame("rocks");
  }
  if (!state.ended) {
    showHint(event.type === "dog" ? "dogPassed" : event.type === "bridge" ? "bridgePassed" : "obstaclePassed");
  }
}

function checkDogCollisions() {
  const first = Math.max(0, state.eventIndex - 1);
  for (let index = first; index < state.eventIndex + 4; index++) {
    const event = eventAt(index);
    if (event.type !== "dog") continue;
    const progress = dogProgress(event);
    if (progress < 0 || progress > 1) continue;
    if (state.jumpTime <= 0.18 && Math.abs(state.playerX - dogXAt(progress)) < DOG_COLLISION_DISTANCE) {
      finishGame("dog");
      return;
    }
  }
}

function steppingStonePassed(stoneIndex) {
  if (state.jumpTime <= 0.05 && !state.jumpQueued) {
    finishGame("stoneRiver");
    return;
  }
  const [left, right] = roadBounds(playerY);
  const targetX = left + (right - left) * RIVER_STONE_LANES[stoneIndex];
  if (Math.abs(state.playerX - targetX) > Math.max(50, (right - left) * 0.22)) {
    finishGame("stoneLanding");
    return;
  }
  state.jumpTime = state.jumpQueued ? 1.05 : 0;
  state.jumpQueued = false;
  showHint("stonePassed");
}

function update(time) {
  requestAnimationFrame(update);
  if (!state.started || state.paused || state.ended) {
    drawScenery();
    return;
  }
  const dt = Math.min(.04, Math.max(0, (time - state.lastTime) / 1000));
  state.lastTime = time;
  const previousDistance = state.distance;
  const accelerating = heldKeys.has("ArrowUp");
  const braking = heldKeys.has("ArrowDown");
  const targetSpeed = braking ? 55 : accelerating ? 410 : 220;
  state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 1.8);
  state.distance += state.speed * dt;

  const [roadLeft, roadRight] = roadBounds(playerY);
  const steer = (heldKeys.has("ArrowRight") ? 1 : 0) - (heldKeys.has("ArrowLeft") ? 1 : 0);
  state.playerX += steer * 290 * dt;
  state.playerX = Math.max(roadLeft + 32, Math.min(roadRight - 32, state.playerX));
  if (state.jumpTime > 0) state.jumpTime = Math.max(0, state.jumpTime - dt);
  checkDogCollisions();

  while (!state.ended) {
    const event = eventAt(state.eventIndex);
    if (event.type === "stone-river") {
      const stoneIndex = event.stonesPassed;
      if (stoneIndex >= RIVER_STONE_OFFSETS.length) {
        state.eventIndex++;
        continue;
      }
      const stoneDistance = event.distance + RIVER_STONE_OFFSETS[stoneIndex];
      if (stoneDistance > state.distance) break;
      if (stoneDistance >= previousDistance) steppingStonePassed(stoneIndex);
      event.stonesPassed++;
      continue;
    }
    if (event.distance > state.distance) break;
    if (event.distance >= previousDistance) eventPassed(event);
    state.eventIndex++;
  }

  cat.setAttribute("transform", `translate(${state.playerX} ${playerY - (state.jumpTime > 0 ? Math.sin((1 - state.jumpTime / 1.05) * Math.PI) * 52 : 0)})`);
  cat.classList.toggle("jumping", state.jumpTime > 0);
  catShadow.setAttribute("cx", String(state.playerX));
  catShadow.setAttribute("cy", String(playerY + 23));
  catShadow.classList.toggle("jumping", state.jumpTime > 0);
  setNight();
  updateHud();
  drawScenery();
}

function pressKey(key) {
  if (key === "Space") {
    if (state.started && !state.paused) {
      if (state.jumpTime <= 0) state.jumpTime = 1.05;
      else if (eventAt(state.eventIndex).type === "stone-river") state.jumpQueued = true;
    }
    return;
  }
  heldKeys.add(key);
}

document.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    pressKey("Space");
    return;
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) event.preventDefault();
  if (event.key === "Escape") {
    pauseGame();
    return;
  }
  pressKey(event.key);
});

document.addEventListener("keyup", (event) => {
  heldKeys.delete(event.key);
});
window.addEventListener("blur", () => heldKeys.clear());

for (const button of document.querySelectorAll("[data-key]")) {
  const key = button.dataset.key;
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    if (key === "Space") pressKey(key);
    else heldKeys.add(key);
  });
  for (const name of ["pointerup", "pointerleave", "pointercancel"]) {
    button.addEventListener(name, () => heldKeys.delete(key));
  }
}

document.querySelector("#start-button").addEventListener("click", () => {
  if (state.paused) {
    state.paused = false;
    renderOverlay();
    state.lastTime = performance.now();
  } else {
    startGame();
  }
});
document.querySelector("#pause-button").addEventListener("click", pauseGame);
languageSelect.addEventListener("change", () => {
  language = languageSelect.value === "en" ? "en" : "pt";
  localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  applyLanguage();
});
window.addEventListener("resize", alignBrandText);

applyLanguage();
requestAnimationFrame(update);
