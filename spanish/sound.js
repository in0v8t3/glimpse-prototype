// Writes Spanish the way an English speaker would read it: ¿Cuánto cuesta? -> KWAHN-toh KWEHS-tah.
// One character per sound, so words that sound the same in Latin American Spanish (hola, ola) come out the same.
const letters = w => w.replace(/ch/g, 'C').replace(/ll/g, 'Y').replace(/rr/g, 'r').replace(/qu(?=[eiéí])/g, 'k').replace(/gu(?=[eiéí])/g, 'G').replace(/g(?=[eiéí])/g, 'H').replace(/c(?=[eiéí])/g, 's').replace(/h/g, '').replace(/j/g, 'H').replace(/z/g, 's').replace(/c/g, 'k').replace(/v/g, 'b').replace(/ñ/g, 'N').replace(/G/g, 'g').replace(/y$/, 'i').replace(/y/g, 'Y');
function soundsLike(text, spain) {
  const plain = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' }, V = /[aeiouáéíóúü]/, STRONG = /[aeoáéíóú]/;
  const word = w => {
    w = w.toLowerCase();
    // 1. letters to sounds, keeping vowels as they are
    const s = letters(spain ? w.replace(/z/g, 'T').replace(/c(?=[eiéí])/g, 'T') : w);
    // 2. syllables: vowels group unless two strong ones meet; one consonant (or a pair like tr) opens the next syllable
    const syl = []; let on = '', i = 0;
    while (i < s.length) {
      if (!V.test(s[i])) { on += s[i++]; continue; }
      let nuc = s[i++]; while (i < s.length && V.test(s[i]) && !(STRONG.test(nuc.at(-1)) && STRONG.test(s[i]))) nuc += s[i++];
      let c = ''; while (i < s.length && !V.test(s[i])) c += s[i++];
      if (i >= s.length) { syl.push([on, nuc, c]); on = ''; } else { const k = /[pbtdkgf][rl]$/.test(c) ? c.length - 2 : Math.max(0, c.length - 1); syl.push([on, nuc, c.slice(0, k)]); on = c.slice(k); }
    }
    if (!syl.length) return w;
    // 3. stress: the written accent, else second to last after a vowel, n or s, else last
    let st = syl.findIndex(x => /[áéíóú]/.test(x[1])); if (st < 0) st = /[aeiouns]$/.test(w) ? Math.max(0, syl.length - 2) : syl.length - 1;
    const NUC = { a: 'ah', e: 'eh', i: 'ee', o: 'oh', u: 'oo', ai: 'eye', ei: 'ay', oi: 'oy', au: 'ow', ui: 'wee', iu: 'yoo' };
    const nuc = x => { x = x.replace(/[áéíóúü]/g, c => plain[c]); if (NUC[x]) return NUC[x]; const g = { i: 'y', u: 'w' }[x[0]]; return g ? g + (NUC[x.slice(1)] || x.slice(1)) : x; };
    const con = x => x.replace(/C/g, 'ch').replace(/Y/g, 'y').replace(/H/g, 'h').replace(/N/g, 'ny').replace(/x/g, 'ks').replace(/T/g, 'th');
    return syl.map((x, j) => { const t = con(x[0]) + nuc(x[1]) + con(x[2]); return j === st && syl.length > 1 ? t.toUpperCase() : t; }).join('-');
  };
  return text.replace(/[¿?¡!.,…]/g, '').trim().split(/\s+/).map(word).join(' ').replace(/\bsays\b/, 'sayss');
}

/* ---------- grading what was heard ---------- */
const DIGITS = { 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 20: 'veinte', 11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince', 16: 'dieciséis', 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien', 1000: 'mil' };
const plainWords = t => t.toLowerCase().replace(/ee\.? ?uu\.?/g, 'estados unidos').replace(/\d+/g, d => DIGITS[d] || d).replace(/[^a-záéíóúüñ\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
const phones = w => letters(w).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/x/g, 'ks');
// Lines up the sounds of the target with the sounds heard and says how much of each target word came through, 0 to 1.
function compare(target, heard) {
  const ws = plainWords(target).map(phones), a = ws.join(''), b = plainWords(heard).map(phones).join('');
  const own = ws.flatMap((w, i) => [...w].map(() => i)), n = a.length, m = b.length;
  const D = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => i ? j ? 0 : i : j));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1.2), D[i - 1][j] + 1, D[i][j - 1] + 1);
  const hit = ws.map(() => 0), extra = ws.map(() => 0); let i = n, j = m;
  while (i || j) {
    if (i && j && a[i - 1] === b[j - 1] && D[i][j] === D[i - 1][j - 1]) { hit[own[i - 1]]++; i--; j--; }
    else if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - 1.2) < 1e-9) { i--; j--; }
    else if (i && Math.abs(D[i][j] - D[i - 1][j] - 1) < 1e-9) i--;
    else { if (i && i < n && own[i] === own[i - 1]) extra[own[i - 1]]++; j--; }
  }
  return ws.map((w, k) => Math.max(0, hit[k] - extra[k] * .5) / w.length);
}
// tries = what the recogniser may have heard, best guess first. A word found only in a later guess counts a little less.
function gradeSpeech(target, tries) {
  const words = target.split(/\s+/).filter(w => plainWords(w).length), per = words.map(() => 0);
  tries.forEach((t, r) => compare(target, t).forEach((x, i) => { per[i] = Math.max(per[i], x * (r ? .88 : 1)); }));
  const size = words.map(w => phones(plainWords(w).join('')).length), sum = size.reduce((a, b) => a + b, 0);
  return { words: words.map((w, i) => ({ w, s: per[i], g: per[i] >= .84 ? 'clear' : per[i] >= .55 ? 'close' : 'miss' })), score: sum ? per.reduce((a, x, i) => a + x * size[i], 0) / sum : 0 };
}
const HINTS = [[/ll/, 'll sounds like an English y'], [/ñ/, 'ñ sounds like the ny in canyon'], [/^h/, 'the h is silent'], [/j|g[eiéí]/, 'that letter is a strong, breathy h'], [/rr|^r/, 'roll the r'], [/qu/, 'qu sounds like k'], [/v/, 'v sounds like a soft b'], [/z|c[eiéí]/, 'it has an s sound, never z', 'say th, as in think'], [/d/, 'the d is soft, tongue on the teeth']];
function soundHint(w, spain) { const c = plainWords(w).join(' '), h = HINTS.find(x => x[0].test(c)), tip = h && (spain && h[2] || h[1]); return `${c}: ${soundsLike(c, spain)}${tip ? '. ' + tip[0].toUpperCase() + tip.slice(1) + '.' : ''}`; }
if (typeof module !== 'undefined') module.exports = { soundsLike, gradeSpeech, soundHint };
