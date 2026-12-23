const ROUND_SIZE = 5;

const PLATES = [
  {
    id: "burger",
    name: "Double stack",
    note: "Sesame bun, two patties, and a lot of sauce.",
    src: "assets/foods/burger.jpg",
    alt: "A double cheeseburger on a wooden board",
    hotspot: { x: 0.46, y: 0.62 },
  },
  {
    id: "pizza",
    name: "Sunday pie",
    note: "Blistered crust, basil, and a pulled slice.",
    src: "assets/foods/pizza.jpg",
    alt: "A margherita pizza with one slice pulled forward",
    hotspot: { x: 0.58, y: 0.7 },
  },
  {
    id: "cookie",
    name: "Broken cookie",
    note: "Still warm, already cracked down the middle.",
    src: "assets/foods/cookie.jpg",
    alt: "A chocolate chunk cookie broken in half",
    hotspot: { x: 0.48, y: 0.58 },
  },
  {
    id: "waffle",
    name: "Two waffles",
    note: "Deep pockets, waiting for the first bite.",
    src: "assets/foods/waffle.jpg",
    alt: "Two waffles on a white plate",
    hotspot: { x: 0.42, y: 0.58 },
  },
  {
    id: "croissant",
    name: "Butter croissant",
    note: "Flaky layers and a dusting of sugar.",
    src: "assets/foods/croissant.jpg",
    alt: "A croissant on a dark slate board",
    hotspot: { x: 0.4, y: 0.62 },
  },
  {
    id: "donut",
    name: "Sprinkle stack",
    note: "Chocolate glaze, white drizzle, and a pile of sprinkles.",
    src: "assets/foods/donut.jpg",
    alt: "Three chocolate-glazed donuts stacked on a white plate",
    hotspot: { x: 0.48, y: 0.38 },
  },
  {
    id: "sandwich",
    name: "Griddled sandwich",
    note: "Two toasted triangles, cheese stretching at the cut.",
    src: "assets/foods/sandwich.jpg",
    alt: "Two grilled sandwich triangles on a white plate with dipping sauces",
    hotspot: { x: 0.4, y: 0.42 },
  },
  {
    id: "watermelon",
    name: "Cold slice",
    note: "A thick wedge, seeds and all.",
    src: "assets/foods/watermelon.jpg",
    alt: "A slice of watermelon in front of a whole watermelon",
    hotspot: { x: 0.52, y: 0.7 },
  },
  {
    id: "brownie",
    name: "Fudge stack",
    note: "Three brownies and a pour of warm chocolate.",
    src: "assets/foods/brownie.jpg",
    alt: "A stack of brownies with chocolate sauce being poured over them",
    hotspot: { x: 0.48, y: 0.36 },
  },
  {
    id: "cake",
    name: "Chocolate cake",
    note: "Drip icing, piped swirls, and a heavy crumb.",
    src: "assets/foods/cake.jpg",
    alt: "A whole chocolate cake with ganache drips on a white stand",
    hotspot: { x: 0.5, y: 0.52 },
  },
  {
    id: "toast",
    name: "French toast",
    note: "Buttered, banana-sliced, and glossy with syrup.",
    src: "assets/foods/toast.jpg",
    alt: "A stack of French toast with bananas, blueberries, and syrup",
    hotspot: { x: 0.46, y: 0.28 },
  },
  {
    id: "sundae",
    name: "Cookie sundae",
    note: "Layers in a glass, with sauce running down the side.",
    src: "assets/foods/sundae.jpg",
    alt: "A layered ice cream sundae in a glass with chocolate sauce and a cookie",
    hotspot: { x: 0.5, y: 0.3 },
  },
  {
    id: "pie",
    name: "Lattice pie",
    note: "One slice already cut and waiting.",
    src: "assets/foods/pie.jpg",
    alt: "A lattice-top pie on a dark board with one slice pulled away",
    hotspot: { x: 0.62, y: 0.64 },
  },
  {
    id: "applepie",
    name: "Apple slice",
    note: "Flaky crust and a soft apple middle.",
    src: "assets/foods/applepie.jpg",
    alt: "A slice of apple pie on a white plate beside a fork",
    hotspot: { x: 0.4, y: 0.64 },
  },
  {
    id: "sushi",
    name: "Salmon rolls",
    note: "A board of rolls. Pick the piece you would take first.",
    src: "assets/foods/sushi.jpg",
    alt: "Salmon sushi rolls on a wooden board with chopsticks and soy sauce",
    hotspot: { x: 0.38, y: 0.62 },
  },
];

const state = {
  plates: [],
  index: 0,
  score: 0,
  streak: 0,
  bite: null,
  phase: "aim",
  busy: false,
  plateRequest: 0,
};

