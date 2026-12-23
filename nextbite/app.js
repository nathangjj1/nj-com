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
  {
    id: "tacos",
    name: "Street tacos",
    note: "Soft tortillas, pulled pork, and lime on the side.",
    src: "assets/foods/tacos.jpg",
    alt: "Three street tacos on a round wooden board with lime wedges and cilantro",
    hotspot: { x: 0.82, y: 0.44 },
  },
  {
    id: "hotdog",
    name: "Mustard dog",
    note: "A bratwurst in a soft bun with a bright stripe of mustard.",
    src: "assets/foods/hotdog.jpg",
    alt: "A bratwurst in a bun with yellow mustard, another behind it with sauerkraut",
    hotspot: { x: 0.27, y: 0.65 },
  },
  {
    id: "cinnamon",
    name: "Cinnamon rolls",
    note: "Three swirls, one of them dripping with icing.",
    src: "assets/foods/cinnamon.jpg",
    alt: "Three cinnamon rolls on a black plate, the front one topped with white icing",
    hotspot: { x: 0.24, y: 0.6 },
  },
  {
    id: "cheesecake",
    name: "Blueberry cheesecake",
    note: "A tall slice with a biscuit crust and glossy berries.",
    src: "assets/foods/cheesecake.jpg",
    alt: "A slice of blueberry cheesecake on a speckled ceramic plate",
    hotspot: { x: 0.72, y: 0.46 },
  },
  {
    id: "chicken",
    name: "Fried chicken",
    note: "A crisp pile with soft dinner rolls tucked behind.",
    src: "assets/foods/chicken.jpg",
    alt: "A plate of crispy fried chicken pieces with dinner rolls",
    hotspot: { x: 0.62, y: 0.74 },
  },
  {
    id: "pretzel",
    name: "Big pretzel",
    note: "Glossy crust, a soft middle, and a cup of tea nearby.",
    src: "assets/foods/pretzel.jpg",
    alt: "A large soft pretzel beside a glass of tea and halved lemons",
    hotspot: { x: 0.33, y: 0.74 },
  },
  {
    id: "cupcake",
    name: "Red velvet",
    note: "A tall swirl of cream cheese frosting and red crumbs.",
    src: "assets/foods/cupcake.jpg",
    alt: "A red velvet cupcake with white frosting on a wooden board",
    hotspot: { x: 0.5, y: 0.46 },
  },
  {
    id: "pancakes",
    name: "Pancake stack",
    note: "Blueberries on top and maple syrup pooling underneath.",
    src: "assets/foods/pancakes.jpg",
    alt: "A tall stack of pancakes with blueberries and maple syrup",
    hotspot: { x: 0.6, y: 0.6 },
  },
  {
    id: "churros",
    name: "Churros",
    note: "Sugared ridges and a hot chocolate for dipping.",
    src: "assets/foods/churros.jpg",
    alt: "A plate of churros next to a cup of hot chocolate",
    hotspot: { x: 0.3, y: 0.68 },
  },
  {
    id: "burrito",
    name: "Big burrito",
    note: "Cut down the middle, packed with beans and rice.",
    src: "assets/foods/burrito.jpg",
    alt: "A burrito cut in half on a clay plate with salsa",
    hotspot: { x: 0.58, y: 0.6 },
  },
  {
    id: "eclair",
    name: "Strawberry eclairs",
    note: "Whipped cream piped high and fresh strawberries.",
    src: "assets/foods/eclair.jpg",
    alt: "A row of eclairs topped with cream and strawberries on slate",
    hotspot: { x: 0.5, y: 0.72 },
  },
  {
    id: "samosa",
    name: "Samosas",
    note: "Crisp pastry corners with a green chilli on the side.",
    src: "assets/foods/samosa.jpg",
    alt: "Golden samosas on a wooden tray with a green chilli",
    hotspot: { x: 0.35, y: 0.5 },
  },
  {
    id: "empanada",
    name: "Empanadas",
    note: "Golden, crimped, and lined up on the plate.",
    src: "assets/foods/empanada.jpg",
    alt: "Golden empanadas arranged on a white plate",
    hotspot: { x: 0.3, y: 0.5 },
  },
  {
    id: "pierogi",
    name: "Pierogi",
    note: "Pan-fried, topped with onions, with sour cream to dip.",
    src: "assets/foods/pierogi.jpg",
    alt: "Pan-fried pierogi with caramelised onions and a pot of sour cream",
    hotspot: { x: 0.3, y: 0.3 },
  },
  {
    id: "apple",
    name: "Red apple",
    note: "Just picked and still shiny.",
    src: "assets/foods/apple.jpg",
    alt: "A hand holding a red apple in an orchard",
    hotspot: { x: 0.52, y: 0.5 },
  },
  {
    id: "chocolate",
    name: "Chocolate bar",
    note: "Snapped squares with cocoa nibs scattered around.",
    src: "assets/foods/chocolate.jpg",
    alt: "Stacked bars of milk chocolate with cocoa nibs",
    hotspot: { x: 0.35, y: 0.3 },
  },
];

