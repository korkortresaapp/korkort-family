// Körkort Family – the theory guide (Valeria, Dec 25): choose how long you want to learn, start with the 2-minute
// summary and go on in short sections that get more advanced. It continues where the player left off.
// Path: the five area summaries, then the basic chapters (d 2), then the law and tricky cases (d 3), one area at a time in turn.
// Read items live in p.thr (chapter id, or q_<area> for a summary), the same ticks as the chapter list.
(() => {
  const { $, esc, T, tr, t, P, S, V, L } = KF;
  const li = () => ({ sv: 0, es: 1, en: 2 }[L()]);
  const TH = () => window.KF_THEORY || [], area = (ar) => tr(KF.AREAS_N[ar]);
  const TIMES = [2, 5, 10, 20], WPM = 180;
  const STAGE = [['⚡', T('Sammanfattning', 'Resumen', 'Summary')], ['🌱', T('Grunderna', 'Lo básico', 'The basics')], ['🎯', T('Avancerat', 'Avanzado', 'Advanced')]];
  const parts = (x) => x.s === 0 ? [x.d.intro, ...x.d.pts] : [x.d.t, ...x.d.p, x.d.ex, x.d.trap].filter(Boolean);
  const mins = (x) => parts(x).map(a => a[li()]).join(' ').split(/\s+/).length / WPM;
  const title = (x) => x.s === 0 ? area(x.ar) : x.d.t[li()];
  function path() {
    const out = TH().map(a => ({ id: 'q_' + a.ar, ar: a.ar, s: 0, d: a }));
    [2, 3].forEach((d, k) => { const by = TH().map(a => ((window.KF_THEORY_DEEP || {})[a.ar] || []).filter(c => c.d === d).map(c => ({ id: c.id, ar: a.ar, s: k + 1, d: c })));
      for (let i = 0; by.some(l => l[i]); i++) by.forEach(l => { if (l[i]) out.push(l[i]); }); });
    return out;
  }
  const read = (x) => !!(P().thr || {})[x.id];
  const mark = (x) => { const p = P(); p.thr = p.thr || {}; if (!p.thr[x.id]) { p.thr[x.id] = 1; KF.touch(); } };

  // The next unread items that fit in the time; when everything is read, the path starts again as a review.
  function pick(min, not = []) {
    const all = path(), left = all.filter(x => !read(x) && !not.includes(x.id)), src = left.length ? left : all, out = []; let sum = 0;
    for (const x of src) { const m = mins(x); if (out.length && sum + m > min * 1.15) break; out.push(x); sum += m; }
    return { items: out, again: !left.length };
  }
  let ses = null; // { min, items, i, who, again }
  const begin = (min) => { const r = pick(min); ses = { min, items: r.items, i: 0, who: S.cur, again: r.again }; KF.hush(); KF.go('study'); };
  KF.studyStart = begin;

  const timeRow = () => `<div class="stimes" role="group" aria-label="${esc(tr(T('Hur länge vill du lära dig?', '¿Cuánto tiempo quieres aprender?', 'How long do you want to learn?')))}">${TIMES.map(m => `<button class="pri" data-min="${m}"><b>${m}</b> min</button>`).join('')}</div>`;
  const wireTimes = () => document.querySelectorAll('[data-min]').forEach(b => b.onclick = () => begin(+b.dataset.min));
  const stages = () => { const all = path(); return `<div class="sstages">${STAGE.map(([ic, n], s) => { const l = all.filter(x => x.s === s), k = l.filter(read).length; return `<div${k === l.length ? ' class="ok"' : ''}><span>${ic} ${esc(tr(n))}</span><span class="bar"><i style="width:${Math.round(100 * k / l.length)}%"></i></span><small>${k === l.length ? '✓ ' : ''}${k}/${l.length}</small></div>`; }).join('')}</div>`; };

  // The guide opens the theory page; the 2-minute summary and the full list follow below it.
  const theory = V.theory;
  V.theory = () => {
    theory(); const j = document.querySelector('.thjump'); if (!j) return;
    const next = path().find(x => !read(x));
    j.insertAdjacentHTML('afterend', `<section class="card sguide"><h2>🧭 ${esc(tr(T('Hur länge vill du lära dig?', '¿Cuánto tiempo quieres aprender?', 'How long do you want to learn?')))}</h2>
      ${timeRow()}<p class="small">${next ? `${esc(tr(T('Nästa', 'Sigue', 'Next')))}: ${STAGE[next.s][0]} <b>${esc(title(next))}</b>` : `🏁 ${esc(tr(T('Du har läst allt. Välj en tid och repetera.', 'Has leído todo. Elige un tiempo para repasar.', 'You have read everything. Choose a time to review.')))}`}</p>${stages()}</section>`);
    wireTimes();
  };

  V.study = () => {
    if (!ses || ses.who !== S.cur) return V.theory();
    const s = ses, li0 = li(), main = $('#main');
    if (s.i >= s.items.length) return finish();
    const x = s.items[s.i], left = Math.max(1, Math.round(s.items.slice(s.i).reduce((n, y) => n + mins(y), 0))), last = s.i === s.items.length - 1;
    const body = x.s === 0
      ? `<p>${esc(x.d.intro[li0])}</p><ol class="thpts" style="--t1:${x.d.col[0]};--t2:${x.d.col[1]}">${x.d.pts.map(a => `<li><span>${esc(a[li0])}</span><small>${KF.srcLink(a[3])}</small></li>`).join('')}</ol>`
      : `${x.d.p.map(a => `<p>${esc(a[li0])}</p>`).join('')}<div class="thbox thex"><b>💡 ${esc(tr(T('Exempel', 'Ejemplo', 'Example')))}</b><p>${esc(x.d.ex[li0])}</p></div>
        ${x.d.trap ? `<div class="thbox thtrap"><b>⚠️ ${esc(tr(T('Vanlig fälla', 'Trampa típica', 'Common trap')))}</b><p>${esc(x.d.trap[li0])}</p></div>` : ''}<p class="small">${x.d.law ? esc(x.d.law) + ' · ' : ''}${KF.srcLink(x.d.src)}</p>`;
    main.innerHTML = `<div class="wrap sread"><div class="qhead"><button class="ghost" data-go="theory" aria-label="${esc(t('close'))}">✕</button><span>${s.i + 1} / ${s.items.length}</span><span class="small">${esc(tr(T(`cirka ${left} min kvar`, `quedan unos ${left} min`, `about ${left} min left`)))}</span></div>
      <div class="prog"><i style="width:${100 * s.i / s.items.length}%"></i></div>
      <span class="eyebrow">${STAGE[x.s][0]} ${esc(tr(STAGE[x.s][1]))}${x.s ? ' · ' + esc(area(x.ar)) : ''}</span><h1>${esc(title(x))}</h1>${body}
      <button class="ghost" id="st-say">🔊 ${esc(t('listen'))}</button>
      <div class="qbar">${s.i ? `<button class="ghost" id="st-b" aria-label="${esc(tr(T('Föregående', 'Anterior', 'Previous')))}">←</button>` : ''}<button class="pri qnext" id="st-n">${esc(last ? tr(T('Klar', 'Terminar', 'Finish')) : t('next'))}</button></div></div>`;
    $('#st-say').onclick = () => { KF.hush(); KF.speak((x.s === 0 ? title(x) + '. ' : '') + parts(x).map(a => a[li0]).join(' '), L()); };
    $('#st-n').onclick = () => { KF.hush(); mark(x); s.i++; V.study(); KF.top(); };
    if ($('#st-b')) $('#st-b').onclick = () => { KF.hush(); s.i--; V.study(); KF.top(); };
    KF.mid = () => ({ label: T('Tillbaka till guiden', 'Volver a la guía', 'Back to the guide'), resume: () => { ses = s; } });
  };
  function finish() {
    const s = ses, ars = [...new Set(s.items.map(x => x.ar))], p = P(), next = path().find(x => !read(x)); KF.mid = null;
    // Practice on the areas just read: unanswered questions first.
    const ids = KF.shuffle(KF.openIds(p).filter(id => ars.includes(KF.QBY[id].ar))).sort((a, b) => !!p.ans[a] - !!p.ans[b]).slice(0, 5);
    $('#main').innerHTML = `<div class="wrap"><div class="card center"><p style="font-size:44px;margin:6px 0">🎉</p><h1>${esc(tr(T('Bra jobbat!', '¡Bien hecho!', 'Well done!')))}</h1>
      <p>${esc(tr(T(`Du läste ${s.items.length} korta avsnitt.`, `Has leído ${s.items.length} ${s.items.length === 1 ? 'sección corta' : 'secciones cortas'}.`, `You read ${s.items.length} short section${s.items.length === 1 ? '' : 's'}.`)))}</p>${stages()}</div>
      <div class="card"><h2>${esc(tr(T('Vill du fortsätta?', '¿Quieres seguir?', 'Want to go on?')))}</h2>${next ? `<p class="small">${esc(tr(T('Nästa', 'Sigue', 'Next')))}: ${STAGE[next.s][0]} <b>${esc(title(next))}</b></p>` : ''}${timeRow()}</div>
      <button class="ghost" data-go="theory" style="width:100%;margin-top:12px">${esc(tr(T('Till teorin', 'Volver a Teoría', 'Back to theory')))}</button>
      ${ids.length ? `<div class="qbar"><button class="pri qnext" id="st-q">${esc(tr(T(`Öva ${ids.length} frågor (utan poäng)`, `Practicar ${ids.length} preguntas (sin puntos)`, `Practise ${ids.length} questions (no points)`)))}</button></div>` : ''}</div>`;
    wireTimes();
    if ($('#st-q')) $('#st-q').onclick = () => KF.startQuiz({ title: tr(T('Teori', 'Teoría', 'Theory')), items: ids.map(KF.item), back: 'theory', practice: true });
  }
})();