const els = {
  splash: document.getElementById("screen-splash"),
  play: document.getElementById("screen-play"),
  finale: document.getElementById("screen-finale"),
  hud: document.getElementById("hud"),
  score: document.getElementById("score"),
  streak: document.getElementById("streak"),
  plateLabel: document.getElementById("plate-label"),
  plateTrack: document.getElementById("plate-track"),
  foodName: document.getElementById("food-name"),
  foodNote: document.getElementById("food-note"),
  plate: document.getElementById("plate"),
  photoWrap: document.getElementById("photo-wrap"),
  foodImage: document.getElementById("food-image"),
  biteLayer: document.getElementById("bite-layer"),
  markers: document.getElementById("markers"),
  photoHint: document.getElementById("photo-hint"),
  dockAim: document.getElementById("dock-aim"),
  dockReady: document.getElementById("dock-ready"),
  dockResult: document.getElementById("dock-result"),
  resultKicker: document.getElementById("result-kicker"),
  resultTitle: document.getElementById("result-title"),
  resultLine: document.getElementById("result-line"),
  resultPoints: document.getElementById("result-points"),
  nextBtn: document.getElementById("next-btn"),
  finaleScore: document.getElementById("finale-score"),
  finaleCopy: document.getElementById("finale-copy"),
};

function showScreen(name) {
  const screens = { splash: els.splash, play: els.play, finale: els.finale };
  Object.entries(screens).forEach(([key, node]) => {
    const active = key === name;
    node.hidden = !active;
    node.classList.toggle("is-active", active);
  });
  els.hud.hidden = name === "splash";
}

