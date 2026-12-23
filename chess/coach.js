// Reads a finished game and says, in plain words, what went wrong. Uses engine.js; no page code here.
const COACH = (() => {
  const NAME = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'], abs = Math.abs;
  // Each habit: what to call it, lessons that teach it, and puzzles that train it (own sets or Lichess kinds).
  const HABITS = {
    hang: { n: 'Leaving pieces where they can be taken', tip: 'Before you let go, ask: who can take this?', lessons: ['p-safe'], own: 'safe' },
    danger: { n: 'Missing a threat to your pieces', tip: 'After each of their moves, ask: what does it attack?', lessons: ['p-safe'], own: 'save' },
    guard: { n: 'Moving a piece that was guarding another', tip: 'Before a piece moves, check what it protects.', lessons: ['capturingDefender'], real: ['capturingDefender', 'deflection'] },
    free: { n: 'Missing pieces you could take', tip: 'Look at every capture first, each turn.', lessons: ['worth'], own: 'free' },
    fork: { n: 'Forks', tip: 'Watch for one piece hitting two of yours.', lessons: ['fork'], real: ['fork'] },
    mated: { n: 'Keeping your king safe', tip: 'Castle early, and check for threats near your king.', lessons: ['p-safe', 'backRankMate', 'o-scholar'], own: 'mate' },
    missmate: { n: 'Finishing with checkmate', tip: 'When their king has few squares, look at every check.', lessons: ['mate', 'backRankMate', 'e-rooks'], own: 'mate' },
    stale: { n: 'Winning without stalemate', tip: 'When you’re far ahead, make sure they still have a move.', lessons: ['e-queen', 'e-rooks'], own: 'mate' },
    opening: { n: 'Opening habits', tip: 'Centre pawn, pieces out, castle. Then attack.', lessons: ['o-first', 'o-italian', 'o-black'], own: 'safe' },
    endgame: { n: 'Endgames', tip: 'With few pieces left, use your king and push free pawns.', lessons: ['e-pawn', 'e-rooks', 'e-queen', 'e-stop', 'e-rook'], real: ['promotion'] },
    plan: { n: 'Making a plan', tip: 'No capture or check? Improve your worst piece.', lessons: ['p-squares', 'p-rooks', 'p-ahead'], real: ['trappedPiece', 'discoveredAttack'] }
  };
  const at = (p, s) => abs(p.b[s]);
  const taken = (p, m) => E.flag(m) === 1 ? 1 : at(p, E.to(m));
  const an = v => (v === 0 ? '' : 'a ') + NAME[v];
  const after = (p, m, f) => { const u = E.make(p, m), r = f(p); E.undo(p, u); return r; };
  const gain = (p, x) => x.s - E.evaluate(p); // how much better than standing still
  // Pieces worth having that the piece on square s, just moved there, now attacks. p is after the move.
  function targets(p, s) {
    const v = at(p, s), t = -p.t, out = [];
    p.t = t;
    const e = p.e; p.e = -1;
    for (let q = 0; q < 128; q++) {
      if (q & 136 || p.b[q] * t >= 0) continue;
      const w = at(p, q);
      if (w < 2 || !hits(p, s, q)) continue;
      if (w === 6 || E.VAL[w] > E.VAL[v] + 100 || !E.attacked(p, q, -t)) out.push(w);
    }
    p.t = -t; p.e = e;
    return out.sort((a, b) => b - a);
  }
  function hits(p, s, q) { // does the piece on s attack q?
    const v = at(p, s), t = Math.sign(p.b[s]), dr = (q >> 4) - (s >> 4), df = (q & 15) - (s & 15), a = abs(dr), b = abs(df);
    if (v === 1) return dr === -t && b === 1;
    if (v === 2) return a * b === 2;
    if (v === 6) return a < 2 && b < 2;
    const diag = a === b, line = !dr || !df;
    if (!(v === 3 ? diag : v === 4 ? line : diag || line)) return false;
    const d = Math.sign(dr) * 16 + Math.sign(df);
    for (let x = s + d; x !== q; x += d) if (p.b[x]) return false;
    return true;
  }
  const two = l => l[0] === l[1] ? `two ${NAME[l[0]]}s` : `${NAME[l[0]]} and ${NAME[l[1]]}`;
  const small = p => { let n = 0; for (let i = 0; i < 128; i++) if (!(i & 136) && at(p, i) > 1 && at(p, i) < 6) n += E.VAL[at(p, i)]; return n <= 2000; };

  // Why was move m a mistake in p? best is the engine's choice there. Returns [habit, sentence].
  function why(p, m, best) {
    const mover = at(p, E.from(m)), sq = E.name(E.to(m)), bp = at(p, E.from(best.m)), bt = E.name(E.to(best.m));
    const mateNow = after(p, best.m, x => E.status(x) === 'mate');
    if (mateNow) return ['missmate', `You had checkmate: ${NAME[bp]} to ${bt}.`];
    if (after(p, m, x => E.status(x) === 'stalemate')) return ['stale', 'This left them no legal move, so a won game became a draw.'];
    const r = after(p, m, x => {
      const l = E.roots(x, 3); if (!l.length) return null;
      const y = l[0], to = E.to(y.m), v = taken(x, y.m), by = at(x, E.from(y.m));
      const mate = after(x, y.m, z => E.status(z) === 'mate');
      return { ...y, to, v, by, mate, up: gain(x, y), fork: after(x, y.m, z => targets(z, to)) };
    });
    if (r?.mate) return ['mated', `This let them checkmate you with the ${NAME[r.by]}.`];
    if (r && r.s > 9e4) return ['mated', 'This let them force checkmate.'];
    if (best.s > 9e4) return ['missmate', `You could force checkmate, starting with ${NAME[bp]} to ${bt}.`];
    if (r && r.v > 1 && r.up > 150) {
      const v = NAME[r.v], where = E.name(r.to);
      if (r.to === E.to(m)) return ['hang', E.isCap(p, m) ? `You took on ${where} with your ${v}, but ${an(r.by)} could take back.` : `You moved your ${v} to ${where}, where ${an(r.by)} could take it.`];
      // was that capture already there before the move?
      const q = E.parse(E.fen(p)); q.t *= -1; q.e = -1;
      const was = !E.inCheck(q, -q.t) && E.moves(q).some(x => E.to(x) === r.to) && E.roots(q, 2).some(x => E.to(x.m) === r.to && gain(q, x) > 150);
      if (was) return ['danger', `Your ${v} on ${where} was in danger, and this didn’t save it.`];
      if (hits(p, E.from(m), r.to)) return ['guard', `Your ${NAME[mover]} was guarding the ${v} on ${where}. Once it moved, they could take it.`];
      return ['danger', `This let them take your ${v} on ${where}.`];
    }
    if (r && r.fork.length > 1) return ['fork', `This let them fork your ${two(r.fork)} with ${an(r.by)} on ${E.name(r.to)}.`];
    const bv = taken(p, best.m);
    if (bv > 1 && gain(p, best) > 150) return ['free', `You could have taken the ${NAME[bv]} on ${bt} with your ${NAME[bp]}.`];
    const bf = after(p, best.m, x => targets(x, E.to(best.m)));
    if (bf.length > 1) return ['fork', `You had a fork: ${NAME[bp]} to ${bt} attacks ${bf[0] === bf[1] ? '' : 'the '}${two(bf)}.`];
    if (small(p)) return ['endgame', `In this endgame, ${NAME[bp]} to ${bt} was much stronger.`];
    return ['plan', `${NAME[bp][0].toUpperCase() + NAME[bp].slice(1)} to ${bt} was much stronger here.`];
  }

  // The three opening habits, judged on your first twelve moves.
  function opening(moves, you) {
    if (moves.length < 20) return null;
    const p = E.parse(E.START), home = you > 0 ? 7 : 0, out = new Set();
    let castled = false, centre = false;
    for (const m of moves.slice(0, 24)) {
      if (p.t === you) {
        const f = E.from(m), v = p.b[f] * you;
        if (E.flag(m) === 2) castled = true;
        if (v === 1 && ((f & 15) === 3 || (f & 15) === 4) && abs((E.to(m) >> 4) - home) > 2) centre = true;
        if ((v === 2 || v === 3) && f >> 4 === home) out.add(f);
      }
      E.make(p, m);
    }
    return { centre, out: out.size, castled };
  }

  // Goes through a game a slice at a time. step() works for about ms milliseconds and returns progress, 0 to 1.
  function reader(moves, you) {
    const p = E.parse(E.START), bad = [], line = [];
    let i = 0;
    return {
      step(ms) {
        const end = performance.now() + ms;
        while (i < moves.length && performance.now() < end) {
          const m = moves[i];
          if (p.t === you) {
            const l = E.roots(p, 3), best = l[0], x = l.find(y => y.m === m), b = E.win(best.s), a = E.win(x.s);
            line.push({ n: (i >> 1) + 1, w: b });
            if (b - a > .13) bad.push({ i, n: (i >> 1) + 1, f: E.fen(p), m, best, b, w: a, loss: b - a, a: l.filter(y => b - E.win(y.s) < .05).map(y => y.m) });
          }
          E.make(p, m); i++;
        }
        return moves.length ? i / moves.length : 1;
      },
      // res: 1 you won, 0 draw, -1 you lost
      report(res) {
        for (const x of bad) [x.habit, x.why] = why(E.parse(x.f), x.m, x.best);
        const end = E.status(p), op = opening(moves, you);
        // the turning point: the last time a good or level game became a bad one
        const turn = res > 0 ? null : bad.filter(x => res < 0 ? x.b >= .42 && x.w < .42 : x.b >= .7 && x.w < .7).at(-1) || null;
        const top = [...bad].sort((x, y) => (y === turn) - (x === turn) || y.loss - x.loss).slice(0, 3).sort((x, y) => x.i - y.i);
        const worst = turn || [...bad].sort((x, y) => y.loss - x.loss)[0] || null;
        const cats = {};
        for (const x of bad) cats[x.habit] = (cats[x.habit] || 0) + 1;
        const slow = op && (!op.centre) + (op.out < 3) + (!op.castled) > 1;
        if (slow) cats.opening = 1;
        let head;
        if (!bad.length) head = res > 0 ? 'A clean win. No big mistakes.' : res < 0 ? 'No single big mistake. They slowly got ahead.' : 'A steady game with no big mistakes.';
        else if (res > 0) head = `You won. Move ${worst.n} was the one to fix.`;
        else if (end === 'stalemate' && worst.habit === 'stale') head = 'You were winning, then ran them out of moves.';
        else if (turn) head = `${turn.b > .6 ? 'You were ahead' : 'You were fine'} until move ${turn.n}.`;
        else head = `Move ${worst.n} cost you the most.`;
        line.push({ n: line.length + 1, w: res > 0 ? 1 : res < 0 ? 0 : .5 });
        return { head, top, worst, cats, line, op, main: worst ? worst.habit : slow ? 'opening' : null };
      }
    };
  }
  // The habit that comes up most over recent games: [name, times, games it appeared in], most frequent first.
  function habits(games) {
    const n = {}, g = {};
    for (const x of games.slice(0, 8)) for (const k in x.cats || {}) if (HABITS[k]) { n[k] = (n[k] || 0) + x.cats[k]; g[k] = (g[k] || 0) + 1; }
    return Object.keys(n).sort((a, b) => g[b] - g[a] || n[b] - n[a]).map(k => [k, n[k], g[k]]);
  }
  return { HABITS, reader, why, opening, habits };
})();
if (typeof module !== 'undefined') module.exports = COACH;
