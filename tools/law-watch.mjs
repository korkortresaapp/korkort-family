// Körkort Family – monthly check of the Swedish rules the questions cite (Dec 14, 2026).
// For every source in KF_SOURCES that points to data.riksdagen.se (trafikförordningen, vägmärkesförordningen,
// körkortslagen …) it downloads the current consolidated text, compares it paragraph by paragraph with the
// snapshot in tools/law-watch/, and lists the questions that cite a changed paragraph.
//
//   node tools/law-watch.mjs            report only (writes nothing)
//   node tools/law-watch.mjs --update   report, then save the new texts as the snapshot
//
// Run from the repository root. Needs Node 18+ (fetch). No other dependencies.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = process.cwd(), SNAP = path.join(ROOT, 'tools', 'law-watch');
const update = process.argv.includes('--update');

// 1. Load the question files exactly as index.html does, in a sandbox with a fake window.
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(f => /^(i18n|signs|marks|questions|laws)/.test(f));
const ctx = { window: {}, console, document: { currentScript: null } };
ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of files) { try { vm.runInContext(`with (window) {\n${fs.readFileSync(path.join(ROOT, f), 'utf8')}\n}`, ctx, { filename: f }); } catch (e) { console.error('skip', f, e.message); } }
const W = ctx.window, QS = W.KF_QUESTIONS || [], SRC = W.KF_SOURCES || {};

// 2. Which sources are laws on riksdagen.se.
const laws = {};
for (const [k, s] of Object.entries(SRC)) {
  const m = /data\.riksdagen\.se\/dokument\/(sfs-\d+-\d+)/.exec(s.u || ''); if (!m) continue;
  (laws[m[1]] = laws[m[1]] || { name: s.n, keys: [] }).keys.push(k);
}

// 3. Split a law text into paragraphs: "3:18" -> text. Chapter headings look like "3 kap. Title".
function split(txt) {
  const out = {}; let kap = '0', cur = null;
  const head = /^Ändrad:\s*t\.o\.m\.\s*SFS\s*(\S+)/m.exec(txt);
  for (const line of txt.split(/\r?\n/)) {
    const k = /^(\d+ ?[a-z]?) kap\. [A-ZÅÄÖ]/.exec(line);
    if (k) { kap = k[1].replace(' ', ''); cur = null; continue; }
    const p = /^(\d+ ?[a-z]?) § /.exec(line);
    if (p) { cur = kap + ':' + p[1].replace(' ', ''); out[cur] = (out[cur] ? out[cur] + '\n' : '') + line; continue; }
    if (cur) out[cur] += '\n' + line;
  }
  for (const k in out) out[k] = out[k].replace(/\s+/g, ' ').trim();
  return { upto: head ? head[1] : '?', par: out };
}
const label = (id) => { const [k, p] = id.split(':'); return (k === '0' ? '' : k + ' kap. ') + p + ' §'; };
const cites = (q, id) => { const [k, p] = id.split(':'); const all = JSON.stringify(q.t);
  const re = k === '0' ? new RegExp(`(^|[^\\d])${p} §`) : new RegExp(`${k} kap\\.? ${p} §|${k}:${p}([^\\d]|$)`); return re.test(all); };

// 4. Compare and report.
fs.mkdirSync(SNAP, { recursive: true });
const lines = [`# Control mensual de normas – ${new Date().toISOString().slice(0, 10)}`, ''];
let changedAny = false;
for (const [sfs, law] of Object.entries(laws)) {
  const r = await fetch(`https://data.riksdagen.se/dokument/${sfs}.text`);
  if (!r.ok) { lines.push(`- ${law.name}: no se pudo descargar (${r.status})`); continue; }
  const txt = await r.text(), now = split(txt), file = path.join(SNAP, sfs + '.txt');
  const qs = QS.filter(q => law.keys.includes(q.src));
  if (!fs.existsSync(file)) { lines.push(`- ${law.name}: primera foto guardada (cambios hasta SFS ${now.upto}). ${qs.length} preguntas usan esta fuente.`); if (update) fs.writeFileSync(file, txt); continue; }
  const old = split(fs.readFileSync(file, 'utf8'));
  if (old.upto === now.upto && JSON.stringify(old.par) === JSON.stringify(now.par)) { lines.push(`- ${law.name}: sin cambios (hasta SFS ${now.upto}).`); continue; }
  changedAny = true;
  const ids = new Set([...Object.keys(old.par), ...Object.keys(now.par)]), ch = [...ids].filter(i => old.par[i] !== now.par[i]);
  lines.push(`- **${law.name}: CAMBIADA** (antes hasta SFS ${old.upto}, ahora hasta SFS ${now.upto}). Párrafos cambiados: ${ch.length}.`);
  for (const i of ch) {
    // A question is hit if its text cites the paragraph or laws.js lists it (KF_LAW: 'TF 3:24,VMF 2:6').
    const LAW = W.KF_LAW || {}, inLaw = (q) => String(LAW[q.id] || '').split(',').some(r => law.keys.some(k => r.trim() === `${k} ${i}`));
    const hit = QS.filter(q => (law.keys.includes(q.src) && cites(q, i)) || inLaw(q)).map(q => q.id);
    const kind = !old.par[i] ? 'nuevo' : !now.par[i] ? 'derogado' : 'modificado';
    lines.push(`  - ${label(i)} (${kind})${hit.length ? ': **preguntas que lo citan: ' + hit.join(', ') + '**' : ''}`);
  }
  if (update) fs.writeFileSync(file, txt);
}
lines.push('', changedAny ? 'Hay cambios: revisar las preguntas marcadas y las que usan esa fuente sin citar el párrafo.' : 'Ningún cambio en las leyes vigiladas.');
console.log(lines.join('\n'));
