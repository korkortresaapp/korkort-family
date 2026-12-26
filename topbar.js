// Körkort Family – top bar (Valeria, Dec 25): search, mailbox and language, on every screen.
// Search: signs, theory, scenes, videos, labs, licence guides, pages and the questions already open at this level.
// Mailbox: family chat, private messages, challenges/friends, answers to this phone's reports, and "report a problem".
// Both open as a window over the current page, so closing them leaves the player exactly where they were.
(() => {
  const { $, esc, T, tr, t, P, S, L } = KF;
  const li = () => ({ sv: 0, es: 1, en: 2 }[L()]);
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const LENS = svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>'), MAIL = svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/>');
  const pill = (n) => n ? `<b class="ibn">${n > 9 ? '9+' : n}</b>` : '';
  const X = (id, label) => `<button class="ghost tbx" id="${id}" aria-label="${esc(label || t('close'))}">✕</button>`;

  // ---------------- buttons ----------------
  const nReplies = () => KF.Sync.configured() ? KF.Sync.mine().filter(x => x.un).length : 0;
  const counts = () => { const m = KF.mail ? KF.mail() : { n: 0 }; return m.n + nReplies(); };
  let drawMail = null; // redraws the mailbox while it is open
  function buttons() {
    const s = $('#tb-s'), m = $('#tb-m'), l = $('#tb-l'), none = S.cur == null;
    [s, m, l].forEach(b => { b.hidden = none; }); document.body.classList.toggle('noprof', none); // first start: the three languages stay in view
    if (none) return;
    const n = counts(), name = tr(T('Brevlåda', 'Buzón', 'Mailbox'));
    s.innerHTML = LENS; s.setAttribute('aria-label', tr(T('Sök', 'Buscar', 'Search')));
    m.innerHTML = MAIL + pill(n); m.setAttribute('aria-label', n ? `${name} (${n})` : name);
    l.textContent = L().toUpperCase(); l.setAttribute('aria-label', `${tr(T('Språk', 'Idioma', 'Language'))}: ${L().toUpperCase()}`);
  }
  KF.onChrome = buttons;
  KF.onMail = () => { buttons(); if (drawMail) drawMail(); };
  // During the mock exam and rounds that count, looking things up would spoil the result.
  const busy = (search) => {
    if (KF.examLock && KF.examLock()) { KF.toast(tr(T('Öppnas igen när provet är klart.', 'Se abre de nuevo al terminar el examen.', 'Opens again when the test is finished.')), '🔒 '); return true; }
    if (KF.guest()) { KF.toast(tr(T('Öppnas igen när rundan är klar.', 'Se abre de nuevo al terminar la ronda.', 'Opens again when the round is finished.')), '🔒 '); return true; }
    const q = KF.quiz;
    if (search && KF.route === 'quiz' && q && q.graded && !q.done) { KF.toast(tr(T('Rundan räknas. Sök när den är klar.', 'Esta ronda puntúa. Busca cuando termines.', 'This round counts. Search when it is finished.')), '🔒 '); return true; }
    return false;
  };
  $('#tb-s').onclick = () => { if (!busy(true)) openSearch(); };
  $('#tb-m').onclick = () => { if (!busy()) openMailbox(); };
  $('#tb-l').onclick = () => KF.modal(`<div class="tbhd"><h2>${esc(tr(T('Språk', 'Idioma', 'Language')))}</h2>${X('lg-x')}</div><div class="liclist">${[['sv', 'Svenska'], ['es', 'Español'], ['en', 'English']].map(([k, n]) => `<button class="licbtn" data-lang="${k}" lang="${k}" aria-pressed="${L() === k}"><span class="licic">${k.toUpperCase()}</span><b class="grow">${n}</b>${L() === k ? '✓' : ''}</button>`).join('')}</div>`, (m, close) => {
    m.querySelector('#lg-x').onclick = close; m.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setTimeout(close, 0)));
  });

  // ---------------- search ----------------
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const STOP = new Set('de del la el los las un una en y o a al que es con por para como the of in and or to is for with how what den det en ett och i pa av for med som hur vad ar att'.split(' '));
  // Words people use for the same thing, in the three languages. Written without accents; each is matched from the start of a word.
  const SAME = ['bici cykel bike cycl', 'patinete monopatin trottinette elsparkcyk elsparcyk scooter', 'movil celular telefono mobil phone', 'coche carro auto turismo bil car', 'rotonda glorieta redoma rondell cirkulationsplats roundabout',
    'zebra peaton cebra overgangsstalle pedestrian gaende', 'semaforo trafikljus trafiksignal signal lights', 'carne carnet licencia permiso korkort licence license', 'velocidad hastighet speed', 'aparca parquea estaciona parker parking',
    'alcohol promille borracho rattfyll drunk', 'moto motorcyk mc', 'remolque trailer slap', 'autobus bus buss', 'tren tag train plankors', 'nieve hielo sno halka snow ice vinter winter invierno', 'adelanta omkorning overtak', 'llanta neumatico rueda dack tyre tire', 'freno frena broms brak',
    'cinturon balte seatbelt belt', 'nino barn child', 'alce ciervo animal alg viltolyck moose deer wild', 'autopista motorvag motorway', 'luz luces ljus light', 'accidente olyck accident crash', 'multa boter fine', 'precio costo cuesta avgift fee price', 'edad alder age', 'ambulancia emergencia utryckning ambulance emergency siren', 'prioridad ceder vajning yield priority', 'cansancio sueno trott tired fatigue']
    .map(g => g.split(' '));
  const stem = (w) => w.length > 5 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w;
  const same = (w) => { const g = SAME.filter(g => g.some(k => k === w || (k.length > 3 && w.startsWith(k)) || (w.length > 3 && k.startsWith(w)))); return [...new Set(g.flat())].filter(k => k !== w); };

  // Kinds in the order they are listed when equally good.
  const KIND = {
    page: ['📍', T('Sidor', 'Páginas', 'Pages')], guide: ['🪪', T('Så tar du körkort', 'Cómo sacar el carné', 'Getting your licence')], sign: ['🚸', T('Skyltar', 'Señales', 'Signs')], theory: ['📖', T('Teori', 'Teoría', 'Theory')],
    scene: ['🚦', T('Scener', 'Escenas', 'Scenes')], video: ['🎬', T('Filmer', 'Vídeos', 'Videos')], lab: ['🧪', T('Labbet', 'Laboratorio', 'Lab')], q: ['❓', T('Frågor', 'Preguntas', 'Questions')]
  };
  const PAGES = [
    ['signs', T('Alla skyltar', 'Todas las señales', 'All signs')], ['psign', T('Parkeringsskyltar med flera tavlor: tider, avgift, boende, lastplats', 'Señales de aparcar con varias placas: horas, tasa, residentes, carga', 'Parking signs with several plates: times, fee, residents, loading')], ['theory', T('Teori: på 2 minuter och alla kapitel', 'Teoría: en 2 minutos y todos los capítulos', 'Theory: in 2 minutes and every chapter')], ['cross', T('Korsningar och scener', 'Cruces y escenas', 'Junctions and scenes')],
    ['video', T('Filmer', 'Vídeos', 'Videos')], ['lab', T('Labbet', 'Laboratorio', 'Driving lab')], ['licence', T('Så tar du körkort: guider', 'Cómo sacar el carné: guías', 'How to get your licence: guides')], ['photos', T('Riktiga bilder', 'Fotos reales', 'Real photos')],
    ['tutor', T('Röstcoach', 'Tutor por voz', 'Voice tutor')], ['exam', T('Övningsprov', 'Examen de práctica', 'Mock exam')], ['road', T('Nivåer och vägen', 'Niveles y camino', 'Levels and road')], ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')],
    ['family', T('Familjen: chatt, utmaningar, vänner', 'Familia: chat, retos, amigos', 'Family: chat, challenges, friends')], ['rewards', T('Belöningar', 'Premios', 'Rewards')], ['settings', T('Profil och inställningar: familjekod, färger, dina uppgifter', 'Perfil y ajustes: código familiar, colores, tus datos', 'Profile and settings: family code, colours, your data')], ['me', T('Min resa: din väg, poäng, termometer, garage och prestationer', 'Mi viaje: tu ruta, puntos, termómetro, garaje y logros', 'My journey: your road, points, thermometer, garage and achievements')], ['sources', T('Källor och lagar', 'Fuentes y leyes', 'Sources and laws')]
  ];
  const LABS = [['🛑', T('Bromsa: hur långt behöver du för att stanna?', 'Frenar: ¿cuánto necesitas para detenerte?', 'Braking: how far do you need to stop?')], ['📏', T('Avstånd till bilen framför', 'Distancia con el coche de delante', 'Gap to the car in front')], ['🪞', T('Byta körfält: speglar och döda vinkeln', 'Cambiar de carril: espejos y ángulo muerto', 'Changing lanes: mirrors and blind spot')],
    ['💥', T('Krockenergi', 'Energía del choque', 'Crash energy')], ['📱', T('Mobilen: köra i blindo', 'El móvil: conducir a ciegas', 'The phone: driving blind')], ['🧒', T('Ett barn springer ut: hinner du stanna?', 'Un niño sale corriendo: ¿paras a tiempo?', 'A child runs out: can you stop in time?')], ['↪️', T('Kurvan: när släpper greppet?', 'La curva: ¿cuándo se pierde el agarre?', 'The bend: when does the grip run out?')],
    ['🚗', T('Omkörningen: hur mycket väg behövs?', 'El adelantamiento: ¿cuánta vía necesitas?', 'Overtaking: how much road do you need?')], ['⏱️', T('Bråttom: hur mycket tid tjänar du?', 'La prisa: ¿cuánto tiempo ganas?', 'In a hurry: how much time do you gain?')]];
  const arr = (a) => ({ sv: a[0], es: a[1], en: a[2] });
  const words = (o) => { const out = []; (function walk(x) { if (typeof x === 'string') out.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(walk); })(o); return out.join(' '); };

  // The index is built the first time the search opens. title = text shown (3 languages), body = everything else that may match.
  let index = null, vocab = null;
  function build() {
    if (index) return; index = [];
    const add = (k, id, title, body, go, ic) => index.push({ k, id, title, go, ic, nt: { sv: ' ' + norm(title.sv) + ' ', es: ' ' + norm(title.es) + ' ', en: ' ' + norm(title.en) + ' ' }, nb: ' ' + norm(body) + ' ' });
    PAGES.forEach(([r, n]) => add('page', r, n, '', () => KF.go(r)));
    (KF.licGuides || []).forEach(g => add('guide', g.id, g.n, words([g.s, g.steps, g.facts, g.tips]), () => KF.openGuide(g.id), g.ic));
    KF_SIGNS.filter(s => !s.dup).forEach(s => add('sign', s.id, s.n, words([s.m, s.ex]) + ' ' + (s.code || ''), null, s.svg));
    (window.KF_THEORY || []).forEach(a => {
      add('theory', a.ar, KF.AREAS_N[a.ar], words([a.intro, a.pts]), () => KF.openChapter(a.ar));
      ((window.KF_THEORY_DEEP || {})[a.ar] || []).forEach(c => add('theory', c.id, arr(c.t), words([c.p, c.ex, c.trap]) + ' ' + (c.law || ''), () => KF.openChapter(a.ar, c.id)));
    });
    KF_CROSS.forEach(c => add('scene', c.id, c.title, words([c.ex]), () => KF.openScene(c.id)));
    KF_VIDEOS.forEach(v => add('video', v.id, v.title, words((v.caps || []).map(c => c[1])), () => { KF.vidId = v.id; KF.go('video'); }));
    LABS.forEach(([ic, n], i) => add('lab', i, n, '', () => { KF.go('lab'); setTimeout(() => { const c = document.querySelectorAll('.card.lab')[i]; if (c) c.scrollIntoView({ block: 'start' }); }, 120); }, ic));
    Object.values(KF.QBY).forEach(q => { if (q.isSign || !q.t) return; const st = (l) => q.t[l].split('#')[0].split('|')[0]; add('q', q.id, { sv: st('sv'), es: st('es'), en: st('en') }, words(q.t)); });
    vocab = new Set(); index.forEach(e => (e.nt.sv + e.nt.es + e.nt.en + e.nb).split(' ').forEach(w => { if (w.length > 3) vocab.add(w); }));
  }
  // Typing mistakes: when a word matches nothing, the closest known word (one letter off, two in long words) is used.
  function near(w) {
    if (w.length < 4) return null; const max = w.length > 7 ? 2 : 1; let best = null, bd = max + 1;
    for (const v of vocab) {
      if (Math.abs(v.length - w.length) >= bd) continue;
      let a = [...Array(v.length + 1).keys()];
      for (let i = 1; i <= w.length; i++) { const b = [i]; for (let j = 1; j <= v.length; j++) b[j] = Math.min(a[j] + 1, b[j - 1] + 1, a[j - 1] + (w[i - 1] === v[j - 1] ? 0 : 1)); a = b; }
      if (a[v.length] < bd) { bd = a[v.length]; best = v; if (bd === 1) break; }
    }
    return best;
  }
  function hit(e, w, lang) {
    const s = ' ' + w;
    if (e.nt[lang].includes(s)) return e.nt[lang].startsWith(s) ? 12 : 10;
    if (e.nt.sv.includes(s) || e.nt.es.includes(s) || e.nt.en.includes(s)) return 7;
    if (w.length > 4 && e.nt.sv.includes(w)) return 5; // inside Swedish compound words
    return e.nb.includes(s) ? 2 : w.length > 5 && e.nb.includes(w) ? 1 : 0;
  }
  function find(text) {
    build(); const lang = L(); let ws = norm(text).split(' ').filter(Boolean); const real = ws.filter(w => !STOP.has(w)); if (real.length) ws = real;
    const none = { groups: [], locked: 0, fixed: '' }; if (!ws.length || ws.join('').length < 2) return none;
    let fixed = false;
    const terms = ws.map(w => {
      let s = stem(w), alt = same(s);
      if (!alt.length && !index.some(e => hit(e, s, lang))) { const n = near(w); if (n) { s = stem(n); alt = same(s); fixed = true; ws[ws.indexOf(w)] = n; } }
      return { s, alt };
    });
    const open = new Set(KF.openIds(P())), round = KF.quiz && KF.quiz.graded && !KF.quiz.done && KF.quiz.who === S.cur ? new Set(KF.quiz.items.map(i => i.id)) : new Set();
    const by = {}; let locked = 0;
    index.forEach(e => {
      let sc = 0; for (const { s, alt } of terms) { let h = hit(e, s, lang); if (h < 10) for (const a of alt) h = Math.max(h, hit(e, a.length < 4 ? a + ' ' : a, lang) * .8); if (!h) return; sc += h; }
      if (e.k === 'q') { if (round.has(e.id)) return; if (!open.has(e.id)) { locked++; return; } }
      (by[e.k] = by[e.k] || []).push([sc, e]);
    });
    // With good titles found, pages that only mention the word somewhere in the text are left out (questions stay).
    const all = Object.values(by).flat(), strong = all.some(([sc, e]) => e.k !== 'q' && sc >= 7 * terms.length);
    if (strong) Object.keys(by).forEach(k => { if (k !== 'q') { by[k] = by[k].filter(([sc]) => sc >= 4 * terms.length); if (!by[k].length) delete by[k]; } });
    const order = Object.keys(KIND);
    const groups = Object.entries(by).map(([k, l]) => { l.sort((a, b) => b[0] - a[0]); return { k, best: l[0][0], l: l.map(x => x[1]) }; }).sort((a, b) => b.best - a.best || order.indexOf(a.k) - order.indexOf(b.k));
    return { groups, locked, fixed: fixed ? ws.join(' ') : '' };
  }
  KF.find = find;

  // One question in a window: answer it here, nothing is scored and the round under it is untouched.
  function openQuestion(id) {
    const it = KF.item(id), lang = L(), v = it.v[lang];
    KF.modal('', (m, close) => {
      const sh = m.querySelector('.sheet');
      const draw = () => { const rv = it.pick != null, ok = it.pick === 0;
        sh.innerHTML = `<div class="tbhd"><small class="grow">🧪 ${esc(tr(T('Övning, ger inga poäng', 'Práctica, no da puntos', 'Practice, no points')))}</small>${X('sq-x')}</div>${KF.signImg(it.q)}<p class="qtext">${esc(v.q)}</p><div class="opts">${KF.optList(it, lang, rv)}</div>
          ${rv ? `<div class="fb"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3><p>${esc(v.ex)}</p><p class="small">${esc(t('source'))}: ${KF.srcFull(it.q)}</p></div>` : ''}`;
        sh.querySelector('#sq-x').onclick = close;
        if (!rv) sh.querySelectorAll('.opt').forEach(b => b.onclick = () => { it.pick = +b.dataset.oi; draw(); const f = sh.querySelector('.fb'); if (f) f.scrollIntoView({ block: 'nearest' }); }); };
      draw();
    });
  }

  let lastQ = '', lastWho = null;
  function openSearch() {
    if (lastWho !== S.cur) { lastQ = ''; lastWho = S.cur; }
    const more = {}; let timer = 0;
    KF.modal(`<div class="tbhd"><input type="search" id="se-i" class="grow" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="${esc(tr(T('Sök: rondell, cykel, parkering…', 'Busca: rotonda, bici, aparcar…', 'Search: roundabout, bike, parking…')))}" aria-label="${esc(tr(T('Sök', 'Buscar', 'Search')))}">${X('se-x')}</div><div id="se-r" aria-live="polite"></div>`, (m, close) => {
      m.classList.add('tall'); const inp = m.querySelector('#se-i'), box = m.querySelector('#se-r'); inp.value = lastQ;
      const row = (e) => `<button class="licbtn serow" data-r="${index.indexOf(e)}"><span class="licic">${e.ic || KIND[e.k][0]}</span><span class="grow">${esc(e.title[L()])}</span></button>`;
      const draw = () => {
        const q = lastQ = inp.value;
        if (norm(q).length < 2) {
          box.innerHTML = `<p class="small">${esc(tr(T('Skriv ett ord på svenska, spanska eller engelska.', 'Escribe una palabra en español, sueco o inglés.', 'Type a word in English, Swedish or Spanish.')))}</p><div class="pills">${['signs', 'theory', 'licence', 'video', 'lab'].map(r => `<button data-pg="${r}">${esc(tr(PAGES.find(p => p[0] === r)[1]).split(':')[0])}</button>`).join('')}</div>`;
          box.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { close(); KF.go(b.dataset.pg); }); return;
        }
        const f = find(q), n = f.groups.reduce((s, g) => s + g.l.length, 0), qs = (f.groups.find(g => g.k === 'q') || { l: [] }).l, free = !(KF.quiz && !KF.quiz.done && KF.quiz.who === S.cur);
        const lock = f.locked ? `<p class="small">🔒 ${esc(tr(T(`${f.locked} frågor till öppnas på högre nivåer.`, `${f.locked} preguntas más se abren en niveles más altos.`, `${f.locked} more questions open at higher levels.`)))}</p>` : '';
        box.innerHTML = (f.fixed ? `<p class="small">${esc(tr(T('Visar träffar för', 'Mostrando resultados de', 'Showing results for')))} <b>${esc(f.fixed)}</b></p>` : '')
          + (n ? f.groups.map(g => { const k = more[g.k] || 3; return `<h3 class="thgrp">${esc(tr(KIND[g.k][1]))} <small>${g.l.length}</small></h3><div class="liclist">${g.l.slice(0, k).map(row).join('')}</div>${g.l.length > k ? `<button class="linkbtn semore" data-more="${g.k}">${esc(tr(T('Visa fler', 'Ver más', 'Show more')))} (${g.l.length - k})</button>` : ''}${g.k === 'q' && free && qs.length > 2 ? `<button class="pri sepr" id="se-pr">${esc(tr(T(`Öva ${Math.min(10, qs.length)} av de här frågorna`, `Practicar ${Math.min(10, qs.length)} de estas preguntas`, `Practise ${Math.min(10, qs.length)} of these questions`)))}</button>` : ''}`; }).join('')
            : `<p>${esc(tr(T('Inget hittades. Prova ett annat ord.', 'No hay resultados. Prueba con otra palabra.', 'Nothing found. Try another word.')))}</p>`) + lock;
        box.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const e = index[+b.dataset.r]; if (e.k === 'sign') KF.openSign(e.id); else if (e.k === 'q') openQuestion(e.id); else { close(); e.go(); } });
        box.querySelectorAll('[data-more]').forEach(b => b.onclick = () => { more[b.dataset.more] = (more[b.dataset.more] || 3) + 15; draw(); });
        const pr = box.querySelector('#se-pr'); if (pr) pr.onclick = () => { close(); KF.startQuiz({ title: '🔍 ' + (f.fixed || q.trim()), items: KF.shuffle(qs.slice(0, 20)).slice(0, 10).map(e => KF.item(e.id)), back: 'home', practice: true }); };
      };
      inp.oninput = () => { clearTimeout(timer); Object.keys(more).forEach(k => delete more[k]); timer = setTimeout(draw, 120); };
      inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); };
      m.querySelector('#se-x').onclick = close;
      draw(); inp.focus(); inp.select();
    });
  }

  // ---------------- mailbox ----------------
  let checked = 0, adm = null;
  function openMailbox() {
    const m = KF.modal(''), sh = m.querySelector('.sheet'); m.classList.add('tall');
    const shut = () => m.remove();
    const news = new Set(KF.Sync.configured() ? KF.Sync.mine().filter(x => x.un).map(x => x.id) : []);
    const day = (ms) => new Date(ms).toLocaleDateString({ sv: 'sv-SE', es: 'es-ES', en: 'en-GB' }[L()], { day: 'numeric', month: 'long' });
    drawMail = () => {
      if (!m.isConnected) { drawMail = null; return; }
      const d = KF.mail(), conf = KF.Sync.configured(), rep = conf ? KF.Sync.mine().slice().reverse() : [], top = sh.scrollTop;
      rep.forEach(x => { if (x.un) news.add(x.id); });
      const chat = (c) => `<button class="licbtn" data-mk="${c.k}"><span class="licic">${c.k === 'all' ? '👨‍👩‍👧' : KF.avatar(c.k, 34)}</span><span class="grow mtx"><b>${esc(c.k === 'all' ? tr(T('Familjechatt', 'Chat familiar', 'Family chat')) : KF.pname(c.k))}${c.k === 'all' ? '' : ' 🔒'}</b><small>${esc(c.last ? (c.mine ? tr(T('Du', 'Tú', 'You')) + ': ' : '') + c.last : tr(T('Inga meddelanden än', 'Aún no hay mensajes', 'No messages yet')))}</small></span>${c.t ? `<small>${esc(d.ago(c.t))}</small>` : ''}${pill(c.n)}</button>`;
      sh.innerHTML = `<div class="tbhd"><h2>${esc(tr(T('Brevlåda', 'Buzón', 'Mailbox')))}</h2>${X('mb-x')}</div>
        ${conf ? `<div class="row mbact"><button class="acc grow" id="mb-err">⚠️ ${esc(tr(T('Rapportera ett fel', 'Reportar un error', 'Report a problem')))}</button><button class="ghost" id="mb-idea">💡 ${esc(tr(T('Idé', 'Idea', 'Idea')))}</button></div>` : ''}
        <h3 class="thgrp">${esc(tr(T('Familjen', 'Familia', 'Family')))}</h3>
        ${d.chats.length ? `<div class="liclist">${d.chats.map(chat).join('')}</div>` : `<p class="small">${esc(!d.ok ? tr(T('Meddelanden visas när du har internet.', 'Los mensajes aparecen cuando tengas conexión.', 'Messages appear when you are online.')) : tr(T('Koppla ihop familjens telefoner för att chatta.', 'Conecta los teléfonos de la familia para poder chatear.', "Link the family's phones to chat.")))}</p>`}
        ${d.ok ? `<h3 class="thgrp">${esc(tr(T('Vänner och utmaningar', 'Amigos y retos', 'Friends and challenges')))} ${pill(d.retos)}</h3>${d.news.length ? `<button class="mbnews" data-mk="r">${d.news.join('')}</button>` : `<p class="small">${esc(tr(T('Inga utmaningar än.', 'Aún no hay retos.', 'No challenges yet.')))}</p>`}<button class="linkbtn semore" data-mk="r">${esc(tr(T('Öppna utmaningar och vänner', 'Abrir retos y amigos', 'Open challenges and friends')))}</button>` : ''}
        ${rep.length ? `<h3 class="thgrp">${esc(tr(T('Dina rapporter', 'Tus reportes', 'Your reports')))}</h3><div class="iblist">${rep.map(x => { const w = KF.fbWords(x); return `<div class="ibrow${news.has(x.id) ? ' new' : ''}"><span class="ibtxt"><b>${esc(w.state)}</b><small>${esc(w.kind)} · ${esc(day(x.t))}</small>${x.r ? `<p>${esc(x.r)}</p>` : ''}</span></div>`; }).join('')}</div>` : ''}
        ${adm != null ? `<h3 class="thgrp">Admin</h3><a class="btn ghost" href="admin.html">📬 ${esc(tr(T('Inkomna åsikter', 'Opiniones recibidas', 'Feedback received')))} ${pill(adm)}</a>` : ''}`;
      sh.scrollTop = top;
      sh.querySelector('#mb-x').onclick = shut;
      const err = sh.querySelector('#mb-err'), q = KF.route === 'quiz' && KF.quiz && !KF.quiz.done ? KF.quiz.items[KF.quiz.i].id : '@' + KF.route;
      if (err) { err.onclick = () => { shut(); KF.feedbackForm('error', q); }; sh.querySelector('#mb-idea').onclick = () => { shut(); KF.feedbackForm('idea'); }; }
      sh.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { shut(); KF.openMail(b.dataset.mk); });
    };
    drawMail();
    if (!KF.Sync.configured()) return;
    // The answers are on the screen now: they stop counting as new. Then look for newer ones, at most every 5 minutes.
    KF.Sync.mineRead(); buttons();
    if (Date.now() - checked > 3e5) { checked = Date.now(); KF.Sync.replies(true).then(() => { if (!m.isConnected) return buttons(); drawMail(); KF.Sync.mineRead(); buttons(); }); }
    if (KF.Sync.isAdminPhone()) KF.Sync.adminNew().then(n => { adm = n; if (drawMail) drawMail(); });
  }
})();