function mulberry32(seed) {
  return function random() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function crowdFor(plate) {
  const random = mulberry32(plate.id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 40));
  const points = [];
  for (let i = 0; i < 18; i += 1) {
    const spread = i < 13 ? 0.07 : 0.2;
    points.push({
      x: clamp(plate.hotspot.x + (random() - 0.5) * spread * 2, 0.08, 0.92),
      y: clamp(plate.hotspot.y + (random() - 0.5) * spread * 2, 0.1, 0.9),
    });
  }
  return points;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function judgeBite(plate, bite) {
  const crowd = crowdFor(plate);
  const nearby = crowd.filter((point) => distance(point, bite) < 0.13).length;
  const share = nearby / crowd.length;

  if (share >= 0.28) {
    return {
      crowd,
      kicker: "With the table",
      title: "Crowd favorite",
      line: "A lot of people would start right there too.",
      points: 90,
    };
  }

  if (share >= 0.12) {
    return {
      crowd,
      kicker: "Close call",
      title: "Near the rush",
      line: "You landed just beside the popular spot.",
      points: 130,
    };
  }

  return {
    crowd,
    kicker: "Bold bite",
    title: "Your own corner",
    line: "Most of the table went somewhere else.",
    points: 170,
  };
}

function renderHud() {
  els.score.textContent = String(state.score);
  els.streak.textContent = String(state.streak);
}

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function preloadPlate(plate) {
  if (!plate) return;
  const image = new Image();
  image.src = plate.src;
  if (image.decode) image.decode().catch(() => {});
}

function dealRound() {
  state.plates = shuffle(PLATES).slice(0, ROUND_SIZE);
  state.plates.forEach(preloadPlate);
}

async function imageReady(src) {
  const image = els.foodImage;
  if (image.getAttribute("src") !== src) image.src = src;
  if (image.decode) {
    try {
      await image.decode();
    } catch {
      // A failed decode still falls through to the load check below.
    }
  }
  if (image.complete) return;
  await new Promise((resolve) => {
    const finish = () => {
      image.removeEventListener("load", finish);
      image.removeEventListener("error", finish);
      resolve();
    };
    image.addEventListener("load", finish);
    image.addEventListener("error", finish);
  });
}

function currentPlate() {
  return state.plates[state.index];
}

function renderTrack() {
  els.plateTrack.innerHTML = state.plates.map((_, index) => {
    const classes = [];
    if (index < state.index) classes.push("is-done");
    if (index === state.index) classes.push("is-current");
    return `<li class="${classes.join(" ")}"></li>`;
  }).join("");
}

function clearMarkers() {
  els.markers.innerHTML = "";
}

function placeBiteMark(bite) {
  const mark = document.createElement("div");
  mark.className = "bite-mark";
  mark.style.left = `${bite.x * 100}%`;
  mark.style.top = `${bite.y * 100}%`;
  mark.innerHTML = `
    <svg viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="18" fill="#D64545" stroke="#1C241C" stroke-width="3"/>
      <path d="M14 24c2.4 5 6 8 9 8s6.6-3 9-8" fill="none" stroke="#FFF8EE" stroke-width="3" stroke-linecap="round"/>
      <circle cx="17" cy="18" r="2.2" fill="#FFF8EE"/>
      <circle cx="29" cy="18" r="2.2" fill="#FFF8EE"/>
    </svg>
  `;
  els.markers.appendChild(mark);
}

function placeCrowd(crowd) {
  crowd.forEach((point, index) => {
    const mark = document.createElement("span");
    mark.className = "crowd-mark";
    mark.style.left = `${point.x * 100}%`;
    mark.style.top = `${point.y * 100}%`;
    mark.style.animationDelay = `${index * 28}ms`;
    els.markers.appendChild(mark);
  });
}

function setDock(phase) {
  state.phase = phase;
  els.dockAim.hidden = phase !== "aim";
  els.dockReady.hidden = phase !== "ready";
  els.dockResult.hidden = phase !== "result";
  els.photoHint.classList.toggle("is-gone", phase !== "aim");
  els.biteLayer.disabled = phase === "result";
}

async function loadPlate({ animateIn } = { animateIn: true }) {
  const request = ++state.plateRequest;
  const plate = currentPlate();
  state.bite = null;
  clearMarkers();
  els.foodImage.alt = plate.alt;
  els.foodName.textContent = plate.name;
  els.foodNote.textContent = plate.note;
  els.plateLabel.textContent = `Plate ${state.index + 1} of ${state.plates.length}`;
  els.nextBtn.textContent = state.index === state.plates.length - 1 ? "See the round" : "Next plate";
  renderTrack();
  setDock("aim");
  els.plate.classList.add("is-swapping");
  await imageReady(plate.src);
  if (request !== state.plateRequest) return;
  preloadPlate(state.plates[state.index + 1]);
  els.plate.classList.remove("is-leaving", "is-chomp", "is-swapping");
  if (animateIn) {
    els.plate.classList.remove("is-entering");
    void els.plate.offsetWidth;
    els.plate.classList.add("is-entering");
  }
}

function startRound() {
  dealRound();
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.busy = true;
  renderHud();
  els.plate.classList.add("is-swapping");
  showScreen("play");
  loadPlate({ animateIn: true }).finally(() => {
    state.busy = false;
  });
}

function biteFromEvent(event) {
  const rect = els.photoWrap.getBoundingClientRect();
  return {
    x: clamp((event.clientX - rect.left) / rect.width, 0.02, 0.98),
    y: clamp((event.clientY - rect.top) / rect.height, 0.02, 0.98),
  };
}

function onBiteTap(event) {
  if (state.busy || state.phase === "result") return;
  state.bite = biteFromEvent(event);
  clearMarkers();
  placeBiteMark(state.bite);
  setDock("ready");
}

function bumpScore(amount) {
  state.score += amount;
  renderHud();
  els.score.classList.remove("score-pop");
  void els.score.offsetWidth;
  els.score.classList.add("score-pop");
}

const CHOICE_KEY = "nextbite-player-choices";

function readChoices() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CHOICE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveChoice(plate, bite) {
  const choices = readChoices();
  choices.push({
    id: plate.id,
    name: plate.name,
    x: Number(bite.x.toFixed(4)),
    y: Number(bite.y.toFixed(4)),
    at: new Date().toISOString(),
  });
  localStorage.setItem(CHOICE_KEY, JSON.stringify(choices));
  window.nextbiteChoices = choices;
}

function confirmBite() {
  if (!state.bite || state.busy) return;
  const plate = currentPlate();
  saveChoice(plate, state.bite);
  const result = judgeBite(plate, state.bite);
  state.streak += 1;
  const gained = result.points + Math.max(0, state.streak - 1) * 10;
  bumpScore(gained);

  clearMarkers();
  placeCrowd(result.crowd);
  placeBiteMark(state.bite);

  els.resultKicker.textContent = result.kicker;
  els.resultTitle.textContent = result.title;
  els.resultLine.textContent = result.line;
  els.resultPoints.textContent = `+${gained}`;
  setDock("result");

  els.plate.classList.remove("is-chomp");
  void els.plate.offsetWidth;
  els.plate.classList.add("is-chomp");
}

function finishRound() {
  showScreen("finale");
  els.finaleScore.textContent = String(state.score);
  if (state.score >= 700) {
    els.finaleCopy.textContent = "Bold plates, clean streak. The table noticed.";
  } else if (state.score >= 500) {
    els.finaleCopy.textContent = "A solid round. A few bites were all yours.";
  } else {
    els.finaleCopy.textContent = "You cleared the plates. Another round is waiting.";
  }
}

function goNext({ passed } = { passed: false }) {
  if (state.busy) return;
  if (passed) state.streak = 0;
  renderHud();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const advance = async () => {
    try {
      if (state.index >= state.plates.length - 1) {
        finishRound();
        return;
      }
      state.index += 1;
      await loadPlate({ animateIn: true });
    } finally {
      state.busy = false;
    }
  };

  state.busy = true;
  if (reduceMotion) {
    advance();
    return;
  }

  preloadPlate(state.plates[state.index + 1]);
  els.plate.classList.remove("is-entering", "is-chomp");
  els.plate.classList.add("is-leaving");
  window.setTimeout(advance, 300);
}

document.getElementById("start-btn").addEventListener("click", startRound);
document.getElementById("again-btn").addEventListener("click", startRound);
document.getElementById("home-btn").addEventListener("click", () => {
  state.plateRequest += 1;
  state.busy = false;
  showScreen("splash");
});
document.getElementById("chomp-btn").addEventListener("click", confirmBite);
document.getElementById("next-btn").addEventListener("click", () => goNext({ passed: false }));
document.getElementById("pass-btn").addEventListener("click", () => goNext({ passed: true }));
document.getElementById("pass-btn-ready").addEventListener("click", () => goNext({ passed: true }));
els.biteLayer.addEventListener("click", onBiteTap);

window.nextbiteChoices = readChoices();
showScreen("splash");
renderHud();
