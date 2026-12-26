// Körkort Family – learn by seeing: hub, sign library, junction trainer, videos, driving lab, voice/travel tutor.
(() => {
  const btnCol = (c) => { const h = c.replace('#', ''), f = h.length === 3 ? h.split('').map(x => x + x).join('') : h, [r, g, b] = [0, 2, 4].map(i => parseInt(f.substr(i, 2), 16) / 255), L = 0.2126 * r + 0.7152 * g + 0.0722 * b; return L > 0.6 ? `background:${c};color:#111;border:2px solid #555` : `background:${c};color:#fff`; };
  const { $, esc, T, tr, t, P, L, V } = KF;
  const sub = (title, intro, back = 'learn') => `<div class="row" style="margin-bottom:6px"><button class="ghost" data-go="${back}" aria-label="${esc(t('close'))}">←</button><h1 style="margin:0">${esc(title)}</h1></div>${intro ? `<p>${esc(intro)}</p>` : ''}`;
  KF.sub = sub;

  V.learn = () => {
    const tile = (go, ic, n, s) => `<button class="tile" data-go="${go}"><svg viewBox="0 0 34 34" aria-hidden="true">${KF.TILE[ic]}</svg><span>${esc(n)}<br><small>${esc(s)}</small></span></button>`;
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('navLearn'))}</h1><p>${esc(tr(T('Läs teorin i korta kapitel, och se, lyssna och prova.', 'Lee la teoría en capítulos cortos, y mira, escucha y prueba.', 'Read the theory in short chapters, and watch, listen and try.')))}</p>
      <div class="tiles">
        ${tile('signs', 'signs', t('navSigns'), tr(T(`${KF_SIGNS.filter(s => !s.dup).length} märken, ljud, exempel`, `${KF_SIGNS.filter(s => !s.dup).length} señales, voz, ejemplos`, `${KF_SIGNS.filter(s => !s.dup).length} signs, voice, examples`)))}
        ${tile('cross', 'cross', t('navCross'), tr(T(`${KF_CROSS.length} scener: korsningar, gående, cirkulationsplatser…`, `${KF_CROSS.length} escenas: cruces, peatones, rotondas…`, `${KF_CROSS.length} scenes: junctions, pedestrians, roundabouts…`)))}
        ${tile('video', 'play', t('navVideo'), tr(T(`${KF_VIDEOS.length} animerade filmer`, `${KF_VIDEOS.length} vídeos animados`, `${KF_VIDEOS.length} animated videos`)))}
        ${tile('theory', 'exam', tr(T('Teori', 'Teoría', 'Theory')), tr(T(`På 2 minuter eller hela: ${thTotal()} kapitel`, `En 2 minutos o completa: ${thTotal()} capítulos`, `In 2 minutes or in full: ${thTotal()} chapters`)))}
        ${tile('licence', 'road', tr(T('Så tar du körkort', 'Cómo sacar el carné', 'How to get your licence')), tr(T('Bil, mc, moped, släp: steg för steg', 'Coche, moto, moped, remolque: paso a paso', 'Car, motorcycle, moped, trailer: step by step')))}
        ${tile('photos', 'photo', tr(T('Riktiga bilder', 'Fotos reales', 'Real photos')), tr(T('Riktiga trafiksituationer', 'Situaciones de tráfico reales', 'Real traffic situations')))}
        ${tile('sources', 'exam', tr(T('Varför lita på appen?', '¿Por qué confiar?', 'Why trust it?')), tr(T(`${Object.keys(window.KF_LAW || {}).length} frågor med exakt lagparagraf`, `${Object.keys(window.KF_LAW || {}).length} preguntas con el artículo exacto de la ley`, `${Object.keys(window.KF_LAW || {}).length} questions with the exact paragraph of law`)))}
        ${tile('lab', 'lab', tr(T('Labbet', 'Laboratorio', 'Driving lab')), tr(T('Bromsa, avstånd, körfältsbyte, krock', 'Frenar, distancia, carril, choque', 'Braking, gaps, lanes, crash')))}
        ${tile('tutor', 'ear', tr(T('Röstcoach', 'Tutor por voz', 'Voice tutor')), tr(T('Lyssna som passagerare', 'Escucha como pasajero', 'Listen as a passenger')))}
        <button class="tile" id="weak"><svg viewBox="0 0 60 60" style="width:34px;height:34px">${'<path d="M30 6 Q48 6 48 24 Q48 34 38 40 V46 H22 V40 Q12 34 12 24 Q12 6 30 6Z" fill="currentColor"/>'}</svg><span>${esc(t('practiceWeak'))}<br><small>${esc(KF.dueIds(P()).length ? tr(T(`${KF.dueIds(P()).length} att repetera i dag`, `${KF.dueIds(P()).length} para repasar hoy`, `${KF.dueIds(P()).length} to review today`)) : tr(T('Anpassat efter dig', 'Adaptado a ti', 'Adapted to you')))}</small></span></button>
      </div></div>`;
    $('#weak').onclick = () => {
      // Spaced review first (most urgent 10), otherwise the questions still answered wrong more often than right.
      const p = P(), due = KF.dueIds(p).slice(0, 10);
      const weak = due.length ? due : KF.shuffle(Object.entries(p.ans).filter(([id, a]) => KF.QBY[id] && (a[2] === 0 || a[1] > a[0])).map(([id]) => id)).slice(0, 10);
      if (!weak.length) return KF.toast(t('noWeak'));
      KF.startQuiz({ title: t('practiceWeak'), items: KF.shuffle(weak).map(KF.item), back: 'learn' });
    };
  };

  // ---------------- real photos ----------------
  // Photo questions follow the same level unlocking as everything else; locked ones are counted, not shown.
  V.photos = () => {
    const all = KF_QUESTIONS.filter(q => q.ph), open = new Set(KF.openIds(P())), ok = all.filter(q => open.has(q.id));
    if (!ok.length) {
      let lv = 2; while (lv < 10 && !all.some(q => KF.openUpTo(lv).includes(q.id))) lv++;
      KF.toast(tr(T(`De första bilderna låses upp på nivå ${lv}.`, `Las primeras fotos se desbloquean en el nivel ${lv}.`, `The first photos unlock at level ${lv}.`))); location.hash = 'learn'; return;
    }
    const left = all.length - ok.length;
    KF.startQuiz({ title: tr(T('Riktiga bilder', 'Fotos reales', 'Real photos')) + (left ? ` · ${ok.length}/${all.length}` : ''), items: KF.shuffle(ok.map(q => q.id)).slice(0, 10).map(KF.item), back: 'learn' });
  };

  // ---------------- sign library ----------------
  const EX = {
    yield: T('Vid utfart från en mindre väg till en större.', 'Al salir de una calle pequeña a una vía principal.', 'Leaving a small road onto a bigger one.'),
    stop: T('Korsningar med dålig sikt eller nära järnväg.', 'Cruces con mala visibilidad o cerca del tren.', 'Junctions with poor view or near railways.'),
    main: T('Genomfartsvägar genom en tätort.', 'Calles principales que atraviesan un pueblo.', 'Through roads across a town.'),
    mainEnd: T('När genomfartsvägen tar slut i ett bostadsområde.', 'Cuando la vía principal entra en un barrio.', 'Where the through road enters a residential area.'),
    moose: T('Skogsvägar, ofta med viltstängsel som tar slut.', 'Carreteras con bosque, donde acaba la valla de fauna.', 'Forest roads, often where wildlife fences end.'),
    warnPed: T('Före ett övergångsställe du inte ser än.', 'Antes de un paso de peatones que aún no ves.', 'Before a crossing you cannot see yet.'),
    warnKids: T('Nära skolor och lekplatser.', 'Cerca de colegios y parques.', 'Near schools and playgrounds.'),
    warnWork: T('Vid vägarbete, ofta med sänkt hastighet.', 'En obras, a menudo con velocidad reducida.', 'At roadworks, often with a lower limit.'),
    warnSlip: T('Broar och vägavsnitt som lätt blir hala.', 'Puentes y tramos que se hielan fácilmente.', 'Bridges and stretches that ice up easily.'),
    warnCurve: T('Före en skarp kurva på landsväg.', 'Antes de una curva cerrada en carretera.', 'Before a sharp bend on a country road.'),
    noEntry: T('I slutet av en enkelriktad gata.', 'Al final de una calle de sentido único.', 'At the end of a one-way street.'),
    noVeh: T('Gågator och parkvägar.', 'Calles peatonales y caminos de parque.', 'Pedestrian streets and park paths.'),
    speed30: T('Utanför skolor och i bostadsområden.', 'Frente a colegios y en barrios.', 'Outside schools and in residential areas.'),
    speed70: T('Landsvägar utanför tätort.', 'Carreteras fuera de poblado.', 'Country roads outside towns.'),
    noLeft: T('I korsningar där vänstersväng är farlig.', 'En cruces donde girar a la izquierda es peligroso.', 'At junctions where left turns are dangerous.'),
    noPark: T('Smala gator där parkerade bilar skulle stoppa trafiken.', 'Calles estrechas donde un coche aparcado molestaría.', 'Narrow streets where parked cars would block traffic.'),
    noStop: T('Vid busshållplatser och smala passager.', 'En paradas de autobús y pasos estrechos.', 'At bus stops and narrow passages.'),
    round: T('Vid infarten till varje cirkulationsplats.', 'En la entrada de cada glorieta.', 'At the entrance of every roundabout.'),
    keepRight: T('På refuger mitt i vägen.', 'En isletas en medio de la calzada.', 'On traffic islands in the road.'),
    parking: T('Parkeringsplatser och parkeringshus.', 'Aparcamientos y parkings.', 'Car parks and garages.'),
    oneway: T('Gator där trafiken bara går åt ett håll.', 'Calles con un solo sentido.', 'Streets with traffic in one direction only.'),
    crossing: T('Vid själva övergångsstället.', 'Justo en el paso de peatones.', 'At the crossing itself.')
  };
  let signCat = 'warn';
  // One sign in a window: from the library or from the search.
  KF.openSign = (id) => {
    const s = KF_SIGN[id], lang = L();
    KF.modal(`<div class="qsign" style="width:170px;height:170px">${s.svg}</div><h2 class="center">${esc(s.n[lang])}</h2>${lang !== 'sv' ? `<p class="qsv center" lang="sv">${esc(s.n.sv)}</p>` : ''}<p>${esc(s.m[lang])}</p>
      <p><b>${esc(tr(T('Exempel', 'Ejemplo', 'Example')))}:</b> ${esc(tr(EX[s.id] || s.ex))}</p>
      <div class="row"><button class="ghost" id="say-l">🔊 ${esc(t('listen'))}</button>${P().showSv && lang !== 'sv' ? `<button class="ghost" id="say-sv">🇸🇪 ${esc(t('listenSv'))}</button>` : ''}<span class="grow"></span><button class="pri" id="sg-x">${esc(t('close'))}</button></div>`, (m, close) => {
      m.querySelector('#sg-x').onclick = () => { KF.hush(); close(); };
      const ss = m.querySelector('#say-sv'); if (ss) ss.onclick = () => { KF.hush(); KF.speak(s.n.sv + '. ' + s.m.sv, 'sv'); };
      m.querySelector('#say-l').onclick = () => { KF.hush(); KF.speak(s.n[lang] + '. ' + s.m[lang] + ' ' + tr(EX[s.id] || s.ex), lang); };
    });
  };
  V.signs = () => {
    const lang = L(), cats = ['warn', 'yield', 'prohib', 'mand', 'info'];
    const list = KF_SIGNS.filter(s => s.cat === signCat && !s.dup);
    $('#main').innerHTML = `<div class="wrap">${sub(t('signsTitle'), t('signsIntro'))}
      <button class="tile pstile" data-go="psign"><svg viewBox="0 0 34 34" aria-hidden="true"><rect x="6" y="1" width="22" height="18" rx="3" fill="#155196"/><path d="M14 16 V5 h5 a3.500 3.500 0 0 1 0 7 h-5" stroke="#fff" stroke-width="3" fill="none"/><rect x="6" y="21" width="22" height="5" rx="1.500" fill="#155196"/><rect x="6" y="28" width="22" height="5" rx="1.500" fill="#fdd20a"/></svg><span>${esc(tr(T('Parkeringsskyltar med flera tavlor', 'Señales de aparcar con varias placas', 'Parking signs with several plates')))}<br><small>${esc(tr(T('Tider, avgift, boende, tillstånd och lastplats', 'Horas, tasa, residentes, permisos y carga', 'Times, fee, residents, permits and loading')))}</small></span></button>
      <div class="pills">${cats.map(c => `<button data-cat="${c}" aria-pressed="${c === signCat}">${esc(t('cat_' + c))}</button>`).join('')}</div>
      <div class="signgrid" style="margin-top:10px">${list.map(s => `<button class="signbtn" data-s="${s.id}">${s.svg}<span>${esc(s.n[lang])}</span></button>`).join('')}</div>
      <div class="row" style="margin-top:16px"><button class="pri" id="sq">${esc(tr(T('Testa den här gruppen', 'Pon a prueba este grupo', 'Test this group')))}</button><button class="ghost" id="sqa">${esc(t('signQuiz'))}: ${esc(tr(T('alla', 'todas', 'all')))}</button></div>
      <p class="small" style="margin-top:16px">${esc(t('source'))}: ${KF.srcLink('TSV')} · ${KF.srcLink('VMF')}</p></div>`;
    document.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { signCat = b.dataset.cat; V.signs(); });
    document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => KF.openSign(b.dataset.s));
    const quiz = (ids) => KF.startQuiz({ title: t('signQuiz'), items: KF.shuffle(ids).slice(0, 10).map(KF.item), back: 'signs' });
    $('#sq').onclick = () => quiz(list.map(s => 's_' + s.id));
    $('#sqa').onclick = () => quiz(KF.SIGNQ.map(q => q.id));
  };

  // ---------------- junctions: explained scenarios + endless generated trainer ----------------
  let crossIdx = 0, genMode = false, genSc = null, genStreak = 0, genDone = false;
  KF.openScene = (id) => { const i = KF_CROSS.findIndex(c => c.id === id); if (i >= 0) { crossIdx = i; genMode = false; } KF.go('cross'); };
  V.cross = () => {
    const lang = L(), p = P();
    const sc = genMode ? (genDone || !genSc ? (genSc = KF_genJunction()) : genSc) : KF_CROSS[crossIdx]; genDone = false;
    KF.mid = () => genMode && genStreak > 0 ? { label: T('Tillbaka till träningen', 'Volver al entrenamiento', 'Back to the trainer'), resume: () => { genMode = true; } } : null;
    const draw = KF_crossRenderer(sc);
    const label = (a) => a.kind === 'tram' ? tr(T('Spårvagn', 'Tranvía', 'Tram')) : a.kind === 'bus' ? tr(T('Buss', 'Autobús', 'Bus')) : a.kind === 'ped' ? t('pedestrian') : a.kind === 'bike' ? t('cyclist') : t('car');
    $('#main').innerHTML = `<div class="wrap xview">${sub(t('crossTitle'), t('crossIntro'))}
      <div class="seg" style="max-width:520px;margin:0 auto 10px"><button id="m-fix" aria-pressed="${!genMode}">${KF_CROSS.length} ${esc(tr(T('förklarade', 'explicados', 'explained')))}</button><button id="m-gen" aria-pressed="${genMode}">${esc(tr(T('Oändlig träning', 'Entrenamiento infinito', 'Endless trainer')))}</button></div>
      ${genMode ? `<p class="center small">${esc(tr(T('Nya fordon, skyltar och riktningar varje gång.', 'Vehículos, señales y direcciones nuevos cada vez.', 'New vehicles, signs and directions every time.')))} ${esc(tr(T('Rätt i rad', 'Aciertos seguidos', 'Right in a row')))}: <b>${genStreak}</b></p>`
        : `<div class="pills xgrp">${KF_CROSS_GROUPS.map(g => { const n = g.ids.length, done = g.ids.filter(id => p.cross[id]).length; return `<button data-cg="${g.id}" aria-pressed="${g.id === sc.g}">${g.ic} ${esc(tr(g.n))} <small>${done}/${n}</small></button>`; }).join('')}</div>
          <div class="pills">${KF_CROSS.map((c, i) => c.g !== sc.g ? '' : `<button data-ci="${i}" aria-pressed="${i === crossIdx}">${p.cross[c.id] ? '✓ ' : ''}${KF_CROSS.filter((x, j) => x.g === c.g && j <= i).length}. ${esc(c.title[lang])}</button>`).join('')}</div>`}

      <svg class="stage" id="cx" viewBox="0 0 400 400" role="img" aria-label="${esc(sc.title[lang])}">${draw(null)}</svg>
      <p class="cap">${esc(t('whoFirst'))}</p>
      <div class="ptsrow center">${KF.ptsPill()}</div>
      <div class="pickrow">${sc.actors.map(a => `<button class="pri" data-a="${a.id}" style="${a.col ? btnCol(a.col) : ''}">${esc(label(a))} ${a.id}</button>`).join('')}</div>
      <div id="cx-fb"></div></div>`;
    document.querySelectorAll('.pills [aria-pressed=true]').forEach(pp => pp.scrollIntoView({ inline: 'center', block: 'nearest' }));
    KF.ptsBind(); // the switch sits right above the answer buttons, so it is in view when answering
    // Fit chips + scene + question + switch + answers in one screen: scroll the title and intro away.
    const top = document.querySelector('.xview .xgrp') || document.querySelector('.xview .seg'); if (top) top.scrollIntoView({ block: 'start' });
    $('#m-fix').onclick = () => { genMode = false; V.cross(); };
    $('#m-gen').onclick = () => { genMode = true; genSc = null; V.cross(); };
    document.querySelectorAll('[data-ci]').forEach(b => b.onclick = () => { crossIdx = +b.dataset.ci; V.cross(); });
    document.querySelectorAll('[data-cg]').forEach(b => b.onclick = () => { const g = b.dataset.cg, list = KF_CROSS.map((c, i) => [c, i]).filter(([c]) => c.g === g); const open = list.find(([c]) => !p.cross[c.id]) || list[0]; crossIdx = open[1]; V.cross(); });
    const svg = $('#cx');
    const play = () => {
      const t0 = performance.now(), dur = sc.dur || sc.order.length * 1.8 + 3.2, a = KF.setAnim({ raf: 0 });
      const step = (now) => { const s = (now - t0) / 1000; svg.innerHTML = draw(Math.min(s, dur)); if (s < dur && a === KF.anim()) a.raf = requestAnimationFrame(step); };
      a.raf = requestAnimationFrame(step);
    };
    document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const ok = sc.order[0].includes(b.dataset.a);
      if (genMode) { genDone = true; KF.record('jx', ok); genStreak = ok ? genStreak + 1 : 0; KF.addXp(ok ? 10 : 2); }
      else { if (ok && !p.cross[sc.id] && KF.counting()) { p.cross[sc.id] = 1; KF.addXp(15); } KF.markDay(); if (ok) KF.addWeek(1); }
      KF.touch(); KF.badges();
      document.querySelectorAll('[data-a]').forEach(x => { x.disabled = !sc.order[0].includes(x.dataset.a); });
      $('#cx-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:0 auto"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3>${KF.ptsNote()}<p>${esc(sc.ex[lang])}</p><p class="small">${esc(t('source'))}: ${KF.srcFull({ id: genMode && sc.rule ? 'gen_' + sc.rule : 'cross_' + sc.id, src: sc.src })}</p>
        <div class="row"><button class="ghost" id="cx-re">${esc(t('replay'))}</button><button class="ghost" id="cx-say">${esc(t('listen'))}</button>${KF.simpleBtn(genMode && sc.rule ? 'gen_' + sc.rule : 'cross_' + sc.id)}</div></div>`;
      // Result above the bar at once; the explanation is further down so the scene stays in view.
      $('.xview .cap').innerHTML = `<b style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</b> <button class="linkbtn" id="cx-why">${esc(tr(T('Varför? ↓', '¿Por qué? ↓', 'Why? ↓')))}</button>`;
      $('#cx-why').onclick = () => $('#cx-fb').scrollIntoView({ block: 'start', behavior: 'smooth' });
      $('#cx-re').onclick = play; $('#cx-say').onclick = () => { KF.hush(); KF.speak(sc.ex[lang]); };
      if (genMode || crossIdx < KF_CROSS.length - 1) KF.putNext($('#cx-fb'), 'cx-next').onclick = () => { if (genMode) genSc = KF_genJunction(); else crossIdx++; V.cross(); KF.top(); };
      play();
    });
  };

  // ---------------- explainer videos ----------------
  let vidKeep = null; // half-watched video to continue: { id, s, opt }
  V.video = () => {
    const lang = L(), p = P();
    let vi = KF_VIDEOS.findIndex(v => v.id === KF.vidId); if (vi < 0) vi = 0;
    const v = KF_VIDEOS[vi], keep = vidKeep && vidKeep.id === v.id ? vidKeep : null, opt = keep ? keep.opt : { kmh: 50, ice: false }; vidKeep = null;
    let narr = false, t0 = 0, playing = false, lastCap = -1, elapsed = keep ? keep.s : 0;
    $('#main').innerHTML = `<div class="wrap">${sub(t('videoTitle'), t('videoIntro'))}
      <div class="pills">${KF_VIDEOS.map((x, i) => `<button data-vi="${x.id}" aria-pressed="${i === vi}">${p.vids[x.id] ? '✓ ' : ''}${esc(x.title[lang])}</button>`).join('')}</div>
      <button class="card nextrow" data-go="cross" style="margin:0 auto 12px;max-width:720px"><span style="font-size:26px">🎬</span><span class="grow"><b>${esc(tr(T(`${KF_CROSS.length} interaktiva scener till`, `${KF_CROSS.length} escenas interactivas más`, `${KF_CROSS.length} more interactive scenes`)))}</b><br><small>${esc(tr(T('Gående, cirkulationsplatser, köra om… i Korsningar', 'Peatones, rotondas, adelantar… en Intersecciones', 'Pedestrians, roundabouts, overtaking… in Junctions')))}</small></span><span>→</span></button>
      <svg class="vstage" id="vs" viewBox="0 0 400 220" role="img" aria-label="${esc(v.title[lang])}" style="margin-top:8px">${v.draw(elapsed, opt)}</svg>
      <p class="cap" id="vc" aria-live="polite">${esc(v.caps[keep ? v.caps.reduce((k, c, i) => keep.s >= c[0] ? i : k, 0) : 0][1][lang])}</p>
      ${v.controls === 'speed' ? `<div class="pickrow" id="vsp">${[30, 50, 70, 90].map(k => `<button class="${k === opt.kmh ? 'pri' : 'ghost'}" style="min-width:64px" data-k="${k}">${k}</button>`).join('')}<button class="${opt.ice ? 'pri' : 'ghost'}" style="min-width:64px" id="vice">${esc(tr(T('Halka', 'Hielo', 'Ice')))}</button></div>` : ''}
      <div class="row center"><button class="acc" id="vp">${esc(t('play'))}</button><label class="row" style="font-weight:800"><input type="checkbox" id="vn" style="width:22px;height:22px"> ${esc(t('narration'))}</label></div>
      <p class="small center" id="vlaw">${esc(tr(T('Regel i filmen', 'Regla del vídeo', 'Rule in the video')))}: ${KF.srcFull({ id: 'vid_' + v.id, src: v.src || 'FYS' })}</p>
      <div class="card" style="margin-top:22px"><h3>${esc(t('officialLinks'))}</h3><p class="small">${esc(tr(T('Gratis officiellt material. Öppnas på respektive webbplats.', 'Material oficial gratuito. Se abre en la web de cada organismo.', 'Free official material. Opens on each agency site.')))}</p><ul class="src">
        <li><a href="https://www.trafikverket.se/korkort/korkortsprov/personbil-och-latt-lastbil/kunskapsprov-b/" target="_blank" rel="noopener">Trafikverket – Kunskapsprov B</a></li>
        <li>🎬 <a href="https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/generella-trafikregler/cirkulationsplats/" target="_blank" rel="noopener">Transportstyrelsen – Cirkulationsplats (${esc(tr(T('med film', 'con vídeo', 'with video')))})</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/om-oss/publikationer-och-rapporter/publikationer/publikationer-inom-vagtrafik/trafikant/att-kora-i-cirkulationsplats/" target="_blank" rel="noopener">Transportstyrelsen – Att köra i cirkulationsplats</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/generella-trafikregler/hogerregeln/" target="_blank" rel="noopener">Transportstyrelsen – Högerregeln</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/generella-trafikregler/overgangsstalle/" target="_blank" rel="noopener">Transportstyrelsen – Övergångsställe</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/vagtrafik/fordon/fordonsregler/dack/vinterdack/" target="_blank" rel="noopener">Transportstyrelsen – Vinterdäck</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/om-vagmarken/" target="_blank" rel="noopener">Transportstyrelsen – Om vägmärken</a></li>
        <li><a href="https://www.trafikverket.se/resa-och-trafik/trafiksakerhet/sakerhet-pa-vag/hastighetsgranser-pa-vag" target="_blank" rel="noopener">Trafikverket – Hastighetsgränser på väg</a></li>
        <li><a href="https://www.transportstyrelsen.se/sv/vagtrafik/fordon/fordonsregler/dack/vinterdack/" target="_blank" rel="noopener">Transportstyrelsen – Vinterdäck</a></li></ul></div></div>`;
    const svg = $('#vs'), cap = $('#vc'), btn = $('#vp');
    const pp = document.querySelector('.pills [aria-pressed=true]'); if (pp) pp.scrollIntoView({ inline: 'center', block: 'nearest' });
    document.querySelectorAll('[data-vi]').forEach(b => b.onclick = () => { KF.vidId = b.dataset.vi; V.video(); });
    const capAt = (s) => { let k = 0; v.caps.forEach((c, i) => { if (s >= c[0]) k = i; }); return k; };
    let a = null;
    function frame(now) {
      const s = elapsed + (now - t0) / 1000;
      svg.innerHTML = v.draw(Math.min(s, v.dur), opt);
      const k = capAt(s); if (k !== lastCap) { lastCap = k; cap.textContent = v.caps[k][1][lang]; if (narr) { KF.hush(); KF.speak(v.caps[k][1][lang]); } }
      if (s < v.dur && playing && a === KF.anim()) a.raf = requestAnimationFrame(frame);
      else if (s >= v.dur) { playing = false; elapsed = 0; btn.textContent = t('replay'); if (!p.vids[v.id] && KF.counting()) { p.vids[v.id] = 1; KF.addXp(10); KF.markDay(); KF.touch(); KF.badges(); } }
    }
    function start() { a = KF.setAnim({ raf: 0 }); playing = true; lastCap = -1; t0 = performance.now(); btn.textContent = t('pause'); a.raf = requestAnimationFrame(frame); }
    btn.onclick = () => { if (playing) { playing = false; elapsed += (performance.now() - t0) / 1000; btn.textContent = t('play'); KF.hush(); return; } start(); };
    $('#vn').onchange = (e) => { narr = e.target.checked; if (narr) KF.speak(cap.textContent); };
    KF.mid = () => { const s = playing ? elapsed + (performance.now() - t0) / 1000 : elapsed; return s > 0 && s < v.dur ? { label: T('Fortsätt filmen', 'Volver al vídeo', 'Back to the video'), resume: () => { KF.vidId = v.id; vidKeep = { id: v.id, s, opt }; } } : null; };
    if (keep) setTimeout(() => { const el = $('#vs'); if (el) el.scrollIntoView({ block: 'center' }); }, 60);
    const sp = $('#vsp');
    if (sp) sp.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { opt.kmh = +b.dataset.k; sp.querySelectorAll('[data-k]').forEach(x => x.className = x === b ? 'pri' : 'ghost'); elapsed = 0; start(); });
    const ice = $('#vice'); if (ice) ice.onclick = () => { opt.ice = !opt.ice; ice.className = opt.ice ? 'pri' : 'ghost'; elapsed = 0; start(); };
  };

  // ---------------- driving lab ----------------
  const SURF = { dry: [7.8, T('Torrt', 'Seco', 'Dry')], wet: [5, T('Vått', 'Mojado', 'Wet')], ice: [1.5, T('Is', 'Hielo', 'Ice')] };
  let lab = { kmh: 70, surf: 'dry', gap: 3 };
  V.lab = () => {
    const lang = L();
    $('#main').innerHTML = `<div class="wrap">${sub(tr(T('Körlabbet', 'Laboratorio de conducción', 'Driving lab')), tr(T('Dra i reglagen och se vad som händer.', 'Mueve los controles y mira qué pasa.', 'Move the controls and see what happens.')))}
      <div class="card lab" style="--lc:#ff8a3d"><div class="labhd"><span class="labic" aria-hidden="true">🛑</span><div><small>${esc(tr(T('Labb 1 · Bromsa', 'Lab 1 · Frenar', 'Lab 1 · Braking')))}</small><h2>${esc(tr(T('Hur långt behöver du för att stanna?', '¿Cuánto necesitas para detenerte?', 'How far do you need to stop?')))}</h2></div></div>
        <div class="row"><span class="grow small">${esc(tr(T('Hastighet', 'Velocidad', 'Speed')))}</span><span class="big" id="lk">${lab.kmh} km/h</span></div>
        <input type="range" id="lr" min="30" max="120" step="10" value="${lab.kmh}" aria-label="km/h">
        <div class="seg" style="margin:10px 0">${Object.entries(SURF).map(([k, v]) => `<button data-surf="${k}" aria-pressed="${lab.surf === k}">${esc(tr(v[1]))}</button>`).join('')}</div>
        <svg id="lsvg" viewBox="0 0 400 110" style="width:100%;display:block;border-radius:18px;overflow:hidden"></svg>
        <div class="brow" style="grid-template-columns:1.2em minmax(0,1fr) auto"><i style="width:14px;height:14px;border-radius:50%;background:#a993ff;display:block"></i><span>${esc(tr(T('Reaktionssträcka (1 s)', 'Distancia de reacción (1 s)', 'Reaction distance (1 s)')))}</span><b id="lr1"></b></div>
        <div class="brow" style="grid-template-columns:1.2em minmax(0,1fr) auto"><i style="width:14px;height:14px;border-radius:50%;background:#ffbb80;display:block"></i><span>${esc(tr(T('Bromssträcka', 'Distancia de frenado', 'Braking distance')))}</span><b id="lr2"></b></div>
        <p class="small" style="margin-bottom:0">${esc(tr(T('Total stoppsträcka', 'Distancia total estimada', 'Total stopping distance')))}</p><div class="big" id="ltot"></div>
        <p class="small">${esc(tr(T('Förenklad modell med 1 sekunds reaktionstid. Verklig sträcka beror på bil, däck, lutning och väglag.', 'Modelo educativo aproximado con un segundo de reacción. La distancia real depende del vehículo, los neumáticos, la pendiente y el firme.', 'Simplified model with a 1-second reaction time. Real distances depend on the car, tyres, slope and road.')))}</p></div>
      <div class="card lab" style="--lc:#1d9bd6"><div class="labhd"><span class="labic" aria-hidden="true">📏</span><div><small>${esc(tr(T('Labb 2 · Avstånd', 'Lab 2 · Distancia', 'Lab 2 · Distance')))}</small><h2>${esc(tr(T('Avstånd till bilen framför', 'Distancia con el coche de delante', 'Gap to the car in front')))}</h2></div></div>
        <div class="seg">${[1, 2, 3, 4].map(s => `<button data-gap="${s}" aria-pressed="${lab.gap === s}">${s} s</button>`).join('')}</div>
        <p style="margin-top:10px">${esc(tr(T('Vid', 'A', 'At')))} <b id="g1"></b>: <span class="big" id="g2" style="font-size:32px"></span></p>
        <p class="small" id="g3"></p></div>
      <div class="card lab" style="--lc:#2a9d4b"><div class="labhd"><span class="labic" aria-hidden="true">🪞</span><div><small>${esc(tr(T('Labb 3 · Byta körfält', 'Lab 3 · Cambiar de carril', 'Lab 3 · Lane change')))}</small><h2>${esc(tr(T('Byta körfält: speglar och döda vinkeln', 'Cambiar de carril: espejos y ángulo muerto', 'Changing lanes: mirrors and blind spot')))}</h2></div></div>
        <p class="small">${esc(tr(T('Du är den röda bilen och vill byta till vänster körfält. Det grå ser du inte än. Titta först, bestäm sedan.', 'Eres el coche rojo y quieres pasar al carril de la izquierda. Lo gris todavía no lo ves. Primero mira y luego decide.', 'You are the red car and want to move to the left lane. You cannot see the grey parts yet. Look first, then decide.')))}</p>
        <svg id="lc" viewBox="0 0 400 200" style="width:100%;display:block;border-radius:18px;overflow:hidden"></svg>
        <div class="labbtns" style="margin-top:10px"><button class="ghost" id="lc-m">🪞 ${esc(tr(T('Backspegeln', 'Retrovisor', 'Mirror')))}</button><button class="ghost" id="lc-s">👀 ${esc(tr(T('Över axeln', 'Por encima del hombro', 'Over the shoulder')))}</button></div>
        <div class="labbtns" style="margin-top:8px"><button class="pri" id="lc-go">⬅️ ${esc(tr(T('Byt körfält', 'Cambiar de carril', 'Change lane')))}</button><button class="ghost" id="lc-w">✋ ${esc(tr(T('Vänta', 'Esperar', 'Wait')))}</button></div>
        <div id="lc-fb"></div></div>
      <div class="card lab" style="--lc:#e63946"><div class="labhd"><span class="labic" aria-hidden="true">💥</span><div><small>${esc(tr(T('Labb 4 · Krockenergi', 'Lab 4 · Energía del choque', 'Lab 4 · Crash energy')))}</small><h2>${esc(tr(T('Hur mycket energi har en krock?', '¿Cuánta energía tiene un choque?', 'How much energy is in a crash?')))}</h2></div></div>
        <div class="row"><span class="grow small">${esc(tr(T('Hastighet', 'Velocidad', 'Speed')))}</span><span class="big" id="ek">50 km/h</span></div>
        <input type="range" id="er" min="20" max="130" step="10" value="${lab.ekmh || 50}" aria-label="km/h">
        <svg id="esvg" viewBox="0 0 400 190" style="width:100%;display:block;border-radius:18px;overflow:hidden;margin-top:8px"></svg>
        <p id="et" style="margin-bottom:4px"></p><p class="small" id="et2"></p>
        <p class="small">${esc(tr(T('Fysik: rörelseenergin växer med hastigheten i kvadrat. Fallhöjden h = v² / 2g, utan luftmotstånd. Ungefär 3 m per våning. Samma energi betyder inte samma skador: det beror på bilen, bältet och vad du krockar med.', 'Física: la energía del movimiento crece con el cuadrado de la velocidad. Altura equivalente h = v² / 2g, sin rozamiento del aire. Unos 3 m por piso. La misma energía no significa las mismas lesiones: dependen del coche, del cinturón y de contra qué chocas.', 'Physics: the energy of motion grows with the square of the speed. Equivalent height h = v² / 2g, ignoring air resistance. About 3 m per floor. The same energy does not mean the same injuries: they depend on the car, the seat belt and what you hit.')))}</p></div></div>`;
    const draw = () => {
      const v = lab.kmh / 3.6, a = SURF[lab.surf][0], dr = v, db = v * v / (2 * a), tot = dr + db, max = Math.max(120, Math.ceil(tot / 20) * 20);
      const sx = (m) => 20 + m * 360 / max;
      let s = `<rect width="400" height="110" fill="${lab.surf === 'ice' ? '#cfe0ee' : lab.surf === 'wet' ? '#566070' : '#4f5663'}"/>`;
      for (let x = 0; x < 400; x += 36) s += `<rect x="${x}" y="24" width="20" height="3" fill="${lab.surf === 'ice' ? '#5d7387' : '#fff'}" opacity=".8"/>`;
      const ink = lab.surf === 'ice' ? '#1b1f3b' : '#fff';
      s += `<rect x="${sx(0)}" y="76" width="${(sx(dr) - sx(0)).toFixed(1)}" height="10" fill="#a993ff" stroke="#1b1f3b" stroke-width=".8"/><rect x="${sx(dr)}" y="76" width="${(sx(tot) - sx(dr)).toFixed(1)}" height="10" fill="#ffbb80" stroke="#1b1f3b" stroke-width=".8"/>`;
      s += `<line x1="${sx(tot)}" y1="34" x2="${sx(tot)}" y2="90" stroke="${ink}" stroke-width="3"/>` + KF_G.car(sx(tot) - 22, 54, 0, 'var(--pri)', '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>');
      s += `<text x="20" y="103" fill="${ink}" font-size="13" font-family="Nunito">0 m</text><text x="380" y="103" fill="${ink}" font-size="13" text-anchor="end" font-family="Nunito">${max} m</text>`;
      $('#lsvg').innerHTML = s;
      const f = (x) => x.toLocaleString(KF.VOICE[lang], { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + ' m';
      $('#lk').textContent = lab.kmh + ' km/h'; $('#lr1').textContent = f(dr); $('#lr2').textContent = f(db); $('#ltot').textContent = f(tot);
      $('#g1').textContent = lab.kmh + ' km/h'; $('#g2').textContent = Math.round(v * lab.gap) + ' m';
      $('#g3').textContent = lab.gap < 3 ? tr(T('Under 3 sekunder: för nära för de flesta förhållanden.', 'Menos de 3 segundos: demasiado cerca en la mayoría de casos.', 'Under 3 seconds: too close in most conditions.')) : tr(T('3 sekunder eller mer: rekommenderat. Öka i mörker, regn och halka.', '3 segundos o más: lo recomendado. Auméntalo de noche, con lluvia o hielo.', '3 seconds or more: recommended. Increase in darkness, rain or ice.'));
    };
    $('#lr').oninput = (e) => { lab.kmh = +e.target.value; draw(); };
    document.querySelectorAll('[data-surf]').forEach(b => b.onclick = () => { lab.surf = b.dataset.surf; document.querySelectorAll('[data-surf]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); });
    document.querySelectorAll('[data-gap]').forEach(b => b.onclick = () => { lab.gap = +b.dataset.gap; document.querySelectorAll('[data-gap]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); });
    draw(); KF.markDay(); KF.ptsMount();

    // --- lane change: what the driver has seen. Road eastbound, left lane y 42-108, own car right lane.
    let lc;
    const lcNew = () => { const r = Math.random(); lc = { pos: r < 0.25 ? 'none' : r < 0.5 ? 'mirror' : r < 0.8 ? 'blind' : 'ahead', m: false, sh: false, done: false }; lcDraw(); $('#lc-fb').innerHTML = ''; };
    const LCX = { mirror: 95, blind: 182, ahead: 330 };
    const lcDraw = () => {
      let g = `<rect width="400" height="200" fill="#6fbf73"/><rect y="36" width="400" height="144" fill="#4f5663"/><rect y="36" width="400" height="4" fill="#fff"/><rect y="176" width="400" height="4" fill="#fff"/>`;
      for (let x = 0; x < 400; x += 36) g += `<rect x="${x}" y="107" width="20" height="4" fill="#fff"/>`;
      const B = lc.pos !== 'none' ? KF_G.car(LCX[lc.pos], 75, 0, '#1d6fdc', 'B', {}) : '';
      const seeM = lc.m || lc.done, seeS = lc.sh || lc.done;
      g += `<polygon points="232,128 0,22 0,118 150,118" fill="#9fd3ff" opacity="${lc.m ? 0.28 : 0.1}"/>`;
      if (lc.pos === 'ahead' || (lc.pos === 'mirror' && seeM) || (lc.pos === 'blind' && seeS)) g += B;
      if (!seeM) g += `<rect x="0" y="40" width="150" height="67" fill="#c8ccd3" opacity=".93"/><text x="75" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#7a8190">?</text>`;
      if (!seeS) g += `<rect x="150" y="40" width="64" height="67" fill="#c8ccd3" opacity=".93"/><text x="182" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#7a8190">?</text>`;
      if (lc.done) g += `<rect x="150" y="40" width="64" height="67" fill="none" stroke="#ff3b30" stroke-width="2.5" stroke-dasharray="6 4"/><text x="182" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="#1b1f3b">${esc(tr(T('DÖDA VINKELN', 'ÁNGULO MUERTO', 'BLIND SPOT')))}</text>`;
      // after the decision: the path of a lane change, green if there was room, red if it ends next to B
      if (lc.done) { const bad = lc.pos === 'mirror' || lc.pos === 'blind', c = bad ? '#ff3b30' : '#c8f26c'; g += `<path d="M240 128 Q240 82 ${bad ? 226 : 268} 78" stroke="${c}" stroke-width="5" fill="none" stroke-dasharray="9 6" stroke-linecap="round"/>` + (bad ? `<g transform="translate(224 78)"><circle r="13" fill="#fff" stroke="#ff3b30" stroke-width="3"/><path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#ff3b30" stroke-width="3.500" stroke-linecap="round"/></g>` : `<path d="M282 78 l-12 -8 v16 Z" fill="${c}"/>`); }
      g += KF_G.car(240, 145, 0, '#e63946', 'A', { blink: 'L', flash: true });
      $('#lc').innerHTML = g;
    };
    const lcDecide = (go) => {
      if (lc.done) return; lc.done = true; lcDraw();
      const safe = lc.pos === 'none' || lc.pos === 'ahead', both = lc.m && lc.sh;
      const where = { mirror: T('B syntes i backspegeln, alldeles bakom dig.', 'B se veía en el retrovisor, justo detrás de ti.', 'B was visible in the mirror, right behind you.'), blind: T('B låg i döda vinkeln, där spegeln inte når. Bara en blick över axeln visar den.', 'B estaba en el ángulo muerto, donde el espejo no llega. Solo se ve mirando por encima del hombro.', 'B was in the blind spot, where the mirror does not reach. Only a look over your shoulder shows it.'), ahead: T('B ligger framför dig i vänster körfält, med gott om plats bakom.', 'B va delante en el carril izquierdo y hay espacio de sobra detrás.', 'B is ahead in the left lane, with plenty of space behind it.'), none: T('Körfältet var tomt.', 'El carril estaba libre.', 'The lane was clear.') }[lc.pos];
      let ok, msg;
      if (go && !safe) { ok = false; msg = T('Krockrisk! ', '¡Riesgo de choque! ', 'Crash risk! '); }
      else if (go && safe) { ok = both; msg = both ? T('Rätt! ', '¡Bien! ', 'Right! ') : T('Det gick bra, men du tittade inte överallt. Det var tur. ', 'Salió bien, pero no miraste en todos los sitios. Fue suerte. ', 'It went fine, but you did not look everywhere. That was luck. '); }
      else if (!go && !safe) { ok = true; msg = T('Rätt att vänta! ', '¡Bien hecho esperar! ', 'Right to wait! '); }
      else { ok = true; msg = T('Här gick det bra att vänta, men du hade kunnat byta efter att ha tittat. ', 'Aquí esperar era seguro, pero podías cambiar después de mirar. ', 'Waiting was safe here, but you could have changed lanes after looking. '); }
      if (ok && both) KF.addXp(3);
      KF.touch();
      $('#lc-fb').innerHTML = `<div class="fb"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(tr(msg))}</h3><p>${esc(tr(where))}</p><p class="small">${esc(tr(T('Före ett körfältsbyte: spegel, blinkers, blick över axeln. Du får bara byta om det kan ske utan fara eller onödigt hinder för andra (TF 3 kap. 43 §).', 'Antes de cambiar de carril: retrovisor, intermitente y mirar por encima del hombro. Solo puedes cambiar si no creas peligro ni molestias innecesarias a otros (TF cap. 3 § 43).', 'Before changing lanes: mirror, signal, look over your shoulder. You may only change if it causes no danger or unnecessary obstruction to others (TF ch. 3 § 43).')))}</p>
        <div class="row">${KF.simpleBtn('lane')}<span class="grow"></span><button class="pri" id="lc-n">${esc(t('next'))}</button></div></div>`;
      $('#lc-n').onclick = lcNew;
    };
    $('#lc-m').onclick = () => { if (!lc.done) { lc.m = true; lcDraw(); } };
    $('#lc-s').onclick = () => { if (!lc.done) { lc.sh = true; lcDraw(); } };
    $('#lc-go').onclick = () => lcDecide(true);
    $('#lc-w').onclick = () => lcDecide(false);
    lcNew();

    // --- crash energy as an equivalent fall height
    const eDraw = () => {
      const kmh = lab.ekmh || 50, v = kmh / 3.6, h = v * v / (2 * 9.81), fl = Math.max(1, Math.round(h / 3)), ratio = (kmh / 50) ** 2;
      const n1 = (x) => x.toLocaleString(KF.VOICE[L()], { maximumFractionDigits: 1, minimumFractionDigits: 1 }), H = 150, scale = Math.min(6.5, H / h), top = 175 - h * scale;
      let g = `<rect width="400" height="190" fill="#cfe8ff"/><rect y="175" width="400" height="15" fill="#6fbf73"/>`;
      const bh = Math.min(H + 5, h * scale);
      g += `<rect x="150" y="${(175 - bh).toFixed(1)}" width="90" height="${bh.toFixed(1)}" fill="#d9cbb5" stroke="#b5a68f"/>`;
      const fh = 3 * scale, wh = Math.min(8, fh * .55); // one row of windows and a floor line per 3 m, also when the floors get thin
      for (let y = 175; y - fh > 175 - bh - .5; y -= fh) g += [160, 188, 216].map(x => `<rect x="${x}" y="${(y - fh / 2 - wh / 2).toFixed(1)}" width="14" height="${wh.toFixed(1)}" fill="#5b8fc0"/>`).join('') + `<path d="M150 ${(y - fh).toFixed(1)} H240" stroke="#a08f76" stroke-width=".8"/>`;
      g += `<line x1="270" y1="175" x2="270" y2="${Math.max(10, top).toFixed(1)}" stroke="#e63946" stroke-width="3" stroke-dasharray="6 4"/>`;
      g += `<g transform="translate(300 ${Math.max(28, top).toFixed(1)}) scale(.8)">` + KF_G.sideCar(0, 0, '#e63946') + `</g>`;
      g += `<text x="20" y="40" font-size="30" font-weight="800" fill="#1b1f3b" font-family="Nunito,Arial">${h < 3 ? n1(h) : h.toFixed(0)} m</text>`;
      $('#esvg').innerHTML = g; $('#ek').textContent = kmh + ' km/h';
      $('#et').innerHTML = esc(tr(h < 3 ? T(`I ${kmh} km/h har bilen samma energi som efter ett fall från ${n1(h)} meter, mindre än en våning.`, `A ${kmh} km/h el coche lleva la misma energía que tras caer desde ${n1(h)} metros, menos de un piso.`, `At ${kmh} km/h the car has the same energy as after a fall from ${n1(h)} metres, less than one floor.`) : T(`I ${kmh} km/h har bilen samma energi som efter ett fall från ${h.toFixed(0)} meter, ungefär ${fl} ${fl === 1 ? 'våning' : 'våningar'}.`, `A ${kmh} km/h el coche lleva la misma energía que tras caer desde ${h.toFixed(0)} metros, ${fl === 1 ? 'más o menos un piso' : `unos ${fl} pisos`}.`, `At ${kmh} km/h the car has the same energy as after a fall from ${h.toFixed(0)} metres, about ${fl} ${fl === 1 ? 'floor' : 'floors'}.`)));
      $('#et2').textContent = kmh === 50 ? '' : kmh < 50 ? tr(T(`Jämfört med 50 km/h: ${Math.round(ratio * 100)} % av energin.`, `Comparado con 50 km/h: el ${Math.round(ratio * 100)} % de la energía.`, `Compared with 50 km/h: ${Math.round(ratio * 100)} % of the energy.`)) : tr(T(`Jämfört med 50 km/h: ${ratio.toFixed(1)} gånger så mycket energi.`, `Comparado con 50 km/h: ${ratio.toFixed(1)} veces más energía.`, `Compared with 50 km/h: ${ratio.toFixed(1)} times the energy.`));
    };
    $('#er').oninput = (e) => { lab.ekmh = +e.target.value; eDraw(); };
    eDraw();
    KF.labMore && KF.labMore();
  };

  // ---------------- voice tutor / travel mode ----------------
  let tutKeep = null; // voice round to continue: { i, items }
  V.tutor = () => {
    const lang = L(), keep = tutKeep; tutKeep = null;
    let on = false, i = keep ? keep.i : 0, items = keep ? keep.items : KF.shuffle(KF.openIds(P()).filter(id => !KF.QBY[id].isSign)).slice(0, 15).map(KF.item);
    // Everything is read in the profile's language. Swedish is optional (a switch here), never the default.
    let svQ = !!P().tutSv && lang !== 'sv';
    $('#main').innerHTML = `<div class="wrap">${sub(tr(T('Röstcoach', 'Tutor por voz', 'Voice tutor')), tr(T('Frågan, svaret och förklaringen läses på ditt språk. Perfekt som passagerare.', 'La pregunta, la respuesta y la explicación se leen en tu idioma. Ideal como pasajero.', 'The question, answer and explanation are read in your language. Ideal as a passenger.')))}
      ${lang !== 'sv' ? `<label class="row" style="font-weight:700;margin:0 0 10px;flex-wrap:nowrap;gap:10px;align-items:center"><input type="checkbox" id="tu-sv" style="width:22px;height:22px;flex:none" ${svQ ? 'checked' : ''}> <span>🇸🇪 ${esc(tr(T('Läs också frågan på svenska (som i provet)', 'Leer también la pregunta en sueco (como en el examen)', 'Also read the question in Swedish (as in the test)')))}</span></label>` : ''}
      <div class="card center"><p class="eyebrow" id="tu-n"></p><p class="qtext" id="tu-q"></p><p class="qsv" id="tu-qsv" lang="sv"></p><p id="tu-a" style="font-weight:800;color:var(--ok)"></p><p id="tu-e" class="small"></p>
        <div class="row center"><button class="acc" id="tu-go">${esc(t('play'))}</button><button class="ghost" id="tu-skip">${esc(t('next'))}</button></div></div>
      <p class="small" style="margin-top:12px">${esc(tr(T('Uppläsningen använder telefonens inbyggda röster. Röster för fler språk finns i iPhone under Inställningar › Hjälpmedel › Uppläst innehåll › Röster.', 'La lectura usa las voces del teléfono. En el iPhone puedes añadir voces en Ajustes › Accesibilidad › Contenido leído › Voces.', 'Narration uses the phone\'s built-in voices. On iPhone add voices in Settings › Accessibility › Spoken Content › Voices.')))}</p></div>`;
    const show = () => { const it = items[i]; $('#tu-n').textContent = `${i + 1} / ${items.length}`; $('#tu-q').textContent = it.v[lang].q; $('#tu-q').lang = lang; $('#tu-qsv').textContent = svQ ? it.v.sv.q : ''; $('#tu-a').textContent = ''; $('#tu-e').textContent = ''; };
    let gen = 0; // each start or skip begins a new reading; callbacks of an older one stop
    const run = () => {
      if (!on) return; const it = items[i], g = ++gen, live = () => on && g === gen;
      show();
      const ask = (then) => svQ ? KF.speak(it.v.sv.q, 'sv', () => { if (live()) KF.speak(it.v[lang].q, lang, then); }) : KF.speak(it.v[lang].q, lang, then);
      ask(() => setTimeout(() => {
        if (!live()) return; $('#tu-a').textContent = it.v[lang].opts[0];
        KF.speak(it.v[lang].opts[0], lang, () => { if (!live()) return; $('#tu-e').textContent = it.v[lang].ex; KF.speak(it.v[lang].ex, lang, () => setTimeout(() => { if (!live()) return; i = (i + 1) % items.length; run(); }, 1200)); });
      }, 2500));
    };
    if ($('#tu-sv')) $('#tu-sv').onchange = (e) => { svQ = e.target.checked; P().tutSv = svQ; KF.saveLocal(); show(); };
    const a = KF.setAnim({ stop: () => { on = false; } });
    KF.mid = () => on || i > 0 ? { label: T('Tillbaka till röstcoachen', 'Volver al tutor por voz', 'Back to the voice tutor'), resume: () => { tutKeep = { i, items }; } } : null;
    show();
    $('#tu-go').onclick = () => { on = !on; $('#tu-go').textContent = on ? t('pause') : t('play'); KF.hush(); if (on) { KF.markDay(); KF.touch(); run(); } };
    $('#tu-skip').onclick = () => { KF.hush(); i = (i + 1) % items.length; if (on) run(); else show(); };
    void a;
  };

  // ---------------- theory: one short illustrated card per official test area ----------------
  // Two parts (Valeria, Dec 25): first "Theory in 2 minutes" (all five areas take about that long to read), then every
  // chapter. Each part has its own area buttons: thQ = area of the quick part, thAr = area of the chapters.
  let thAr = 'tr', thQ = 'tr';
  // Opens an area, and one of its chapters if given (used by the search).
  KF.openChapter = (ar, id) => { thAr = thQ = ar; KF.hush(); KF.go('theory'); if (id) setTimeout(() => { const d = document.querySelector(`details.thch[data-ch="${id}"]`); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } }, 120); };
  V.theory = () => {
    const lang = L(), TH = window.KF_THEORY || [], c = TH.find(x => x.ar === thQ) || TH[0], full = TH.find(x => x.ar === thAr) || TH[0], nx = TH[TH.indexOf(c) + 1], li = { sv: 0, es: 1, en: 2 }[lang];
    const name = (ar) => tr(KF.AREAS_N[ar]);
    const open = KF.openIds(P()).filter(id => KF.QBY[id].ar === c.ar);
    let unlock = 0; if (!open.length) for (let lv = 1; lv <= 10 && !unlock; lv++) if (KF.openUpTo(lv).some(id => KF.QBY[id].ar === c.ar)) unlock = lv;
    $('#main').innerHTML = `<div class="wrap">${sub(tr(T('Teori', 'Teoría', 'Theory')), '')}
      <div class="seg thjump"><button data-thj="th-quick">⚡ ${esc(tr(T('På 2 minuter', 'En 2 minutos', 'In 2 minutes')))}</button><button data-thj="th-full">📖 ${esc(tr(T(`Hela: ${thTotal()} kapitel`, `Completa: ${thTotal()} capítulos`, `Full: ${thTotal()} chapters`)))}</button></div>
      <h2 class="thsec" id="th-quick">⚡ ${esc(tr(T('Teori på 2 minuter', 'Teoría en 2 minutos', 'Theory in 2 minutes')))}</h2><p>${esc(tr(T('Det viktigaste i provets fem områden.', 'Lo esencial de las cinco áreas del examen.', 'The essentials of the five test areas.')))}</p>
      <div class="pills" id="thq-p">${TH.map(x => `<button data-thq="${x.ar}" aria-pressed="${x.ar === c.ar}">${esc(name(x.ar))}</button>`).join('')}</div>
      <section class="card thcard" style="--t1:${c.col[0]};--t2:${c.col[1]}">
        <div class="thhead"><svg viewBox="0 0 120 120" aria-hidden="true">${c.svg}</svg><div><span class="eyebrow">${esc(tr(T('Område', 'Área', 'Area')))} ${TH.indexOf(c) + 1} / ${TH.length}</span><h2>${esc(name(c.ar))}</h2><p>${esc(c.intro[li])}</p></div></div>
        <ol class="thpts">${c.pts.map(pt => `<li><span>${esc(pt[li])}</span><small>${KF.srcLink(pt[3])}</small></li>`).join('')}</ol>
        <div class="row"><button class="ghost" id="th-say">🔊 ${esc(t('listen'))}</button><span class="grow"></span>
          ${open.length ? `<button class="pri" id="th-go">${esc(tr(T('Öva', 'Practicar', 'Practise')))} · ${Math.min(10, open.length)}</button>` : `<span class="small">🔒 ${esc(tr(T(`Frågorna öppnas på nivå ${unlock}`, `Las preguntas se abren en el nivel ${unlock}`, `Questions open at level ${unlock}`)))}</span>`}</div>
        ${nx ? `<button class="ghost thnx" id="thq-n">${esc(tr(T('Nästa område', 'Siguiente área', 'Next area')))}: ${esc(name(nx.ar))} →</button>` : ''}
      </section>
      <h2 class="thsec" id="th-full">📖 ${esc(tr(T('Hela teorin', 'Teoría completa', 'Full theory')))}</h2><p>${esc(tr(T('Alla kapitel, med exempel och vanliga fällor.', 'Todos los capítulos, con ejemplos y trampas típicas.', 'Every chapter, with examples and common traps.')))}</p>
      <div class="pills">${TH.map(x => `<button data-th="${x.ar}" aria-pressed="${x.ar === full.ar}">${esc(name(x.ar))} <small>${deepList(x.ar).filter(k => thrGet()[k.id]).length}/${deepList(x.ar).length}</small></button>`).join('')}</div>
      ${deepHtml(full.ar, li)}</div>`;
    document.querySelectorAll('[data-th][aria-pressed=true],[data-thq][aria-pressed=true]').forEach(b => { b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 40; });
    const jump = (id) => { const h = document.getElementById(id); if (h) h.scrollIntoView({ block: 'start' }); };
    document.querySelectorAll('[data-thj]').forEach(b => b.onclick = () => jump(b.dataset.thj));
    const quick = (ar) => { thQ = ar; KF.hush(); V.theory(); jump('th-quick'); };
    document.querySelectorAll('[data-thq]').forEach(b => b.onclick = () => quick(b.dataset.thq));
    if ($('#thq-n')) $('#thq-n').onclick = () => quick(nx.ar);
    document.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { thAr = b.dataset.th; KF.hush(); V.theory(); jump('th-full'); });
    $('#th-say').onclick = () => { KF.hush(); KF.speak(name(c.ar) + '. ' + c.intro[li] + ' ' + c.pts.map(pt => pt[li]).join(' '), lang); };
    const go = $('#th-go'); if (go) go.onclick = () => KF.startQuiz({ title: name(c.ar), items: KF.shuffle(open).slice(0, 10).map(KF.item), back: 'theory' });
    deepWire(full.ar, li, lang);
    // An open chapter whose end has not been reached yet counts as half-read.
    KF.mid = () => {
      const m = $('#main'), edge = m.getBoundingClientRect(), y = m.scrollTop, ar = full.ar;
      const d = [...document.querySelectorAll('details.thch[open]')].find(d => { const r = d.getBoundingClientRect(); return r.top < edge.bottom && r.bottom > edge.bottom + 8; });
      return d ? { label: T('Tillbaka till kapitlet', 'Volver al capítulo', 'Back to the chapter'), resume: () => { KF.openChapter(ar, d.dataset.ch); setTimeout(() => { const n = $('#main'); if (n) n.scrollTop = y; }, 180); } } : null;
    };
  };

  // All chapters of the area, always in view (Valeria did not find them behind the old steps).
  // Read chapters live in the profile (p.thr), so they follow the family sync. Until Dec 25 they were kept
  // apart in localStorage (korkortFamily.thr, key "name|index"): move those in once.
  const thrGet = () => P().thr || {};
  const thrSet = (id) => { const p = P(); p.thr = p.thr || {}; if (!p.thr[id]) { p.thr[id] = 1; KF.touch(); } };
  try {
    const old = JSON.parse(localStorage.getItem('korkortFamily.thr') || 'null');
    if (old) { KF.S.profiles.forEach((p, i) => { const o = old[(p.name || 'p') + '|' + i]; if (o) { p.thr = Object.assign({}, p.thr, o); KF.touch(i); } }); localStorage.removeItem('korkortFamily.thr'); }
  } catch (e) { /* private mode: nothing to move */ }
  const deepList = (ar) => ((window.KF_THEORY_DEEP || {})[ar] || []).slice().sort((a, b) => a.d - b.d); // easier chapters first
  const thTotal = () => Object.values(window.KF_THEORY_DEEP || {}).reduce((n, l) => n + l.length, 0);
  const chapter = (c, li, read) => `<details class="thch" data-ch="${c.id}"><summary><span class="thdot${read[c.id] ? ' ok' : ''}" aria-hidden="true">${read[c.id] ? '✓' : ''}</span><span class="grow">${esc(c.t[li])}</span></summary>
      ${c.p.map(x => `<p>${esc(x[li])}</p>`).join('')}
      <div class="thbox thex"><b>💡 ${esc(tr(T('Exempel', 'Ejemplo', 'Example')))}</b><p>${esc(c.ex[li])}</p></div>
      ${c.trap ? `<div class="thbox thtrap"><b>⚠️ ${esc(tr(T('Vanlig fälla', 'Trampa típica', 'Common trap')))}</b><p>${esc(c.trap[li])}</p></div>` : ''}
      <div class="row thfoot"><small class="grow">${c.law ? esc(c.law) + ' · ' : ''}${KF.srcLink(c.src)}</small><button class="ghost" data-chsay="${c.id}" aria-label="${esc(t('listen'))}">🔊</button><button class="pri" data-chnext="${c.id}">${esc(tr(T('Nästa kapitel', 'Siguiente capítulo', 'Next chapter')))}</button></div></details>`;
  function deepHtml(ar, li) {
    const all = deepList(ar), read = thrGet(), n = all.filter(c => read[c.id]).length; if (!all.length) return '';
    const words = all.reduce((k, c) => k + [c.t, ...c.p, c.ex, c.trap].filter(Boolean).map(x => x[li]).join(' ').split(/\s+/).length, 0);
    const group = (d, label) => { const l = all.filter(c => c.d === d); return l.length ? `<h3 class="thgrp">${esc(tr(label))}</h3><div class="thchs">${l.map(c => chapter(c, li, read)).join('')}</div>` : ''; };
    return `<section class="card thdeep"><h2 style="margin:4px 4px 2px">📖 ${esc(tr(T('Alla kapitel', 'Todos los capítulos', 'All chapters')))}</h2>
      <p class="small" style="margin:0 4px 6px"><span id="th-n">${n}</span>/${all.length} ${esc(tr(T('lästa', 'leídos', 'read')))} · ${esc(tr(T(`cirka ${Math.round(words / 180)} min att läsa`, `unos ${Math.round(words / 180)} min de lectura`, `about ${Math.round(words / 180)} min to read`)))}</p>
      ${group(2, T('Grunderna, med exempel', 'Lo básico, con ejemplos', 'The basics, with examples'))}${group(3, T('Lagen och svåra fall', 'La ley y los casos difíciles', 'The law and tricky cases'))}
      <p class="small" style="margin:10px 0 0">${esc(tr(T('Kontrollerat mot lagtexten. Inte en officiell källa: vid tvekan gäller lagen.', 'Comprobado con el texto de la ley. No es una fuente oficial: en caso de duda, manda la ley.', 'Checked against the legal text. Not an official source: if in doubt, the law applies.')))}</p>
    </section>`;
  }
  function deepWire(ar, li, lang) {
    document.querySelectorAll('details.thch').forEach(d => d.addEventListener('toggle', () => {
      if (!d.open) return;
      thrSet(d.dataset.ch); const dot = d.querySelector('.thdot'); dot.classList.add('ok'); dot.textContent = '✓';
      const g = thrGet(), l = deepList(ar), n = l.filter(x => g[x.id]).length; $('#th-n').textContent = n;
      const pill = document.querySelector(`[data-th="${ar}"] small`); if (pill) pill.textContent = `${n}/${l.length}`;
    }));
    // Next chapter: close this one, open the following one (or the next area) with its title at the top.
    document.querySelectorAll('[data-chnext]').forEach(b => b.onclick = () => {
      KF.hush(); const l = [...document.querySelectorAll('details.thch')], i = l.findIndex(d => d.dataset.ch === b.dataset.chnext), d = l[i + 1];
      if (d) { l[i].open = false; d.open = true; d.scrollIntoView({ block: 'start' }); return; }
      const TH = window.KF_THEORY || []; thAr = TH[(TH.findIndex(x => x.ar === ar) + 1) % TH.length].ar; V.theory(); const h = $('#th-full'); if (h) h.scrollIntoView({ block: 'start' });
    });
    document.querySelectorAll('[data-chsay]').forEach(b => b.onclick = (e) => { e.preventDefault(); const c = deepList(ar).find(x => x.id === b.dataset.chsay); KF.hush(); KF.speak([c.t[li], ...c.p.map(x => x[li]), c.ex[li], c.trap ? c.trap[li] : ''].join(' '), lang); });
  }
})();