const PLATES_PER_GAME = 15;

const state = {
  plates: [],
  spares: [],
  index: 0,
  score: 0,
  streak: 0,
  bite: null,
  phase: "aim",
  busy: false,
  plateRequest: 0,
  online: false,
  gameId: null,
  sync: Promise.resolve(),
  liveBites: 0,
  playerName: null,
  biteCounts: null,
};

const NAME_PROMPT_AFTER = 2;

const CONFIG = window.NEXTBITE_CONFIG || {};
const BACKEND = Boolean(CONFIG.supabaseUrl && CONFIG.supabaseKey);
const GRID_SIZE = 24;
const REAL_BITES_NEEDED = 30;
const PLAYER_KEY = "nextbite-player-id";
const NAME_KEY = "nextbite-player-name";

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
  biteCount: document.getElementById("bite-count"),
  showPlates: [...document.querySelectorAll(".show-plate")],
  dockAim: document.getElementById("dock-aim"),
  dockReady: document.getElementById("dock-ready"),
  dockResult: document.getElementById("dock-result"),
  passBtn: document.getElementById("pass-btn"),
  resultKicker: document.getElementById("result-kicker"),
  resultTitle: document.getElementById("result-title"),
  resultLine: document.getElementById("result-line"),
  resultPoints: document.getElementById("result-points"),
  nextBtn: document.getElementById("next-btn"),
  nextLabel: document.getElementById("next-label"),
  finaleScore: document.getElementById("finale-score"),
  finaleCopy: document.getElementById("finale-copy"),
  scoreForm: document.getElementById("score-form"),
  playerName: document.getElementById("player-name"),
  saveScoreBtn: document.getElementById("save-score-btn"),
  scoreError: document.getElementById("score-error"),
  scoreSaved: document.getElementById("score-saved"),
  scoreOffline: document.getElementById("score-offline"),
  leaderboard: document.getElementById("leaderboard"),
  leaderboardList: document.getElementById("leaderboard-list"),
  finaleShare: document.getElementById("finale-share"),
  boardDialog: document.getElementById("board-dialog"),
  splashLayout: document.querySelector(".splash-layout"),
  nameDialog: document.getElementById("name-dialog"),
  nameForm: document.getElementById("name-form"),
  dialogName: document.getElementById("dialog-name"),
  dialogError: document.getElementById("dialog-error"),
  dialogSave: document.getElementById("dialog-save"),
  dialogSaveLabel: document.getElementById("dialog-save-label"),
};

function playerId() {
  let id = localStorage.getItem(PLAYER_KEY);
  if (!id) {
    id = crypto.randomUUID ? crypto.randomUUID() : fallbackUuid();
    localStorage.setItem(PLAYER_KEY, id);
  }
  return id;
}

function fallbackUuid() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

