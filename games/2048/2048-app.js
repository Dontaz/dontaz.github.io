const STORAGE_KEY = "game2048.state.v2";
const LANG_KEY = "game2048.lang";
const MOVE_MS = 110;

const I18N = {
  en: {
    htmlLang: "en",
    score: "Score",
    best: "Best",
    hint: "Join the tiles to reach <strong>2048</strong>!",
    keys: "Arrows / WASD / swipe",
    undo: "Undo",
    newGame: "New game",
    keepGoing: "Keep going",
    tryAgain: "Try again",
    exportBest: "Export score",
    importBest: "Import score",
    privacy: "Runs entirely in your browser — nothing is sent to a server. Your best score and current game stay on your device.",
    credits: "Original game <strong>2048</strong> by <a href=\"https://github.com/gabrielecirulli/2048\" target=\"_blank\" rel=\"noopener noreferrer\">Gabriele Cirulli</a> · <a href=\"2048-license.txt\" target=\"_blank\" rel=\"noopener noreferrer\">MIT license</a>",
    themeLine: "Theme <a href=\"https://github.com/catppuccin/catppuccin\" target=\"_blank\" rel=\"noopener noreferrer\">Catppuccin Mocha</a> (MIT) · <a href=\"https://dontaz.com\" target=\"_blank\" rel=\"noopener noreferrer\">dontaz.com</a>",
    win: "You reached 2048!",
    lose: "Game over",
    langButton: "Русский",
    focusOn: "Focus mode",
    focusOff: "Exit focus mode",
    boardLabel: "2048 board. Use arrow keys or WASD.",
    tileLabel: (v, r, c) => `${v}, row ${r}, column ${c}`,
    exported: "Score export downloaded",
    imported: "Score imported",
    importFailed: "That file is not a valid score export",
    nothingToUndo: "No moves to undo"
  },
  ru: {
    htmlLang: "ru",
    score: "Счёт",
    best: "Рекорд",
    hint: "Соединяйте плитки, чтобы получить <strong>2048</strong>!",
    keys: "Стрелки / WASD / свайп",
    undo: "Отменить",
    newGame: "Новая игра",
    keepGoing: "Продолжить",
    tryAgain: "Заново",
    exportBest: "Экспорт рекорда",
    importBest: "Импорт рекорда",
    privacy: "Игра работает целиком в вашем браузере — на сервер ничего не отправляется. Рекорд и текущая партия хранятся на вашем устройстве.",
    credits: "Оригинальная игра <strong>2048</strong> — <a href=\"https://github.com/gabrielecirulli/2048\" target=\"_blank\" rel=\"noopener noreferrer\">Gabriele Cirulli</a> · <a href=\"2048-license.txt\" target=\"_blank\" rel=\"noopener noreferrer\">лицензия MIT</a>",
    themeLine: "Тема <a href=\"https://github.com/catppuccin/catppuccin\" target=\"_blank\" rel=\"noopener noreferrer\">Catppuccin Mocha</a> (MIT) · <a href=\"https://dontaz.com\" target=\"_blank\" rel=\"noopener noreferrer\">dontaz.com</a>",
    win: "Вы набрали 2048!",
    lose: "Игра окончена",
    langButton: "English",
    focusOn: "Режим фокуса",
    focusOff: "Выйти из режима фокуса",
    boardLabel: "Игровое поле 2048. Управление стрелками или WASD.",
    tileLabel: (v, r, c) => `${v}, ряд ${r}, столбец ${c}`,
    exported: "Файл с рекордом сохранён",
    imported: "Рекорд импортирован",
    importFailed: "Это не файл с рекордом",
    nothingToUndo: "Нечего отменять"
  }
};

const $ = (id) => document.getElementById(id);

const game = new Game({ size: 4 });

const elBoard = $("board");
const elGrid = $("grid");
const elTiles = $("tiles");
const elScore = $("score");
const elBest = $("best");
const elOverlay = $("overlay");
const elOverlayTitle = $("overlay-title");
const elKeep = $("keep-btn");
const elUndo = $("undo-btn");
const elLang = $("lang-btn");
const elFocus = $("focus-btn");
const elFocusExit = $("focus-exit");
const elToast = $("toast");
const elImportFile = $("import-file");

let best = 0;
let keepPlaying = false;
let lang = "en";
let overlayKind = null;
let nodes = new Map();
let toastTimer = null;

