import { Chess } from "./chessjs-0.13.4.js";

const WORKER_URL = "stockfish-nnue-16-single.js";
const STORAGE_KEY = "chess.state.v2";
const LANG_KEY = "chess.lang.v2";
const THEME_KEY = "chess.theme.v2";

const FILES = "abcdefgh";
const TEXT_VS = "\uFE0E";

const GLYPHS = {
  p: "\u265F" + TEXT_VS,
  n: "\u265E" + TEXT_VS,
  b: "\u265D" + TEXT_VS,
  r: "\u265C" + TEXT_VS,
  q: "\u265B" + TEXT_VS,
  k: "\u265A" + TEXT_VS
};

const LEVELS = {
  novices: { skill: 0, movetime: 80, depth: 4 },
  beginner: { skill: 3, movetime: 150, depth: 6 },
  casual: { skill: 7, movetime: 300, depth: 8 },
  club: { skill: 11, movetime: 600, depth: 10 },
  strong: { skill: 15, movetime: 1200, depth: 14 },
  expert: { skill: 18, movetime: 2200, depth: 18 },
  max: { skill: 20, movetime: 4000, depth: 24 }
};

const HINT_LIMIT = { skill: 20, movetime: 800, depth: 14 };

const LEVEL_KEYS = ["novices", "beginner", "casual", "club", "strong", "expert", "max"];

const THEME_COLORS = { mocha: "#1e1e2e", latte: "#eff1f5" };

const I18N = {
  en: {
    title: "Chess",
    playAs: "Play as",
    white: "White",
    black: "Black",
    random: "Random",
    level: "Level",
    showHints: "Show legal moves",
    undo: "Undo",
    hint: "Hint",
    newGame: "New game",
    viewBoard: "View board",
    moves: "Moves",
    copyPgn: "Copy PGN",
    promoteTo: "Promote to",
    pgnCopied: "PGN copied",
    copyFailed: "Could not copy the PGN",
    sideNextGame: "The new colour applies from the next game",
    engineThinking: "Stockfish is thinking…",
    engineReady: "Engine ready",
    engineLoading: "Loading the engine…",
    engineFailed: "The engine could not be loaded",
    yourTurn: "Your move",
    engineTurn: "Stockfish is thinking",
    check: "Check!",
    checkmateWin: "Checkmate — you win!",
    checkmateLose: "Checkmate — Stockfish wins",
    stalemate: "Stalemate",
    draw: "Draw",
    drawFifty: "Fifty-move rule",
    drawRepetition: "Threefold repetition",
    drawMaterial: "Insufficient material",
    hintAt: "Suggested move",
    boardLabel: "Chess board",
    depth: "depth",
    evalLabel: "eval for White",
    levelNames: {
      novices: "1 — Novice",
      beginner: "2 — Beginner",
      casual: "3 — Casual",
      club: "4 — Club",
      strong: "5 — Strong",
      expert: "6 — Expert",
      max: "7 — Maximum"
    },
    privacy: "Everything runs in your browser. The engine is downloaded once and then plays on your device — nothing about your games is sent to a server.",
    credits: "Engine <strong>Stockfish</strong> by T. Romstad, M. Costalba, J. Kiiski, G. Linscott and contributors · WebAssembly build by <a href=\"https://github.com/nmrugg/stockfish.js\" target=\"_blank\" rel=\"noopener noreferrer\">nmrugg / Chess.com</a> · <a href=\"licenses.txt\" target=\"_blank\" rel=\"noopener noreferrer\">GPLv3</a>",
    credits2: "Move generation by <a href=\"https://github.com/jhlywa/chess.js\" target=\"_blank\" rel=\"noopener noreferrer\">chess.js</a> (Jeff Hlywa, BSD-2-Clause)",
    themeLine: "Theme <a href=\"https://github.com/catppuccin/catppuccin\" target=\"_blank\" rel=\"noopener noreferrer\">Catppuccin</a> (MIT) · <a href=\"https://dontaz.com\" target=\"_blank\" rel=\"noopener noreferrer\">dontaz.com</a>",
    langButton: "Русский"
  },
  ru: {
    title: "Шахматы",
    playAs: "Играю за",
    white: "Белые",
    black: "Чёрные",
    random: "Случайно",
    level: "Уровень",
    showHints: "Показывать допустимые ходы",
    undo: "Отменить",
    hint: "Подсказка",
    newGame: "Новая игра",
    viewBoard: "Посмотреть доску",
    moves: "Ходы",
    copyPgn: "Скопировать PGN",
    promoteTo: "Превращение",
    pgnCopied: "PGN скопирован",
    copyFailed: "Не удалось скопировать PGN",
    sideNextGame: "Новый цвет применится со следующей партии",
    engineThinking: "Stockfish думает…",
    engineReady: "Движок готов",
    engineLoading: "Загрузка движка…",
    engineFailed: "Не удалось загрузить движок",
    yourTurn: "Ваш ход",
    engineTurn: "Stockfish думает",
    check: "Шах!",
    checkmateWin: "Мат — вы победили!",
    checkmateLose: "Мат — победил Stockfish",
    stalemate: "Пат",
    draw: "Ничья",
    drawFifty: "Правило 50 ходов",
    drawRepetition: "Троекратное повторение",
    drawMaterial: "Недостаточно материала",
    hintAt: "Предложенный ход",
    boardLabel: "Шахматная доска",
    depth: "глубина",
    evalLabel: "оценка для белых",
    levelNames: {
      novices: "1 — Новичок",
      beginner: "2 — Начальный",
      casual: "3 — Любитель",
      club: "4 — Клубный",
      strong: "5 — Сильный",
      expert: "6 — Эксперт",
      max: "7 — Максимум"
    },
    privacy: "Всё работает в вашем браузере. Движок скачивается один раз и дальше считает на вашем устройстве — ничего о ваших партиях не отправляется на сервер.",
    credits: "Движок <strong>Stockfish</strong> — T. Romstad, M. Costalba, J. Kiiski, G. Linscott и участники · сборка WebAssembly — <a href=\"https://github.com/nmrugg/stockfish.js\" target=\"_blank\" rel=\"noopener noreferrer\">nmrugg / Chess.com</a> · <a href=\"licenses.txt\" target=\"_blank\" rel=\"noopener noreferrer\">GPLv3</a>",
    credits2: "Генерация ходов — <a href=\"https://github.com/jhlywa/chess.js\" target=\"_blank\" rel=\"noopener noreferrer\">chess.js</a> (Jeff Hlywa, BSD-2-Clause)",
    themeLine: "Тема <a href=\"https://github.com/catppuccin/catppuccin\" target=\"_blank\" rel=\"noopener noreferrer\">Catppuccin</a> (MIT) · <a href=\"https://dontaz.com\" target=\"_blank\" rel=\"noopener noreferrer\">dontaz.com</a>",
    langButton: "English"
  }
};

