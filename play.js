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
    const title = tr(T('Dagens utmaning', 'Reto diario', 'Daily challenge'));
    KF.graded(() => KF.startQuiz({ title, items: pick.map(KF.item), back: 'home', graded: true, onSave: (pct) => {
      const p = P(); if (p.daily[d] == null) { KF.addWeek(5); KF.addXp(20); } p.daily[d] = Math.max(p.daily[d] || 0, pct);
      return `<p>${esc(tr(T('+5 poäng i veckans Sunday Cup', '+5 puntos en la Sunday Cup de esta semana', '+5 points in this week\'s Sunday Cup')))}</p>`;
    } }), () => KF.startQuiz({ title: tr(T('Öva', 'Practicar', 'Practise')) + ' · ' + title, items: pick.map(KF.item), back: 'home', practice: true }));
  };

  // ---------------- spot the error ----------------
  let errIdx = -1;
  // First scene not solved yet, when the game is opened; the numbered pills open any other.
  const firstOpen = (list, done) => { const k = list.findIndex(x => !done[x.id]); return k < 0 ? 0 : k; };
  const solved = (list, done) => { const n = list.filter(x => done[x.id]).length; return `<p class="center small">${esc(tr(T('Klara', 'Resueltas', 'Solved')))}: <b>${n}/${list.length}</b></p>`; };
  const showPill = () => { const on = document.querySelector('.pills [aria-pressed=true]'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' }); };
  const rule = (id, src) => `<p class="small">${esc(tr(T('Regel', 'Regla', 'Rule')))}: ${KF.srcFull({ id, src })}</p>`;
  V.err = () => {
    const p = P(); if (errIdx < 0) errIdx = firstOpen(KF_ERR, p.err);
    const e = KF_ERR[errIdx], order = KF.shuffle([0, 1, 2]);
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Hitta felet', 'Detecta el error', 'Spot the error')), tr(T('Titta på animationen. Vad är fel?', 'Mira la animación. ¿Qué está mal?', 'Watch the animation. What is wrong?')), 'play')}
      ${solved(KF_ERR, p.err)}<div class="pills">${KF_ERR.map((x, i) => `<button data-ei="${i}" aria-pressed="${i === errIdx}">${p.err[x.id] ? '✓ ' : ''}${i + 1}</button>`).join('')}</div>
      <svg class="${e.video ? 'vstage' : 'stage'}" id="es" viewBox="${e.video ? '0 0 400 220' : '0 0 400 400'}" style="margin-top:8px">${e.draw(0)}</svg>
      <div class="row center" style="margin:10px 0"><button class="ghost" id="e-play">${esc(t('replay'))}</button></div>
      <p class="cap">${esc(tr(e.q))}</p><div class="opts" style="max-width:720px;margin:0 auto">${order.map((oi, k) => `<button class="opt" data-oi="${oi}"><span class="k">${k + 1}</span><span>${esc(tr(e.opts[oi]))}</span></button>`).join('')}</div><div id="e-fb"></div></div>`;
    KF.ptsMount(); showPill();
    // When the film ends the picture goes back to the moment of the mistake (e.at), so the car asked about is still in view.
    let told = false; const svg = $('#es'), still = () => { svg.innerHTML = e.draw(e.at == null ? e.dur : e.at) + (told ? e.after || '' : ''); };
    const play = () => { const t0 = performance.now(), a = KF.setAnim({ raf: 0 }); const st = (now) => { const s = (now - t0) / 1000; if (a !== KF.anim()) return; if (s < e.dur) { svg.innerHTML = e.draw(s); a.raf = requestAnimationFrame(st); } else still(); }; a.raf = requestAnimationFrame(st); };
    document.querySelectorAll('[data-ei]').forEach(b => b.onclick = () => { errIdx = +b.dataset.ei; V.err(); });
    $('#e-play').onclick = play; play();
    document.querySelectorAll('.opts [data-oi]').forEach(b => b.onclick = () => {
      const ok = b.dataset.oi === '0'; told = true; KF.setAnim({ raf: 0 }); still();
      document.querySelectorAll('.opts [data-oi]').forEach(x => { x.onclick = null; x.setAttribute('aria-disabled', 'true'); if (x.dataset.oi === '0') x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      if (ok && !p.err[e.id] && KF.counting()) { p.err[e.id] = 1; KF.addXp(15); KF.addWeek(2); } KF.markDay(); KF.touch(); KF.badges();
      $('#e-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:14px auto 0"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3><p>${esc(tr(e.ex))}</p>${rule('err_' + e.id, e.src)}<div class="row"><button class="ghost" id="e-say">${esc(t('listen'))}</button>${KF.simpleBtn('err_' + e.id)}</div></div>`;
      $('#e-say').onclick = () => { KF.hush(); KF.speak(tr(e.ex)); };
      KF.putNext($('#e-fb'), 'e-next').onclick = () => { errIdx = (errIdx + 1) % KF_ERR.length; V.err(); KF.top(); }; KF.showFb();
    });
  };

  // ---------------- find the danger ----------------
  let hazIdx = -1;
  V.haz = () => {
    const p = P(); if (hazIdx < 0) hazIdx = firstOpen(KF_HAZ, p.haz);
    const h = KF_HAZ[hazIdx], drv = h.view === 'drv'; let tries = 0, done = false;
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Hitta faran', 'Encuentra el peligro', 'Find the danger')), tr(drv ? T('Du sitter bakom ratten. Tryck där faran är störst.', 'Vas al volante. Toca donde está el mayor peligro.', 'You are at the wheel. Tap where the danger is greatest.') : T('Den lila bilen är din. Du kör från vänster till höger. Tryck där en fara kan dyka upp.', 'El coche morado es el tuyo. Conduces de izquierda a derecha. Toca donde puede aparecer un peligro.', 'The purple car is yours. You drive from left to right. Tap where a danger may appear.')), 'play')}
      ${solved(KF_HAZ, p.haz)}<div class="pills">${KF_HAZ.map((x, i) => `<button data-hi="${i}" aria-pressed="${i === hazIdx}">${p.haz[x.id] ? '✓ ' : ''}${i + 1}</button>`).join('')}</div>
      <p class="cap">${esc(tr(h.q))}</p>
      <svg class="hstage" id="hs" viewBox="0 0 400 260" role="img" aria-label="${esc(tr(h.q))}">${h.bg}${drv ? '' : KF_G.car(...(h.me || [40, 150]), 0, '#7650e8', '', { blink: h.blink, flash: true }).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>')}<g id="hmark"></g></svg>
      <div id="h-fb"></div></div>`;
    KF.ptsMount(); showPill();
    document.querySelectorAll('[data-hi]').forEach(b => b.onclick = () => { hazIdx = +b.dataset.hi; V.haz(); });
    const svg = $('#hs');
    svg.addEventListener('click', (ev) => {
      if (done) return;
      const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) * 400 / r.width, y = (ev.clientY - r.top) * 260 / r.height;
      const [hx, hy, hr] = h.hot, hit = Math.hypot(x - hx, y - hy) <= hr; tries++;
      $('#hmark').innerHTML += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="9" fill="none" stroke="${hit ? '#1a8a4a' : '#d62839'}" stroke-width="4"/>`;
      if (hit || tries >= 2) {
        done = true;
        $('#hmark').innerHTML += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="rgba(200,242,108,.06)" stroke="#c8f26c" stroke-width="4"/>`;
        // The driver's line of sight, stopped by what hides the danger.
        if (h.see) { const [a, b, c, d] = h.see; $('#hmark').innerHTML += `<path d="M${a} ${b} L${c} ${d}" stroke="#fff" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${c}" cy="${d}" r="8" fill="#d62839" stroke="#fff" stroke-width="2"/><path d="M${c - 3} ${d - 3} l6 6 M${c + 3} ${d - 3} l-6 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`; }
        if (hit && !p.haz[h.id] && KF.counting()) { p.haz[h.id] = 1; KF.addXp(15); KF.addWeek(2); } KF.markDay(); KF.touch(); KF.badges();
        $('#h-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:14px auto 0"><h3 style="color:${hit ? 'var(--ok)' : 'var(--bad)'}">${esc(hit ? t('correct') : tr(T('Här var faran', 'Aquí estaba el peligro', 'Here was the danger')))}</h3><p>${esc(tr(h.ex))}</p>${rule('haz_' + h.id, h.src || 'TF')}<div class="row"><button class="ghost" id="h-say">${esc(t('listen'))}</button>${KF.simpleBtn('haz_' + h.id)}</div></div>`;
        $('#h-say').onclick = () => { KF.hush(); KF.speak(tr(h.ex)); };
        KF.putNext($('#h-fb'), 'h-next').onclick = () => { hazIdx = (hazIdx + 1) % KF_HAZ.length; V.haz(); KF.top(); }; KF.showFb();
      } else KF.toast(tr(T('Titta en gång till…', 'Mira otra vez…', 'Look again…')));
    });
  };

  // ---------------- virtual parking (top view) ----------------
  // The steering wheel stays where you leave it (slider), and you hold Forward or Reverse to roll, like a
  // real car at walking pace. Dashed lines show where the car will go with the wheel as it is.
  let parkMode = 'bay';
  const PARK = {
    bay: { spot: { x: 262, y: 64, len: 62, wid: 40, a: 90 }, parked: [[202, 64, 90], [322, 64, 90], [142, 64, 90]], start: { x: 60, y: 236, a: 0 }, view: [0, 270],
      steps: [T('Kör fram tills rutan är lite bakom dig.', 'Avanza hasta dejar la plaza un poco atrás.', 'Drive on until the bay is slightly behind you.'),
        T('Vrid ratten åt vänster och kör sakta in.', 'Gira el volante a la izquierda y entra despacio.', 'Turn the wheel left and drive in slowly.'),
        T('Räta upp ratten när bilen är rak och stanna i rutan.', 'Endereza el volante cuando el coche esté recto y para dentro.', 'Straighten the wheel when the car is straight and stop inside.')] },
    par: { spot: { x: 224, y: 354, len: 84, wid: 32, a: 0 }, parked: [[150, 352, 0], [298, 352, 0]], start: { x: 300, y: 312, a: 0 }, view: [200, 400],
      steps: [T('Stanna bredvid bilen framför rutan, med ungefär en halv meters avstånd.', 'Para junto al coche de delante del hueco, a medio metro.', 'Stop beside the car in front of the gap, about half a metre away.'),
        T('Vrid ratten helt åt höger och backa tills bilen står snett (cirka 45°).', 'Gira el volante del todo a la derecha y retrocede hasta quedar en diagonal (unos 45°).', 'Turn the wheel fully right and reverse until the car is at an angle (about 45°).'),
        T('Räta upp ratten och backa rakt tills fronten passerat bilen framför.', 'Endereza el volante y retrocede recto hasta que el morro pase el coche de delante.', 'Straighten the wheel and reverse until your front clears the car ahead.'),
        T('Vrid ratten helt åt vänster och backa in tills bilen är rak.', 'Gira el volante del todo a la izquierda y retrocede hasta quedar recto.', 'Turn the wheel fully left and reverse until the car is straight.'),
        T('Räta upp ratten och justera framåt så du står mitt i luckan.', 'Endereza y avanza un poco para quedar en el centro del hueco.', 'Straighten up and pull forward to the middle of the gap.')] }
  };
  let parkKeep = null; // parking try to continue: { mode, car, bumps, flips, lastDir, steer }
  V.park = () => {
    const keep = parkKeep; parkKeep = null; if (keep) parkMode = keep.mode;
    const p = P(), cfg = PARK[parkMode], spot = cfg.spot, parked = cfg.parked;
    const W = 400, H = 400, CL = 44, CW = 22, WB = 28, MAXS = 36;
    const car = { ...(keep ? keep.car : cfg.start), v: 0 };
    let beepT = 0, steer = 0, keys = { f: 0, b: 0 }, bumps = 0, won = false, last = 0, flips = 0, lastDir = 0;
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Parkering', 'Aparcamiento virtual', 'Virtual parking')), tr(T('Ratten med reglaget, håll in Fram eller Back. Strecken visar vart bilen åker.', 'Volante con la barra; mantén pulsado Adelante o Atrás. Las rayas muestran por dónde irá.', 'Wheel with the slider; hold Forward or Reverse. The dashes show where the car goes.')), 'play')}
      <div class="seg" style="max-width:520px;margin:0 auto 10px"><button id="pm-b" aria-pressed="${parkMode === 'bay'}">${esc(tr(T('Rutparkering', 'En batería', 'Bay')))}</button><button id="pm-p" aria-pressed="${parkMode === 'par'}">${esc(tr(T('Fickparkering', 'En línea', 'Parallel')))}</button></div>
      <svg class="stage" id="ps" viewBox="0 ${cfg.view[0]} ${W} ${cfg.view[1] - cfg.view[0]}" style="background:#4f5663;aspect-ratio:${W}/${cfg.view[1] - cfg.view[0]}"></svg>
      <div class="wheelrow"><span aria-hidden="true">⟲</span><input type="range" id="pst" min="-${MAXS}" max="${MAXS}" step="1" value="0" aria-label="${esc(tr(T('Ratt', 'Volante', 'Steering wheel')))}"><span aria-hidden="true">⟳</span><button class="ghost" id="pctr">${esc(tr(T('Rakt', 'Recto', 'Straight')))}</button></div>
      <div class="pad two"><button data-k="b">▼ ${esc(tr(T('Back', 'Atrás', 'Reverse')))}</button><button data-k="f" class="acc">▲ ${esc(tr(T('Fram', 'Adelante', 'Forward')))}</button></div>
      <p class="cap" id="pmsg" aria-live="polite"></p>
      <div class="card"><h3>${esc(tr(T('Så gör du', 'Cómo hacerlo', 'How to do it')))}</h3><ol class="small" style="margin:0;padding-left:1.2em">${cfg.steps.map(x => `<li>${esc(tr(x))}</li>`).join('')}</ol>
        <div class="row" style="margin-top:8px"><button class="ghost" id="preset">↺ ${esc(tr(T('Börja om', 'Empezar otra vez', 'Start again')))}</button></div></div></div>`;
    KF.ptsMount();
    $('#pm-b').onclick = () => { parkMode = 'bay'; V.park(); }; $('#pm-p').onclick = () => { parkMode = 'par'; V.park(); };
    $('#preset').onclick = () => V.park();
    const svg = $('#ps'), msg = $('#pmsg'), sl = $('#pst');
    const setSteer = (v) => { steer = Math.max(-MAXS, Math.min(MAXS, v)); sl.value = steer; };
    sl.oninput = () => { steer = +sl.value; }; $('#pctr').onclick = () => setSteer(0);
    const rad = (d) => d * Math.PI / 180;
    // A box is centre x,y, heading a (degrees), length along the heading and width across it.
    const corners = (b) => { const c = Math.cos(rad(b.a)), s = Math.sin(rad(b.a)); return [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => [b.x + c * i * b.len / 2 - s * j * b.wid / 2, b.y + s * i * b.len / 2 + c * j * b.wid / 2]); };
    const inside = (pt, b) => { const c = Math.cos(rad(-b.a)), s = Math.sin(rad(-b.a)), dx = pt[0] - b.x, dy = pt[1] - b.y; return Math.abs(dx * c - dy * s) <= b.len / 2 && Math.abs(dx * s + dy * c) <= b.wid / 2; };
    const box = (b, fill, extra = '') => `<g transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.a.toFixed(1)})"><rect x="${-b.len / 2}" y="${-b.wid / 2}" width="${b.len}" height="${b.wid}" rx="4" fill="${fill}" ${extra}/></g>`;
    const me = () => ({ x: car.x, y: car.y, a: car.a, len: CL, wid: CW });
    // Bicycle model around the rear axle (WB/2 behind the centre), so the car turns like a real one.
    function move(c, v, st, dt) {
      const ra = rad(c.a), rx = c.x - Math.cos(ra) * WB / 2, ry = c.y - Math.sin(ra) * WB / 2;
      const na = c.a + v / WB * Math.tan(rad(st)) * dt * 57.2958, nra = rad(na), mid = (ra + nra) / 2;
      const nrx = rx + Math.cos(mid) * v * dt, nry = ry + Math.sin(mid) * v * dt;
      return { x: nrx + Math.cos(nra) * WB / 2, y: nry + Math.sin(nra) * WB / 2, a: na };
    }
    const pathD = (dir) => { let c = { x: car.x, y: car.y, a: car.a }, d = `M${c.x.toFixed(1)} ${c.y.toFixed(1)}`; for (let i = 0; i < 30; i++) { c = move(c, dir * 30, steer, 0.1); d += ` L${c.x.toFixed(1)} ${c.y.toFixed(1)}`; } return d; };
    function draw() {
      let s = `<rect x="0" y="0" width="${W}" height="14" fill="#c9c3b8"/><rect x="0" y="14" width="${W}" height="100" fill="#5f6775"/><rect x="0" y="330" width="${W}" height="52" fill="#5f6775"/><rect x="0" y="382" width="${W}" height="18" fill="#c9c3b8"/>`;
      for (let x = 0; x < W; x += 34) s += `<rect x="${x}" y="221" width="18" height="3" fill="rgba(255,255,255,.6)"/>`;
      if (parkMode === 'bay') for (let x = 112; x <= 352; x += 60) s += `<rect x="${x - 1}" y="28" width="3" height="76" fill="#fff"/>`;
      else s += `<rect x="0" y="333" width="${W}" height="2" fill="rgba(255,255,255,.55)"/>`;
      s += box(spot, won ? 'rgba(126,224,161,.55)' : 'rgba(200,242,108,.28)', 'stroke="#c8f26c" stroke-width="3" stroke-dasharray="7 5"');
      parked.forEach(([x, y, a], i) => { s += KF_G.car(x, y, a, ['#1d9bd6', '#ff8a3d', '#5c6b7a'][i % 3], '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>'); });
      s += `<path d="${pathD(1)}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 6" opacity=".75"/><path d="${pathD(-1)}" fill="none" stroke="#ffb347" stroke-width="2.5" stroke-dasharray="5 6" opacity=".85"/>`;
      const wf = (y) => `<g transform="translate(13 ${y}) rotate(${steer})"><rect x="-5" y="-2.5" width="10" height="5" rx="2" fill="#111"/></g>`;
      s += `<g transform="translate(${car.x.toFixed(1)} ${car.y.toFixed(1)}) rotate(${car.a.toFixed(1)})">${wf(-11)}${wf(11)}<rect x="-18" y="-13.5" width="9" height="5" rx="2" fill="#111"/><rect x="-18" y="8.5" width="9" height="5" rx="2" fill="#111"/>
        <rect x="-22" y="-11" width="44" height="22" rx="7" fill="${p.car.paint}" stroke="#1f1f29" stroke-width="2"/><rect x="4" y="-9" width="10" height="18" rx="3" fill="#cfe8ff"/><rect x="-16" y="-8" width="6" height="16" rx="2" fill="#cfe8ff" opacity=".7"/>
        <rect x="18" y="-9" width="4" height="5" fill="#fff3b0"/><rect x="18" y="4" width="4" height="5" fill="#fff3b0"/>${car.v < -1 ? '<rect x="-23" y="-9" width="3" height="5" fill="#fff"/><rect x="-23" y="4" width="3" height="5" fill="#fff"/>' : ''}</g>`;
      svg.innerHTML = s;
    }
    const aligned = () => { const d = Math.abs(((car.a - spot.a) % 180 + 540) % 180 - 90); return 90 - d; }; // 0 = parallel to the spot
    function stepF(now) {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
      const target = keys.f ? 34 : keys.b ? -26 : 0;
      car.v += (target - car.v) * Math.min(1, dt * 5);
      if (Math.abs(car.v) < 0.3 && !keys.f && !keys.b) car.v = 0;
      const dir = Math.sign(target); if (dir && dir !== lastDir) { if (lastDir) flips++; lastDir = dir; }
      if (car.v && !won) {
        const n = move(car, car.v, steer, dt), cs = corners({ ...n, len: CL, wid: CW });
        const hit = parked.some(([x, y, a]) => { const o = { x, y, a, len: 40, wid: 22 }; return cs.some(pt => inside(pt, o)) || corners(o).some(pt => inside(pt, { ...n, len: CL, wid: CW })); });
        const out = cs.some(([x, y]) => x < 2 || x > W - 2 || y < Math.max(14, cfg.view[0] + 2) || y > Math.min(382, cfg.view[1] - 2));
        if (hit || out) { car.v = 0; keys.f = keys.b = 0; if (hit) { bumps++; KF.sfx('bump'); msg.textContent = tr(T('Pling! Du nuddade en bil. Backa lite och försök igen.', '¡Toc! Has tocado un coche. Retrocede un poco y vuelve a intentarlo.', 'Bump! You touched a car. Back up a little and try again.')); } else msg.textContent = tr(T('Trottoarkant! Kör åt andra hållet.', '¡Bordillo! Muévete en la otra dirección.', 'Kerb! Drive the other way.')); }
        else {
          Object.assign(car, n);
          // Parking sensor: beeps faster the closer you get to another car.
          const near = [12, 7, 3].filter(m => parked.some(([x, y, a]) => corners({ ...car, len: CL + 2 * m, wid: CW + 2 * m }).some(pt => inside(pt, { x, y, a, len: 40, wid: 22 })) || corners({ x, y, a, len: 40, wid: 22 }).some(pt => inside(pt, { ...car, len: CL + 2 * m, wid: CW + 2 * m })))).length;
          if (near && now - beepT > [0, 480, 260, 110][near]) { beepT = now; KF.sfx('beep'); }
        }
      }
      const inSpot = corners(me()).every(pt => inside(pt, spot));
      if (!won) {
        if (inSpot && Math.abs(car.v) < 2 && aligned() <= 10) {
          won = true; keys.f = keys.b = 0; if (KF.counting()) p.parks++; KF.sfx('win'); KF.addXp(20); KF.addWeek(2); KF.markDay(); KF.touch(); KF.badges();
          const stars = bumps ? 1 : flips <= (parkMode === 'par' ? 3 : 1) ? 3 : 2;
          msg.textContent = '⭐'.repeat(stars) + ' ' + tr(T('Snyggt parkerat!', '¡Bien aparcado!', 'Nicely parked!')) + ' ' + (bumps ? tr(T(`${bumps} knuffar.`, `${bumps} toques.`, `${bumps} bumps.`)) : tr(T('Utan en enda knuff.', 'Sin un solo toque.', 'Without a single bump.')));
        } else if (!car.v && inSpot) msg.textContent = tr(T(`Nästan! Räta upp bilen (${Math.round(aligned())}° snett).`, `¡Casi! Endereza el coche (${Math.round(aligned())}° torcido).`, `Almost! Straighten the car (${Math.round(aligned())}° off).`));
        else if (!car.v && !msg.textContent) msg.textContent = tr(T('Bilen ska stå helt inne i den gröna rutan, rak.', 'El coche tiene que quedar entero dentro de la zona verde, recto.', 'The whole car must be inside the green area, straight.'));
      }
      draw(); if (a === KF.anim()) a.raf = requestAnimationFrame(stepF);
    }
    const a = KF.setAnim({ raf: requestAnimationFrame(stepF) });
    if (keep) { bumps = keep.bumps; flips = keep.flips; lastDir = keep.lastDir; setSteer(keep.steer); }
    KF.mid = () => !won && (car.x !== cfg.start.x || car.y !== cfg.start.y) ? { label: T('Tillbaka till parkeringen', 'Volver al aparcamiento', 'Back to parking'), resume: () => { parkKeep = { mode: parkMode, car: { x: car.x, y: car.y, a: car.a }, bumps, flips, lastDir, steer }; } } : null;
    KF.parkDebug = { car, setSteer, keys, get won() { return won; } }; // used by tests only
    draw();
    document.querySelectorAll('[data-k]').forEach(b => {
      const k = b.dataset.k, on = (e) => { e.preventDefault(); if (won) return; keys[k] = 1; keys[k === 'f' ? 'b' : 'f'] = 0; msg.textContent = ''; }, off = () => { keys[k] = 0; };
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
    return { full, items, test, i: 0, flags: new Set(), end: Date.now() + (full ? 50 : 15) * 60000, running: true, result: null, lang: ['sv', 'es', 'en'].includes(P().exLang) ? P().exLang : L() };
  }
  KF.examStart = (full) => KF.graded(() => { exam = newExam(full); KF.go('exam'); }, () => KF.startQuiz({ title: tr(T('Öva inför provet', 'Práctica antes del simulacro', 'Practice before the mock')), items: KF.shuffle(KF.openIds(P())).slice(0, 20).map(KF.item), back: 'exam', practice: true }));
  V.exam = () => {
    const lang = L(); clearInterval(tick);
    if (!exam) {
      const fullOk = KF.unlocked(P(), 9) || KF.free(P()), nOpen = KF.openIds(P()).length, nAll = Object.keys(KF.QBY).length;
      $('#main').innerHTML = `<div class="wrap">${KF.sub(t('examTitle'), t('examIntro'), 'play')}
        <div class="lvcard"><div><div class="big">70 · 52/65 · 50 min</div><div>${esc(tr(T('Med bildfrågor: vägmärken och korsningar.', 'Con preguntas visuales: señales y cruces.', 'With picture questions: signs and junctions.')))}</div></div><span></span>
          ${fullOk ? `<button class="acc" id="ex-full">${esc(t('examStart'))}</button>` : `<span class="small">🔒 ${esc(tr(T('Öppnas på nivå 9 (Exam Challenger)', 'Se abre en el nivel 9 (Exam Challenger)', 'Opens at level 9 (Exam Challenger)')))}</span>`}</div>
        <p class="small" style="margin-top:8px">${esc(tr(T(`Frågor upplåsta: ${nOpen} av ${nAll}. Fler öppnas för varje nivå du klarar.`, `Preguntas desbloqueadas: ${nOpen} de ${nAll}. Se abren más con cada nivel que superas.`, `Questions unlocked: ${nOpen} of ${nAll}. More open with every level you pass.`)))}</p>
        <div class="row" style="margin-top:12px"><button class="ghost" id="ex-short">${esc(t('examShort'))}</button></div>
        <div class="card" style="margin-top:14px"><h3>🗣️ ${esc(tr(T('Provspråk', 'Idioma del examen', 'Test language')))}</h3>
          <p class="small">${esc(tr(T('Som på riktigt: Trafikverket har provet på 15 språk, bland annat svenska, spanska och engelska. Du kan alltid lyssna på frågorna på svenska.', 'Como el día real: Trafikverket ofrece el examen en 15 idiomas, entre ellos sueco, español e inglés. Siempre puedes escuchar las preguntas en sueco.', 'Like the real day: Trafikverket offers the test in 15 languages, including Swedish, Spanish and English. You can always listen to the questions in Swedish.')))} <a href="https://www.trafikverket.se/korkort/ta-korkort/personbil-och-latt-lastbil/teoriprovet-pa-annat-sprak/" target="_blank" rel="noopener">Trafikverket ↗</a></p>
          <div class="pills" id="ex-lang">${[['sv', 'Svenska'], ['es', 'Español'], ['en', 'English']].map(([k, n]) => `<button data-xl="${k}" aria-pressed="${(['sv', 'es', 'en'].includes(P().exLang) ? P().exLang : lang) === k}">${n}</button>`).join('')}</div></div>
        <p class="small" style="margin-top:12px">${esc(t('source'))}: ${KF.srcLink('TVP')}</p></div>`;
      // A mock exam always counts, so it always warns first and offers a practice round without points.
      const exPr = () => KF.startQuiz({ title: tr(T('Öva inför provet', 'Práctica antes del simulacro', 'Practice before the mock')), items: KF.shuffle(KF.openIds(P())).slice(0, 20).map(KF.item), back: 'exam', practice: true });
      if (fullOk) $('#ex-full').onclick = () => KF.graded(() => { exam = newExam(true); V.exam(); }, exPr);
      $('#ex-short').onclick = () => KF.graded(() => { exam = newExam(false); V.exam(); }, exPr);
      document.querySelectorAll('[data-xl]').forEach(b => b.onclick = () => { P().exLang = b.dataset.xl; KF.touch(); V.exam(); });
      return;
    }
    if (!exam.running) return result();
    const E = exam, xl = E.lang || lang, it = E.items[E.i], v = it.v[xl];
    const sv = P().showSv && xl !== 'sv' ? `<p class="qsv" lang="sv">${esc(it.v.sv.q)}</p>` : '';
    $('#main').innerHTML = `<div class="wrap qcard">
      <div class="qhead"><span>${esc(t('question'))} ${E.i + 1} ${esc(t('of'))} ${E.items.length}</span><span class="timer" id="tm">--:--</span></div>
      <div class="prog"><i style="width:${100 * E.items.filter(x => x.pick != null).length / E.items.length}%"></i></div>
      ${KF.signImg(it.q)}<p class="qtext">${esc(v.q)}</p>${sv}<div class="opts">${KF.optList(it, xl, false)}</div>
      <div class="row" style="margin-top:10px"><button class="ghost" id="ex-say">🔊 ${esc(tr(T('Lyssna på svenska', 'Escuchar en sueco', 'Listen in Swedish')))}</button>
        <button class="ghost" id="ex-flag" style="${E.flags.has(E.i) ? 'border-color:var(--bad)' : ''}">${esc(E.flags.has(E.i) ? t('flagged') : t('flag'))}</button></div>
      <details style="margin-top:18px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">${esc(t('overview'))}</summary>
        <div class="ovgrid" style="margin-top:8px">${E.items.map((x, k) => `<button data-j="${k}" class="${x.pick != null ? 'a' : ''} ${E.flags.has(k) ? 'f' : ''} ${k === E.i ? 'cur' : ''}">${k + 1}</button>`).join('')}</div>
        <button class="acc" id="ex-end" style="margin-top:12px">${esc(t('finish'))}</button></details>
      ${(pv => E.i < E.items.length - 1 ? KF.nextBar('ex-next', pv) : KF.nextBar('ex-end2', pv, t('finish'), 'acc'))(`<button class="ghost" id="ex-prev" aria-label="${esc(t('prev'))}" ${E.i ? '' : 'disabled'}>←</button>`)}</div>`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { it.pick = +b.dataset.oi; document.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x === b)); });
    const nav = (k) => { E.i = k; V.exam(); KF.top(); };
    $('#ex-prev').onclick = () => E.i && nav(E.i - 1);
    $('#ex-say').onclick = () => { const w = it.v.sv; KF.hush(); KF.speak(w.q + (/[.?!]$/.test(w.q) ? ' ' : '. ') + it.order.map((oi, k) => (k + 1) + ': ' + w.opts[oi]).join('. '), 'sv'); };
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
    const p = P(), fr = KF.free(p) && !KF.unlocked(p, 9); p.exams.push(fr ? { d: Date.now(), s, n, pass, full: E.full, free: 1 } : { d: Date.now(), s, n, pass, full: E.full }); KF.addXp(s * 2 + (pass && !fr ? 50 : 0)); if (pass && E.full && !fr) p.best[9] = Math.max(p.best[9] || 0, 100); if (pass && E.full && KF.unlocked(p, 9) && KF.req(p, 9).ready) KF.winLevel(p, 9);
    KF.touch(); KF.badges(); KF.go('exam'); V.exam();
  }
  // Result by Trafikverket area (scored questions only), weakest first, plus a button to practise the mistakes.
  function areaBreak(E) {
    const AR = KF.AREAS_N || {}, by = {};
    E.items.forEach((x, k) => { if (E.test.has(k)) return; const a = x.id === 'jx' ? 'tr' : (x.q.ar || 'tr'); by[a] = by[a] || [0, 0]; by[a][0]++; if (x.pick === 0) by[a][1]++; });
    const rows = Object.entries(by).sort((x, y) => x[1][1] / x[1][0] - y[1][1] / y[1][0]);
    const nWrong = E.items.filter(x => x.id !== 'jx' && x.pick !== 0).length;
    return `<div class="card" style="margin-bottom:14px"><h3>${esc(tr(T('Per område', 'Por áreas', 'By area')))}</h3>${rows.map(([a, [n, ok]]) => { const pc = Math.round(100 * ok / n);
      return `<div class="arow"><span>${esc(tr(AR[a] || T(a, a, a)))}</span><b>${ok}/${n}</b><span class="bar"><i style="width:${pc}%;background:${pc >= 80 ? 'var(--ok)' : pc >= 60 ? 'var(--pri)' : 'var(--bad)'}"></i></span></div>`; }).join('')}
      ${nWrong ? `<button class="pri" id="ex-fix" style="margin-top:12px;width:100%">↺ ${esc(tr(T(`Öva på dina ${nWrong} fel nu`, `Practica tus ${nWrong} fallos ahora`, `Practise your ${nWrong} mistakes now`)))}</button>` : ''}</div>`;
  }
  function result() {
    const E = exam, R = E.result, lang = L();
    $('#main').innerHTML = `<div class="wrap qcard"><div class="result" style="background:${R.pass ? 'var(--ok)' : 'var(--pri)'}"><h2>${esc(R.pass ? t('passed') : tr(T('Bra försök – du lär dig av varje prov', 'Buen intento: cada simulacro te enseña algo', 'Good try – every test teaches you something')))}</h2><b>${R.s} / ${R.n}</b><p>${esc(tr(T(`Gräns: ${R.need} poäng`, `Para aprobar: ${R.need} puntos`, `Pass mark: ${R.need} points`)))}</p></div>
      <div class="row center" style="margin:16px 0"><button class="acc" id="ex-new">${esc(t('retry'))}</button><button class="ghost" data-go="play">${esc(t('continue'))}</button>${KF.cardBtn ? KF.cardBtn({ emoji: R.pass ? '🎉' : '💪', eyebrow: E.full ? tr(T('Helt provtest', 'Simulacro completo', 'Full mock test')) : tr(T('Snabbt prov', 'Examen rápido', 'Quick test')), big: `${R.s}/${R.n}`, title: R.pass ? tr(T('Godkänd!', '¡Aprobado!', 'Passed!')) : tr(T('På väg mot körkortet', 'En camino al carnet', 'On the way to the licence')), sub: KF.pname(KF.S.cur) }) : ''}</div>
      ${areaBreak(E, lang)}
      <h2>${esc(t('review'))}</h2>${E.items.map((x, k) => { const v = x.v[lang], ok = x.pick === 0; return `<div class="card" style="margin:10px 0;border-color:${ok ? 'var(--ok)' : 'var(--bad)'}">
        <p class="small">${k + 1}. ${E.test.has(k) ? esc(t('testQ')) : ''}</p>${x.q.sign ? `<div style="width:64px;height:64px">${KF_SIGN[x.q.sign].svg}</div>` : ''}${x.q.ph ? KF.photoImg(x.q, true) : ''}${x.q.scene ? `<svg viewBox="0 0 400 400" style="width:140px;border-radius:14px">${KF_crossRenderer(x.q.scene)(null)}</svg>` : ''}<p style="font-weight:800">${esc(v.q)}</p>
        <p>${esc(t('yourAnswer'))}: <b style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${x.pick == null ? esc(t('unanswered')) : esc(v.opts[x.pick])}</b>${ok ? '' : `<br>${esc(t('rightAnswer'))}: <b>${esc(v.opts[0])}</b>`}</p>
        <p class="small">${esc(v.ex)} · ${KF.srcFull(x.q)}</p></div>`; }).join('')}</div>`;
    $('#ex-new').onclick = () => { exam = null; V.exam(); };
    const fx = $('#ex-fix'); if (fx) fx.onclick = () => { const ids = [...new Set(E.items.filter(x => x.id !== 'jx' && x.pick !== 0).map(x => x.id))]; exam = null; KF.startQuiz({ title: tr(T('Öva på dina fel', 'Practica tus fallos', 'Practise your mistakes')), items: ids.map(KF.item), back: 'exam' }); };
  }
})();