const t = (key) => I18N[lang][key];

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      best,
      keepPlaying,
      state: game.over ? null : game.snapshot()
    }));
  } catch (e) {}
}

function loadLang() {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "ru" || stored === "en") return stored;
  } catch (e) {}
  return "en";
}

function saveLang(value) {
  try {
    localStorage.setItem(LANG_KEY, value);
  } catch (e) {}
}

function toast(text) {
  elToast.textContent = text;
  elToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elToast.classList.remove("show"), 2200);
}

function applyLang(value) {
  lang = value;
  const dict = I18N[lang];
  document.documentElement.lang = dict.htmlLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = dict[el.dataset.i18nHtml];
  });

  elLang.textContent = dict.langButton;
  elLang.setAttribute("aria-label", dict.langButton);
  elBoard.setAttribute("aria-label", dict.boardLabel);
  elFocus.setAttribute("aria-label", dict.focusOn);
  elFocusExit.setAttribute("aria-label", dict.focusOff);

  if (overlayKind) elOverlayTitle.textContent = dict[overlayKind];
  renderTilesLabels();
  saveLang(lang);
}

function renderTilesLabels() {
  nodes.forEach((el, id) => {
    const tile = game.tiles.find((x) => x.id === id);
    if (tile) el.setAttribute("aria-label", t("tileLabel")(tile.value, tile.r + 1, tile.c + 1));
  });
}

function buildGrid() {
  for (let i = 0; i < 16; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    elGrid.appendChild(cell);
  }
}

function valueClass(value) {
  return value <= 2048 ? "v" + value : "vbig";
}

function place(el, r, c) {
  el.style.setProperty("--r", r);
  el.style.setProperty("--c", c);
}

function makeTile(tile) {
  const el = document.createElement("div");
  const inner = document.createElement("div");
  el.className = "tile";
  inner.className = "tile-inner";
  el.appendChild(inner);
  place(el, tile.r, tile.c);
  elTiles.appendChild(el);
  return el;
}

function setValue(el, tile) {
  el.className = "tile " + valueClass(tile.value);
  el.firstChild.textContent = tile.value;
}

function render(removed = [], animate = false) {
  const alive = new Set();

  for (const tile of game.tiles) {
    alive.add(tile.id);
    let el = nodes.get(tile.id);
    const fresh = !el;
    if (fresh) {
      el = makeTile(tile);
      nodes.set(tile.id, el);
    }
    setValue(el, tile);
    if (animate && tile.isNew) el.classList.add("new");
    if (animate && tile.merged) el.classList.add("merged");
    place(el, tile.r, tile.c);
    el.setAttribute("aria-label", t("tileLabel")(tile.value, tile.r + 1, tile.c + 1));
  }

  for (const gone of removed) {
    const el = nodes.get(gone.id);
    if (!el) continue;
    nodes.delete(gone.id);
    el.classList.add("gone");
    place(el, gone.r, gone.c);
    setTimeout(() => el.remove(), MOVE_MS + 20);
  }

  for (const [id, el] of Array.from(nodes)) {
    if (!alive.has(id)) {
      el.remove();
      nodes.delete(id);
    }
  }

  elScore.textContent = game.score;
  if (game.score > best) best = game.score;
  elBest.textContent = best;
  elUndo.disabled = !game.previous;
}

function showOverlay(kind) {
  overlayKind = kind;
  elOverlay.className = "overlay " + kind;
  elOverlayTitle.textContent = t(kind);
  elKeep.hidden = kind !== "win";
}

function hideOverlay() {
  overlayKind = null;
  elOverlay.className = "overlay hidden";
}

function doMove(dir) {
  if (!elOverlay.classList.contains("hidden")) return;
  const result = game.move(dir);
  if (!result) return;
  render(result.removed, true);
  if (result.over) showOverlay("lose");
  else if (result.won && !keepPlaying) showOverlay("win");
  save();
}

function newGame() {
  game.reset();
  keepPlaying = false;
  hideOverlay();
  render([], true);
  save();
  elBoard.focus({ preventScroll: true });
}

function undo() {
  if (!game.undo()) {
    toast(t("nothingToUndo"));
    return;
  }
  hideOverlay();
  render([], false);
  save();
}