async function rpc(name, args) {
  const headers = { "Content-Type": "application/json", apikey: CONFIG.supabaseKey };
  if (CONFIG.supabaseKey.startsWith("eyJ")) headers.Authorization = `Bearer ${CONFIG.supabaseKey}`;
  const projectUrl = CONFIG.supabaseUrl.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const response = await fetch(`${projectUrl}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(body?.message || `${name} failed with ${response.status}`);
    error.code = body?.message;
    throw error;
  }
  return body;
}

// Server calls run one at a time so a pass can never overtake the bite before it.
function queueSync(task) {
  const run = state.sync.then(task);
  state.sync = run.catch(() => {});
  return run;
}

function goOffline(error) {
  if (state.online) console.warn("NextBite is playing offline:", error);
  state.online = false;
  state.gameId = null;
}

function beginServerGame() {
  state.gameId = null;
  state.online = BACKEND;
  state.liveBites = 0;
  state.playerName = null;
  if (!BACKEND) return;
  const plates = state.plates.length;
  queueSync(async () => {
    const game = await rpc("start_game", { p_player: playerId() });
    if (game.plates !== plates) throw new Error(`The server has ${game.plates} plates, the game has ${plates}`);
    state.gameId = game.id;
    if (game.counts) state.biteCounts = game.counts;
    renderBiteCount();
  }).catch(goOffline);
}

function renderBiteCount() {
  const plate = currentPlate();
  const count = plate && state.biteCounts ? state.biteCounts[plate.id] : undefined;
  if (typeof count !== "number") {
    els.biteCount.hidden = true;
    return;
  }
  els.biteCount.hidden = false;
  if (count === 0) els.biteCount.textContent = "No bites saved yet. Be the first.";
  else if (count === 1) els.biteCount.textContent = "1 bite saved so far";
  else els.biteCount.textContent = `${count.toLocaleString()} bites saved so far`;
}

function serverCall(name, args) {
  return queueSync(() => {
    if (!state.online || !state.gameId) throw new Error("No live game");
    return rpc(name, { p_game: state.gameId, ...args });
  });
}

function showScreen(name) {
  const intro = name === "splash";
  const playing = name === "play";
  const finished = name === "finale";

  els.splash.hidden = !intro;
  els.splash.classList.toggle("is-active", intro);
  els.play.hidden = !playing;
  els.play.classList.toggle("is-active", playing);

  els.finale.hidden = !finished;
  els.finale.classList.toggle("is-active", finished);

  els.hud.hidden = !playing;
  if (!playing) closeNameDialog();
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

const VERDICTS = {
  crowd: {
    kicker: "With the table",
    title: "Crowd favorite",
    line: "A lot of people would start right there too.",
    points: 90,
  },
  close: {
    kicker: "Close call",
    title: "Near the rush",
    line: "You landed just beside the popular spot.",
    points: 130,
  },
  bold: {
    kicker: "Bold bite",
    title: "Your own corner",
    line: "Most of the table went somewhere else.",
    points: 170,
  },
};

function judgeBite(plate, bite) {
  const crowd = crowdFor(plate);
  const nearby = crowd.filter((point) => distance(point, bite) < 0.13).length;
  const share = nearby / crowd.length;
  const verdict = share >= 0.28 ? "crowd" : share >= 0.12 ? "close" : "bold";
  return { crowd, verdict };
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
  const deck = shuffle(PLATES);
  state.plates = deck.slice(0, PLATES_PER_GAME);
  state.spares = deck.slice(PLATES_PER_GAME);
  state.plates.slice(0, 2).forEach(preloadPlate);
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

function biteMark(bite) {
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
  return mark;
}

function placeBiteMark(bite) {
  els.markers.appendChild(biteMark(bite));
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

function drawHeatmap(grid) {
  const width = els.photoWrap.clientWidth;
  const height = els.photoWrap.clientHeight;
  if (!width || !height || !grid.length) return;
  els.markers.appendChild(heatCanvas(grid, width, height));
}

function heatCanvas(grid, width, height) {
  const ratio = window.devicePixelRatio || 1;
  const canvas = document.createElement("canvas");
  canvas.className = "heatmap";
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  context.scale(ratio, ratio);

  const most = Math.max(...grid.map(([, weight]) => weight));
  const radius = (Math.max(width, height) / GRID_SIZE) * 1.8;
  grid.forEach(([cell, weight]) => {
    const x = ((cell % GRID_SIZE) + 0.5) / GRID_SIZE * width;
    const y = (Math.floor(cell / GRID_SIZE) + 0.5) / GRID_SIZE * height;
    const strength = 0.25 + 0.55 * (weight / most);
    const glow = context.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, `rgba(239, 180, 41, ${strength})`);
    glow.addColorStop(0.45, `rgba(47, 143, 107, ${strength * 0.7})`);
    glow.addColorStop(1, "rgba(47, 143, 107, 0)");
    context.fillStyle = glow;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  });
  return canvas;
}

// The example photos are square crops, so bites are moved from photo space into the crop.
function squareCrop(imageRatio, focus) {
  const fx = imageRatio > 1 ? 1 / imageRatio : 1;
  const fy = imageRatio < 1 ? imageRatio : 1;
  const sx = clamp(focus.x - fx / 2, 0, 1 - fx);
  const sy = clamp(focus.y - fy / 2, 0, 1 - fy);
  return {
    position: `${fx < 1 ? (sx / (1 - fx)) * 100 : 50}% ${fy < 1 ? (sy / (1 - fy)) * 100 : 50}%`,
    toCrop: (point) => ({ x: (point.x - sx) / fx, y: (point.y - sy) / fy }),
  };
}

function oddBite(plate, toCrop) {
  const middle = { x: 0.5, y: 0.55 };
  let best = null;
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const point = { x: plate.hotspot.x + Math.cos(angle) * 0.24, y: plate.hotspot.y + Math.sin(angle) * 0.24 };
    const shown = toCrop(point);
    if (shown.x < 0.15 || shown.x > 0.85 || shown.y < 0.15 || shown.y > 0.85) continue;
    if (shown.x > 0.6 && shown.y > 0.6) continue;
    if (!best || distance(point, middle) < distance(best, middle)) best = point;
  }
  return best || plate.hotspot;
}

function paintShowPlate(figure, plate, example) {
  const photo = figure.querySelector(".show-photo");
  const image = photo.querySelector("img");
  const crop = squareCrop(image.naturalWidth / image.naturalHeight || 1, plate.hotspot);
  image.style.objectPosition = crop.position;

  const cells = new Map();
  crowdFor(plate).map(crop.toCrop).forEach((point) => {
    if (point.x < 0 || point.x >= 1 || point.y < 0 || point.y >= 1) return;
    const cell = Math.floor(point.y * GRID_SIZE) * GRID_SIZE + Math.floor(point.x * GRID_SIZE);
    cells.set(cell, (cells.get(cell) || 0) + 1);
  });
  const size = photo.clientWidth || 240;
  photo.querySelectorAll(".heatmap, .bite-mark").forEach((node) => node.remove());
  photo.appendChild(heatCanvas([...cells], size, size));

  const bite = example === "crowd"
    ? { x: plate.hotspot.x + 0.02, y: plate.hotspot.y - 0.02 }
    : oddBite(plate, crop.toCrop);
  photo.appendChild(biteMark(crop.toCrop(bite)));

  const { verdict } = judgeBite(plate, bite);
  const sticker = figure.querySelector(".show-sticker");
  sticker.dataset.verdict = verdict;
  sticker.querySelector("strong").textContent = `+${VERDICTS[verdict].points}`;
  sticker.querySelector("span").textContent = VERDICTS[verdict].kicker;
  figure.classList.add("is-ready");
}

function renderShowcase(plates) {
  els.showPlates.forEach((figure, index) => {
    const plate = plates[index];
    if (!plate) return;
    const image = figure.querySelector("img");
    const example = index === 0 ? "crowd" : "odd";
    figure.classList.remove("is-ready");
    figure.querySelector(".show-name").textContent = plate.name;
    const paint = () => {
      if (image.getAttribute("src") === plate.src) paintShowPlate(figure, plate, example);
    };
    image.onload = paint;
    if (image.getAttribute("src") === plate.src && image.complete) paint();
    else image.src = plate.src;
  });
}

function setDock(phase) {
  state.phase = phase;
  els.dockAim.hidden = phase !== "aim";
  els.dockReady.hidden = phase !== "ready";
  els.dockResult.hidden = phase !== "result";
  els.passBtn.hidden = phase === "result";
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
  els.nextLabel.textContent = state.index === state.plates.length - 1 ? "See your score" : "Next plate";
  renderTrack();
  renderBiteCount();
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

function prepareRound() {
  dealRound();
  state.index = 0;
  state.score = 0;
  state.streak = 0;
  state.bite = null;
  renderHud();
}

function showIntro() {
  prepareRound();
  renderShowcase(state.spares.length >= 2 ? state.spares : state.plates.slice(-2));
  state.busy = true;
  showScreen("splash");
  loadPlate({ animateIn: true }).finally(() => {
    state.busy = false;
  });
}

function startRound({ fresh } = { fresh: false }) {
  const needsDeal = fresh || !state.plates.length;
  if (needsDeal) prepareRound();
  beginServerGame();
  state.busy = true;
  showScreen("play");
  if (needsDeal) {
    els.plate.classList.add("is-swapping");
    loadPlate({ animateIn: true }).finally(() => {
      state.busy = false;
    });
    return;
  }
  setDock("aim");
  state.busy = false;
}

function biteFromEvent(event) {
  const rect = els.photoWrap.getBoundingClientRect();
  return {
    x: clamp((event.clientX - rect.left) / rect.width, 0.02, 0.98),
    y: clamp((event.clientY - rect.top) / rect.height, 0.02, 0.98),
  };
}

function onBiteTap(event) {
  if (state.busy || state.phase === "result" || !els.splash.hidden) return;
  state.bite = biteFromEvent(event);
  clearMarkers();
  placeBiteMark(state.bite);
  setDock("ready");
}

function setScore(score) {
  state.score = score;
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

async function confirmBite() {
  if (!state.bite || state.busy) return;
  state.busy = true;
  const plate = currentPlate();
  const bite = state.bite;
  saveChoice(plate, bite);

  let live = null;
  if (state.online) {
    try {
      live = await serverCall("record_bite", { p_plate: plate.id, p_x: bite.x, p_y: bite.y });
    } catch (error) {
      goOffline(error);
    }
  }

  let verdict;
  let gained;
  let line;
  clearMarkers();
  if (live) {
    verdict = VERDICTS[live.verdict] ? live.verdict : "bold";
    gained = live.points;
    state.streak = live.streak;
    setScore(live.score);
    drawHeatmap(live.grid);
    if (state.biteCounts) {
      state.biteCounts[plate.id] = live.realBites + 1;
      renderBiteCount();
    }
    line = live.realBites >= REAL_BITES_NEEDED
      ? `${VERDICTS[verdict].line} ${live.realBites} bites on this plate so far.`
      : VERDICTS[verdict].line;
  } else {
    const result = judgeBite(plate, bite);
    verdict = result.verdict;
    state.streak += 1;
    gained = VERDICTS[verdict].points + Math.max(0, state.streak - 1) * 10;
    setScore(state.score + gained);
    placeCrowd(result.crowd);
    line = VERDICTS[verdict].line;
  }
  placeBiteMark(bite);

  els.resultKicker.textContent = VERDICTS[verdict].kicker;
  els.resultTitle.textContent = VERDICTS[verdict].title;
  els.resultLine.textContent = line;
  els.resultPoints.textContent = `+${gained}`;
  setDock("result");
  state.busy = false;

  if (live) {
    state.liveBites += 1;
    if (state.liveBites === NAME_PROMPT_AFTER && !state.playerName) {
      window.setTimeout(openNameDialog, 700);
    }
  }

  els.plate.classList.remove("is-chomp");
  void els.plate.offsetWidth;
  els.plate.classList.add("is-chomp");
}

function finishRound() {
  showScreen("finale");
  els.finaleScore.textContent = String(state.score);
  const plates = state.plates.length;
  const bestScore = plates * 170 + ((plates * (plates - 1)) / 2) * 10;
  const share = state.score / bestScore;
  if (share >= 0.74) {
    els.finaleCopy.textContent = "Bold plates, clean streak. The table noticed.";
  } else if (share >= 0.53) {
    els.finaleCopy.textContent = "A solid meal. A few bites were all yours.";
  } else {
    els.finaleCopy.textContent = `You cleared all ${plates} plates. The table is ready to deal again.`;
  }

  const canSave = state.online && Boolean(state.gameId);
  const alreadyNamed = canSave && Boolean(state.playerName);
  const namedButOffline = !canSave && BACKEND && Boolean(state.playerName);
  els.scoreForm.hidden = !canSave || alreadyNamed;
  els.scoreOffline.hidden = !BACKEND || canSave || namedButOffline;
  els.scoreSaved.hidden = !namedButOffline;
  if (namedButOffline) {
    els.scoreSaved.textContent = `The table went out of reach, but your score up to then is on the board as ${state.playerName}.`;
  }
  els.scoreError.hidden = true;
  els.saveScoreBtn.disabled = false;
  els.playerName.value = localStorage.getItem(NAME_KEY) || "";
  els.leaderboard.hidden = true;
  updateShare();
  if (alreadyNamed) {
    closeNamedGame();
  } else if (BACKEND) {
    loadLeaderboard();
  }
}

async function closeNamedGame() {
  try {
    const saved = await serverCall("finish_game", {});
    showSavedScore(saved);
  } catch {
    els.scoreSaved.textContent = `Your score is on the board as ${state.playerName}.`;
    els.scoreSaved.hidden = false;
    loadLeaderboard();
  }
}

function showSavedScore(saved) {
  localStorage.setItem(NAME_KEY, saved.name);
  els.scoreForm.hidden = true;
  els.scoreSaved.textContent = `Saved as ${saved.name}. You are number ${saved.rank} on the board.`;
  els.scoreSaved.hidden = false;
  state.gameId = null;
  updateShare(saved.rank);
  loadLeaderboard(saved);
}

function shareMessage(rank) {
  return rank
    ? `I scored ${state.score} on NextBite and I'm number ${rank} on the leaderboard. Where would you bite next?`
    : `I scored ${state.score} on NextBite. Where would you bite next?`;
}

function updateShare(rank) {
  fillShare(els.finaleShare, shareMessage(rank));
}

function fillShare(container, text) {
  const url = `${location.origin}${location.pathname}`;
  const button = (name) => container.querySelector(`[data-share="${name}"]`);
  button("whatsapp").href = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
  button("x").href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  button("facebook").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  button("more").hidden = typeof navigator.share !== "function";
  container.dataset.text = text;
  container.dataset.url = url;
  container.querySelector(".share-note").textContent = "";
}

async function onShareClick(event) {
  const container = event.currentTarget;
  const action = event.target.closest("[data-share]")?.dataset.share;
  const { text, url } = container.dataset;
  const note = container.querySelector(".share-note");
  if (action === "copy") {
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      note.textContent = "Link copied. Paste it anywhere to share.";
    } catch {
      note.textContent = `${text} ${url}`;
    }
  } else if (action === "more") {
    navigator.share({ title: "NextBite", text, url }).catch(() => {});
  }
}