const $ = (id) => document.getElementById(id);

const elBoard = $("board");
const elStatus = $("status-line");
const elStatusSub = $("status-sub");
const elLevel = $("level-select");
const elSide = $("side-select");
const elHints = $("hints-toggle");
const elUndo = $("undo-btn");
const elHint = $("hint-btn");
const elMoves = $("moves-list");
const elCopy = $("copy-btn");
const elPromo = $("promo");
const elPromoOptions = $("promo-options");
const elResult = $("result");
const elResultTitle = $("result-title");
const elResultSub = $("result-sub");
const elLang = $("lang-btn");
const elTheme = $("theme-btn");
const elToast = $("toast");
const elEngineCard = $("engine-card");
const elThemeColor = $("theme-color");

const game = new Chess();

let lang = "en";
let theme = "mocha";
let humanColor = "w";
let level = "casual";
let selected = null;
let targets = [];
let lastMove = null;
let hintMove = null;
let pendingPromotion = null;
let thinking = false;
let overInfo = null;
let depth = 0;
let evalCp = null;
let worker = null;
let workerReady = false;
let engineFailed = false;
let pendingResolve = null;
let searching = false;
let stale = 0;
let searchTurn = "w";
let epoch = 0;
let toastTimer = null;

const t = (key) => I18N[lang][key];

function sqName(r, c) {
  return FILES[c] + (8 - r);
}

function viewRows() {
  return humanColor === "w" ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
}

function viewCols() {
  return humanColor === "w" ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
}

function toast(text) {
  elToast.textContent = text;
  elToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elToast.classList.remove("show"), 2200);
}

function readSetting(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
}

function writeSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

