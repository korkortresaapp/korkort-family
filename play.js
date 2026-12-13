// Körkort Family – learn by playing: daily challenge, spot the error, find the danger, parking, mock exam.
(() => {
  const { $, esc, T, tr, t, P, L, V } = KF;

  V.play = () => {
    const tile = (go, ic, n, s, id) => `<button class="tile" ${id ? `id="${id}"` : `data-go="${go}"`}><svg viewBox="0 0 34 34" aria-hidden="true">${KF.TILE[ic]}</svg><span>${esc(n)}<br><small>${esc(s)}</small></span></button>`;
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('navPlay'))}</h1><p>${esc(tr(T('Titta, välj och se vad som händer.', 'Observa, decide y mira el resultado.', 'Watch, decide and see what happens.')))}</p>
      <div class="tiles">
        ${tile('', 'road', tr(T('Dagens utmaning', 'Reto diario', 'Daily challenge')), tr(T('5 frågor, samma för hela familjen', '5 preguntas, las mismas para toda la familia', '5 questions, the same for the whole family')), 'pl-daily')}
        ${tile('err', 'play', tr(T('Hitta felet', 'Detecta el error', 'Spot the error')), tr(T('Vad gör föraren fel?', '¿Qué hace mal el conductor?', 'What does the driver do wrong?')))}
        ${tile('haz', 'ear', tr(T('Hitta faran', 'Encuentra el peligro', 'Find the danger')), tr(T('Tryck där risken finns', 'Toca donde está el riesgo', 'Tap where the risk is')))}
        ${tile('park', 'road', tr(T('Parkering', 'Aparcamiento virtual', 'Virtual parking')), tr(T('Styr bilen in i rutan', 'Lleva el coche a la plaza', 'Steer the car into the bay')))}
        ${tile('cross', 'cross', tr(T('Kör du först?', '¿Pasas tú?', 'Do you go first?')), tr(T('Oändliga korsningar', 'Cruces infinitos', 'Endless junctions')))}
        ${tile('exam', 'exam', tr(T('Visuellt prov', 'Examen visual', 'Visual test')), tr(T('Som riktiga provet, med bilder', 'Como el real, con imágenes', 'Like the real one, with pictures')))}
      </div></div>`;
    $('#pl-daily').onclick = () => KF.daily();
  };

  // Daily challenge: 5 questions picked from the date, so the family gets the same set.
  function seeded(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
  KF.daily = () => {
    const d = KF.today(), r = seeded(d), ids = KF.openIds(P()).sort();
    const pick = []; while (pick.length < 5) { const id = ids[Math.floor(r() * ids.length)]; if (!pick.includes(id)) pick.push(id); }
    KF.startQuiz({ title: tr(T('Dagens utmaning', 'Reto diario', 'Daily challenge')), items: pick.map(KF.item), back: 'home', onSave: (pct) => {
      const p = P(); if (p.daily[d] == null) { KF.addWeek(5); KF.addXp(20); } p.daily[d] = Math.max(p.daily[d] || 0, pct);
      return `<p>${esc(tr(T('+5 poäng i veckans Sunday Cup', '+5 puntos en la Sunday Cup de esta semana', '+5 points in this week\'s Sunday Cup')))}</p>`;
    } });
  };

  // ---------------- spot the error ----------------
  let errIdx = 0;
  V.err = () => {
    const lang = L(), p = P(), e = KF_ERR[errIdx];
    const order = KF.shuffle([0, 1, 2]);
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Hitta felet', 'Detecta el error', 'Spot the error')), tr(T('Titta på animationen. Vad är fel?', 'Mira la animación. ¿Qué está mal?', 'Watch the animation. What is wrong?')), 'play')}
      <div class="pills">${KF_ERR.map((x, i) => `<button data-ei="${i}" aria-pressed="${i === errIdx}">${p.err[x.id] ? '✓ ' : ''}${i + 1}</button>`).join('')}</div>
      <svg class="${e.video ? 'vstage' : 'stage'}" id="es" viewBox="${e.video ? '0 0 400 220' : '0 0 400 400'}" style="margin-top:8px">${e.draw(0)}</svg>
      <div class="row center" style="margin:10px 0"><button class="ghost" id="e-play">${esc(t('replay'))}</button></div>
      <p class="cap">${esc(tr(e.q))}</p><div class="opts" style="max-width:720px;margin:0 auto">${order.map((oi, k) => `<button class="opt" data-oi="${oi}"><span class="k">${'ABC'[k]}</span><span>${esc(tr(e.opts[oi]))}</span></button>`).join('')}</div><div id="e-fb"></div></div>`;
    const svg = $('#es');
    const play = () => { const t0 = performance.now(), a = KF.setAnim({ raf: 0 }); const st = (now) => { const s = (now - t0) / 1000; svg.innerHTML = e.draw(Math.min(s, e.dur)); if (s < e.dur && a === KF.anim()) a.raf = requestAnimationFrame(st); }; a.raf = requestAnimationFrame(st); };
    play(); $('#e-play').onclick = play;
    document.querySelectorAll('[data-ei]').forEach(b => b.onclick = () => { errIdx = +b.dataset.ei; V.err(); });
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const ok = b.dataset.oi === '0';
      document.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.oi === '0') x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (ok && !p.err[e.id]) { p.err[e.id] = 1; KF.addXp(15); KF.addWeek(2); } KF.markDay(); KF.touch(); KF.badges();
      $('#e-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:14px auto 0"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3><p>${esc(tr(e.ex))}</p><p class="small">${esc(t('source'))}: ${KF.srcLink(e.src)}</p><div class="row"><span class="grow"></span><button class="pri" id="e-next">${esc(t('next'))}</button></div></div>`;
      $('#e-next').onclick = () => { errIdx = (errIdx + 1) % KF_ERR.length; V.err(); window.scrollTo(0, 0); };
    });
  };

  // ---------------- find the danger ----------------
  let hazIdx = 0;
  V.haz = () => {
    const p = P(), h = KF_HAZ[hazIdx]; let tries = 0, done = false;
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Hitta faran', 'Encuentra el peligro', 'Find the danger')), tr(T('Du kör från vänster till höger. Tryck där en fara kan dyka upp.', 'Conduces de izquierda a derecha. Toca donde puede aparecer un peligro.', 'You drive from left to right. Tap where a danger may appear.')), 'play')}
      <div class="pills">${KF_HAZ.map((x, i) => `<button data-hi="${i}" aria-pressed="${i === hazIdx}">${p.haz[x.id] ? '✓ ' : ''}${i + 1}</button>`).join('')}</div>
      <p class="cap">${esc(tr(h.q))}</p>
      <svg class="hstage" id="hs" viewBox="0 0 400 260" role="img" aria-label="${esc(tr(h.q))}">${h.bg}${KF_G.car(40, 150, 0, 'var(--pri)', '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>')}<g id="hmark"></g></svg>
      <div id="h-fb"></div></div>`;
    document.querySelectorAll('[data-hi]').forEach(b => b.onclick = () => { hazIdx = +b.dataset.hi; V.haz(); });
    const svg = $('#hs');
    svg.addEventListener('click', (ev) => {
      if (done) return;
      const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) * 400 / r.width, y = (ev.clientY - r.top) * 260 / r.height;
      const [hx, hy, hr] = h.hot, hit = Math.hypot(x - hx, y - hy) <= hr; tries++;
      $('#hmark').innerHTML += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="none" stroke="${hit ? '#1a8a4a' : '#d62839'}" stroke-width="4"/>`;
      if (hit || tries >= 2) {
        done = true;
        $('#hmark').innerHTML += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="rgba(200,242,108,.25)" stroke="#c8f26c" stroke-width="4"/>`;
        if (hit && !p.haz[h.id]) { p.haz[h.id] = 1; KF.addXp(15); KF.addWeek(2); } KF.markDay(); KF.touch(); KF.badges();
        $('#h-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:14px auto 0"><h3 style="color:${hit ? 'var(--ok)' : 'var(--bad)'}">${esc(hit ? t('correct') : tr(T('Här var faran', 'Aquí estaba el peligro', 'Here was the danger')))}</h3><p>${esc(tr(h.ex))}</p><div class="row"><button class="ghost" id="h-say">${esc(t('listen'))}</button><span class="grow"></span><button class="pri" id="h-next">${esc(t('next'))}</button></div></div>`;
        $('#h-say').onclick = () => { KF.hush(); KF.speak(tr(h.ex)); };
        $('#h-next').onclick = () => { hazIdx = (hazIdx + 1) % KF_HAZ.length; V.haz(); window.scrollTo(0, 0); };
      } else KF.toast(tr(T('Titta en gång till…', 'Mira otra vez…', 'Look again…')));
    });
  };

  // ---------------- virtual parking (top view) ----------------
  let parkMode = 'bay';
  V.park = () => {
    const p = P();
    const W = 400, H = 400, CL = 44, CW = 22;
    const spot = parkMode === 'bay' ? { x: 260, y: 66, w: 36, h: 62, a: 90 } : { x: 210, y: 352, w: 74, h: 30, a: 0 };
    const parked = parkMode === 'bay' ? [[200, 66, 90], [320, 66, 90], [140, 66, 90]] : [[110, 352, 0], [310, 352, 0]];
    let car = parkMode === 'bay' ? { x: 70, y: 250, a: 0, v: 0, s: 0 } : { x: 300, y: 300, a: 0, v: 0, s: 0 };
    let keys = { f: 0, b: 0, l: 0, r: 0 }, bumps = 0, won = false, last = 0;
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Parkering', 'Aparcamiento virtual', 'Virtual parking')), tr(T('Håll in knapparna för att köra och styra. Parkera i den gröna rutan.', 'Mantén pulsados los botones para avanzar y girar. Aparca en la plaza verde.', 'Hold the buttons to drive and steer. Park in the green bay.')), 'play')}
      <div class="seg" style="max-width:520px;margin:0 auto 10px"><button id="pm-b" aria-pressed="${parkMode === 'bay'}">${esc(tr(T('Rutparkering', 'En batería', 'Bay')))}</button><button id="pm-p" aria-pressed="${parkMode === 'par'}">${esc(tr(T('Fickparkering', 'En línea', 'Parallel')))}</button></div>
      <svg class="stage" id="ps" viewBox="0 0 ${W} ${H}" style="background:#4f5663"></svg>
      <p class="cap" id="pmsg"></p>
      <div class="pad"><button data-k="l">◀ ${esc(tr(T('Vänster', 'Izq.', 'Left')))}</button><button data-k="f" class="acc">▲ ${esc(tr(T('Fram', 'Adelante', 'Forward')))}</button><button data-k="b">▼ ${esc(tr(T('Back', 'Atrás', 'Reverse')))}</button><button data-k="r">${esc(tr(T('Höger', 'Der.', 'Right')))} ▶</button></div>
      <p class="small center">${esc(tr(T('Tips: backa in för bättre sikt när du kör ut.', 'Consejo: entrar marcha atrás te da mejor visibilidad al salir.', 'Tip: reversing in gives a better view when you leave.')))}</p></div>`;
    $('#pm-b').onclick = () => { parkMode = 'bay'; V.park(); }; $('#pm-p').onclick = () => { parkMode = 'par'; V.park(); };
    const svg = $('#ps'), msg = $('#pmsg');
    const rect = (x, y, w, h, a, fill, extra = '') => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${fill}" ${extra}/></g>`;
    const corners = (c) => { const ca = Math.cos(c.a * Math.PI / 180), sa = Math.sin(c.a * Math.PI / 180); return [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => [c.x + ca * i * CL / 2 - sa * j * CW / 2, c.y + sa * i * CL / 2 + ca * j * CW / 2]); };
    const inside = (pt, r) => { const ca = Math.cos(-r.a * Math.PI / 180), sa = Math.sin(-r.a * Math.PI / 180), dx = pt[0] - r.x, dy = pt[1] - r.y, lx = dx * ca - dy * sa, ly = dx * sa + dy * ca; return Math.abs(lx) <= r.h / 2 && Math.abs(ly) <= r.w / 2; };
    function draw() {
      let s = `<rect x="0" y="0" width="${W}" height="110" fill="#5f6775"/><rect x="0" y="322" width="${W}" height="60" fill="#5f6775"/><rect x="0" y="382" width="${W}" height="18" fill="#c9c3b8"/><rect x="0" y="0" width="${W}" height="14" fill="#c9c3b8"/>`;
      if (parkMode === 'bay') for (let x = 110; x <= 350; x += 60) s += `<rect x="${x - 1}" y="30" width="3" height="80" fill="#fff"/>`;
      s += rect(spot.x, spot.y, spot.h, spot.w, spot.a, 'rgba(200,242,108,.35)', 'stroke="#c8f26c" stroke-width="3" stroke-dasharray="6 5"');
      parked.forEach(([x, y, a], i) => { s += KF_G.car(x, y, a, ['#1d9bd6', '#ff8a3d', '#5c6b7a'][i % 3], '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>'); });
      s += `<g transform="translate(${car.x.toFixed(1)} ${car.y.toFixed(1)}) rotate(${car.a.toFixed(1)})"><rect x="-22" y="-11" width="44" height="22" rx="7" fill="${p.car.paint}" stroke="#1f1f29" stroke-width="2"/><rect x="4" y="-9" width="10" height="18" rx="3" fill="#cfe8ff"/><rect x="-16" y="-8" width="6" height="16" rx="2" fill="#cfe8ff" opacity=".7"/><rect x="18" y="-9" width="4" height="5" fill="#fff3b0"/><rect x="18" y="4" width="4" height="5" fill="#fff3b0"/></g>`;
      svg.innerHTML = s;
    }
    function stepF(now) {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
      const target = keys.f ? 70 : keys.b ? -45 : 0;
      car.v += (target - car.v) * Math.min(1, dt * 4);
      car.s = (keys.l ? -34 : keys.r ? 34 : 0);
      const prev = { ...car };
      car.a += car.v / 40 * Math.tan(car.s * Math.PI / 180) * dt * 57.3;
      car.x += Math.cos(car.a * Math.PI / 180) * car.v * dt; car.y += Math.sin(car.a * Math.PI / 180) * car.v * dt;
      const cs = corners(car);
      const hitCar = parked.some(([x, y, a]) => cs.some(pt => inside(pt, { x, y, a, h: CL, w: CW })));
      if (hitCar || cs.some(([x, y]) => x < 0 || x > W || y < 14 || y > 382)) { Object.assign(car, prev, { v: 0 }); if (hitCar) { bumps++; msg.textContent = tr(T('Pling! Försiktigt – backa och försök igen.', '¡Toc! Con cuidado: retrocede y vuelve a intentarlo.', 'Bump! Easy – back up and try again.')); } }
      const inSpot = cs.every(pt => inside(pt, { x: spot.x, y: spot.y, a: spot.a, h: spot.h, w: spot.w }));
      if (inSpot && Math.abs(car.v) < 6 && !won) {
        won = true; p.parks++; KF.addXp(20); KF.addWeek(2); KF.markDay(); KF.touch(); KF.badges();
        msg.textContent = tr(T('Snyggt parkerat!', '¡Bien aparcado!', 'Nicely parked!')) + (bumps ? '' : ' ' + tr(T('Utan en enda knuff.', 'Sin un solo toque.', 'Without a single bump.')));
      }
      draw(); if (a === KF.anim()) a.raf = requestAnimationFrame(stepF);
    }
    const a = KF.setAnim({ raf: requestAnimationFrame(stepF) });
    draw();
    document.querySelectorAll('[data-k]').forEach(b => {
      const k = b.dataset.k, on = (e) => { e.preventDefault(); keys[k] = 1; if (k === 'f') keys.b = 0; if (k === 'b') keys.f = 0; }, off = () => { keys[k] = 0; };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
      b.addEventListener('contextmenu', e => e.preventDefault());
    });
  };

  // ---------------- mock exam (with visual junction questions) ----------------
  let exam = null, tick = null;
  KF.examLock = () => exam && exam.running;
  // Every mock covers all five official areas (Trafikverket publishes no per-area quota, so these are
  // our own minimums), keeps admin questions (ad) and sign pictures to a sensible share, and fills the rest at random.
  const MIN_FULL = { fm: 6, mi: 4, ts: 8, pf: 6, tr: 0 }, MIN_SHORT = { fm: 1, mi: 1, ts: 1, pf: 1, tr: 0 };
  const areaOf = (id) => KF.QBY[id].ar || 'tr';
  function pickExam(pool, n, full) {
    const min = full ? MIN_FULL : MIN_SHORT, cap = { ad: full ? 2 : 1, sign: full ? 10 : 3 };
    const got = [], used = { ad: 0, sign: 0 }, take = (id) => { got.push(id); if (areaOf(id) === 'ad') used.ad++; if (KF.QBY[id].isSign) used.sign++; };
    const left = KF.shuffle(pool);
    Object.keys(min).forEach(a => left.filter(id => areaOf(id) === a && !KF.QBY[id].isSign).slice(0, min[a]).forEach(take));
    const chosen = new Set(got);
    for (const id of left) {
      if (got.length >= n) break;
      if (chosen.has(id) || (areaOf(id) === 'ad' && used.ad >= cap.ad) || (KF.QBY[id].isSign && used.sign >= cap.sign)) continue;
      chosen.add(id); take(id);
    }
    // Small pools (early levels): rather a full test than strict caps.
    for (const id of left) { if (got.length >= n) break; if (!chosen.has(id)) { chosen.add(id); take(id); } }
    return got.slice(0, n);
  }
  KF.pickExam = pickExam;
  function newExam(full) {
    const n = full ? 70 : 20, nj = full ? 5 : 2;
    const ids = pickExam(full ? Object.keys(KF.QBY) : KF.openIds(P()), n - nj, full);
    const items = KF.shuffle(ids.map(KF.item).concat(Array.from({ length: nj }, () => KF.jxItem())));
    const test = full ? new Set(KF.shuffle([...Array(n).keys()]).slice(0, 5)) : new Set();
    return { full, items, test, i: 0, flags: new Set(), end: Date.now() + (full ? 50 : 15) * 60000, running: true, result: null };
  }
  V.exam = () => {
    const lang = L(); clearInterval(tick);
    if (!exam) {
      const fullOk = KF.unlocked(P(), 9), nOpen = KF.openIds(P()).length, nAll = Object.keys(KF.QBY).length;
      $('#main').innerHTML = `<div class="wrap">${KF.sub(t('examTitle'), t('examIntro'), 'play')}
        <div class="lvcard"><div><div class="big">70 · 52/65 · 50 min</div><div>${esc(tr(T('Med bildfrågor: vägmärken och korsningar.', 'Con preguntas visuales: señales y cruces.', 'With picture questions: signs and junctions.')))}</div></div><span></span>
          ${fullOk ? `<button class="acc" id="ex-full">${esc(t('examStart'))}</button>` : `<span class="small">🔒 ${esc(tr(T('Öppnas på nivå 9 (Exam Challenger)', 'Se abre en el nivel 9 (Exam Challenger)', 'Opens at level 9 (Exam Challenger)')))}</span>`}</div>
        <p class="small" style="margin-top:8px">${esc(tr(T(`Frågor upplåsta: ${nOpen} av ${nAll}. Fler öppnas för varje nivå du klarar.`, `Preguntas desbloqueadas: ${nOpen} de ${nAll}. Se abren más con cada nivel que superas.`, `Questions unlocked: ${nOpen} of ${nAll}. More open with every level you pass.`)))}</p>
        <div class="row" style="margin-top:12px"><button class="ghost" id="ex-short">${esc(t('examShort'))}</button></div>
        <p class="small" style="margin-top:12px">${esc(t('source'))}: ${KF.srcLink('TVP')}</p></div>`;
      if (fullOk) $('#ex-full').onclick = () => { exam = newExam(true); V.exam(); };
      $('#ex-short').onclick = () => { exam = newExam(false); V.exam(); };
      return;
    }
    if (!exam.running) return result();
    const E = exam, it = E.items[E.i], v = it.v[lang];
    const sv = P().showSv && lang !== 'sv' ? `<p class="qsv" lang="sv">${esc(it.v.sv.q)}</p>` : '';
    $('#main').innerHTML = `<div class="wrap qcard">
      <div class="qhead"><span>${esc(t('question'))} ${E.i + 1} ${esc(t('of'))} ${E.items.length}</span><span class="timer" id="tm">--:--</span></div>
      <div class="prog"><i style="width:${100 * E.items.filter(x => x.pick != null).length / E.items.length}%"></i></div>
      ${KF.signImg(it.q)}<p class="qtext">${esc(v.q)}</p>${sv}<div class="opts">${KF.optList(it, lang, false)}</div>
      <div class="row" style="margin-top:14px"><button class="ghost" id="ex-prev" ${E.i ? '' : 'disabled'}>${esc(t('prev'))}</button>
        <button class="ghost" id="ex-flag" style="${E.flags.has(E.i) ? 'border-color:var(--bad)' : ''}">${esc(E.flags.has(E.i) ? t('flagged') : t('flag'))}</button><span class="grow"></span>
        ${E.i < E.items.length - 1 ? `<button class="pri" id="ex-next">${esc(t('next'))}</button>` : `<button class="acc" id="ex-end2">${esc(t('finish'))}</button>`}</div>
      <details style="margin-top:18px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">${esc(t('overview'))}</summary>
        <div class="ovgrid" style="margin-top:8px">${E.items.map((x, k) => `<button data-j="${k}" class="${x.pick != null ? 'a' : ''} ${E.flags.has(k) ? 'f' : ''} ${k === E.i ? 'cur' : ''}">${k + 1}</button>`).join('')}</div>
        <button class="acc" id="ex-end" style="margin-top:12px">${esc(t('finish'))}</button></details></div>`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { it.pick = +b.dataset.oi; document.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); });
    const nav = (k) => { E.i = k; V.exam(); window.scrollTo(0, 0); };
    $('#ex-prev').onclick = () => E.i && nav(E.i - 1);
    const nx = $('#ex-next'); if (nx) nx.onclick = () => nav(E.i + 1);
    $('#ex-flag').onclick = () => { E.flags.has(E.i) ? E.flags.delete(E.i) : E.flags.add(E.i); V.exam(); };
    document.querySelectorAll('[data-j]').forEach(b => b.onclick = () => nav(+b.dataset.j));
    const confirmEnd = () => KF.modal(`<h2>${esc(t('finish'))}</h2><p>${esc(t('submitConfirm'))}</p><div class="row"><button class="pri grow" id="cf-y">${esc(t('yes'))}</button><button class="ghost" id="cf-n">${esc(t('no'))}</button></div>`, (m, close) => {
      m.querySelector('#cf-n').onclick = close; m.querySelector('#cf-y').onclick = () => { close(); finish(); };
    });
    $('#ex-end').onclick = confirmEnd; const e2 = $('#ex-end2'); if (e2) e2.onclick = confirmEnd;
    const upd = () => {
      const left = Math.max(0, E.end - Date.now()), el = $('#tm'); if (!el) return clearInterval(tick);
      el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); el.classList.toggle('low', left < 5 * 60000);
      if (left <= 0) { clearInterval(tick); document.querySelectorAll('.modal').forEach(x => x.remove()); finish(); }
    };
    upd(); tick = setInterval(upd, 1000);
  };
  function finish() {
    const E = exam; clearInterval(tick); E.running = false;
    let s = 0, n = 0; E.items.forEach((x, k) => { const ok = x.pick === 0; if (x.pick != null) KF.record(x.id, ok); if (E.test.has(k)) return; n++; if (ok) s++; });
    const need = E.full ? 52 : 16, pass = s >= need; E.result = { s, n, pass, need };
    const p = P(); p.exams.push({ d: Date.now(), s, n, pass, full: E.full }); KF.addXp(s * 2 + (pass ? 50 : 0)); if (pass && E.full) p.best[9] = Math.max(p.best[9] || 0, 100);
    KF.touch(); KF.badges(); KF.go('exam'); V.exam();
  }
  function result() {
    const E = exam, R = E.result, lang = L();
    $('#main').innerHTML = `<div class="wrap qcard"><div class="result" style="background:${R.pass ? 'var(--ok)' : 'var(--pri)'}"><h2>${esc(R.pass ? t('passed') : tr(T('Bra försök – du lär dig av varje prov', 'Buen intento: cada simulacro te enseña algo', 'Good try – every test teaches you something')))}</h2><b>${R.s} / ${R.n}</b><p>${esc(tr(T(`Gräns: ${R.need} poäng`, `Para aprobar: ${R.need} puntos`, `Pass mark: ${R.need} points`)))}</p></div>
      <div class="row center" style="margin:16px 0"><button class="acc" id="ex-new">${esc(t('retry'))}</button><button class="ghost" data-go="play">${esc(t('continue'))}</button></div>
      <h2>${esc(t('review'))}</h2>${E.items.map((x, k) => { const v = x.v[lang], ok = x.pick === 0; return `<div class="card" style="margin:10px 0;border-color:${ok ? 'var(--ok)' : 'var(--bad)'}">
        <p class="small">${k + 1}. ${E.test.has(k) ? esc(t('testQ')) : ''}</p>${x.q.sign ? `<div style="width:64px;height:64px">${KF_SIGN[x.q.sign].svg}</div>` : ''}${x.q.scene ? `<svg viewBox="0 0 400 400" style="width:140px;border-radius:14px">${KF_crossRenderer(x.q.scene)(null)}</svg>` : ''}<p style="font-weight:800">${esc(v.q)}</p>
        <p>${esc(t('yourAnswer'))}: <b style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${x.pick == null ? esc(t('unanswered')) : esc(v.opts[x.pick])}</b>${ok ? '' : `<br>${esc(t('rightAnswer'))}: <b>${esc(v.opts[0])}</b>`}</p>
        <p class="small">${esc(v.ex)} · ${KF.srcLink(x.q.src)}</p></div>`; }).join('')}</div>`;
    $('#ex-new').onclick = () => { exam = null; V.exam(); };
  }
})();