function addSplashShare() {
  const share = els.finaleShare.cloneNode(true);
  share.id = "splash-share";
  share.classList.add("share-splash");
  share.querySelector(".share-title").textContent = "Share with friends";
  const boardLink = document.createElement("button");
  boardLink.className = "board-link";
  boardLink.type = "button";
  boardLink.textContent = "Leaderboard";
  boardLink.addEventListener("click", openBoardDialog);
  share.appendChild(boardLink);
  els.splashLayout.appendChild(share);
  fillShare(share, "Where would you bite next? Play NextBite and see if you bite like everyone else.");
  share.addEventListener("click", onShareClick);
}

function openNameDialog() {
  if (!state.online || !state.gameId || state.playerName || els.nameDialog.open) return;
  if (els.hud.hidden) return;
  els.dialogName.value = localStorage.getItem(NAME_KEY) || "";
  els.dialogError.hidden = true;
  els.dialogSave.disabled = false;
  els.dialogSaveLabel.textContent = "Save & Keep Biting";
  els.nameDialog.showModal();
}

async function saveDialogName(event) {
  event.preventDefault();
  const name = els.dialogName.value.trim().replace(/\s+/g, " ");
  els.dialogError.hidden = true;
  if (name.length < 2 || name.length > 20) {
    els.dialogError.textContent = NAME_ERRORS.name_invalid;
    els.dialogError.hidden = false;
    return;
  }
  els.dialogSave.disabled = true;
  try {
    const saved = await serverCall("set_game_name", { p_name: name });
    state.playerName = saved.name;
    localStorage.setItem(NAME_KEY, saved.name);
    els.dialogSaveLabel.textContent = "Saved";
    window.setTimeout(closeNameDialog, 450);
  } catch (error) {
    const nameProblem = error.code === "name_invalid" || error.code === "name_blocked";
    els.dialogError.textContent = NAME_ERRORS[error.code] || "The table is out of reach right now. You can add your name at the end.";
    els.dialogError.hidden = false;
    els.dialogSave.disabled = false;
    if (!nameProblem) window.setTimeout(closeNameDialog, 2200);
  }
}

