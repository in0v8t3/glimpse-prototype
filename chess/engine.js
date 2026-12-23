// Chess rules and a small search engine. No dependencies.
// Squares: rank row (0 = 8th rank) * 16 + file. Pieces: P1 N2 B3 R4 Q5 K6, black negative.
const E = (() => {
  const N = [-33, -31, -18, -14, 14, 18, 31, 33], B = [-17, -15, 15, 17], R = [-16, -1, 1, 16], K = [...B, ...R];
  const L = ' PNBRQK', VAL = [0, 100, 320, 330, 500, 900, 0], MATE = 100000;
  const name = s => 'abcdefgh'[s & 15] + (8 - (s >> 4));
  const sq = n => (8 - +n[1]) * 16 + n.charCodeAt(0) - 97;
  const from = m => m & 127, to = m => m >> 7 & 127, promo = m => m >> 14 & 7, flag = m => m >> 17;
  const mv = (f, t, p = 0, x = 0) => f | t << 7 | p << 14 | x << 17; // x: 1 en passant, 2 castle, 4 double step

  function parse(fen) {
    const [b, t, c, e, h] = fen.split(' ');
    const p = { b: new Int8Array(128), t: t === 'b' ? -1 : 1, c: 0, e: -1, h: +h || 0, k: { 1: -1, [-1]: -1 } };
    b.split('/').forEach((row, r) => {
      let f = 0;
      for (const ch of row) {
        if (ch > '0' && ch < '9') { f += +ch; continue; }
        const v = L.indexOf(ch.toUpperCase()) * (ch < 'a' ? 1 : -1);
        p.b[r * 16 + f] = v;
        if (Math.abs(v) === 6) p.k[Math.sign(v)] = r * 16 + f;
        f++;
      }
    });
    for (const x of c || '') p.c |= { K: 1, Q: 2, k: 4, q: 8 }[x] || 0;
    if (e && e !== '-') p.e = sq(e);
    return p;
  }
  function fen(p) {
    const rows = [];
    for (let r = 0; r < 8; r++) {
      let s = '', n = 0;
      for (let f = 0; f < 8; f++) {
        const v = p.b[r * 16 + f];
        if (!v) { n++; continue; }
        if (n) s += n, n = 0;
        s += v > 0 ? L[v] : L[-v].toLowerCase();
      }
      rows.push(s + (n || ''));
    }
    const c = (p.c & 1 ? 'K' : '') + (p.c & 2 ? 'Q' : '') + (p.c & 4 ? 'k' : '') + (p.c & 8 ? 'q' : '');
    return `${rows.join('/')} ${p.t > 0 ? 'w' : 'b'} ${c || '-'} ${p.e < 0 ? '-' : name(p.e)} ${p.h} 1`;
  }
  // Is square s attacked by side t?
  function attacked(p, s, t) {
    const b = p.b;
    for (const d of [15, 17]) { const q = s + t * d; if (!(q & 136) && b[q] === t) return true; }
    for (const d of N) { const q = s + d; if (!(q & 136) && b[q] === 2 * t) return true; }
    for (let i = 0; i < 8; i++) {
      const d = K[i];
      let q = s + d;
      if (!(q & 136) && b[q] === 6 * t) return true;
      while (!(q & 136)) {
        const v = b[q] * t;
        if (v) { if (v === 5 || v === (i < 4 ? 3 : 4)) return true; break; }
        q += d;
      }
    }
    return false;
  }
  const inCheck = (p, t = p.t) => p.k[t] >= 0 && attacked(p, p.k[t], -t);
  function pseudo(p, caps) {
    const out = [], { b, t } = p;
    for (let s = 0; s < 128; s++) {
      if (s & 136) { s += 7; continue; }
      const v = b[s] * t;
      if (v <= 0) continue;
      if (v === 1) {
        const last = t > 0 ? 0 : 7, put = (q, x) => {
          if (q >> 4 === last) for (const pr of [5, 4, 3, 2]) out.push(mv(s, q, pr)); else out.push(mv(s, q, 0, x));
        };
        const q = s - 16 * t;
        if (!(q & 136) && !b[q] && (!caps || q >> 4 === last)) {
          put(q, 0);
          if (!caps && s >> 4 === (t > 0 ? 6 : 1) && !b[q - 16 * t]) out.push(mv(s, q - 16 * t, 0, 4));
        }
        for (const d of [15, 17]) {
          const c = s - t * d;
          if (c & 136) continue;
          if (b[c] * t < 0) put(c, 0); else if (c === p.e) put(c, 1);
        }
        continue;
      }
      const dirs = v === 2 ? N : v === 3 ? B : v === 4 ? R : K, slide = v > 2 && v < 6;
      for (const d of dirs) {
        let q = s + d;
        while (!(q & 136)) {
          if (b[q]) { if (b[q] * t < 0) out.push(mv(s, q)); break; }
          if (!caps) out.push(mv(s, q));
          if (!slide) break;
          q += d;
        }
      }
      if (v === 6 && !caps) {
        const [ks, qs, home] = t > 0 ? [1, 2, 116] : [4, 8, 4];
        if (s === home && p.c & (ks | qs) && !attacked(p, s, -t)) {
          if (p.c & ks && b[s + 3] === 4 * t && !b[s + 1] && !b[s + 2] && !attacked(p, s + 1, -t)) out.push(mv(s, s + 2, 0, 2));
          if (p.c & qs && b[s - 4] === 4 * t && !b[s - 1] && !b[s - 2] && !b[s - 3] && !attacked(p, s - 1, -t)) out.push(mv(s, s - 2, 0, 2));
        }
      }
    }
    return out;
  }
  const KEEP = new Uint8Array(128).fill(15);
  KEEP[116] = 12; KEEP[119] = 14; KEEP[112] = 13; KEEP[4] = 3; KEEP[7] = 11; KEEP[0] = 7;
  function make(p, m) {
    const { b, t } = p, f = from(m), q = to(m), x = flag(m), v = b[f];
    const u = { m, v, cap: b[q], c: p.c, e: p.e, h: p.h };
    b[f] = 0;
    b[q] = promo(m) ? promo(m) * t : v;
    if (x === 1) { u.cap = b[q + 16 * t]; b[q + 16 * t] = 0; }
    if (x === 2) { const k = q > f; b[k ? q - 1 : q + 1] = 4 * t; b[k ? q + 1 : q - 2] = 0; }
    if (v * t === 6) p.k[t] = q;
    p.e = x === 4 ? q + 16 * t : -1;
    p.c &= KEEP[f] & KEEP[q];
    p.h = u.cap || v * t === 1 ? 0 : p.h + 1;
    p.t = -t;
    return u;
  }
  function undo(p, u) {
    const t = p.t = -p.t, { b } = p, f = from(u.m), q = to(u.m), x = flag(u.m);
    b[f] = u.v; b[q] = x === 1 ? 0 : u.cap;
    if (x === 1) b[q + 16 * t] = u.cap;
    if (x === 2) { const k = q > f; b[k ? q + 1 : q - 2] = 4 * t; b[k ? q - 1 : q + 1] = 0; }
    if (u.v * t === 6) p.k[t] = f;
    p.c = u.c; p.e = u.e; p.h = u.h;
  }
  function moves(p) {
    return pseudo(p).filter(m => { const u = make(p, m), ok = !inCheck(p, -p.t); undo(p, u); return ok; });
  }
  const isCap = (p, m) => p.b[to(m)] !== 0 || flag(m) === 1;
  function bare(p) { // not enough material to mate
    let minor = 0;
    for (const v of p.b) { const a = Math.abs(v); if (a === 1 || a > 3 && a < 6) return false; if (a) a < 4 && minor++; }
    return minor < 2;
  }
  function status(p) {
    if (!moves(p).length) return inCheck(p) ? 'mate' : 'stalemate';
    return bare(p) ? 'bare' : p.h >= 100 ? 'fifty' : '';
  }
  // Score from the side to move's view, in hundredths of a pawn.
  function evaluate(p) {
    let s = 0, big = 0;
    for (let i = 0; i < 128; i++) {
      if (i & 136) { i += 7; continue; }
      const v = p.b[i];
      if (!v) continue;
      const t = v > 0 ? 1 : -1, a = v * t, r = i >> 4, f = i & 15, up = t > 0 ? 7 - r : r;
      const mid = 7 - Math.abs(2 * r - 7) / 2 - Math.abs(2 * f - 7) / 2;
      let w = VAL[a];
      if (a === 1) w += up * up * 1.5 + (f > 1 && f < 6 ? up * 3 : 0);
      else if (a === 2) w += mid * 7 - (up ? 0 : 12);
      else if (a === 3) w += mid * 4 - (up ? 0 : 12);
      else if (a === 4) w += up === 6 ? 20 : 0;
      else if (a === 5) w += mid * 2;
      if (a > 1 && a < 6) big += VAL[a];
      s += w * t;
    }
    for (const t of [1, -1]) if (p.k[t] >= 0) {
      const i = p.k[t], r = i >> 4, f = i & 15, up = t > 0 ? 7 - r : r;
      const mid = 7 - Math.abs(2 * r - 7) / 2 - Math.abs(2 * f - 7) / 2;
      s += t * (big > 2600 ? -up * 15 - mid * 5 + (f > 5 || f < 3 ? 15 : 0) : mid * 7);
    }
    if (big <= 1000 && big && p.k[1] >= 0 && p.k[-1] >= 0) { // lone king: drive it to the edge, bring your own king
      for (const t of [1, -1]) if (!p.b.some(v => v * t < 0 && v * t > -6)) {
        const a = p.k[t], b = p.k[-t], r = b >> 4, f = b & 15, near = Math.abs((a >> 4) - r) + Math.abs((a & 15) - f);
        s += t * ((Math.abs(2 * r - 7) + Math.abs(2 * f - 7)) * 8 + (14 - near) * 9);
      }
    }
    return Math.round(s * p.t);
  }
  const rank = (p, ms) => ms.map(m => [m, (isCap(p, m) ? 10 * VAL[Math.abs(p.b[to(m)]) || 1] - VAL[Math.abs(p.b[from(m)])] + 5000 : 0) + VAL[promo(m)]]).sort((a, b) => b[1] - a[1]);
  function quiet(p, a, b, d) {
    const s = evaluate(p);
    if (s >= b || d > 8) return s;
    if (s > a) a = s;
    for (const [m] of rank(p, pseudo(p, true))) {
      const u = make(p, m);
      if (inCheck(p, -p.t)) { undo(p, u); continue; }
      const v = -quiet(p, -b, -a, d + 1);
      undo(p, u);
      if (v >= b) return v;
      if (v > a) a = v;
    }
    return a;
  }
  function search(p, d, a, b, ply) {
    const chk = inCheck(p);
    if (d <= 0 && !chk) return quiet(p, a, b, 0);
    if (ply > 8) return evaluate(p);
    let any = false;
    for (const [m] of rank(p, pseudo(p))) {
      const u = make(p, m);
      if (inCheck(p, -p.t)) { undo(p, u); continue; }
      any = true;
      const v = -search(p, d - 1, -b, -a, ply + 1);
      undo(p, u);
      if (v >= b) return v;
      if (v > a) a = v;
    }
    return any ? a : chk ? ply - MATE : 0;
  }
  // Every legal move with its score, best first.
  function roots(p, depth) {
    return moves(p).map(m => {
      const u = make(p, m), s = -search(p, depth - 1, -MATE, MATE, 1);
      undo(p, u);
      return { m, s };
    }).sort((x, y) => y.s - x.s);
  }
  // Opponent strength 1 to 8: weaker ones look less far and misjudge more.
  const LEVELS = [null, [1, 450, .5], [1, 260, .3], [1, 150, .15], [2, 130, .1], [2, 70, .04], [2, 25, 0], [3, 25, 0], [3, 0, 0]];
  function choose(p, level) {
    const [d, noise, wild] = LEVELS[level], ms = moves(p);
    if (Math.random() < wild) return ms[Math.random() * ms.length | 0];
    const g = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.6;
    return roots(p, d).map(x => ({ m: x.m, s: x.s + g() * noise })).sort((a, b) => b.s - a.s)[0].m;
  }
  const win = s => 1 / (1 + Math.exp(-s / 350)); // score to chance of winning
  return { parse, fen, moves, make, undo, inCheck, attacked, status, roots, choose, evaluate, isCap, name, sq, from, to, promo, flag, win, VAL, MATE, START: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1' };
})();
if (typeof module !== 'undefined') module.exports = E;
