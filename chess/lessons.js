// All lessons. Each task: f position, say prompt, and one of
//   stars: squares to land on (several moves allowed), take: capture every enemy piece,
//   goal: what a single move must do, checked in index.html goalMet().
const LESSONS = [
  { id: 'rook', n: 'The rook', pc: 4, tasks: [
    { say: 'Straight lines. Get the star.', f: '8/8/8/8/8/8/8/R7 w - -', stars: ['a7'] },
    { say: 'Two moves this time.', f: '8/8/8/8/3R4/8/8/8 w - -', stars: ['g4', 'g8'] },
    { say: 'It can’t jump. Go around the pawn.', f: '8/8/8/8/8/P7/8/R7 w - -', stars: ['a6'] },
    { say: 'Land on a piece to take it.', f: '8/2n5/8/8/8/8/8/2R4b w - -', take: 1 }] },
  { id: 'bishop', n: 'The bishop', pc: 3, tasks: [
    { say: 'Diagonals only. Get the star.', f: '8/8/8/8/8/8/8/2B5 w - -', stars: ['h6'] },
    { say: 'Zigzag to both stars.', f: '8/8/8/8/8/8/8/5B2 w - -', stars: ['b5', 'e8'] },
    { say: 'It always stays on one colour. Take both.', f: '8/6n1/8/8/8/2B5/8/r7 w - -', take: 1 }] },
  { id: 'queen', n: 'The queen', pc: 5, tasks: [
    { say: 'Straight or diagonal. Your strongest piece.', f: '8/8/8/8/8/8/8/3Q4 w - -', stars: ['d5', 'g8'] },
    { say: 'Get all three stars.', f: '8/8/8/8/3Q4/8/8/8 w - -', stars: ['a7', 'h7', 'h1'] },
    { say: 'Take everything.', f: '8/1n5r/8/8/8/8/8/1Q6 w - -', take: 1 }] },
  { id: 'king', n: 'The king', pc: 6, tasks: [
    { say: 'One step, any direction.', f: '8/8/8/8/8/8/8/4K3 w - -', stars: ['e2', 'f3'] },
    { say: 'He can’t step where the rook attacks. Go around.', f: '3r4/8/8/8/8/8/8/2K5 w - -', stars: ['b3'] },
    { say: 'Nothing guards the rook. Take it.', f: '8/8/8/3r4/2K5/8/8/8 w - -', take: 1 }] },
  { id: 'knight', n: 'The knight', pc: 2, tasks: [
    { say: 'An L: two squares, then one to the side.', f: '8/8/8/8/8/8/8/1N6 w - -', stars: ['c3'] },
    { say: 'Keep hopping.', f: '8/8/8/8/3N4/8/8/8 w - -', stars: ['e6', 'g7'] },
    { say: 'It jumps over anything.', f: '8/8/8/8/8/8/PPP5/1N6 w - -', stars: ['a3', 'c4'] },
    { say: 'Take all three.', f: '8/8/3b4/8/2r5/n7/8/1N6 w - -', take: 1 }] },
  { id: 'pawn', n: 'The pawn', pc: 1, tasks: [
    { say: 'Forward only. One square, or two on its first move.', f: '8/8/8/8/8/8/4P3/8 w - -', stars: ['e4', 'e5'] },
    { say: 'It takes diagonally.', f: '8/8/8/3n4/4P3/8/8/8 w - -', take: 1 },
    { say: 'Take all three.', f: '8/8/3r4/2b5/3n4/4P3/8/8 w - -', take: 1 },
    { say: 'Reach the far side and it becomes a queen.', f: '8/4P3/8/8/8/8/8/8 w - -', goal: 'promote' }] },
  { id: 'worth', n: 'What pieces are worth', pc: 5, worth: 1, tasks: [
    { say: 'Take the piece worth more.', f: 'k7/8/8/3q4/8/8/8/n2R3K w - -', goal: 'only', ok: ['d1d5'] },
    { say: 'Take the piece worth more.', f: 'k7/8/4r3/1n6/3N4/8/8/7K w - -', goal: 'only', ok: ['d4e6'] },
    { say: 'One is guarded, one is free. Take the free one.', f: 'k7/8/2p5/3n4/8/1n6/2B5/3R2K1 w - -', goal: 'only', ok: ['c2b3'] }] },
  { id: 'check', n: 'Check', pc: 6, tasks: [
    { say: 'Attack the king. That’s check.', f: '4k3/8/8/8/8/8/8/R5K1 w - -', goal: 'check' },
    { say: 'Give check with the bishop.', f: '4k3/8/8/8/8/8/8/5BK1 w - -', goal: 'check' },
    { say: 'Give check with the knight.', f: '4k3/8/8/8/4N3/8/8/6K1 w - -', goal: 'check' }] },
  { id: 'escape', n: 'Getting out of check', pc: 6, tasks: [
    { say: 'You’re in check. Move the king away.', f: '4r1k1/8/8/8/8/8/8/4K3 w - -', goal: 'run' },
    { say: 'Block the attack with a piece.', f: '4r1k1/8/8/8/8/3B4/3P1P2/3QKR2 w - -', goal: 'block' },
    { say: 'Take the attacker.', f: '4r1k1/8/8/8/B7/8/8/4K3 w - -', goal: 'take' }] },
  { id: 'mate', n: 'Checkmate', pc: 5, tasks: [
    { say: 'Check with no way out wins the game.', f: '6k1/5ppp/8/8/8/8/8/R5K1 w - -', goal: 'mate' },
    { say: 'Two rooks. Finish it.', f: '7k/R7/8/8/8/8/8/1R4K1 w - -', goal: 'mate' },
    { say: 'The king guards the queen. Finish it.', f: '7k/8/5K2/8/8/8/8/6Q1 w - -', goal: 'mate' },
    { say: 'Careful: no moves and no check is only a draw.', f: '7k/5K2/8/8/8/8/6Q1/8 w - -', goal: 'mate' }] },
  { id: 'special', n: 'Two special moves', pc: 4, tasks: [
    { say: 'Castle: slide the king two squares toward the rook.', f: '4k3/8/8/8/8/8/5PPP/4K2R w K -', goal: 'castle' },
    { say: 'Works on the long side too.', f: '4k3/8/8/8/8/8/PPP5/R3K3 w Q -', goal: 'castle' },
    { say: 'Black’s pawn just moved two squares, past yours. Take it as if it moved one.', f: '4k3/8/8/3pP3/8/8/8/4K3 w - d6', goal: 'ep' }] },

  // Stage 3. A task with a line is a Lichess puzzle (CC0): the first move is the opponent's.
  { id: 'fork', s: 'Tactics', n: 'The fork', pc: 2, ask: 'One piece attacks two at once.', tasks: [
    { say: 'Check the king and attack the rook at once.', f: 'r3k3/8/8/3N4/8/8/8/6K1 w - -', goal: 'only', ok: ['d5c7'] },
    { f: '8/2N2kp1/3p3p/8/1r4P1/5K1P/8/8 b - - 0 40', line: 'f7e7 c7d5 e7e6 d5b4' },
    { f: '6k1/1p5R/p1p2pP1/3p1Kp1/3Pn3/1P2P3/P7/8 w - - 4 45', line: 'h7b7 e4d6 f5f6 d6b7' },
    { f: 'r5k1/5p2/3q3p/3P2pP/1R2B3/PK2P3/1B4R1/8 w - - 0 43', line: 'e4d3 d6d5 d3c4 d5g2' },
    { f: '3rk2r/2qn1pp1/p1Q1R3/3n3p/8/8/PP4PP/5R1K b k - 0 23', line: 'f7e6 c6e6 d5e7 e6f7' }] },
  { id: 'pin', s: 'Tactics', n: 'The pin', pc: 3, ask: 'Freeze a piece in front of its king.', tasks: [
    { say: 'Freeze the knight: if it moves, the king is in check.', f: '4k3/8/2n5/8/8/8/8/5BK1 w - -', goal: 'only', ok: ['f1b5'] },
    { f: '1rq3k1/4br2/2p1p1pp/2NnPp2/3P1P2/4B1PP/1R1Q3K/1R6 b - - 0 30', line: 'e7c5 b2b8 c8b8 b1b8' },
    { f: '2kr2nr/pppq2pp/2n2p2/2b5/2BpPP2/1Q5P/PP1B2P1/RN2K2R b KQ - 1 13', line: 'g8e7 c4e6 d7e6 b3e6' },
    { f: '8/8/4Q1Np/8/P5q1/2K4k/2B2r2/8 w - - 2 57', line: 'e6e3 f2f3 e3f3 g4f3' },
    { f: 'r2qk2r/pp2bpp1/2np3p/3bp3/4P3/1N6/PPPQBPPP/2KR3R w kq - 0 13', line: 'e4d5 e7g5 f2f4 g5f4 d2f4 e5f4' }] },
  { id: 'skewer', s: 'Tactics', n: 'The skewer', pc: 4, ask: 'Check the king, take what’s behind him.', tasks: [
    { say: 'Check the king. When he steps away, the queen falls.', f: '4q3/8/8/4k3/8/8/8/R5K1 w - -', goal: 'only', ok: ['a1e1'] },
    { f: '7R/5p2/4rk2/8/5K2/8/8/8 b - - 15 67', line: 'e6b6 h8h6 f6e7 h6b6' },
    { f: 'rn3k1r/ppp3pp/5n2/2b5/4Ppb1/1B3N2/PPP3PP/RNBR3K b - - 0 13', line: 'f6e4 d1d8 f8e7 d8h8' },
    { f: '4r3/1b2pk2/p2p2p1/1p1PnP2/8/P1P2B2/7P/2B2RK1 b - - 0 29', line: 'g6f5 f3h5 f7f6 h5e8' },
    { f: '7r/8/3BpPk1/1p6/2b2PP1/P6P/8/6K1 b - - 0 38', line: 'g6f6 d6e5 f6f7 e5h8' }] },
  { id: 'discoveredAttack', s: 'Tactics', n: 'The discovered attack', pc: 2, ask: 'Move one piece, uncover another.', tasks: [
    { say: 'Your knight blocks the rook. Move it and attack the queen too.', f: '4k3/8/8/q3N3/8/8/8/4R1K1 w - -', goal: 'only', ok: ['e5c6', 'e5c4'] },
    { f: '3r2k1/5p1p/p4p2/1p6/2bN4/P4P2/3R1KPP/8 b - - 2 31', line: 'g8f8 d4e6 f7e6 d2d8' },
    { f: '6k1/5pp1/p4n1p/1p2p3/8/4B2P/P2R1PPK/2r5 b - - 3 27', line: 'f6e4 d2d8 g8h7 e3c1' },
    { f: '5b1r/pp2nk2/2pp2p1/6B1/4P3/2NP2nN/PPP4R/2K5 b - - 1 23', line: 'f7e6 h3f4 e6f7 h2h8' },
    { f: 'r2q1rk1/p3ppbp/6p1/nP2Nb2/3P1N2/2Q5/PP3PPP/2KR1B1R b - - 2 15', line: 'g7e5 d4e5 a8c8 d1d8' }] },
  { id: 'backRankMate', s: 'Tactics', n: 'The back row', pc: 4, ask: 'A king trapped behind his own pawns.', tasks: [
    { say: 'His own pawns trap him. Checkmate.', f: '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - -', goal: 'mate' },
    { f: '2rr2k1/1p3pbp/3N2p1/1p6/8/P5B1/1P3PPP/Rb4K1 w - - 0 24', line: 'd6c8 d8d1' },
    { f: '8/2R2pkp/3r2p1/p3R3/2P4P/6n1/PPP5/2K5 w - - 0 31', line: 'e5a5 g3e2 c1b1 d6d1' },
    { f: '6k1/1pp2ppp/p7/5Q2/2P3P1/1P5P/P2Brq2/R1K5 b - - 0 24', line: 'e2d2 f5c8 d2d8 c8d8' },
    { f: 'rn1b4/P4pp1/4pk2/2P5/3P3p/4P2P/5PPB/6K1 w - - 0 46', line: 'a7b8q a8a1 b8b1 a1b1' }] },
  { id: 'capturingDefender', s: 'Tactics', n: 'Take the guard', pc: 3, ask: 'Remove the piece that protects another.', tasks: [
    { f: 'r4b1r/1p6/pkbRP2p/3nP3/4Bp2/1P3N2/P4PPP/2R3K1 w - - 9 27', line: 'e4d5 f8d6 e5d6 c6d5' },
    { f: '8/p6k/Pp5p/2pp2r1/2P1pr2/3n3P/3BR1PK/R7 b - - 1 37', line: 'd5d4 d2f4 d3f4 e2e4' },
    { f: 'r2q1rk1/ppp2pp1/5n1p/2b1p3/2BpP1bB/P5Q1/1PPN1PPP/R4RK1 b - - 1 12', line: 'c5d6 h4f6 d8f6 g3g4' },
    { f: '1r2kr2/pp3p1p/2b1pn2/4N3/2P5/1N1B4/P3KP1P/6R1 b - - 4 21', line: 'f6e4 e5c6 b7c6 d3e4' }] },

  // Endgames, played out against the computer.
  { id: 'e-rooks', s: 'Endgames', n: 'Two rooks', pc: 4, end: 'mate', f: '8/8/8/3k4/8/8/8/R3K2R w - -', say: 'Checkmate. Close one row at a time.' },
  { id: 'e-queen', s: 'Endgames', n: 'The queen', pc: 5, end: 'mate', f: '8/8/8/3k4/8/8/8/3QK3 w - -', say: 'Checkmate. Box him in, then bring your king.' },
  { id: 'e-pawn', s: 'Endgames', n: 'Bring the pawn home', pc: 1, end: 'promo', f: '4k3/8/4K3/4P3/8/8/8/8 w - -', say: 'Get a queen. King first, pawn behind.' },
  { id: 'e-stop', s: 'Endgames', n: 'Stop the pawn', pc: 6, end: 'draw', f: '8/8/8/4k3/4p3/8/4K3/8 w - -', say: 'Don’t let it through. Stay in front.' },
  { id: 'e-rook', s: 'Endgames', n: 'One rook', pc: 4, end: 'mate', f: '8/8/8/3k4/8/8/8/R3K3 w - -', say: 'Checkmate. The king and rook work together.' },

  // Stage 4. An open lesson is a full opening: notes go with your own moves, in order.
  { id: 'o-first', s: 'Openings', n: 'The first moves', pc: 1, tasks: [
    { say: 'Take the centre with a pawn, two squares.', f: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -', goal: 'only', ok: ['e2e4', 'd2d4'] },
    { say: 'Bring a knight out toward the centre.', f: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -', goal: 'only', ok: ['g1f3', 'b1c3'] },
    { say: 'Now the bishop, past your pawns.', f: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq -', goal: 'only', ok: ['f1c4', 'f1b5'] },
    { say: 'King to safety: castle.', f: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -', goal: 'castle' }] },
  { id: 'o-italian', s: 'Openings', n: 'The Italian, as white', pc: 3, open: 1, line: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8',
    notes: ['Take the centre.', 'Attack his pawn.', 'Aim at f7, his weakest square.', 'Get ready to push the d-pawn.', 'Guard e4 and free your bishop.', 'King to safety.'] },
  { id: 'o-black', s: 'Openings', n: 'Answering the king’s pawn', pc: 2, open: -1, line: 'e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6 e1g1 e8g8',
    notes: ['Take your share of the centre.', 'Guard your pawn.', 'Bishop out, aiming at his king.', 'Attack his pawn.', 'Hold the centre, free your bishop.', 'King to safety.'] },
  { id: 'o-scholar', s: 'Openings', n: 'Stop the four-move checkmate', pc: 5, open: -1, line: 'e2e4 e7e5 d1h5 b8c6 f1c4 g7g6 h5f3 g8f6 g1e2 f8g7',
    notes: ['Take your share of the centre.', 'Guard your pawn first.', 'He threatens checkmate on f7. Chase the queen.', 'He tries again. Block with the knight.', 'Safe. Now get ready to castle.'] },
  { id: 'o-london', s: 'Openings', n: 'The London, as white', pc: 3, open: 1, line: 'd2d4 d7d5 c1f4 g8f6 e2e3 c7c5 c2c3 b8c6 b1d2 e7e6 g1f3 f8d6 f4g3 e8g8 f1d3',
    notes: ['Take the centre.', 'Bishop out before the pawns shut it in.', 'Build a wall behind it.', 'Guard your d-pawn.', 'Knight out.', 'The other knight too.', 'Keep your good bishop.', 'Aim at his king.'] },
  { id: 'o-queen', s: 'Openings', n: 'Answering the queen’s pawn', pc: 5, open: -1, line: 'd2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8',
    notes: ['Meet him in the centre.', 'He offers a pawn. Guard yours instead.', 'Knight out, guarding the centre.', 'Unpin your knight.', 'King to safety.'] },
  { id: 'o-liver', s: 'Openings', n: 'The Fried Liver attack', pc: 2, open: 1, line: 'e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 f3g5 d7d5 e4d5 f6d5 g5f7 e8f7 d1f3 f7e6 b1c3',
    notes: ['Take the centre.', 'Attack his pawn.', 'Aim at f7.', 'Attack f7 twice.', 'Take, and hit his knight.', 'He took back: a mistake. Give up your knight!', 'Check, and attack his knight too.', 'Pile on. His king is stuck in the open.'] },

  // Planning: two moves, a is better (checked with Stockfish).
  { id: 'p-safe', s: 'Planning', n: 'Safety first', pc: 6, tasks: [
    { say: 'Your king is still in the middle.', f: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq -', a: 'e1g1', b: 'e1d2', why: 'Castle first, attack later.' },
    { say: 'What does his knight want?', f: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq -', a: 'd2d3', b: 'a2a3', why: 'It wants your e4 pawn. Guard it.' },
    { say: 'His bishop bothers your knight.', f: 'r2q1rk1/ppp2ppp/2np1n2/2b1p3/2B1P1b1/2PP1N2/PP3PPP/RNBQ1RK1 w - -', a: 'h2h3', b: 'g2g3', why: 'Ask the bishop to leave, and keep your wall solid.' }] },
  { id: 'p-rooks', s: 'Planning', n: 'Use your rooks', pc: 4, tasks: [
    { say: 'Where does your rook belong?', f: 'r5k1/pp3pp1/2p4p/8/8/2P4P/PP3PP1/3R2K1 w - -', a: 'd1d7', b: 'd1a1', why: 'On the seventh row it attacks his pawns.' },
    { say: 'One row has no pawns in the way. Use it.', f: '3r2k1/pp3pp1/4p2p/3p4/8/4P2P/PP3PP1/2R3K1 w - -', a: 'c1c7', b: 'c1a1', why: 'An active rook attacks. A hidden one waits.' },
    { say: 'Bring in a rook, or push a pawn?', f: '2r2rk1/pp2bppp/2n1pn2/8/8/2N1PN2/PP2BPPP/R4RK1 w - -', a: 'f1d1', b: 'g2g4', why: 'That pawn was your king’s wall. The rook has an open road.' }] },
  { id: 'p-squares', s: 'Planning', n: 'Better squares', pc: 2, tasks: [
    { say: 'Where should the knight go?', f: 'r2q1rk1/pp3ppp/2np4/2p1p3/4P3/2NP4/PPP2PPP/R2Q1RK1 w - -', a: 'c3d5', b: 'c3b1', why: 'No pawn can ever chase it from there.' },
    { say: 'New piece, or same piece twice?', f: 'r1bqkb1r/pp3ppp/2n1pn2/3p4/3P4/2N1PN2/PP3PPP/R1BQKB1R w KQkq -', a: 'f1d3', b: 'f3g1', why: 'Get every piece into the game.' },
    { say: 'Which pawn helps your pieces most?', f: 'r1bqkbnr/pppppppp/2n5/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq -', a: 'e2e4', b: 'a2a4', why: 'It opens the door for your bishop and queen.' }] },
  { id: 'p-ahead', s: 'Planning', n: 'When you’re ahead', pc: 1, tasks: [
    { say: 'You’re two pawns up. Trade rooks?', f: '3r2k1/5pp1/7p/8/8/7P/PP3PP1/3R2K1 w - -', a: 'd1d8', b: 'd1a1', why: 'Ahead? Trade pieces. Your extra pawns decide it.' },
    { say: 'Few pieces left. Where’s your king going?', f: '8/5k2/6p1/p5P1/P2K4/8/8/8 w - -', a: 'd4c5', b: 'd4e3', why: 'In the endgame the king fights. Go win that pawn.' },
    { say: 'Nobody is in front of your pawn.', f: '5k2/5ppp/8/1P6/8/8/5PPP/6K1 w - -', a: 'b5b6', b: 'h2h3', why: 'A free pawn must run before he catches it.' }] }
];
if (typeof module !== 'undefined') module.exports = LESSONS;