// The name box has no skip option, so it only closes when the game closes it.
function closeNameDialog() {
  if (!els.nameDialog.open) return;
  els.nameDialog.dataset.closing = "game";
  els.nameDialog.close();
}

function keepNameDialogOpen() {
  const closedByGame = els.nameDialog.dataset.closing === "game";
  delete els.nameDialog.dataset.closing;
  if (!closedByGame && !els.hud.hidden) els.nameDialog.showModal();
}

const NAME_ERRORS = {
  name_invalid: "Use 2 to 20 letters, numbers, spaces, dots, dashes or apostrophes.",
  name_blocked: "That name is not allowed. Try another one.",
  game_not_finished: "This game could not be saved. Play again to get on the board.",
  name_set: "This game already has a name.",
  game_closed: "This game has ended. Play again to get on the board.",
};

async function saveScore(event) {
  event.preventDefault();
  const name = els.playerName.value.trim().replace(/\s+/g, " ");
  els.scoreError.hidden = true;
  if (name.length < 2 || name.length > 20) {
    els.scoreError.textContent = NAME_ERRORS.name_invalid;
    els.scoreError.hidden = false;
    return;
  }
  els.saveScoreBtn.disabled = true;
  try {
    const saved = await serverCall("finish_game", { p_name: name });
    showSavedScore(saved);
  } catch (error) {
    els.scoreError.textContent = NAME_ERRORS[error.code] || "The table is out of reach right now. Try again in a moment.";
    els.scoreError.hidden = false;
    els.saveScoreBtn.disabled = false;
  }
}

