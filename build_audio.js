// Sammelt alle Texte, die die App vorliest, und schreibt "hash<TAB>text" nach audio/list.tsv
const fs = require('fs'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/data.js', 'utf8') + ';this.UNITS=UNITS;this.SAMPLE=SAMPLE', ctx);
const cleanSay = t => String(t).replace(/\([^)]*\)/g, '').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
const hash = s => { let x = 0x811c9dc5; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(16).padStart(8, '0'); };
const first = a => a.split('|')[0];
const fill = (q, a) => { const p = a.split(' … '); let i = 0; return q.replace(/___/g, () => p[Math.min(i++, p.length - 1)]); };
const isDigits = s => /^[\d.:\s]+$/.test(s);
const strip = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// gleiche Logik wie spoken() in index.html
function spoken(it) {
  if (it.say) return null;
  const a = first(it.a || '');
  if (it.t === 'build') return a;
  if (it.q && it.q.includes('___')) return fill(it.q, a);
  if (it.t === 'type') return isDigits(a) ? (isDigits(it.q) ? null : it.q) : a;
  if (/Spanisch/.test(it.ins)) return a;
  return null;
}
const texts = new Set([ctx.SAMPLE]);
for (const u of ctx.UNITS) {
  for (const it of u.ex) {
    if (it.say) texts.add(it.say);
    const s = spoken(it); if (s) texts.add(s);
    if (it.t === 'match') it.pairs.forEach(p => texts.add(p[0]));
  }
  for (const m of u.theory.matchAll(/<td class="say">([\s\S]*?)<\/td>/g)) texts.add(strip(m[1]));
  for (const m of u.theory.matchAll(/<i>([\s\S]*?)<\/i>/g)) texts.add(strip(m[1]));
}
const out = new Map();
for (const t of texts) { const c = cleanSay(t); if (c) out.set(hash(c.toLowerCase()), c); }
fs.mkdirSync(__dirname + '/audio', { recursive: true });
fs.writeFileSync(__dirname + '/audio/list.tsv', [...out].map(([h, t]) => h + '\t' + t).join('\n') + '\n');
console.log(out.size, 'Texte');
