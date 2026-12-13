// Körkort Family – family: Sunday Cup, Family Battle / 1 vs 1 / Team Challenge, parent rewards.
(() => {
  const { $, esc, T, tr, t, S, P, V, L } = KF;

  // ---------------- family rewards (set by a parent, shared by the family) ----------------
  const SAMPLE = [{ lv: 2, text: 'Välja fredagsmiddag / Escoger la cena del viernes' }, { lv: 4, text: '50 kr' }, { lv: 6, text: 'Bio / Salida al cine' }, { lv: 8, text: '150 kr' }, { lv: 9, text: '300 kr' }, { lv: 10, text: 'Favoritrestaurang / Restaurante favorito' }];
  const rewards = () => S.fam.rewards || [];
  KF.rewardFor = (lv) => { const r = rewards().find(x => x.lv === lv && x.text); return r ? r.text : ''; };
  const kr = (list) => list.reduce((s, r) => { const m = String(r.text).match(/(\d[\d\s]*)\s*(kr|sek)/i); return s + (m ? +m[1].replace(/\s/g, '') : 0); }, 0);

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
        <svg viewBox="0 0 60 60" style="width:80px;height:80px">${'<path d="M18 8 H42 V22 Q42 36 30 38 Q18 36 18 22 Z" fill="#f2b705"/><path d="M18 12 H10 Q10 26 20 28 M42 12 H50 Q50 26 40 28" fill="none" stroke="#f2b705" stroke-width="4"/><rect x="26" y="38" width="8" height="8" fill="#e2a500"/><rect x="18" y="46" width="24" height="7" rx="2" fill="#fff"/>'}</svg></div>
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
      ${P().parent && !S.fam.pin ? `<div class="card" style="margin-top:16px;border:2px solid var(--acc)"><p style="font-weight:800">🔒 ${esc(tr(T('Skapa en föräldra-PIN så att bara ni föräldrar kan ge förälderrollen och ändra priserna.', 'Crea un PIN de padres para que solo vosotros podáis dar el rol de madre/padre y cambiar los premios.', 'Create a parent PIN so only parents can give the parent role and change the prizes.')))}</p><button class="pri" id="rw-pin">${esc(tr(T('Skapa PIN', 'Crear PIN', 'Create PIN')))}</button></div>` : ''}
      ${P().parent ? `<button class="card statbtn" id="st-open" style="margin-top:16px;width:100%;text-align:start"><b>📊 ${esc(tr(T('Familjens statistik', 'Estadísticas de la familia', 'Family statistics')))}</b><br><span class="small">${esc(tr(T('Bara för föräldrar: vem övar, hur mycket och var det går trögt.', 'Solo para padres: quién practica, cuánto y dónde les cuesta.', 'Parents only: who practises, how much, and where it is hard.')))}</span></button>` : ''}
      <div class="card" style="margin-top:16px"><div class="row"><h2 class="grow" style="margin:0">Family Rewards</h2><button class="ghost" id="rw-edit">${esc(t('edit'))}</button></div>
        <p class="small">${esc(tr(T('Riktiga priser som föräldrarna bestämmer. Inga betalningar sker automatiskt.', 'Premios reales que configuran los padres. No se hace ningún pago automático.', 'Real prizes set by the parents. No payments happen automatically.')))}</p>
        ${rewards().length ? rewards().filter(r => r.text).map(r => `<div class="reward"><span class="eyebrow">${esc(t('level'))} ${r.lv}</span><span>${esc(r.text)}</span><span class="small">${S.profiles.filter(p => KF.passed(p, r.lv)).map((p, i) => esc(p.name || (t('player') + ' ' + (S.profiles.indexOf(p) + 1)))).join(', ')}</span></div>`).join('')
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
    if (!P().parent || (S.fam.pin && Date.now() - statsOk > 10 * 60000)) return KF.go('family');
    const dk = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const last14 = [...Array(14).keys()].map(k => { const d = new Date(); d.setDate(d.getDate() - 13 + k); return dk(d); });
    const fmt = (k) => k ? new Date(k + 'T12:00').toLocaleDateString(L() === 'sv' ? 'sv-SE' : L() === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'short' }) : '–';
    const ids = KF.active(), rows = ids.map(i => {
      const p = S.profiles[i], days = [...p.days].sort(), ans = Object.values(p.ans), right = ans.filter(a => a[2] === 1).length;
      const wk = last14.slice(7).reduce((n, d) => n + ((p.dq || {})[d] || 0), 0), rd = KF.readiness(p), ex = p.exams.filter(e => e.full);
      return { i, p, first: days[0], lastDay: days[days.length - 1], nd: days.length, st: KF.streak(p), seen: ans.length, acc: ans.length ? Math.round(100 * right / ans.length) : null, wk, rd, ex, bestEx: ex.length ? Math.max(...ex.map(e => e.s)) : null };
    });
    const max = Math.max(5, ...rows.flatMap(r => last14.map(d => (r.p.dq || {})[d] || 0)));
    const bars = (r) => `<svg class="sbars" viewBox="0 0 280 56" preserveAspectRatio="none" aria-hidden="true">${last14.map((d, k) => { const n = (r.p.dq || {})[d] || 0, on = r.p.days.includes(d), h = n ? Math.max(5, 50 * n / max) : on ? 4 : 2;
      return `<rect x="${k * 20 + 2}" y="${54 - h}" width="16" height="${h}" rx="3" fill="${n ? r.p.color : on ? '#b9b3d6' : '#e6e2f5'}"><title>${fmt(d)}: ${n}</title></rect>`; }).join('')}</svg>`;
    const lbl = (sv, es, en) => esc(tr(T(sv, es, en)));
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Familjens statistik', 'Estadísticas de la familia', 'Family statistics')), tr(T('Från profilerna som familjen redan delar. Staplarna: svar per dag, de senaste 14 dagarna.', 'A partir de los perfiles que la familia ya comparte. Barras: respuestas por día en los últimos 14 días.', 'From the profiles the family already shares. Bars: answers per day over the last 14 days.')), 'family')}
      <div class="statsum">
        <div><b>${ids.length}</b><span>${lbl('profiler', 'perfiles', 'profiles')}</span></div>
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
      <p class="small">${lbl('Svar per dag räknas från och med version 29. Dagar med övning innan dess visas som grå streck.', 'Las respuestas por día se cuentan desde la versión 29. Los días practicados antes aparecen como rayas grises.', 'Answers per day are counted from version 29. Days practised before that show as grey marks.')}</p></div>`;
  };

  function editRewards() {
    const p = P();
    if (!p.parent) return KF.toast(tr(T('Bara en förälderprofil kan ändra priser (Jag › Ändra).', 'Solo un perfil de madre/padre puede editar premios (Yo › Editar).', 'Only a parent profile can edit prizes (Me › Edit).')));
    const ask = (after) => S.fam.pin ? KF.askPin(after) : KF.setPin(after); // a PIN is required from now on
    ask(() => {
      const list = (S.fam.rewards || SAMPLE).map(r => ({ ...r }));
      KF.modal(`<h2>Family Rewards</h2><p class="small">${esc(tr(T('Lämna tomt för ingen belöning. Exemplen kan ändras.', 'Deja en blanco si no hay premio. Los ejemplos se pueden cambiar.', 'Leave empty for no prize. The examples can be changed.')))}</p>
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(lv => `<div class="reward" style="grid-template-columns:4.2em minmax(0,1fr)"><span class="eyebrow">${esc(t('level'))} ${lv}</span><input data-rl="${lv}" maxlength="60"></div>`).join('')}
        <label for="newpin">${esc(tr(T('Föräldra-PIN (4 siffror)', 'PIN de padres (4 cifras)', 'Parent PIN (4 digits)')))}</label><input id="newpin" inputmode="numeric" maxlength="4">
        <div class="row" style="margin-top:14px"><button class="pri grow" id="rw-save">${esc(t('save'))}</button><button class="ghost" id="rw-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
        m.querySelectorAll('[data-rl]').forEach(inp => { const r = list.find(x => x.lv === +inp.dataset.rl); inp.value = r ? r.text : ''; });
        m.querySelector('#newpin').value = S.fam.pin || '';
        m.querySelector('#rw-x').onclick = close;
        m.querySelector('#rw-save').onclick = () => {
          S.fam.rewards = [...m.querySelectorAll('[data-rl]')].map(inp => ({ lv: +inp.dataset.rl, text: inp.value.trim().slice(0, 60) })).filter(r => r.text);
          const pin = m.querySelector('#newpin').value.replace(/\D/g, '').slice(0, 4); if (pin.length === 4) S.fam.pin = pin; // the PIN can be changed, never removed
          KF.touchFam(); close(); V.family();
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
    KF.modal(`<h2>${title}</h2><p class="small">${esc(tr(T('10 frågor, samma för alla. Skicka telefonen vidare mellan spelarna.', '10 preguntas, las mismas para todos. Pasaos el móvil por turnos.', '10 questions, the same for everyone. Pass the phone between players.')))}</p><div id="who-list"></div>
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
      KF.startQuiz({ title: `${B.title} · ${KF.pname(i)}`, items: B.ids.map(KF.item).concat([{ ...B.jx, pick: null, v: B.jx.v, order: KF.shuffle([0, 1, 2]) }]), back: 'family', onDone: (pct, Q) => {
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
