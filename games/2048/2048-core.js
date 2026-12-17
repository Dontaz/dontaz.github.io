class Game {
  constructor(options = {}) {
    this.size = options.size || 4;
    this.rng = options.rng || Math.random;
    this.reset();
  }

  reset() {
    this.tiles = [];
    this.nextId = 1;
    this.score = 0;
    this.won = false;
    this.over = false;
    this.previous = null;
    this.addRandomTile();
    this.addRandomTile();
  }

  _matrix() {
    const n = this.size;
    const m = [];
    for (let r = 0; r < n; r++) m.push(new Array(n).fill(null));
    for (const t of this.tiles) m[t.r][t.c] = t;
    return m;
  }

  addRandomTile() {
    const m = this._matrix();
    const empty = [];
    for (let r = 0; r < this.size; r++)
      for (let c = 0; c < this.size; c++)
        if (!m[r][c]) empty.push([r, c]);
    if (!empty.length) return null;
    const pos = empty[Math.floor(this.rng() * empty.length)];
    const tile = {
      id: this.nextId++,
      value: this.rng() < 0.9 ? 2 : 4,
      r: pos[0],
      c: pos[1],
      merged: false,
      isNew: true
    };
    this.tiles.push(tile);
    return tile;
  }

  canMove() {
    const n = this.size;
    if (this.tiles.length < n * n) return true;
    const m = this._matrix();
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const v = m[r][c].value;
        if (c + 1 < n && m[r][c + 1].value === v) return true;
        if (r + 1 < n && m[r + 1][c].value === v) return true;
      }
    return false;
  }

  move(dir) {
    if (this.over || !(dir in VECTORS)) return null;

    const snap = this.snapshot();
    const n = this.size;
    const [dr, dc] = VECTORS[dir];
    const m = this._matrix();
    const removed = [];
    let gained = 0;
    let moved = false;

    for (const t of this.tiles) {
      t.merged = false;
      t.isNew = false;
    }

    const rows = [];
    const cols = [];
    for (let i = 0; i < n; i++) {
      rows.push(i);
      cols.push(i);
    }
    if (dr === 1) rows.reverse();
    if (dc === 1) cols.reverse();

    for (const r of rows) {
      for (const c of cols) {
        const tile = m[r][c];
        if (!tile) continue;

        let nr = r;
        let nc = c;
        for (;;) {
          const pr = nr + dr;
          const pc = nc + dc;
          if (pr < 0 || pr >= n || pc < 0 || pc >= n || m[pr][pc]) break;
          nr = pr;
          nc = pc;
        }

        const tr = nr + dr;
        const tc = nc + dc;
        const target = tr >= 0 && tr < n && tc >= 0 && tc < n ? m[tr][tc] : null;

        if (target && !target.merged && target.value === tile.value) {
          m[r][c] = null;
          target.value *= 2;
          target.merged = true;
          gained += target.value;
          removed.push({ id: tile.id, r: target.r, c: target.c });
          moved = true;
        } else if (nr !== r || nc !== c) {
          m[r][c] = null;
          m[nr][nc] = tile;
          tile.r = nr;
          tile.c = nc;
          moved = true;
        }
      }
    }

    if (!moved) return null;

    const gone = new Set(removed.map((x) => x.id));
    this.tiles = this.tiles.filter((t) => !gone.has(t.id));

    this.previous = snap;
    this.score += gained;
    const spawned = this.addRandomTile();

    let wonNow = false;
    if (!this.won && this.tiles.some((t) => t.value >= WIN_VALUE)) {
      this.won = true;
      wonNow = true;
    }
    this.over = !this.canMove();

    return { gained, removed, won: wonNow, over: this.over, spawned };
  }

  undo() {
    if (!this.previous) return false;
    if (!this.restore(this.previous)) return false;
    this.previous = null;
    return true;
  }

  snapshot() {
    return {
      size: this.size,
      tiles: this.tiles.map((t) => ({ id: t.id, value: t.value, r: t.r, c: t.c })),
      nextId: this.nextId,
      score: this.score,
      won: this.won
    };
  }

  restore(s) {
    const n = this.size;
    if (!s || typeof s !== "object" || s.size !== n || !Array.isArray(s.tiles)) return false;
    if (s.tiles.length > n * n) return false;
    if (typeof s.score !== "number" || !isFinite(s.score) || s.score < 0) return false;

    const cells = new Set();
    const ids = new Set();
    let maxId = 0;
    const tiles = [];

    for (const t of s.tiles) {
      if (!t || !isPow2(t.value) || !Number.isInteger(t.id) || t.id < 1) return false;
      if (!Number.isInteger(t.r) || !Number.isInteger(t.c)) return false;
      if (t.r < 0 || t.r >= n || t.c < 0 || t.c >= n) return false;
      const cell = t.r + "," + t.c;
      if (cells.has(cell) || ids.has(t.id)) return false;
      cells.add(cell);
      ids.add(t.id);
      if (t.id > maxId) maxId = t.id;
      tiles.push({ id: t.id, value: t.value, r: t.r, c: t.c, merged: false, isNew: false });
    }

    this.tiles = tiles;
    this.nextId = Math.max(maxId + 1, Number.isInteger(s.nextId) ? s.nextId : 0);
    this.score = Math.floor(s.score);
    this.won = !!s.won;
    this.previous = null;
    this.over = !this.canMove();
    return true;
  }

  loadMatrix(matrix, score = 0) {
    const tiles = [];
    let id = 1;
    for (let r = 0; r < this.size; r++)
      for (let c = 0; c < this.size; c++)
        if (matrix[r][c]) tiles.push({ id: id++, value: matrix[r][c], r, c });
    return this.restore({ size: this.size, tiles, nextId: id, score, won: false });
  }

  toMatrix() {
    return this._matrix().map((row) => row.map((t) => (t ? t.value : 0)));
  }
}

const VECTORS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
const WIN_VALUE = 2048;

function isPow2(n) {
  return Number.isInteger(n) && n >= 2 && n <= 131072 && (n & (n - 1)) === 0;
}

Game.DIRECTIONS = { up: 0, right: 1, down: 2, left: 3 };
Game.WIN_VALUE = WIN_VALUE;

if (typeof module !== "undefined" && module.exports) module.exports = Game;