function saveGame() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      pgn: game.pgn(),
      humanColor,
      level
    }));
  } catch (e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function pieceEl(type, color) {
  const span = document.createElement("span");
  span.className = "piece" + (color === "w" ? "" : " black");
  span.textContent = GLYPHS[type];
  span.setAttribute("aria-hidden", "true");
  return span;
}

function kingSquare(color) {
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p && p.type === "k" && p.color === color) return sqName(r, c);
    }
  }
  return null;
}

function renderBoard() {
  const board = game.board();
  const rows = viewRows();
  const cols = viewCols();
  const checkedKing = game.in_check() ? kingSquare(game.turn()) : null;
  const humanCanAct = !thinking && !overInfo && game.turn() === humanColor;
  const frag = document.createDocumentFragment();

  for (const r of rows) {
    for (const c of cols) {
      const name = sqName(r, c);
      const piece = board[r][c];
      const cell = document.createElement("div");
      cell.className = "sq " + ((r + c) % 2 === 1 ? "dark" : "light");
      cell.dataset.square = name;
      cell.setAttribute("role", "gridcell");

      if (lastMove && (lastMove.from === name || lastMove.to === name)) cell.classList.add("last");
      if (hintMove && (hintMove.from === name || hintMove.to === name)) cell.classList.add("hint");
      if (selected === name) cell.classList.add("selected");
      if (checkedKing === name) cell.classList.add("check");

      if (piece) cell.appendChild(pieceEl(piece.type, piece.color));

      if (selected && targets.indexOf(name) !== -1) {
        cell.classList.add("target");
        if (elHints.checked) {
          const marker = document.createElement("span");
          marker.className = piece ? "ring" : "dot";
          cell.appendChild(marker);
        }
      }

      if (c === cols[0]) {
        const rank = document.createElement("span");
        rank.className = "coord rank";
        rank.textContent = 8 - r;
        cell.appendChild(rank);
      }
      if (r === rows[7]) {
        const file = document.createElement("span");
        file.className = "coord file";
        file.textContent = FILES[c];
        cell.appendChild(file);
      }

      if (piece) {
        cell.setAttribute("aria-label", name + ", " + (piece.color === "w" ? t("white") : t("black")));
      } else {
        cell.setAttribute("aria-label", name);
      }

      if (piece && humanCanAct && piece.color === humanColor) cell.classList.add("movable");
      frag.appendChild(cell);
    }
  }

  elBoard.replaceChildren(frag);
}

function legalTargets(square) {
  return game.moves({ square, verbose: true }).map((m) => m.to);
}

function clearSelection() {
  selected = null;
  targets = [];
  renderBoard();
}

function selectSquare(square) {
  const list = legalTargets(square);
  if (!list.length) {
    clearSelection();
    return;
  }
  selected = square;
  targets = list;
  hintMove = null;
  renderBoard();
}

function needsPromotion(from, to) {
  const piece = game.get(from);
  if (!piece || piece.type !== "p") return false;
  return piece.color === "w" ? to[1] === "8" : to[1] === "1";
}

function onSquareClick(name) {
  if (thinking || overInfo || game.turn() !== humanColor) return;

  if (selected && selected !== name && targets.indexOf(name) !== -1) {
    playMove(selected, name);
    return;
  }

  const piece = game.get(name);
  if (piece && piece.color === humanColor) {
    if (selected === name) clearSelection();
    else selectSquare(name);
    return;
  }

  clearSelection();
}

function playMove(from, to) {
  if (needsPromotion(from, to)) {
    pendingPromotion = { from, to };
    openPromotion();
    return;
  }
  commit({ from, to });
}

function commit(move) {
  const made = game.move(move);
  if (!made) return;
  lastMove = { from: move.from, to: move.to };
  hintMove = null;
  selected = null;
  targets = [];
  renderBoard();
  renderMoves();
  updateStatus();
  saveGame();
  if (finishIfOver()) return;
  if (game.turn() !== humanColor) engineMove();
}

function openPromotion() {
  elPromoOptions.replaceChildren();
  for (const type of ["q", "r", "b", "n"]) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "promo-btn";
    btn.appendChild(pieceEl(type, humanColor));
    btn.setAttribute("aria-label", type);
    btn.addEventListener("click", () => {
      elPromo.classList.add("hidden");
      const move = { from: pendingPromotion.from, to: pendingPromotion.to, promotion: type };
      pendingPromotion = null;
      commit(move);
    });
    elPromoOptions.appendChild(btn);
  }
  elPromo.classList.remove("hidden");
}