function toggleFocus() {
  const on = document.body.classList.toggle("focus-mode");
  elFocus.setAttribute("aria-label", on ? t("focusOff") : t("focusOn"));
  if (on) elBoard.focus({ preventScroll: true });
}

function exitFocus() {
  document.body.classList.remove("focus-mode");
  elFocus.setAttribute("aria-label", t("focusOn"));
}

function exportBest() {
  const payload = {
    app: "2048",
    kind: "best-score",
    version: 1,
    best,
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "2048-best-score.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(t("exported"));
}

function importBestFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    let value = null;
    try {
      const data = JSON.parse(String(reader.result));
      if (data && typeof data === "object" && Number.isInteger(data.best) && data.best >= 0 && data.best <= 1e9) {
        value = data.best;
      }
    } catch (e) {
      value = null;
    }
    if (value === null) {
      toast(t("importFailed"));
      return;
    }
    if (value > best) best = value;
    elBest.textContent = best;
    save();
    toast(t("imported"));
  };
  reader.onerror = () => toast(t("importFailed"));
  reader.readAsText(file);
}

const KEYS = {
  ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3,
  w: 0, d: 1, s: 2, a: 3,
  W: 0, D: 1, S: 2, A: 3
};

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = e.target && e.target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  const name = KEYS[e.key];
  if (name !== undefined) {
    e.preventDefault();
    doMove(name);
  } else if (e.key === "u" || e.key === "U" || e.key === "z" || e.key === "Z") {
    e.preventDefault();
    undo();
  } else if (e.key === "r" || e.key === "R") {
    e.preventDefault();
    newGame();
  } else if (e.key === "f" || e.key === "F") {
    e.preventDefault();
    toggleFocus();
  } else if (e.key === "Escape" && document.body.classList.contains("focus-mode")) {
    exitFocus();
  }
});

let touch = null;
elBoard.addEventListener("touchstart", (e) => {
  if (e.touches.length !== 1) {
    touch = null;
    return;
  }
  touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });

elBoard.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });

elBoard.addEventListener("touchend", (e) => {
  if (!touch) return;
  const p = e.changedTouches[0];
  const dx = p.clientX - touch.x;
  const dy = p.clientY - touch.y;
  touch = null;
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (Math.max(ax, ay) < 24) return;
  if (ax > ay) doMove(dx > 0 ? 1 : 3);
  else doMove(dy > 0 ? 2 : 0);
}, { passive: true });

let drag = null;
elBoard.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") return;
  drag = { x: e.clientX, y: e.clientY };
});

window.addEventListener("pointerup", (e) => {
  if (!drag || e.pointerType === "touch") {
    drag = null;
    return;
  }
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  drag = null;
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (Math.max(ax, ay) < 30) return;
  if (ax > ay) doMove(dx > 0 ? 1 : 3);
  else doMove(dy > 0 ? 2 : 0);
});

$("new-btn").addEventListener("click", newGame);
$("retry-btn").addEventListener("click", newGame);
$("export-btn").addEventListener("click", exportBest);
$("import-btn").addEventListener("click", () => elImportFile.click());
elUndo.addEventListener("click", undo);
elFocus.addEventListener("click", toggleFocus);
elFocusExit.addEventListener("click", exitFocus);
elLang.addEventListener("click", () => applyLang(lang === "en" ? "ru" : "en"));

elImportFile.addEventListener("change", () => {
  const file = elImportFile.files && elImportFile.files[0];
  if (file) importBestFile(file);
  elImportFile.value = "";
});

elKeep.addEventListener("click", () => {
  keepPlaying = true;
  hideOverlay();
  save();
  elBoard.focus({ preventScroll: true });
});

window.addEventListener("storage", (e) => {
  if (e.key !== STORAGE_KEY || !e.newValue) return;
  try {
    const data = JSON.parse(e.newValue);
    if (data && typeof data.best === "number" && data.best > best) {
      best = Math.floor(data.best);
      elBest.textContent = best;
    }
  } catch (err) {}
});

buildGrid();

const saved = load();
if (saved) {
  if (typeof saved.best === "number" && isFinite(saved.best) && saved.best > 0) best = Math.floor(saved.best);
  keepPlaying = !!saved.keepPlaying;
  if (saved.state) game.restore(saved.state);
}

applyLang(loadLang());
render([], false);
if (game.over) showOverlay("lose");
else if (game.won && !keepPlaying) showOverlay("win");
save();
