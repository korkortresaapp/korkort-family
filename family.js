// Körkort Family – family: Sunday Cup, Family Battle / 1 vs 1 / Team Challenge, parent rewards.
(() => {
  const { $, esc, T, tr, t, S, P, V, L } = KF;

  // ---------------- family rewards (set by a parent, shared by the family) ----------------
  const SAMPLE = [
    { lv: 2, text: 'Escoger la cena del viernes', src: 'es', tx: { sv: 'Välja fredagsmiddag', es: 'Escoger la cena del viernes', en: 'Choose Friday dinner' } },
    { lv: 4, text: '50 kr', src: 'es', tx: { sv: '50 kr', es: '50 kr', en: '50 kr' } },
    { lv: 6, text: 'Salida al cine', src: 'es', tx: { sv: 'Bio', es: 'Salida al cine', en: 'Trip to the cinema' } },
    { lv: 8, text: '150 kr', src: 'es', tx: { sv: '150 kr', es: '150 kr', en: '150 kr' } },
    { lv: 9, text: '300 kr', src: 'es', tx: { sv: '300 kr', es: '300 kr', en: '300 kr' } },
    { lv: 10, text: 'Restaurante favorito', src: 'es', tx: { sv: 'Favoritrestaurang', es: 'Restaurante favorito', en: 'Favourite restaurant' } }];
  // Prize ideas for the editor, already in sv/es/en (no translation needed), small at first and bigger later.
  const I = (from, to, sv, es, en) => ({ from, to, sv, es, en });
  const IDEAS = [
    I(1, 3, 'Välja fredagsmiddag', 'Elegir la cena del viernes', 'Choose Friday dinner'),
    I(1, 3, 'Välja filmen på filmkvällen', 'Elegir la peli de la noche de cine', 'Pick the film for movie night'),
    I(1, 3, 'Favoritefterrätt', 'Su postre favorito', 'Favourite dessert'),
    I(1, 3, 'Frukost på sängen', 'Desayuno en la cama', 'Breakfast in bed'),
    I(1, 4, 'Slippa diska en dag', 'Un día sin fregar los platos', 'A day off washing up'),
    I(1, 4, '30 min extra skärmtid', '30 min extra de pantalla', '30 min extra screen time'),
    I(1, 3, '50 kr', '50 kr', '50 kr'),
    I(3, 6, 'Pizza- och filmkväll', 'Noche de pizza y peli', 'Pizza and movie night'),
    I(3, 6, 'En dag utan sysslor', 'Un día sin tareas', 'A day without chores'),
    I(4, 6, 'Bio', 'Salida al cine', 'Trip to the cinema'),
    I(4, 7, 'Kompis får sova över', 'Invitar a una amiga a dormir', 'A friend sleeps over'),
    I(4, 6, 'Fika på kafé', 'Merienda en una cafetería', 'Treat at a café'),
    I(4, 6, '100 kr', '100 kr', '100 kr'),
    I(6, 8, 'Betald utflykt med kompisar', 'Salida con amigas pagada', 'Paid outing with friends'),
    I(6, 8, 'Bowling eller gokart', 'Bolera o karting', 'Bowling or go-karting'),
    I(6, 9, 'Nya kläder eller skor', 'Ropa o zapatillas nuevas', 'New clothes or shoes'),
    I(7, 9, 'Konsert eller evenemang', 'Concierto o evento', 'Concert or event'),
    I(7, 8, '200 kr', '200 kr', '200 kr'),
    I(8, 10, 'Favoritrestaurang', 'Cena en su restaurante favorito', 'Dinner at a favourite restaurant'),
    I(8, 10, 'Spa- eller shoppingdag', 'Día de spa o de compras', 'Spa or shopping day'),
    I(9, 10, 'Weekendresa', 'Escapada de fin de semana', 'Weekend trip'),
    I(9, 10, 'En betald körlektion', 'Una clase de conducir pagada', 'A paid driving lesson'),
    I(9, 10, 'Bidrag till körkortet', 'Ayuda para pagar el carné', 'Help paying for the licence'),
    I(9, 10, '500 kr', '500 kr', '500 kr')];
  const ideasFor = (lv) => IDEAS.filter(x => lv >= x.from && lv <= x.to);
  const rewards = () => S.fam.rewards || [];
  // A prize is written once and shown in each person's language (tx.sv/es/en); text is the original.
  const rtext = (r) => (r.tx && r.tx[KF.L()]) || r.text || '';
  // A level can have several prize options; whoever passes it picks one (p.rwc[lv], a copy, so it is kept
  // even if the parents change the list later).
  const opts = (lv) => rewards().filter(x => x.lv === lv && x.text);
  const chosen = (p, lv) => (p.rwc || {})[lv];
  KF.rewardFor = (lv, p = P()) => { const c = chosen(p, lv); return c ? rtext(c) : opts(lv).map(rtext).join(' / '); };
  KF.rewardPending = (p = P()) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(lv => KF.passed(p, lv) && opts(lv).length > 1 && !chosen(p, lv));
  KF.pickReward = (lv, after) => {
    const o = opts(lv); if (o.length < 2) return after && after();
    KF.modal(`<h2>🎁 ${esc(tr(T('Välj ditt pris', 'Elige tu premio', 'Choose your prize')))}</h2><p>${esc(t('level'))} ${lv} · ${esc(KF.LEVELS[lv - 1].n)}</p>
      <div>${o.map((r, i) => `<button class="card" data-pk="${i}" style="width:100%;text-align:start;font-weight:800;margin:6px 0">🎁 ${esc(rtext(r))}</button>`).join('')}</div>
      <p class="small">${esc(tr(T('Ditt val sparas och föräldrarna ser det.', 'Tu elección se guarda y tus padres la verán.', 'Your choice is saved and your parents will see it.')))}</p>
      <button class="ghost" id="pk-x">${esc(tr(T('Välj senare', 'Elegir más tarde', 'Choose later')))}</button>`, (m, close) => {
      m.querySelector('#pk-x').onclick = () => { close(); after && after(); };
      m.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => {
        const p = P(), r = o[+b.dataset.pk]; p.rwc = p.rwc || {};
        p.rwc[lv] = { text: r.text, src: r.src, tx: { ...(r.tx || {}) }, d: Date.now() }; p.mt = Date.now(); KF.touch();
        close(); KF.toast('🎁 ' + rtext(r)); KF.sfx && KF.sfx('badge'); after ? after() : KF.soft();
      });
    });
  };
  // Free machine translation (MyMemory, no key, no cost). Only the prize text is sent. null if it fails.
  async function translate(text, from, to) {
    if (!/[a-zà-öø-ÿ]{3}/i.test(text.replace(/\b(kr|sek)\b/gi, ''))) return text; // amounts like "50 kr" stay as they are
    try {
      const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 9000);
      const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + from + '|' + to, { signal: ctl.signal });
      clearTimeout(tm); const d = await r.json(), out = d && d.responseData && d.responseData.translatedText;
      if (+d.responseStatus !== 200 || !out || /MYMEMORY|QUERY LENGTH|INVALID/i.test(out)) return null;
      return new DOMParser().parseFromString(out, 'text/html').documentElement.textContent.trim().slice(0, 60) || null;
    } catch (e) { return null; }
  }
  const krOf = (r) => { const m = String(r.text).match(/(\d[\d\s]*)\s*(kr|sek)/i); return m ? +m[1].replace(/\s/g, '') : 0; };
  const kr = (list) => [...new Set(list.map(r => r.lv))].reduce((s, lv) => s + Math.max(...list.filter(r => r.lv === lv).map(krOf)), 0); // the dearest option per level

  const weekPts = (p, w = KF.weekKey()) => p.week[w] || 0;
  const weekDays = (p) => { const w = KF.weekKey(); return p.days.filter(d => d >= w).length; };

  V.family = () => {
    const w = KF.weekKey(), list = KF.active().map(i => { const p = S.profiles[i]; return { i, pts: weekPts(p), days: weekDays(p), xp: p.xp, lv: KF.curLevel(p) }; });
    const cup = list.slice().sort((a, b) => b.pts - a.pts), maxP = Math.max(1, ...cup.map(c => c.pts));
    const prevW = KF.weekKey(new Date(Date.now() - 7 * 864e5));
    const prevTop = KF.active().map(i => ({ i, pts: weekPts(S.profiles[i], prevW) })).sort((a, b) => b.pts - a.pts)[0];
    // last week's cup winner gets Family Champion (once, on their own device)
    if (prevTop && prevTop.pts > 0 && prevTop.i === S.cur && !P().badges['cup' + prevW]) { P().badges['cup' + prevW] = KF.today(); P().wins++; KF.touch(); KF.badges(); }
    const isSunday = new Date().getDay() === 0;
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('navFamily'))}</h1>
      <div class="lvcard"><div><div class="small" style="color:inherit;opacity:.85">Sunday Cup · ${esc(tr(T('vecka från', 'semana desde', 'week from')))} ${esc(w)}</div><div class="big">${esc(KF.pname(cup[0].i))}${cup[0].pts ? '' : ' ?'}</div><div>${esc(isSunday ? tr(T('Idag avgörs cupen!', '¡Hoy se decide la copa!', 'The cup is decided today!')) : tr(T('Poäng: rätta svar, dagens utmaning, spel och battles.', 'Puntos: aciertos, reto diario, juegos y batallas.', 'Points: right answers, daily challenge, games and battles.')))}</div></div>
        <svg class="cupsvg" viewBox="0 0 120 130" aria-hidden="true">
          <defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#b9810f"/><stop offset=".35" stop-color="#ffe38a"/><stop offset=".55" stop-color="#f6c64a"/><stop offset="1" stop-color="#a86f08"/></linearGradient>
            <linearGradient id="cb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2b2350"/><stop offset="1" stop-color="#15112b"/></linearGradient>
            <radialGradient id="cgl"><stop offset="0" stop-color="#ffe38a" stop-opacity=".55"/><stop offset="1" stop-color="#ffe38a" stop-opacity="0"/></radialGradient>
            <clipPath id="cc"><path d="M30 14 H90 V44 Q90 76 60 82 Q30 76 30 44 Z"/></clipPath></defs>
          <circle cx="60" cy="52" r="56" fill="url(#cgl)"/>
          <path d="M30 22 H14 Q10 22 10 27 Q12 52 36 58 M90 22 H106 Q110 22 110 27 Q108 52 84 58" fill="none" stroke="url(#cg)" stroke-width="7" stroke-linecap="round"/>
          <path d="M30 14 H90 V44 Q90 76 60 82 Q30 76 30 44 Z" fill="url(#cg)"/>
          <g clip-path="url(#cc)"><rect class="cupshine" x="-30" y="0" width="16" height="90" fill="#fff" opacity=".55" transform="skewX(-20)"/></g>
          <path d="M30 14 H90" stroke="#fff3c4" stroke-width="3" stroke-linecap="round"/>
          <path d="M60 30 l5 10 11 1.5 -8 7.5 2 11 -10 -5.5 -10 5.5 2 -11 -8 -7.5 11 -1.5z" fill="#fff8dc" opacity=".9"/>
          <path d="M53 82 H67 L65 96 H55 Z" fill="url(#cg)"/>
          <rect x="44" y="96" width="32" height="8" rx="3" fill="url(#cg)"/>
          <rect x="36" y="104" width="48" height="18" rx="5" fill="url(#cb)"/><rect x="48" y="109" width="24" height="8" rx="2" fill="url(#cg)" opacity=".9"/>
          <g class="cupspark" fill="#fff"><path d="M100 8 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path d="M18 70 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z" opacity=".8"/></g>
        </svg></div>
      <div class="card" style="margin-top:14px"><h3>${esc(tr(T('Veckans poäng', 'Puntos de la semana', 'Points this week')))}</h3>
        ${cup.map(c => `<div class="brow"><span class="row" style="gap:6px;flex-wrap:nowrap">${KF.avatar(c.i, 26)}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(KF.pname(c.i))}</span></span><div class="bar"><i style="width:${Math.round(100 * c.pts / maxP)}%;background:${S.profiles[c.i].color}"></i></div><b>${c.pts}</b></div>`).join('')}
        <p class="small">${esc(tr(T('Flitpris: flest studiedagar denna vecka', 'Premio a la constancia: más días de estudio esta semana', 'Effort award: most study days this week')))} → <b>${esc(KF.pname(list.slice().sort((a, b) => b.days - a.days)[0].i))}</b></p></div>
      <h2 style="margin-top:20px">${esc(tr(T('Spela tillsammans', 'Jugar juntos', 'Play together')))}</h2>
      <div class="tiles">
        <button class="tile" data-mode="battle"><svg viewBox="0 0 34 34">${KF.TILE.family}</svg><span>Family Battle<br><small>${esc(tr(T('Hela familjen, samma frågor', 'Toda la familia, mismas preguntas', 'Whole family, same questions')))}</small></span></button>
        <button class="tile" data-mode="duel"><svg viewBox="0 0 34 34">${KF.TILE.play}</svg><span>1 vs 1<br><small>${esc(tr(T('Utmana någon', 'Desafía a alguien', 'Challenge someone')))}</small></span></button>
        <button class="tile" data-mode="team"><svg viewBox="0 0 34 34">${KF.TILE.cross}</svg><span>Team Challenge<br><small>${esc(tr(T('Föräldrar mot barn', 'Padres contra hijas', 'Parents vs kids')))}</small></span></button>
        <button class="tile" data-go="road"><svg viewBox="0 0 34 34">${KF.TILE.road}</svg><span>Boss Level<br><small>${esc(tr(T('Lås upp nästa nivå', 'Desbloquea el siguiente nivel', 'Unlock the next level')))}</small></span></button>
      </div>
      <p class="small" style="margin-top:8px">${esc(tr(T('Spelas på en telefon som ni skickar runt. Poängen räknas på förbättring också, så alla kan vinna.', 'Se juega en un móvil que os vais pasando. También cuenta la mejora personal, así todos pueden ganar.', 'Played on one phone you pass around. Personal improvement counts too, so everyone can win.')))}</p>
      ${P().parent && !KF.hasPin() ? `<div class="card" style="margin-top:16px;border:2px solid var(--acc)"><p style="font-weight:800">🔒 ${esc(tr(T('Skapa en föräldra-PIN så att bara ni föräldrar kan ge förälderrollen och ändra priserna.', 'Crea un PIN de padres para que solo vosotros podáis dar el rol de madre/padre y cambiar los premios.', 'Create a parent PIN so only parents can give the parent role and change the prizes.')))}</p><button class="pri" id="rw-pin">${esc(tr(T('Skapa PIN', 'Crear PIN', 'Create PIN')))}</button></div>` : ''}
      ${P().parent ? `<button class="card statbtn" id="st-open" style="margin-top:16px;width:100%;text-align:start"><b>📊 ${esc(tr(T('Familjens statistik', 'Estadísticas de la familia', 'Family statistics')))}</b><br><span class="small">${esc(tr(T('Bara för föräldrar: vem övar, hur mycket och var det går trögt.', 'Solo para padres: quién practica, cuánto y dónde les cuesta.', 'Parents only: who practises, how much, and where it is hard.')))}</span></button>` : ''}
      <div class="card" style="margin-top:16px"><div class="row"><h2 class="grow" style="margin:0">Family Rewards</h2><button class="ghost" id="rw-edit">${esc(t('edit'))}</button></div>
        <p class="small">${esc(tr(T('Riktiga priser som föräldrarna bestämmer. Inga betalningar sker automatiskt.', 'Premios reales que configuran los padres. No se hace ningún pago automático.', 'Real prizes set by the parents. No payments happen automatically.')))}</p>
        ${rewards().length ? [...new Set(rewards().filter(r => r.text).map(r => r.lv))].sort((a, b) => a - b).map(lv => `<div class="rwlv"><div class="rwlv-h"><span class="rwlv-n">${lv}</span><span><b>${esc(t('level'))} ${lv}</b> · ${esc(KF.LEVELS[lv - 1].n)}<br><span class="small">${opts(lv).length > 1 ? esc(tr(T('Välj 1 av ' + opts(lv).length + ' priser', 'Elige 1 de ' + opts(lv).length + ' premios', 'Pick 1 of ' + opts(lv).length + ' prizes'))) : esc(tr(T('Pris', 'Premio', 'Prize')))}</span></span></div><ul class="rwlv-o">${opts(lv).map(r => `<li>🎁 ${esc(rtext(r))}</li>`).join('')}</ul>${S.profiles.map((p, i) => [p, i]).filter(([p]) => KF.used(p) && KF.passed(p, lv)).map(([p, i]) => { const c = chosen(p, lv), many = opts(lv).length > 1; return '<p class="small rwlv-w">✅ ' + esc(KF.pname(i)) + (c ? ' ' + esc(tr(T('valde', 'eligió', 'chose'))) + ': <b>' + esc(rtext(c)) + '</b>' : many ? ' · ' + esc(tr(T('nivån klar, priset väljs ännu', 'nivel ganado, falta elegir premio', 'level won, prize not chosen yet'))) : '') + '</p>'; }).join('')}</div>`).join('')
          + `<p class="small">${esc(tr(T('Budget för pengapriser', 'Presupuesto de premios en dinero', 'Budget for money prizes')))}: <b>${kr(rewards())} SEK</b> ${esc(tr(T('per person', 'por persona', 'per person')))}</p>`
          : `<p>${esc(tr(T('Inga priser än. En förälder kan lägga till dem.', 'Aún no hay premios. Una madre o un padre puede añadirlos.', 'No prizes yet. A parent can add them.')))}</p>`}</div></div>`;
    document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => setup(b.dataset.mode));
    $('#rw-edit').onclick = editRewards;
    if ($('#st-open')) $('#st-open').onclick = () => KF.askPin(() => { statsOk = Date.now(); KF.go('stats'); });
    if ($('#rw-pin')) $('#rw-pin').onclick = () => KF.setPin(() => V.family());
  };

  // ---------------- family statistics (parents only, behind the parent PIN) ----------------
  // Built only from the profiles this family already shares; nothing extra is collected.
  let statsOk = 0;
  V.stats = () => {
    if (!P().parent || (KF.hasPin() && Date.now() - statsOk > 10 * 60000)) return KF.go('family');
    const dk = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const last14 = [...Array(14).keys()].map(k => { const d = new Date(); d.setDate(d.getDate() - 13 + k); return dk(d); });
    const fmt = (k) => k ? new Date(k + 'T12:00').toLocaleDateString(L() === 'sv' ? 'sv-SE' : L() === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' }) : '–';
    const ids = KF.active(); let rows = ids.map(i => {
      const p = S.profiles[i], days = [...p.days].sort(), ans = Object.values(p.ans), right = ans.filter(a => a[2] === 1).length;
      const wk = last14.slice(7).reduce((n, d) => n + ((p.dq || {})[d] || 0), 0), rd = KF.readiness(p), ex = p.exams.filter(e => e.full);
      return { i, p, first: days[0], lastDay: days[days.length - 1], nd: days.length, st: KF.streak(p), seen: ans.length, acc: ans.length ? Math.round(100 * right / ans.length) : null, wk, rd, ex, bestEx: ex.length ? Math.max(...ex.map(e => e.s)) : null };
    });
    // Each person decides (Valeria, Dec 14): with "Compartir mis estadísticas" off (p.noStats), parents only see the level.
    const hidden = rows.filter(r => r.p.noStats && r.i !== S.cur); rows = rows.filter(r => !hidden.includes(r));
    const max = Math.max(5, ...rows.flatMap(r => last14.map(d => (r.p.dq || {})[d] || 0)));
    const bars = (r) => `<svg class="sbars" viewBox="0 0 280 56" preserveAspectRatio="none" aria-hidden="true">${last14.map((d, k) => { const n = (r.p.dq || {})[d] || 0, on = r.p.days.includes(d), h = n ? Math.max(5, 50 * n / max) : on ? 4 : 2;
      return `<rect x="${k * 20 + 2}" y="${54 - h}" width="16" height="${h}" rx="3" fill="${n ? r.p.color : on ? '#b9b3d6' : '#e6e2f5'}"><title>${fmt(d)}: ${n}</title></rect>`; }).join('')}</svg>`;
    const lbl = (sv, es, en) => esc(tr(T(sv, es, en)));
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Familjens statistik', 'Estadísticas de la familia', 'Family statistics')), tr(T('Från profilerna som familjen redan delar. Staplarna: svar per dag, de senaste 14 dagarna.', 'A partir de los perfiles que la familia ya comparte. Barras: respuestas por día en los últimos 14 días.', 'From the profiles the family already shares. Bars: answers per day over the last 14 days.')), 'family')}
      <div class="statsum">
        <div><b>${rows.length}</b><span>${lbl('profiler', 'perfiles', 'profiles')}</span></div>
        <div><b>${rows.filter(r => r.lastDay === KF.today()).length}</b><span>${lbl('övade i dag', 'han practicado hoy', 'practised today')}</span></div>
        <div><b>${rows.reduce((n, r) => n + r.wk, 0)}</b><span>${lbl('svar senaste 7 dagarna', 'respuestas en 7 días', 'answers in 7 days')}</span></div>
      </div>
      ${rows.map(r => `<div class="card scard"><div class="row" style="flex-wrap:nowrap">${KF.avatar(r.i, 44)}<div class="grow"><b>${esc(KF.pname(r.i))}</b>${r.p.parent ? ' 👑' : ''}<br><span class="small">${lbl('Nivå', 'Nivel', 'Level')} ${KF.curLevel(r.p)} · ${r.p.xp} XP · 🔥 ${r.st}</span></div></div>
        ${bars(r)}
        <div class="sgrid">
          <div><span>${lbl('Började', 'Empezó', 'Started')}</span><b>${fmt(r.first)}</b></div>
          <div><span>${lbl('Senast aktiv', 'Último día', 'Last active')}</span><b>${fmt(r.lastDay)}</b></div>
          <div><span>${lbl('Dagar med övning', 'Días practicando', 'Days practised')}</span><b>${r.nd}</b></div>
          <div><span>${lbl('Svar senaste 7 dagarna', 'Respuestas (7 días)', 'Answers (7 days)')}</span><b>${r.wk}</b></div>
          <div><span>${lbl('Olika frågor', 'Preguntas distintas', 'Different questions')}</span><b>${r.seen}</b></div>
          <div><span>${lbl('Rätt senast', 'Acierto (último intento)', 'Right (last try)')}</span><b>${r.acc == null ? '–' : r.acc + ' %'}</b></div>
          <div><span>${lbl('Provtester', 'Simulacros', 'Mock tests')}</span><b>${r.ex.length}${r.bestEx != null ? ` · ${lbl('bäst', 'mejor', 'best')} ${r.bestEx}/65` : ''}</b></div>
          <div><span>${lbl('Svårast', 'Le cuesta más', 'Hardest')}</span><b>${r.rd.ok ? esc(tr(KF.AREAS_N[r.rd.weak])) : lbl('för lite data', 'pocos datos aún', 'not enough data')}</b></div>
        </div></div>`).join('')}
      ${hidden.map(r => `<div class="card scard"><div class="row" style="flex-wrap:nowrap">${KF.avatar(r.i, 44)}<div class="grow"><b>${esc(KF.pname(r.i))}</b><br><span class="small">${lbl('Nivå', 'Nivel', 'Level')} ${KF.curLevel(r.p)} · 🔒 ${lbl('Har valt att inte dela sin statistik.', 'Ha elegido no compartir sus estadísticas.', 'Has chosen not to share their statistics.')}</span></div></div></div>`).join('')}
      <p class="small">${lbl('Svar per dag räknas från och med version 29. Dagar med övning innan dess visas som grå streck.', 'Las respuestas por día se cuentan desde la versión 29. Los días practicados antes aparecen como rayas grises.', 'Answers per day are counted from version 29. Days practised before that show as grey marks.')}</p></div>`;
  };

  function editRewards() {
    const p = P();
    if (!p.parent) return KF.toast(tr(T('Bara en förälderprofil kan ändra priser (Jag › Ändra).', 'Solo un perfil de madre/padre puede editar premios (Yo › Editar).', 'Only a parent profile can edit prizes (Me › Edit).')));
    const ask = (after) => KF.hasPin() ? KF.askPin(after) : KF.setPin(after); // a PIN is required from now on
    ask(() => {
      const list = (S.fam.rewards || SAMPLE).map(r => ({ ...r }));
      KF.modal(`<h2>Family Rewards</h2><p class="small">${esc(tr(T('Lämna tomt för ingen belöning. Exemplen kan ändras.', 'Deja en blanco si no hay premio. Los ejemplos se pueden cambiar.', 'Leave empty for no prize. The examples can be changed.')))}</p>
        <p class="small">🌍 ${esc(tr(T('Skriv på ditt språk: priserna översätts automatiskt till svenska, spanska och engelska. Tryck på ett språk för att se eller rätta översättningen.', 'Escribe en tu idioma: los premios se traducen solos a sueco, español e inglés. Pulsa un idioma para ver o corregir la traducción.', 'Write in your language: prizes are translated automatically into Swedish, Spanish and English. Tap a language to see or fix the translation.')))}</p>
        <div class="seg" id="rw-lang" style="margin:8px 0">${['sv', 'es', 'en'].map(l => `<button data-rwl="${l}">${l.toUpperCase()}</button>`).join('')}</div>
        <p class="small">🎁 ${esc(tr(T('Du kan ge flera alternativ per nivå (＋) eller välja bland idéerna (💡). Då väljer den som klarar nivån ett av dem.', 'Puedes poner varias opciones por nivel (＋) o elegir entre las ideas (💡). Así, quien supere el nivel elige una.', 'You can give several options per level (＋) or pick from the ideas (💡). Whoever passes the level then picks one.')))}</p>
        <div id="rw-rows"></div>
        <details style="margin-top:12px"><summary style="font-weight:800;cursor:pointer">🔒 ${esc(tr(T('Byt föräldra-PIN', 'Cambiar el PIN de padres', 'Change the parent PIN')))}</summary>
        <p class="small">${esc(tr(T('PIN:en visas aldrig. Lämna tomt för att behålla den.', 'El PIN nunca se muestra. Déjalo vacío para mantener el actual.', 'The PIN is never shown. Leave empty to keep the current one.')))}</p>
        <label for="oldpin">${esc(tr(T('Nuvarande PIN', 'PIN actual', 'Current PIN')))}</label><input id="oldpin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" class="field">
        <label for="newpin">${esc(tr(T('Ny PIN (4 siffror)', 'PIN nuevo (4 cifras)', 'New PIN (4 digits)')))}</label><input id="newpin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="new-password" class="field"></details>
        <div class="row" style="margin-top:14px"><button class="pri grow" id="rw-save">${esc(t('save'))}</button><button class="ghost" id="rw-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
        // One item per prize option: w[lang] is what the sheet shows, o the same before editing (to see what changed).
        const LG = ['sv', 'es', 'en']; let el = LG.includes(KF.L()) ? KF.L() : 'es';
        const item = (lv, r) => { const w = {}; LG.forEach(l => w[l] = r ? ((r.tx && r.tx[l]) || r.text || '') : ''); return { lv, old: r || null, w, o: { ...w } }; };
        const items = list.map(r => item(r.lv, r));
        for (let lv = 1; lv <= 10; lv++) if (!items.some(x => x.lv === lv)) items.push(item(lv));
        let openLv = 0;
        const keep = () => m.querySelectorAll('[data-ri]').forEach(inp => { items[+inp.dataset.ri].w[el] = inp.value.trim().slice(0, 60); });
        const fill = () => {
          m.querySelector('#rw-rows').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(lv => `<div class="reward" style="grid-template-columns:4.2em minmax(0,1fr);align-items:start"><span class="eyebrow" style="padding-top:12px">${esc(t('level'))} ${lv}</span>
            <div>${items.map((x, i) => x.lv === lv ? `<input data-ri="${i}" maxlength="60" style="margin-bottom:6px">` : '').join('')}
            <div class="row" style="gap:6px;flex-wrap:nowrap"><button class="ghost" data-add="${lv}" style="padding:4px 12px;font-size:14px;border-radius:999px">＋ ${esc(tr(T('Alternativ', 'Opción', 'Option')))}</button>
            <button class="ghost" data-ideas="${lv}" aria-expanded="${openLv === lv}" style="padding:4px 12px;font-size:14px;border-radius:999px">💡 ${esc(tr(T('Idéer', 'Ideas', 'Ideas')))}</button></div></div>
            ${openLv === lv ? `<div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 8px"><span class="small" style="width:100%">${esc(tr(T('Tryck för att lägga till. Du kan också skriva något eget.', 'Pulsa para añadir. También puedes escribir lo que quieras.', 'Tap to add. You can also write your own.')))}</span>
              ${ideasFor(lv).map((x, k) => { const has = items.some(y => y.lv === lv && y.w[el] === x[el]); return `<button class="ghost" data-idea="${k}" ${has ? 'disabled aria-pressed="true"' : ''} style="padding:6px 12px;font-size:14px;border-radius:999px">${has ? '✓ ' : '＋ '}${esc(x[el])}</button>`; }).join('')}</div>` : ''}</div>`).join('');
          m.querySelectorAll('[data-ideas]').forEach(b => b.onclick = () => { keep(); openLv = openLv === +b.dataset.ideas ? 0 : +b.dataset.ideas; fill(); });
          m.querySelectorAll('[data-idea]').forEach(b => b.onclick = () => {
            keep(); const x = ideasFor(openLv)[+b.dataset.idea];
            let it = items.find(y => y.lv === openLv && LG.every(l => !y.w[l])); if (!it) { it = item(openLv); items.push(it); }
            LG.forEach(l => it.w[l] = x[l]); fill();
          });
          m.querySelectorAll('[data-ri]').forEach(inp => { inp.value = items[+inp.dataset.ri].w[el]; });
          m.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { keep(); items.push(item(+b.dataset.add)); fill(); const all = m.querySelectorAll('[data-ri]'); const n = [...all].find(x => +x.dataset.ri === items.length - 1); n && n.focus(); });
          m.querySelectorAll('[data-rwl]').forEach(b => b.setAttribute('aria-pressed', b.dataset.rwl === el));
        };
        m.querySelectorAll('[data-rwl]').forEach(b => b.onclick = () => { keep(); el = b.dataset.rwl; fill(); });
        fill();
        m.querySelector('#rw-x').onclick = close;
        m.querySelector('#rw-save').onclick = async () => {
          // The PIN can be changed (with the current PIN), never removed, and is never shown.
          const oldEl = m.querySelector('#oldpin'), newEl = m.querySelector('#newpin');
          const pin = newEl.value.replace(/\D/g, '');
          if (newEl.value) {
            if (pin.length !== 4) return KF.toast(tr(T('PIN:en ska ha 4 siffror.', 'El PIN debe tener 4 cifras.', 'The PIN must have 4 digits.')));
            if (!(await KF.checkPin(oldEl.value))) { oldEl.value = ''; return KF.toast(tr(T('Nuvarande PIN stämmer inte.', 'El PIN actual no es correcto.', 'The current PIN is not right.'))); }
          }
          oldEl.value = ''; newEl.value = '';
          keep(); const jobs = [];
          S.fam.rewards = [];
          for (const { lv, old, w, o } of [...items].sort((a, b) => a.lv - b.lv)) {
            // Editing the original (or a new prize) translates it again; editing another language is a correction and is kept.
            const ch = LG.filter(l => w[l] !== o[l]);
            const src = !old || !old.src || ch.includes(old.src) ? (ch.includes(el) ? el : ch[0]) : null;
            if (src && !w[src]) continue; // the parent emptied it: no prize for this level
            if (!LG.some(l => w[l])) continue;
            const r = src ? { lv, text: w[src], src, tx: { ...w } } : { ...old, tx: { ...w } };
            const idea = src && IDEAS.find(x => x[src].toLowerCase() === w[src].toLowerCase()); // typed one of the ideas: use its translations
            if (idea) LG.filter(l => !ch.includes(l)).forEach(l => { r.tx[l] = idea[l]; });
            else if (src) LG.filter(l => !ch.includes(l)).forEach(l => { r.tx[l] = w[src]; jobs.push([r, src, l]); }); // until the translation arrives
            S.fam.rewards.push(r);
          }
          if (pin.length === 4) { await KF.savePin(pin); KF.toast(tr(T('Ny PIN sparad', 'PIN nuevo guardado', 'New PIN saved'))); }
          KF.touchFam(); close(); V.family();
          if (jobs.length) {
            KF.toast('🌍 ' + tr(T('Översätter…', 'Traduciendo…', 'Translating…')));
            const res = await Promise.all(jobs.map(([r, f, l]) => translate(r.text, f, l).then(x => { if (x) r.tx[l] = x; return !!x; })));
            KF.touchFam(); if (KF.route === 'family' && !document.querySelector('.modal')) V.family();
            KF.toast(res.every(Boolean) ? '🌍 ' + tr(T('Priserna är översatta', 'Premios traducidos', 'Prizes translated')) : tr(T('Någon översättning gick inte. Du kan skriva den själv under SV/ES/EN.', 'Alguna traducción no funcionó. Puedes escribirla tú en SV/ES/EN.', 'Some translation failed. You can write it yourself under SV/ES/EN.')));
          }
        };
      });
    });
  }

  // ---------------- pass-the-phone battles ----------------
  function setup(mode) {
    const act = KF.active(), sel = new Set(mode === 'duel' ? [S.cur, act.find(i => i !== S.cur) ?? (S.cur + 1) % KF.N] : act);
    const team = S.profiles.map(p => p.parent ? 'A' : 'B');
    const draw = (m) => {
      m.querySelector('#who-list').innerHTML = S.profiles.map((p, i) => `<div class="row" style="margin:6px 0"><label class="row grow" style="font-weight:800;margin:0"><input type="checkbox" data-pi="${i}" style="width:24px;height:24px" ${sel.has(i) ? 'checked' : ''}> ${KF.avatar(i, 28)} ${esc(KF.pname(i))}</label>${mode === 'team' ? `<div class="seg" style="width:120px"><button data-team="${i}" data-t="A" aria-pressed="${team[i] === 'A'}">A</button><button data-team="${i}" data-t="B" aria-pressed="${team[i] === 'B'}">B</button></div>` : ''}</div>`).join('');
      m.querySelectorAll('[data-pi]').forEach(c => c.onchange = () => { c.checked ? sel.add(+c.dataset.pi) : sel.delete(+c.dataset.pi); });
      m.querySelectorAll('[data-team]').forEach(b => b.onclick = () => { team[+b.dataset.team] = b.dataset.t; draw(m); });
    };
    const title = { battle: 'Family Battle', duel: '1 vs 1', team: 'Team Challenge' }[mode];
    KF.modal(`<h2>${title}</h2><p class="small">${esc(tr(T('10 frågor, samma för alla. Skicka telefonen vidare mellan spelarna.', '10 preguntas, las mismas para todos. Pasaos el móvil por turnos.', '10 questions, the same for everyone. Pass the phone between players.')))}</p><p class="small">🏆 ${esc(tr(T('Den här matchen räknas: poäng och resultat för varje spelare.', 'Esta partida puntúa: suma puntos y nota para cada jugador.', 'This match counts: points and a score for each player.')))}</p><div id="who-list"></div>
      <div class="row" style="margin-top:14px"><button class="pri grow" id="b-go">${esc(t('start'))}</button><button class="ghost" id="b-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      draw(m); m.querySelector('#b-x').onclick = close;
      m.querySelector('#b-go').onclick = () => {
        const players = [...sel].sort();
        if (players.length < 2 || (mode === 'duel' && players.length !== 2)) return KF.toast(tr(T(mode === 'duel' ? 'Välj exakt 2 spelare' : 'Välj minst 2 spelare', mode === 'duel' ? 'Elige exactamente 2 jugadores' : 'Elige al menos 2 jugadores', mode === 'duel' ? 'Pick exactly 2 players' : 'Pick at least 2 players')));
        if (mode === 'team' && new Set(players.map(i => team[i])).size < 2) return KF.toast(tr(T('Båda lagen behöver spelare', 'Los dos equipos necesitan jugadores', 'Both teams need players')));
        close();
        const ids = KF.shuffle(KF.openUpTo(Math.min(...players.map(i => KF.curLevel(KF.S.profiles[i]))))).slice(0, 9);
        const jx = KF.jxItem();
        KF.battle = { mode, title, players, team, ids, jx, k: 0, res: {} };
        handoff();
      };
    });
  }
  function handoff() {
    const B = KF.battle, i = B.players[B.k], prevCur = S.cur;
    const p = S.profiles[i];
    document.documentElement.dataset.pal = p.pal;
    $('#main').innerHTML = `<div class="wrap"><div class="handoff">${KF.avatar(i)}<h1>${esc(tr(T('Ge telefonen till', 'Pásale el móvil a', 'Hand the phone to')))} ${esc(KF.pname(i))}</h1><p>${B.title} · ${B.k + 1} / ${B.players.length}</p><button class="acc" id="h-go" style="font-size:20px">${esc(t('start'))}</button></div></div>`;
    $('#h-go').onclick = () => {
      S.cur = i; // answers are recorded in this player's own profile
      const base = KF.totals(p).acc;
      KF.startQuiz({ title: `${B.title} · ${KF.pname(i)}`, items: B.ids.map(KF.item).concat([{ ...B.jx, pick: null, v: B.jx.v, order: KF.shuffle([0, 1, 2]) }]), back: 'family', graded: true, onDone: (pct, Q) => {
        if (!Q.saved) { Q.saved = true; KF.touch(); KF.badges(); }
        B.res[i] = { right: Q.right, pct, gain: pct - base };
        S.cur = prevCur; KF.saveLocal();
        B.k++; if (B.k < B.players.length) handoff(); else results();
      } });
    };
  }
  function results() {
    const B = KF.battle; KF.chrome();
    const rows = B.players.map(i => ({ i, ...B.res[i] })).sort((a, b) => b.right - a.right);
    const best = rows[0].right, winners = rows.filter(r => r.right === best).map(r => r.i);
    const improver = rows.slice().sort((a, b) => b.gain - a.gain)[0];
    let teamTxt = '';
    if (B.mode === 'team') {
      const avg = (tm) => { const r = rows.filter(x => B.team[x.i] === tm); return r.reduce((s, x) => s + x.right, 0) / Math.max(1, r.length); };
      const a = avg('A'), b = avg('B'); teamTxt = `<p style="font-size:20px;font-weight:800">${esc(tr(T('Lag', 'Equipo', 'Team')))} A ${a.toFixed(1)} – ${b.toFixed(1)} ${esc(tr(T('Lag', 'Equipo', 'Team')))} B</p>`;
      winners.length = 0; rows.filter(x => B.team[x.i] === (a >= b ? 'A' : 'B')).forEach(x => winners.push(x.i));
    }
    winners.forEach(i => { const p = S.profiles[i]; p.wins++; p.week[KF.weekKey()] = (p.week[KF.weekKey()] || 0) + 10; KF.touch(i); });
    const me = S.profiles[S.cur]; if (me && winners.includes(S.cur)) KF.badges();
    $('#main').innerHTML = `<div class="wrap qcard"><div class="result"><h2>${esc(B.title)}</h2>${teamTxt}<b>${winners.map(i => esc(KF.pname(i))).join(' & ')}</b><p>${esc(tr(T('vinner! +10 Cup-poäng', '¡gana! +10 puntos de copa', 'wins! +10 cup points')))}</p></div>
      <div class="card" style="margin-top:14px">${rows.map(r => `<div class="brow"><span class="row" style="gap:6px;flex-wrap:nowrap">${KF.avatar(r.i, 26)}<span>${esc(KF.pname(r.i))}</span></span><div class="bar"><i style="width:${r.pct}%;background:${S.profiles[r.i].color}"></i></div><b>${r.right}/10</b></div>`).join('')}
        <p class="small">${esc(tr(T('Största förbättringen jämfört med sitt snitt', 'Mayor mejora respecto a su media', 'Biggest improvement against own average')))}: <b>${esc(KF.pname(improver.i))}</b></p></div>
      <div class="row center" style="margin-top:14px"><button class="acc" data-go="family">${esc(t('continue'))}</button></div></div>`;
  }
})();