function cancelPromotion() {
  pendingPromotion = null;
  elPromo.classList.add("hidden");
}

function renderMoves() {
  const hist = game.history();
  const items = [];
  for (let i = 0; i < hist.length; i += 2) {
    const li = document.createElement("li");
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = i / 2 + 1 + ".";
    const w = document.createElement("span");
    w.className = "san";
    w.textContent = hist[i];
    const b = document.createElement("span");
    b.className = "san";
    b.textContent = hist[i + 1] || "";
    li.append(num, w, b);
    items.push(li);
  }
  elMoves.replaceChildren(...items);
  elMoves.scrollTop = elMoves.scrollHeight;
}

function formatEval(cp) {
  if (cp === null) return "—";
  if (Math.abs(cp) > 9000) {
    const n = Math.round((10000 - Math.abs(cp)) / 10);
    return (cp > 0 ? "+#" : "-#") + n;
  }
  return (cp > 0 ? "+" : "") + (cp / 100).toFixed(2);
}

function updateStatus() {
  elUndo.disabled = thinking || game.history().length < 1;
  elHint.disabled = thinking || engineFailed || !!overInfo || game.turn() !== humanColor;

  if (overInfo) {
    elStatus.textContent = t(overInfo.key);
    elStatusSub.textContent = overInfo.sub ? t(overInfo.sub) : "";
    return;
  }

  if (game.turn() === humanColor) {
    elStatus.textContent = game.in_check() ? t("check") : t("yourTurn");
  } else if (engineFailed) {
    elStatus.textContent = t("engineFailed");
  } else {
    elStatus.textContent = t("engineTurn");
  }

  if (thinking) {
    elStatusSub.textContent = `${t("engineThinking")} · ${t("depth")} ${depth}`;
  } else if (evalCp !== null) {
    elStatusSub.textContent = `${t("evalLabel")} ${formatEval(evalCp)} · ${t("depth")} ${depth}`;
  } else {
    elStatusSub.textContent = "";
  }
}

function finishIfOver() {
  if (!game.game_over()) {
    overInfo = null;
    return false;
  }
  let key = "draw";
  let sub = null;
  if (game.in_checkmate()) {
    key = game.turn() === humanColor ? "checkmateLose" : "checkmateWin";
  } else if (game.in_stalemate()) {
    key = "stalemate";
  } else if (game.in_threefold_repetition()) {
    sub = "drawRepetition";
  } else if (game.insufficient_material()) {
    sub = "drawMaterial";
  } else if (game.in_draw()) {
    sub = "drawFifty";
  }
  overInfo = { key, sub };
  elResultTitle.textContent = t(key);
  elResultSub.textContent = sub ? t(sub) : "";
  elResult.classList.remove("hidden");
  updateStatus();
  renderBoard();
  return true;
}

function send(cmd) {
  if (worker) worker.postMessage(cmd);
}

function cancelSearch() {
  if (pendingResolve) {
    const resolve = pendingResolve;
    pendingResolve = null;
    resolve(null);
  }
  if (searching) {
    searching = false;
    stale += 1;
    send("stop");
  }
}

function markEngineFailed() {
  engineFailed = true;
  workerReady = false;
  elEngineCard.textContent = t("engineFailed");
  if (pendingResolve) {
    const resolve = pendingResolve;
    pendingResolve = null;
    searching = false;
    resolve(null);
  }
  thinking = false;
  updateStatus();
  renderBoard();
}

function waitReady() {
  return new Promise((resolve) => {
    if (workerReady) {
      resolve(true);
      return;
    }
    if (engineFailed) {
      resolve(false);
      return;
    }
    let waited = 0;
    const timer = setInterval(() => {
      waited += 50;
      if (workerReady) {
        clearInterval(timer);
        resolve(true);
      } else if (engineFailed || waited > 20000) {
        clearInterval(timer);
        if (!engineFailed) markEngineFailed();
        resolve(false);
      }
    }, 50);
  });
}

