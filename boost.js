// Körkort Family – "boost" (Dec 14): study style (game route or focus/exam mode), exam date + daily goal,
// friend challenge by link, bookmarks. Loaded after family.js; wraps V.home and V.settings, adds V.duelin.
(() => {
  const { $, esc, T, tr, t, P, S, V } = KF;
  const DAY = 864e5;
  const dq = (p) => (p.dq || {})[KF.today()] || 0;
  const daysTo = (s) => { if (!s) return null; const d = new Date(s + 'T00:00:00'), n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((d - n) / DAY); };
  const fmtDate = (s) => { try { return new Date(s + 'T12:00:00').toLocaleDateString({ sv: 'sv-SE', es: 'es-ES', en: 'en-GB' }[KF.L()], { day: 'numeric', month: 'long' }); } catch (e) { return s; } };
  const save = () => { const p = P(); p.mt = Date.now(); KF.touch(); };
  const focus = (p) => p && p.style === 'focus';
  KF.focusMode = focus;

  // ---------------- exam date and daily goal ----------------
  // Suggested goal: every not-yet-seen question once before the exam, plus reviews. Never below 10.
  function plan(p) {
    const left = daysTo(p.exd), goal = p.goal || 10, all = KF.openIds(Object.assign({}, p, { free: true })).length, seen = Object.keys(p.ans).filter(id => KF.QBY[id]).length;
    const sug = left != null && left > 0 ? Math.max(10, Math.ceil((all - seen) / left / 5) * 5 + 5) : null;
    return { left, goal, today: dq(p), sug, all, seen };
  }
  KF.plan = plan;
  function planSheet() {
    const p = P(), pl = plan(p), min = KF.today();
    KF.modal(`<p class="eyebrow">${esc(tr(T('Din plan', 'Tu plan', 'Your plan')))}</p><h2>${esc(tr(T('När har du provet?', '¿Cuándo es tu examen?', 'When is your test?')))}</h2>
      <p class="small">${esc(tr(T('Kunskapsprovet bokar du hos Trafikverket. Har du inget datum än? Välj ett mål ändå.', 'El examen teórico se reserva en Trafikverket. ¿Aún no tienes fecha? Elige una meta igualmente.', 'You book the theory test with Trafikverket. No date yet? Pick a target anyway.')))}</p>
      <label class="bx-lab">${esc(tr(T('Datum', 'Fecha', 'Date')))}<input type="date" id="bx-d" min="${min}" value="${esc(p.exd || '')}"></label>
      <p style="font-weight:800;margin-top:14px">${esc(tr(T('Frågor per dag', 'Preguntas al día', 'Questions per day')))}</p>
      <div class="bx-chips">${[10, 20, 30, 50].map(n => `<button class="${(p.goal || 10) === n ? 'pri' : 'ghost'}" data-goal="${n}">${n}</button>`).join('')}</div>
      <p class="small" id="bx-sug"></p>
      <div class="row" style="margin-top:14px"><button class="pri grow" id="bx-ok">${esc(t('save') || 'OK')}</button>${p.exd ? `<button class="ghost" id="bx-clr">${esc(tr(T('Ta bort datum', 'Quitar fecha', 'Clear date')))}</button>` : ''}</div>`, (m, close) => {
      let goal = p.goal || 10;
      const sug = () => { const d = m.querySelector('#bx-d').value, pl2 = plan(Object.assign({}, p, { exd: d })); m.querySelector('#bx-sug').textContent = pl2.sug ? tr(T(`Förslag: ${pl2.sug} om dagen för att hinna se alla ${pl2.all} frågor (${pl2.left} dagar kvar).`, `Sugerencia: ${pl2.sug} al día para ver las ${pl2.all} preguntas a tiempo (quedan ${pl2.left} días).`, `Suggestion: ${pl2.sug} a day to see all ${pl2.all} questions in time (${pl2.left} days left).`)) : ''; };
      m.querySelector('#bx-d').oninput = sug; sug();
      m.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { goal = +b.dataset.goal; m.querySelectorAll('[data-goal]').forEach(x => x.className = x === b ? 'pri' : 'ghost'); });
      m.querySelector('#bx-ok').onclick = () => { const d = m.querySelector('#bx-d').value; p.exd = d && d >= min ? d : (p.exd && !d ? '' : p.exd || ''); p.goal = goal; save(); close(); KF.render(); };
      const c = m.querySelector('#bx-clr'); if (c) c.onclick = () => { p.exd = ''; save(); close(); KF.render(); };
    });
  }
  KF.planSheet = planSheet;
  // Daily card: "your questions for today" (spaced review first), one tap from Home, with today's ring,
  // the exam countdown and a small calendar button for the date and goal.
  function planCard(p) {
    const pl = plan(p), pc = Math.min(100, Math.round(100 * pl.today / pl.goal)), done = pl.today >= pl.goal, r = 26, c = 2 * Math.PI * r;
    const nDue = KF.dueIds(p).length, mins = Math.max(5, Math.round(pl.goal / 2)) + ' min';
    const when = pl.left == null ? tr(T('Sätt provdatum', 'Fija la fecha del examen', 'Set your test date'))
      : pl.left < 0 ? tr(T('Provdatumet har passerat', 'La fecha del examen ya pasó', 'The test date has passed'))
      : pl.left === 0 ? tr(T('Provet är i dag – lycka till!', '¡El examen es hoy, suerte!', 'The test is today – good luck!'))
      : tr(T(`Provet om ${pl.left} ${pl.left === 1 ? 'dag' : 'dagar'}`, `Examen en ${pl.left} ${pl.left === 1 ? 'día' : 'días'}`, `Test in ${pl.left} ${pl.left === 1 ? 'day' : 'days'}`));
    return `<div class="card bx-plan"><button class="bx-today" id="bx-today"><svg class="bx-ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${done ? 'var(--ok)' : 'var(--pri)'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * pc / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" font-family="Nunito,sans-serif">${done ? '✓' : pl.today + '/' + pl.goal}</text></svg>
      <span><b>${esc(done ? tr(T('Dagens mål klart! 💪', '¡Meta de hoy cumplida! 💪', "Today's goal done! 💪")) : tr(T(`Dina ${pl.goal} frågor för i dag`, `Tus ${pl.goal} preguntas de hoy`, `Your ${pl.goal} questions today`)))}</b><span class="small">${esc(done ? tr(T('Vill du köra 10 till?', '¿Te animas con 10 más?', 'Fancy 10 more?')) : (nDue ? tr(T(`${mins} · ${nDue} att repetera först`, `${mins} · primero ${nDue} de repaso`, `${mins} · ${nDue} reviews first`)) : tr(T(`${mins} · repetition + nya`, `${mins} · repaso + nuevas`, `${mins} · review + new`))))}</span><span class="small">${esc(p.pts && p.free ? tr(T('🏆 Ger poäng', '🏆 Suman puntos', '🏆 They earn points')) : p.pts ? tr(T('🏆 Räknas för nivån', '🏆 Puntúan para el nivel', '🏆 They count for the level')) : tr(T('🧪 Övning: räknas inte', '🧪 Práctica: no puntúan', '🧪 Practice: they do not count')))}</span></span><span class="bx-play" aria-hidden="true">▶</span></button>
      <button class="bx-date" id="bx-plan">📅 ${esc(when)}${pl.left > 0 ? ' · ' + esc(fmtDate(p.exd)) : ''}</button></div>`;
  }
  const todayRun = () => { const p = P(), pl = plan(p), n = pl.today >= pl.goal ? 10 : Math.min(30, pl.goal - pl.today); const ids = smartIds(p, n);
    if (ids.length) KF.startQuiz({ title: tr(T('Dagens frågor', 'Preguntas de hoy', "Today's questions")), items: ids.map(KF.item), back: 'home', more: 1, remake: () => smartIds(P(), 10).map(KF.item) }); };

  // ---------------- readiness thermometer ----------------
  // Real data only: per area, share of the questions seen whose LAST answer was right, and how many were seen.
  // The overall value appears after 100 different questions from all 5 areas (as before); it is a practice
  // measure, never a prediction. 80 % marks the pass line of the test (52 of 65).
  function thermo(p) {
    const rd = KF.readiness(p), AR = KF.AREAS_N, by = {};
    ['tr', 'ts', 'fm', 'mi', 'pf'].forEach(a => by[a] = { n: 0, seen: 0, ok: 0 });
    Object.keys(KF.QBY).forEach(id => { const q = KF.QBY[id], a = by[q.ar || 'tr']; if (!a) return; a.n++; const x = p.ans[id]; if (x) { a.seen++; if (x[2] === 1) a.ok++; } });
    const seen = Object.values(by).reduce((s, a) => s + a.seen, 0), all = Object.values(by).reduce((s, a) => s + a.n, 0);
    const col = (v) => v == null ? 'var(--line)' : v >= 80 ? 'var(--ok)' : v >= 60 ? '#f2a100' : 'var(--bad)';
    const pc = rd.ok ? rd.pc : null;
    const msg = pc == null ? tr(T(`Svara på ${Math.max(0, 100 - rd.n)} olika frågor till${rd.miss.length ? ' (alla 5 områden)' : ''} så ser du hur redo du är.`, `Responde ${Math.max(0, 100 - rd.n)} preguntas distintas más${rd.miss.length ? ' (de las 5 áreas)' : ''} y verás cómo vas para el examen.`, `Answer ${Math.max(0, 100 - rd.n)} more different questions${rd.miss.length ? ' (all 5 areas)' : ''} to see how ready you are.`))
      : pc >= 80 ? tr(T('Du ligger över godkäntgränsen i övningen. Gör ett helt provtest!', 'Estás por encima del aprobado en la práctica. ¡Haz un simulacro completo!', "You're above the pass line in practice. Do a full mock test!"))
      : tr(T(`${80 - pc} procentenheter kvar till godkänt. Öva mest på: ${tr(AR[rd.weak])}.`, `Te faltan ${80 - pc} puntos para el aprobado. Practica sobre todo: ${tr(AR[rd.weak])}.`, `${80 - pc} points to the pass line. Practise most: ${tr(AR[rd.weak])}.`));
    return `<span class="eyebrow">🌡️ ${esc(tr(T('Är jag redo för provet?', '¿Estoy listo/a para el examen?', 'Am I ready for the test?')))}</span>
      <span class="bx-th"><span class="bx-thbar"><i class="bx-thpass" style="left:80%"><em>${esc(tr(T('Godkänt', 'Aprobado', 'Pass')))}</em></i>${pc != null ? `<b class="bx-thdot" style="left:${pc}%;background:${col(pc)}">${pc}%</b>` : ''}</span></span>
      <span class="small">${esc(msg)}</span>
      <span class="bx-areas">${['tr', 'ts', 'fm', 'mi', 'pf'].map(a => { const x = by[a], v = x.seen >= 5 ? Math.round(100 * x.ok / x.seen) : null;
        return `<span class="bx-arow"><span>${esc(tr(AR[a]))}</span><b style="color:${v == null ? 'var(--soft)' : col(v)}">${v == null ? '–' : v + '%'}</b><span class="bar"><i style="width:${v || 0}%;background:${col(v)}"></i></span><small>${x.seen}/${x.n}</small></span>`; }).join('')}</span>
      <span class="small">${esc(tr(T(`Sett ${seen} av ${all} frågor · ett övningsmått, ingen prognos.`, `Vistas ${seen} de ${all} preguntas · medida de práctica, no predicción.`, `Seen ${seen} of ${all} questions · a practice measure, not a prediction.`)))}</span>`;
  }
  KF.thermo = thermo;

  // ---------------- practice sets ----------------
  // Smart set: due reviews first, then questions never seen, then the ones asked longest ago, so a new round
  // is never the same ten again. What was asked in the last half hour waits until the rest has had its turn.
  function smartIds(p, n, filter = () => true) {
    const open = KF.openIds(p).filter(filter), set = new Set(open), now = Date.now();
    const due = KF.dueIds(p).filter(id => set.has(id)), fresh = KF.shuffle(open.filter(id => !p.ans[id])).sort((a, b) => KF.shownAt(p, a) - KF.shownAt(p, b));
    const weak = open.filter(id => p.ans[id] && !due.includes(id)).sort((a, b) => KF.shownAt(p, a) - KF.shownAt(p, b));
    return KF.shuffle(KF.notJustAsked(p, [...new Set([...due, ...fresh, ...weak])]).slice(0, n));
  }
  KF.smartIds = smartIds;
  // End of a round: say why questions come back once every open one has been answered.
  KF.repeatLine = () => {
    const p = P(), open = KF.openIds(p); if (KF.free(p) || open.some(id => !KF.shownAt(p, id))) return '';
    const all = Object.keys(KF.QBY).length;
    return `<p class="small">🔁 ${esc(tr(T(`Du har redan sett alla ${open.length} frågor som är öppna på din nivå, därför kommer de tillbaka. I fritt läge kan du öva på alla ${all}.`, `Ya has visto las ${open.length} preguntas abiertas en tu nivel, por eso vuelven a salir. En modo libre puedes practicar las ${all}.`, `You have already seen all ${open.length} questions open at your level, so they come back. In free mode you can practise all ${all}.`)))} <button class="linkbtn" data-go="settings">${esc(tr(T('Fritt läge', 'Modo libre', 'Free mode')))} →</button></p>`;
  };
  const practice = (title, ids, back) => { if (!ids.length) return KF.toast(tr(T('Inget att öva här just nu.', 'Nada que practicar aquí ahora mismo.', 'Nothing to practise here right now.'))); KF.startQuiz({ title, items: ids.map(KF.item), back }); };
  const wrongIds = (p) => Object.entries(p.ans).filter(([id, a]) => KF.QBY[id] && a[2] === 0).map(([id]) => id);
  const bmIds = (p) => Object.keys(p.bm || {}).filter(id => p.bm[id] && KF.QBY[id]);
  KF.wrongIds = wrongIds;
  KF.areaSheet = areaSheet;
  function areaSheet() {
    const p = P(), AR = KF.AREAS_N, open = KF.openIds(p);
    const row = (a) => { let n = 0, ok = 0, seen = 0; open.forEach(id => { const q = KF.QBY[id]; if ((q.ar || (q.isSign ? 'tr' : 'tr')) !== a) return; n++; const x = p.ans[id]; if (x) { seen++; if (x[2] === 1) ok++; } });
      const pc = seen ? Math.round(100 * ok / seen) : null;
      return `<button class="card bx-area" data-area="${a}"><span><b>${esc(tr(AR[a]))}</b><span class="small">${seen}/${n} ${esc(tr(T('sedda', 'vistas', 'seen')))}${pc != null ? ` · ${pc} % ${esc(tr(T('rätt senast', 'acertadas la última vez', 'right last time')))}` : ''}</span><span class="bar"><i style="width:${pc || 0}%;background:${pc >= 80 ? 'var(--ok)' : 'var(--pri)'}"></i></span></span><span class="chev">›</span></button>`; };
    KF.modal(`<h2>${esc(tr(T('Öva per område', 'Practicar por área', 'Practise by area')))}</h2><p class="small">${esc(tr(T('De 5 områdena i Trafikverkets kunskapsprov.', 'Las 5 áreas del examen teórico de Trafikverket.', "The 5 areas of Trafikverket's theory test.")))}</p>
      <div class="bx-list">${['tr', 'ts', 'fm', 'mi', 'pf'].map(row).join('')}</div><button class="ghost" id="ar-x" style="margin-top:12px">${esc(t('close'))}</button>`, (m, close) => {
      m.querySelector('#ar-x').onclick = close;
      m.querySelectorAll('[data-area]').forEach(b => b.onclick = () => { close(); const a = b.dataset.area; practice(tr(AR[a]), smartIds(p, 15, id => (KF.QBY[id].ar || 'tr') === a), 'home'); });
    });
  }

  // ---------------- study style ----------------
  function setStyle(st) { const p = P(), was = p.style; p.style = st; if (st === 'focus') p.free = true; else if (was === 'focus') p.free = false; save(); KF.render(); }
  KF.setStyle = setStyle;
  const styleChooser = () => `<section class="card bx-style" id="bx-style"><p class="eyebrow">${esc(tr(T('Hur vill du plugga?', '¿Cómo quieres estudiar?', 'How do you want to study?')))}</p>
    <div class="bx-two"><button class="bx-opt" data-style="game"><span class="bx-ic">🎮</span><b>${esc(tr(T('Spelläge', 'Modo juego', 'Game mode')))}</b><span>${esc(tr(T('Nivåer, priser, garage och utmaningar. Frågorna öppnas steg för steg.', 'Niveles, premios, garaje y retos. Las preguntas se abren paso a paso.', 'Levels, prizes, garage and challenges. Questions open step by step.')))}</span></button>
      <button class="bx-opt" data-style="focus"><span class="bx-ic">🎯</span><b>${esc(tr(T('Provläge', 'Modo examen', 'Exam mode')))}</b><span>${esc(tr(T('Allt öppet direkt, ingen lek. Plan till provdagen, provtest och svaga områden.', 'Todo abierto desde ya, sin juego. Plan hasta el examen, simulacros y áreas débiles.', 'Everything open now, no game. Plan to test day, mocks and weak areas.')))}</span></button></div>
    <p class="small" style="margin:8px 0 0">${esc(tr(T('Du kan byta när som helst i din profil, bilden uppe till höger.', 'Puedes cambiarlo cuando quieras en tu perfil, el icono de arriba a la derecha.', 'You can switch any time in your profile, the picture at the top right.')))}</p></section>`;
  const bindStyle = () => document.querySelectorAll('[data-style]').forEach(b => b.onclick = () => setStyle(b.dataset.style));

  // ---------------- focus home (exam mode, no game) ----------------
  function focusHome() {
    const p = P(), rd = KF.readiness(p), AR = KF.AREAS_N, st = KF.streak(p), pl = plan(p);
    const nWrong = wrongIds(p).length, nBm = bmIds(p).length, nDue = KF.dueIds(p).length;
    const exams = p.exams.filter(e => e.full).slice(-5);
    const act = (id, ic, name, sub, cls = '') => `<button class="bx-act ${cls}" id="${id}"><span class="bx-ic">${ic}</span><span><b>${esc(name)}</b><span class="small">${esc(sub)}</span></span></button>`;
    $('#main').innerHTML = `<div class="wrap bx-focus">
      <div class="greet"><div><h1>${esc(t('hi'))}, ${esc(KF.pname(S.cur))}</h1><p>${esc(tr(T('Provläge · allt öppet', 'Modo examen · todo abierto', 'Exam mode · everything open')))}</p></div>${st ? `<span class="streak">🔥 ${st}</span>` : ''}</div>
      ${planCard(p)}
      <button class="card ready" id="fx-th">${thermo(p)}
        ${exams.length ? `<span class="bx-exams">${exams.map(e => `<i class="${e.pass ? 'ok' : ''}" style="height:${Math.round(100 * e.s / (e.n || 65))}%" title="${e.s}/${e.n}"></i>`).join('')}<span class="small">${esc(tr(T('Senaste provtest', 'Últimos simulacros', 'Last mocks')))}</span></span>` : ''}</button>
      <div class="bx-grid">
        ${act('fx-full', '📝', tr(T('Helt provtest', 'Simulacro completo', 'Full mock test')), '70 · 50 min · 52/65')}
        ${act('fx-short', '⏱️', tr(T('Snabbt prov', 'Examen rápido', 'Quick test')), '20 · 15 min')}
        ${act('fx-area', '🧭', tr(T('Per område', 'Por área', 'By area')), tr(T('5 områden', 'Las 5 áreas', 'All 5 areas')))}
        ${act('fx-wrong', '↺', tr(T('Mina fel', 'Mis fallos', 'My mistakes')), String(nWrong))}
        ${act('fx-bm', '★', tr(T('Sparade', 'Guardadas', 'Saved')), String(nBm))}
        ${act('fx-duel', '⚔️', tr(T('Utmana en kompis', 'Reta a un amigo', 'Challenge a friend')), tr(T('10 frågor', '10 preguntas', '10 questions')))}
      </div>
      <div class="row" style="margin-top:12px"><button class="ghost grow" data-go="signs">🚸 ${esc(tr(T('Vägmärken', 'Señales', 'Signs')))}</button><button class="ghost grow" data-go="theory">📘 ${esc(tr(T('Teori', 'Teoría', 'Theory')))}</button></div>
      <p class="small center" style="margin-top:14px"><button class="linkbtn" data-style="game">🎮 ${esc(tr(T('Byt till spelläge', 'Cambiar a modo juego', 'Switch to game mode')))}</button></p></div>`;
    bindStyle();
    $('#bx-plan').onclick = planSheet; $('#bx-today').onclick = todayRun; $('#fx-th').onclick = areaSheet;
    $('#fx-full').onclick = () => KF.examStart(true);
    $('#fx-short').onclick = () => KF.examStart(false);
    $('#fx-area').onclick = areaSheet;
    $('#fx-wrong').onclick = () => practice(tr(T('Mina fel', 'Mis fallos', 'My mistakes')), KF.shuffle(wrongIds(p)).slice(0, 20), 'home');
    $('#fx-bm').onclick = () => practice(tr(T('Sparade', 'Guardadas', 'Saved')), KF.shuffle(bmIds(p)).slice(0, 20), 'home');
    $('#fx-duel').onclick = duelNew;
  }

  // ---------------- home and me wrappers ----------------
  const gameHome = V.home;
  V.home = () => {
    if (pending()) { KF.go('duelin'); return; }
    const p = P();
    if (focus(p)) return focusHome();
    gameHome();
    const hero = document.querySelector('.home2 .lvhero'); if (!hero) return;
    const fresh = !p.style && Object.keys(p.ans).length < 30;
    hero.insertAdjacentHTML('afterend', `${fresh ? styleChooser() : ''}${planCard(p)}`);
    if (fresh) hero.parentNode.insertBefore(document.getElementById('bx-style'), hero);
    const sk = document.querySelector('.home2 .streak'); if (sk && KF.streak(p) >= 2) { sk.setAttribute('role', 'button'); sk.tabIndex = 0; sk.title = tr(T('Dela', 'Compartir', 'Share')); sk.onclick = () => shareCard({ emoji: '🔥', eyebrow: tr(T('Studiestreak', 'Racha de estudio', 'Study streak')), big: String(KF.streak(p)), title: tr(T('dagar i rad', 'días seguidos', 'days in a row')), sub: KF.pname(S.cur) }); }
    bindStyle();
    $('#bx-plan').onclick = planSheet; $('#bx-today').onclick = todayRun;
  };
  const profView = V.profiles;
  V.profiles = () => { profView(); const d = pending(); if (!d) return; const w = document.querySelector('#main .wrap');
    if (w) w.insertAdjacentHTML('afterbegin', `<div class="card" style="margin-bottom:14px;border-color:var(--acc)"><b>⚔️ ${esc(tr(T(`${d.n} utmanar dig!`, `¡${d.n} te reta!`, `${d.n} challenges you!`)))}</b><p class="small" style="margin:4px 0 0">${esc(tr(T('Välj eller skapa din profil, så börjar utmaningen.', 'Elige o crea tu perfil y empieza el reto.', 'Pick or create your profile and the challenge starts.')))}</p></div>`); };
  const playView = V.play;
  V.play = () => { playView(); const tl = document.querySelector('#main .tiles'); if (!tl) return;
    tl.insertAdjacentHTML('afterbegin', `<button class="tile" id="pl-duel"><span style="font-size:30px;line-height:1">⚔️</span><span>${esc(tr(T('Utmana en kompis', 'Reta a un amigo', 'Challenge a friend')))}<br><small>${esc(tr(T('Samma 10 frågor, skicka länken', 'Las mismas 10 preguntas, envía el enlace', 'Same 10 questions, send the link')))}</small></span></button>`);
    $('#pl-duel').onclick = duelNew; };
  const meView = V.settings;
  V.settings = () => {
    meView();
    const w = document.querySelector('#main .wrap'); if (!w) return;
    const p = P(), card = document.createElement('div'); card.className = 'card'; card.style.marginBottom = '14px';
    card.innerHTML = `<h3>${esc(tr(T('Studieläge', 'Estilo de estudio', 'Study style')))}</h3><div class="bx-chips"><button class="${focus(p) ? 'ghost' : 'pri'}" data-style="game">🎮 ${esc(tr(T('Spelläge', 'Modo juego', 'Game mode')))}</button><button class="${focus(p) ? 'pri' : 'ghost'}" data-style="focus">🎯 ${esc(tr(T('Provläge', 'Modo examen', 'Exam mode')))}</button></div>
      <p class="small">${esc(tr(T('Provläge öppnar alla frågor och provet direkt men vinner inga nivåer eller priser.', 'El modo examen abre todas las preguntas y el simulacro ya, pero no gana niveles ni premios.', 'Exam mode opens every question and the mock now, but wins no levels or prizes.')))}</p>
      <label class="row" style="font-weight:800;flex-wrap:nowrap;margin:10px 0"><input type="checkbox" id="me-share" style="width:22px;height:22px;flex:none" ${p.noStats ? '' : 'checked'}> 📊 ${esc(tr(T('Dela min statistik med föräldrarna i familjen', 'Compartir mis estadísticas con los padres de la familia', 'Share my statistics with the parents in the family')))}</label>
      <p class="small" style="margin-top:-6px">${esc(tr(T('Dagar, svar och provresultat. Om du stänger av ser de bara din nivå.', 'Días, respuestas y resultados de simulacros. Si lo desactivas, solo verán tu nivel.', 'Days, answers and mock results. If you switch it off, they only see your level.')))}</p>
      <button class="ghost" id="me-plan">📅 ${esc(p.exd ? tr(T('Provdatum', 'Fecha del examen', 'Test date')) + ': ' + fmtDate(p.exd) : tr(T('Sätt provdatum och dagsmål', 'Fijar fecha del examen y meta diaria', 'Set test date and daily goal')))}</button>`;
    const fr = document.getElementById('me-free'), fc = fr && fr.closest('.card'); if (fc) fc.before(card); else w.append(card);
    bindStyle(); card.querySelector('#me-plan').onclick = planSheet;
    card.querySelector('#me-share').onchange = (e) => { p.noStats = !e.target.checked; save(); KF.toast(tr(e.target.checked ? T('Din statistik delas med föräldrarna.', 'Tus estadísticas se comparten con los padres.', 'Your statistics are shared with the parents.') : T('Föräldrarna ser bara din nivå.', 'Los padres solo verán tu nivel.', 'Parents will only see your level.')), '📊 '); };
  };

  // ---------------- bookmarks (star in the quiz) ----------------
  KF.isBm = (id) => !!(P().bm || {})[id];
  KF.toggleBm = (id) => { const p = P(); p.bm = p.bm || {}; if (p.bm[id]) delete p.bm[id]; else p.bm[id] = 1; save(); return !!p.bm[id]; };


  // ---------------- share card (Instagram/TikTok story, WhatsApp) ----------------
  // A 1080×1920 PNG drawn on a canvas in the profile's palette. Shared as a file where the phone allows it
  // (iPhone/Android share sheet), otherwise downloaded. No personal data beyond the first name the player chose.
  async function shareCard(o) {
    try { await Promise.all([document.fonts.load('600 120px Fredoka'), document.fonts.load('800 40px Nunito')]); } catch (e) { }
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const cs = getComputedStyle(document.documentElement), v = (k, d) => (cs.getPropertyValue(k).trim() || d);
    const pri = v('--pri', '#7650e8'), acc = v('--acc', '#c8f26c');
    const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, pri); bg.addColorStop(1, '#141127'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.globalAlpha = .18; g.fillStyle = acc; g.beginPath(); g.arc(W - 80, 260, 360, 0, 7); g.fill(); g.beginPath(); g.arc(80, H - 300, 300, 0, 7); g.fill(); g.globalAlpha = 1;
    // road
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, H - 520, W, 200); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 10; g.setLineDash([70, 50]); g.beginPath(); g.moveTo(0, H - 420); g.lineTo(W, H - 420); g.stroke(); g.setLineDash([]);
    const logo = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'icons/mark-128.png'; });
    if (logo) { g.save(); g.beginPath(); g.roundRect ? g.roundRect(90, 120, 130, 130, 34) : g.rect(90, 120, 130, 130); g.clip(); g.drawImage(logo, 90, 120, 130, 130); g.restore(); }
    g.fillStyle = '#fff'; g.font = '600 64px Fredoka, sans-serif'; g.textBaseline = 'middle'; g.fillText('Körkort Family', 250, 185);
    const wrap = (text, x, y, max, lh) => { const w = String(text).split(' '); let line = '', yy = y; for (const x1 of w) { const t1 = line ? line + ' ' + x1 : x1; if (g.measureText(t1).width > max && line) { g.fillText(line, x, yy); line = x1; yy += lh; } else line = t1; } g.fillText(line, x, yy); return yy; };
    g.textAlign = 'center'; g.font = '120px sans-serif'; g.fillText(o.emoji || '🏆', W / 2, 520);
    g.fillStyle = acc; g.font = '800 46px Nunito, sans-serif'; g.fillText(String(o.eyebrow || '').toUpperCase(), W / 2, 680);
    g.fillStyle = '#fff'; g.font = '600 220px Fredoka, sans-serif'; g.fillText(o.big || '', W / 2, 880);
    g.font = '600 76px Fredoka, sans-serif'; let y = wrap(o.title || '', W / 2, 1060, W - 160, 92);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '700 44px Nunito, sans-serif'; if (o.sub) wrap(o.sub, W / 2, y + 100, W - 200, 58);
    g.fillStyle = acc; g.font = '800 44px Nunito, sans-serif'; g.fillText(tr(T('Plugga körkortsteori på svenska, spanska eller engelska', 'Estudia el carnet sueco en sueco, español o inglés', 'Study the Swedish theory test in Swedish, Spanish or English')), W / 2, H - 230, W - 120);
    g.fillStyle = '#fff'; g.font = '700 40px Nunito, sans-serif'; g.fillText((location.host || 'korkortresaapp.github.io') + location.pathname.replace(/index\.html$/, ''), W / 2, H - 160, W - 120);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')); if (!blob) return;
    const file = new File([blob], 'korkort-family.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: o.text || '' }); } catch (e) { } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'korkort-family.png'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    KF.toast(tr(T('Bilden är sparad – lägg upp den i din story!', 'Imagen guardada: ¡súbela a tu historia!', 'Image saved – post it to your story!')), '📸 ');
  }
  KF.shareCard = shareCard;
  // Any button with data-card='{"big":…}' shares a card (used in result screens).
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-card]'); if (!b) return; try { shareCard(JSON.parse(b.dataset.card)); } catch (x) { } });
  KF.cardBtn = (o, label) => `<button class="ghost bx-card" data-card='${esc(JSON.stringify(o))}'>📸 ${esc(label || tr(T('Dela som bild', 'Compartir imagen', 'Share as image')))}</button>`;

  // ---------------- friend challenge (no server: everything is in the link) ----------------
  const b64e = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
  const DKEY = 'korkortFamily.duel';
  const pending = () => { try { return JSON.parse(localStorage.getItem(DKEY) || 'null'); } catch (e) { return null; } };
  // A link like …#duel=<data> is stored and the hash cleared before the app starts, so it survives choosing a profile.
  const catchDuel = () => { const m = location.hash.match(/^#duel=([\w-]+)/); if (!m) return; try { const d = b64d(m[1]); if (Array.isArray(d.i) && d.i.length) { localStorage.setItem(DKEY, JSON.stringify(d)); history.replaceState(null, '', location.pathname + location.search + '#duelin'); } } catch (e) { } };
  catchDuel(); window.addEventListener('hashchange', catchDuel); // runs before the app's own hashchange handler
  const link = (d) => location.origin + location.pathname + '#duel=' + b64e(d);
  function share(d) {
    const text = tr(T(`Jag fick ${d.s}/${d.i.length} på Körkort-utmaningen. Klarar du mer? 🚗`, `He sacado ${d.s}/${d.i.length} en el reto de Körkort. ¿Me superas? 🚗`, `I got ${d.s}/${d.i.length} in the Körkort challenge. Can you beat me? 🚗`)), url = link(d);
    if (navigator.share) { navigator.share({ title: 'Körkort Family', text, url }).catch(() => { }); return; }
    const all = text + ' ' + url;
    (navigator.clipboard ? navigator.clipboard.writeText(all) : Promise.reject()).then(() => KF.toast(tr(T('Länken är kopierad – klistra in den i en chatt.', 'Enlace copiado: pégalo en un chat.', 'Link copied – paste it in a chat.')), '🔗 '))
      .catch(() => KF.modal(`<h2>${esc(tr(T('Dela länken', 'Comparte el enlace', 'Share the link')))}</h2><textarea readonly rows="4" style="width:100%">${esc(all)}</textarea><button class="pri" id="sh-x" style="margin-top:10px">OK</button>`, (m, c) => { m.querySelector('#sh-x').onclick = c; m.querySelector('textarea').select(); }));
  }
  const me = () => ({ n: KF.pname(S.cur).slice(0, 16), e: P().emo || '' });
  function runDuel(ids, vs) {
    const items = ids.filter(id => KF.QBY[id]).map(KF.item);
    KF.graded(() => KF.startQuiz({ title: vs ? tr(T(`Utmaning mot ${vs.n}`, `Reto contra ${vs.n}`, `Challenge vs ${vs.n}`)) : tr(T('Utmana en kompis', 'Reta a un amigo', 'Challenge a friend')), items, back: 'home', graded: true,
      onDone: (pct, Q) => duelEnd(Q, ids, vs) }));
  }
  KF.runDuel = (ids, vs) => runDuel(ids, vs);
  KF.duelNew = () => duelNew();
  function duelNew() { const p = P(); runDuel(KF.shuffle(KF.openIds(p).filter(id => !KF.QBY[id].isSign || Math.random() < .3)).slice(0, 10), null); }
  function duelEnd(Q, ids, vs) {
    if (!Q.saved) { Q.saved = true; KF.addXp(10); KF.touch(); KF.badges(); KF.sfx && KF.sfx(vs && vs.s != null && Q.right > vs.s ? 'win' : 'done'); if (vs && !vs.from) localStorage.removeItem(DKEY); KF.onDuelDone && KF.onDuelDone(Q, ids, vs); }
    if (vs && vs.s == null) return single(Q, vs);
    const mine = Object.assign({ i: ids, s: Q.right }, me()), n = Q.items.length;
    const verdict = !vs ? tr(T('Skicka länken – din kompis får exakt samma frågor.', 'Envía el enlace: tu amigo tendrá exactamente las mismas preguntas.', 'Send the link – your friend gets exactly the same questions.'))
      : Q.right > vs.s ? tr(T(`Du vann mot ${vs.n}! 🏆`, `¡Has ganado a ${vs.n}! 🏆`, `You beat ${vs.n}! 🏆`)) : Q.right === vs.s ? tr(T('Oavgjort! 🤝', '¡Empate! 🤝', "It's a draw! 🤝")) : tr(T(`${vs.n} vann den här gången. Revansch?`, `Esta vez gana ${vs.n}. ¿Revancha?`, `${vs.n} wins this time. Rematch?`));
    $('#main').innerHTML = `<div class="wrap qcard"><div class="result bx-duelres">${vs ? `<div class="bx-vs"><span><i>${esc(mine.e || '🙂')}</i><b>${Q.right}</b><small>${esc(mine.n)}</small></span><em>VS</em><span><i>${esc(vs.e || '🙂')}</i><b>${vs.s}</b><small>${esc(vs.n)}</small></span></div>` : `<b>${Q.right} / ${n}</b>`}
      <h2>${esc(verdict)}</h2></div>
      <div class="row center" style="margin-top:16px">${!vs && KF.inboxOk && KF.inboxOk() ? `<button class="pri" id="dl-ib">⚔️ ${esc(tr(T('Skicka till familj/vänner', 'Enviar a familia/amigos', 'Send to family/friends')))}</button>` : ''}<button class="acc" id="dl-share">📤 ${esc(vs ? tr(T('Skicka ditt resultat', 'Envía tu resultado', 'Send your result')) : tr(T('Dela utmaningen', 'Compartir el reto', 'Share the challenge')))}</button>
        ${KF.cardBtn({ emoji: vs ? (Q.right > vs.s ? '🏆' : Q.right === vs.s ? '🤝' : '⚔️') : '⚔️', eyebrow: tr(T('Körkort-utmaning', 'Reto Körkort', 'Körkort challenge')), big: vs ? `${Q.right}–${vs.s}` : `${Q.right}/${n}`, title: vs ? `${mine.n} vs ${vs.n}` : tr(T('Kan du slå mig?', '¿Me superas?', 'Can you beat me?')) })}<button class="ghost" id="dl-new">${esc(tr(T('Ny utmaning', 'Nuevo reto', 'New challenge')))}</button><button class="ghost" data-go="home">${esc(t('continue'))}</button></div>
      <h2 style="margin-top:18px">${esc(t('review'))}</h2>${Q.items.map((x, k) => { const v = x.v[KF.L()], ok = x.pick === 0; return `<div class="card" style="margin:10px 0;border-color:${ok ? 'var(--ok)' : 'var(--bad)'}">${x.q.sign ? `<div style="width:56px;height:56px;margin-bottom:6px">${KF_SIGN[x.q.sign].svg}</div>` : ''}${x.q.ph ? KF.photoImg(x.q, true) : ''}<p style="font-weight:800;margin:0">${k + 1}. ${esc(v.q)}</p>${ok ? '' : `<p class="small" style="margin:4px 0 0">${esc(t('rightAnswer'))}: <b>${esc(v.opts[0])}</b></p>`}</div>`; }).join('')}</div>`;
    $('#dl-share').onclick = () => share(mine);
    const ib = $('#dl-ib'); if (ib) ib.onclick = () => KF.challengeIds(ids, Q.right);
    $('#dl-new').onclick = duelNew;
  }
  function single(Q, vs) {
    const x = Q.items[0], v = x.v[KF.L()], ok = Q.right === 1;
    $('#main').innerHTML = `<div class="wrap qcard"><div class="result" style="background:${ok ? 'var(--ok)' : 'var(--pri)'}"><h2>${esc(ok ? tr(T('Rätt! 🎉', '¡Correcto! 🎉', 'Right! 🎉')) : tr(T('Inte den här gången', 'Esta vez no', 'Not this time')))}</h2>
      <p>${esc(tr(T(`${vs.n} får veta ditt svar.`, `${vs.n} verá tu resultado.`, `${vs.n} will see your result.`)))}</p></div>
      <div class="card" style="margin-top:14px"><p style="font-weight:800">${esc(v.q)}</p><p>${esc(t('rightAnswer'))}: <b>${esc(v.opts[0])}</b></p><p class="small">${esc(v.ex)}</p></div>
      <div class="row center" style="margin-top:14px"><button class="pri" data-go="family">${esc(t('continue'))}</button></div></div>`;
  }
  V.duelin = () => {
    const d = pending(); if (!d) { KF.go('home'); return; }
    const ids = d.i.filter(id => KF.QBY[id]);
    $('#main').innerHTML = `<div class="wrap"><section class="hero bx-hero" style="text-align:center"><p class="eyebrow">${esc(tr(T('Du har blivit utmanad', 'Te han retado', "You've been challenged")))}</p>
      <div class="bx-vs"><span><i>${esc(d.e || '🙂')}</i><b>${Number(d.s) || 0}</b><small>${esc(String(d.n || '?').slice(0, 16))}</small></span><em>VS</em><span><i>${esc(P().emo || '🙂')}</i><b>?</b><small>${esc(KF.pname(S.cur))}</small></span></div>
      <h2>${esc(tr(T(`${ids.length} frågor. Kan du slå ${d.n}?`, `${ids.length} preguntas. ¿Puedes ganar a ${d.n}?`, `${ids.length} questions. Can you beat ${d.n}?`)))}</h2>
      <button class="acc go" id="di-go">${esc(tr(T('Kör!', '¡Vamos!', "Let's go!")))}</button></section>
      <p class="center" style="margin-top:12px"><button class="linkbtn" id="di-no">${esc(tr(T('Inte nu', 'Ahora no', 'Not now')))}</button></p></div>`;
    $('#di-go').onclick = () => runDuel(ids, { n: String(d.n || '?').slice(0, 16), e: d.e || '', s: Number(d.s) || 0 });
    $('#di-no').onclick = () => { localStorage.removeItem(DKEY); KF.go('home'); };
  };
})();