const BOARD_MAX = 10;
const BOARD_MIN = 3;
let board = { rows: [], mine: null };
let boardFit = 0;

async function loadLeaderboard(mine) {
  try {
    const rows = await rpc("get_leaderboard", { p_limit: BOARD_MAX });
    board = { rows: rows.slice(0, BOARD_MAX), mine };
    renderLeaderboard();
  } catch (error) {
    console.warn("Could not load the leaderboard:", error);
  }
}

function renderLeaderboard() {
  const { rows, mine } = board;
  els.leaderboardList.replaceChildren(...leaderboardItems(rows, mine));
  els.leaderboard.hidden = rows.length === 0;
  fitLeaderboard();
}

function leaderboardItems(rows, mine) {
  return rows.map((row) => {
    const item = document.createElement("li");
    if (mine && row.rank === mine.rank && row.name === mine.name && row.score === mine.score) {
      item.classList.add("is-you");
    }
    const rank = document.createElement("span");
    rank.className = "leaderboard-rank";
    rank.textContent = String(row.rank);
    const name = document.createElement("span");
    name.className = "leaderboard-name";
    name.textContent = row.name;
    const score = document.createElement("span");
    score.className = "leaderboard-score";
    score.textContent = String(row.score);
    item.append(rank, name, score);
    return item;
  });
}