async function askEngine(limit, token) {
  const ready = await waitReady();
  if (!ready || !worker || token !== epoch) return null;
  return new Promise((resolve) => {
    pendingResolve = resolve;
    searching = true;
    depth = 0;
    searchTurn = game.turn();
    send("setoption name Skill Level value " + limit.skill);
    send("position fen " + game.fen());
    const parts = ["go"];
    if (limit.movetime) parts.push("movetime " + limit.movetime);
    if (limit.depth) parts.push("depth " + limit.depth);
    send(parts.join(" "));
  });
}

function parseInfo(line) {
  const d = line.match(/\bdepth (\d+)/);
  if (d) depth = Number(d[1]);
  const s = line.match(/\bscore (cp|mate) (-?\d+)/);
  if (!s) return;
  let raw;
  if (s[1] === "cp") {
    raw = Number(s[2]);
  } else {
    const m = Number(s[2]);
    raw = m > 0 ? 10000 - m * 10 : -10000 - m * 10;
  }
  evalCp = searchTurn === "w" ? raw : -raw;
}

function onEngineMessage(data) {
  if (data === "readyok") {
    workerReady = true;
    elEngineCard.textContent = t("engineReady");
    return;
  }
  if (typeof data !== "string") return;

  if (data.startsWith("info ")) {
    if (stale > 0) return;
    parseInfo(data);
    if (thinking) {
      elStatusSub.textContent = `${t("engineThinking")} · ${t("depth")} ${depth}`;
    }
    return;
  }

  if (data.startsWith("bestmove")) {
    if (stale > 0) {
      stale -= 1;
      return;
    }
    searching = false;
    const parts = data.split(" ");
    const best = parts[1] && parts[1] !== "(none)" ? parts[1] : null;
    const resolve = pendingResolve;
    pendingResolve = null;
    if (resolve) resolve(best);
  }
}

function initWorker() {
  elEngineCard.textContent = t("engineLoading");
  try {
    worker = new Worker(WORKER_URL);
  } catch (e) {
    markEngineFailed();
    return;
  }
  worker.onmessage = (e) => onEngineMessage(e.data);
  worker.onerror = () => markEngineFailed();
  send("uci");
  send("setoption name Use NNUE value false");
  send("setoption name Hash value 16");
  send("setoption name Threads value 1");
  send("isready");
  setTimeout(() => {
    if (!workerReady && !engineFailed) send("isready");
  }, 1500);
}

async function engineMove() {
  if (overInfo || engineFailed) {
    updateStatus();
    return;
  }
  const token = epoch;
  thinking = true;
  hintMove = null;
  selected = null;
  targets = [];
  renderBoard();
  updateStatus();

  const best = await askEngine(LEVELS[level], token);
  if (token !== epoch) return;
  thinking = false;

  if (!best) {
    updateStatus();
    renderBoard();
    return;
  }

  const move = { from: best.slice(0, 2), to: best.slice(2, 4) };
  if (best.length > 4) move.promotion = best[4];
  const made = game.move(move);

  if (!made) {
    updateStatus();
    renderBoard();
    return;
  }

  lastMove = { from: move.from, to: move.to };
  renderBoard();
  renderMoves();
  updateStatus();
  saveGame();
  finishIfOver();
}

async function requestHint() {
  if (overInfo || thinking || engineFailed || game.turn() !== humanColor) return;
  const token = epoch;
  thinking = true;
  updateStatus();
  renderBoard();
  const best = await askEngine(HINT_LIMIT, token);
  if (token !== epoch) return;
  thinking = false;
  if (best) {
    hintMove = { from: best.slice(0, 2), to: best.slice(2, 4) };
    toast(`${t("hintAt")}: ${hintMove.from} → ${hintMove.to}`);
  }
  renderBoard();
  updateStatus();
}

function undoMove() {
  if (thinking || !game.history().length) return;
  epoch += 1;
  cancelSearch();
  cancelPromotion();
  game.undo();
  if (game.turn() !== humanColor && game.history().length) game.undo();
  overInfo = null;
  elResult.classList.add("hidden");
  selected = null;
  targets = [];
  hintMove = null;
  const hist = game.history({ verbose: true });
  lastMove = hist.length ? { from: hist[hist.length - 1].from, to: hist[hist.length - 1].to } : null;
  renderBoard();
  renderMoves();
  updateStatus();
  saveGame();
  if (game.turn() !== humanColor) engineMove();
}