async function openBoardDialog() {
  const list = document.getElementById("board-dialog-list");
  const note = document.getElementById("board-dialog-note");
  list.replaceChildren();
  note.textContent = "Loading…";
  if (!els.boardDialog.open) els.boardDialog.showModal();
  try {
    const rows = await rpc("get_leaderboard", { p_limit: BOARD_MAX });
    list.replaceChildren(...leaderboardItems(rows.slice(0, BOARD_MAX), null));
    note.textContent = rows.length ? "" : "No scores yet.";
  } catch {
    note.textContent = "The leaderboard isn't available right now.";
  }
}

// Drops places from the bottom until the final screen fits, always keeping the player's own row.
async function fitLeaderboard() {
  const screen = els.finale;
  if (screen.hidden) return;
  const fit = ++boardFit;
  const card = screen.querySelector(".finale-card");
  await Promise.all(card.getAnimations().map((animation) => animation.finished.catch(() => {})));
  if (fit !== boardFit) return;
  while (screen.scrollHeight > screen.clientHeight + 1) {
    const items = [...els.leaderboardList.children];
    if (items.length <= BOARD_MIN) break;
    const drop = items.reverse().find((item) => !item.classList.contains("is-you"));
    if (!drop) break;
    drop.remove();
  }
}

function goNext({ passed } = { passed: false }) {
  if (state.busy) return;
  if (passed) {
    state.streak = 0;
    if (state.online) {
      serverCall("record_pass", { p_plate: currentPlate().id }).catch(goOffline);
    }
  }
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

document.getElementById("start-btn").addEventListener("click", () => startRound());
document.getElementById("again-btn").addEventListener("click", () => startRound({ fresh: true }));
els.finaleShare.addEventListener("click", onShareClick);
window.addEventListener("resize", () => {
  if (!els.finale.hidden && board.rows.length) renderLeaderboard();
});
addSplashShare();
document.getElementById("board-dialog-close").addEventListener("click", () => els.boardDialog.close());
els.boardDialog.addEventListener("click", (event) => {
  if (event.target === els.boardDialog) els.boardDialog.close();
});
if (location.hash === "#leaderboard") openBoardDialog();
document.getElementById("home-btn").addEventListener("click", () => {
  state.plateRequest += 1;
  state.busy = false;
  showIntro();
});
document.getElementById("chomp-btn").addEventListener("click", confirmBite);
document.getElementById("next-btn").addEventListener("click", () => goNext({ passed: false }));
els.passBtn.addEventListener("click", () => goNext({ passed: true }));
els.biteLayer.addEventListener("click", onBiteTap);
els.scoreForm.addEventListener("submit", saveScore);
els.nameForm.addEventListener("submit", saveDialogName);
els.nameDialog.addEventListener("cancel", (event) => event.preventDefault());
els.nameDialog.addEventListener("close", keepNameDialogOpen);

window.nextbiteChoices = readChoices();
showIntro();