function newGame() {
  epoch += 1;
  cancelSearch();
  cancelPromotion();
  thinking = false;

  const side = elSide.value;
  humanColor = side === "random" ? (Math.random() < 0.5 ? "w" : "b") : side;
  level = elLevel.value;

  game.reset();
  overInfo = null;
  elResult.classList.add("hidden");
  selected = null;
  targets = [];
  lastMove = null;
  hintMove = null;
  evalCp = null;
  depth = 0;

  renderBoard();
  renderMoves();
  updateStatus();
  saveGame();

  if (game.turn() !== humanColor) engineMove();
}

function setTheme(value) {
  theme = value;
  document.body.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === "mocha" ? "dark" : "light";
  elThemeColor.setAttribute("content", THEME_COLORS[theme]);
  elTheme.textContent = theme === "mocha" ? "Latte" : "Mocha";
  writeSetting(THEME_KEY, theme);
}

function buildLevels() {
  const current = LEVEL_KEYS.indexOf(level) === -1 ? "casual" : level;
  elLevel.replaceChildren();
  for (const key of LEVEL_KEYS) {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = t("levelNames")[key];
    elLevel.appendChild(opt);
  }
  elLevel.value = current;
}

function applyLang(value) {
  lang = value;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  elBoard.setAttribute("aria-label", t("boardLabel"));
  elLang.textContent = t("langButton");
  elTheme.textContent = theme === "mocha" ? "Latte" : "Mocha";

  buildLevels();

  if (engineFailed) elEngineCard.textContent = t("engineFailed");
  else elEngineCard.textContent = workerReady ? t("engineReady") : t("engineLoading");

  if (overInfo) {
    elResultTitle.textContent = t(overInfo.key);
    elResultSub.textContent = overInfo.sub ? t(overInfo.sub) : "";
  }

  renderBoard();
  renderMoves();
  updateStatus();
  writeSetting(LANG_KEY, lang);
}

elBoard.addEventListener("click", (e) => {
  const cell = e.target.closest(".sq");
  if (cell) onSquareClick(cell.dataset.square);
});

elBoard.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  clearSelection();
});

elPromo.addEventListener("click", (e) => {
  if (e.target === elPromo) cancelPromotion();
});

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === "Escape") {
    cancelPromotion();
    clearSelection();
    return;
  }

  const tag = e.target && e.target.tagName;
  if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;

  if (e.key === "u" || e.key === "U") {
    e.preventDefault();
    undoMove();
  } else if (e.key === "n" || e.key === "N") {
    e.preventDefault();
    newGame();
  } else if (e.key === "h" || e.key === "H") {
    e.preventDefault();
    requestHint();
  }
});

elLevel.addEventListener("change", () => {
  level = elLevel.value;
  saveGame();
});

elHints.addEventListener("change", () => renderBoard());

elSide.addEventListener("change", () => {
  if (game.history().length === 0) newGame();
  else toast(t("sideNextGame"));
});

$("new-btn").addEventListener("click", newGame);
$("result-new").addEventListener("click", newGame);
$("result-close").addEventListener("click", () => elResult.classList.add("hidden"));
elUndo.addEventListener("click", undoMove);
elHint.addEventListener("click", requestHint);

elCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(game.pgn());
    toast(t("pgnCopied"));
  } catch (e) {
    toast(t("copyFailed"));
  }
});

elLang.addEventListener("click", () => applyLang(lang === "en" ? "ru" : "en"));
elTheme.addEventListener("click", () => setTheme(theme === "mocha" ? "latte" : "mocha"));

theme = readSetting(THEME_KEY, "mocha") === "latte" ? "latte" : "mocha";
lang = readSetting(LANG_KEY, "en") === "ru" ? "ru" : "en";

const saved = loadGame();
if (saved) {
  humanColor = saved.humanColor === "b" ? "b" : "w";
  level = LEVEL_KEYS.indexOf(saved.level) === -1 ? "casual" : saved.level;
  if (saved.pgn) {
    let loaded = false;
    try {
      loaded = game.load_pgn(saved.pgn);
    } catch (e) {
      loaded = false;
    }
    if (loaded) {
      const hist = game.history({ verbose: true });
      if (hist.length) lastMove = { from: hist[hist.length - 1].from, to: hist[hist.length - 1].to };
    } else {
      game.reset();
    }
  }
}

elSide.value = humanColor;
setTheme(theme);
applyLang(lang);
initWorker();
if (!finishIfOver() && game.turn() !== humanColor) engineMove();
