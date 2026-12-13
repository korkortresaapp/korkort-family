// Körkort Family – home, Road to Körkort, profiles, "me" (garage, achievements, palette) and achievements logic.
(() => {
  const { $, esc, T, tr, t, S, P, L, V, LEVELS } = KF;

  // ---------------- vehicles (side view, drawn) ----------------
  const RIMS = ['#d9dde6', '#f2b705', '#2a2150'];
  function wheel(x, y, r, rim) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f1f29"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="${RIMS[rim]}"/><circle cx="${x}" cy="${y}" r="${r * .18}" fill="#1f1f29"/>`; }
  function vehicle(kind, col, rim = 0, plate = '') {
    const g = (s) => `<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="96" rx="80" ry="7" fill="rgba(0,0,0,.12)"/>${s}</svg>`;
    const pl = plate ? `<rect x="150" y="66" width="34" height="11" rx="2" fill="#fff" stroke="#1f1f29"/><rect x="150" y="66" width="4" height="11" fill="#2f76e8"/><text x="168" y="75" font-size="7.5" text-anchor="middle" font-family="Arial" font-weight="700" fill="#111">${esc(plate)}</text>` : '';
    const body = (path, win, wx) => g(`<path d="${path}" fill="${col}"/><path d="${win}" fill="#cfe8ff" opacity=".9"/><path d="${path}" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="2"/>${wheel(wx[0], 84, 14, rim)}${wheel(wx[1], 84, 14, rim)}<rect x="176" y="58" width="8" height="5" rx="2" fill="#fff3b0"/><rect x="18" y="58" width="6" height="5" rx="2" fill="#ff5d5d"/>${pl}`);
    switch (kind) {
      case 'bike': return g(`${wheel(55, 76, 20, rim)}${wheel(145, 76, 20, rim)}<path d="M55 76 L85 42 L130 42 L145 76 M85 42 L100 76 L130 42 M80 34 L95 34 M128 42 L124 28 L138 26" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`);
      case 'scooter': return g(`${wheel(50, 80, 16, rim)}${wheel(150, 80, 16, rim)}<path d="M40 70 Q40 52 70 52 L118 52 L126 70 Z" fill="${col}"/><path d="M118 52 L140 22 M132 22 L150 22" stroke="${col}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M126 70 Q150 50 160 72" fill="${col}"/><rect x="62" y="42" width="40" height="10" rx="5" fill="#2a2150"/>`);
      case 'mini': return body('M24 80 L24 56 Q26 46 40 44 L58 26 Q64 20 80 20 L120 20 Q134 20 142 30 L156 44 Q176 46 178 58 L178 80 Z', 'M64 30 Q68 26 80 26 L98 26 L98 44 L52 44 Z M104 26 L120 26 Q130 26 136 34 L144 44 L104 44 Z', [56, 146]);
      case 'paint': return body('M20 80 L20 58 Q22 48 36 46 L60 26 Q66 22 82 22 L124 22 Q136 22 144 30 L160 46 Q180 48 182 60 L182 80 Z', 'M66 30 L98 30 L98 46 L50 46 Z M104 30 L122 30 Q132 30 138 38 L146 46 L104 46 Z', [54, 150]) .replace('</svg>', `<path d="M40 64 L170 64" stroke="#fff" stroke-width="5" opacity=".7"/></svg>`);
      case 'sport': return body('M14 80 L14 64 Q16 56 32 54 L70 36 Q80 32 100 32 L126 32 Q140 34 152 46 L176 52 Q188 56 188 66 L188 80 Z', 'M76 40 Q84 37 100 37 L112 37 L112 50 L58 50 Z M118 37 L126 37 Q138 39 146 50 L118 50 Z', [50, 154]).replace('</svg>', `<path d="M14 60 L4 56 L4 66 L14 68 Z" fill="${col}"/></svg>`);
      case 'suv': return body('M18 82 L18 50 Q18 40 30 38 L50 16 Q54 12 64 12 L150 12 Q162 12 166 22 L176 38 Q186 40 186 52 L186 82 Z', 'M56 20 L96 20 L96 38 L40 38 Z M102 20 L146 20 Q156 20 160 28 L164 38 L102 38 Z', [52, 152]).replace('</svg>', `<rect x="60" y="6" width="80" height="5" rx="2" fill="#2a2150"/></svg>`);
      case 'ev': return body('M18 80 L18 60 Q20 50 36 48 L62 28 Q70 22 90 22 L120 22 Q138 22 150 34 L166 48 Q184 50 184 62 L184 80 Z', 'M68 30 Q74 27 90 27 L100 27 L100 46 L52 46 Z M106 27 L120 27 Q134 27 142 36 L150 46 L106 46 Z', [54, 150]).replace('</svg>', `<path d="M98 54 L90 66 L98 66 L94 78 L108 62 L100 62 L104 54 Z" fill="#fff"/></svg>`);
      case 'premium': return body('M10 80 L10 62 Q12 52 30 50 L62 30 Q70 24 92 24 L132 24 Q148 26 158 38 L172 50 Q190 52 190 64 L190 80 Z', 'M70 32 Q76 29 92 29 L108 29 L108 48 L50 48 Z M114 29 L132 29 Q144 30 152 40 L158 48 L114 48 Z', [50, 158]).replace('</svg>', `<path d="M10 60 L190 60" stroke="#f2b705" stroke-width="2.5"/></svg>`);
      case 'garage': return `<svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 100 L20 44 L100 10 L180 44 L180 100 Z" fill="${col}"/><rect x="48" y="52" width="104" height="48" fill="#2a2150"/>${[0, 1, 2, 3].map(i => `<rect x="52" y="${56 + i * 11}" width="96" height="7" rx="2" fill="rgba(255,255,255,.18)"/>`).join('')}<path d="M90 30 L100 22 L110 30 L106 42 L94 42 Z" fill="#f2b705"/></svg>`;
      case 'trophy': return `<svg viewBox="0 0 200 110" aria-hidden="true"><path d="M70 14 H130 V40 Q130 66 100 70 Q70 66 70 40 Z" fill="#f2b705"/><path d="M70 22 Q48 22 50 40 Q52 54 72 54 M130 22 Q152 22 150 40 Q148 54 128 54" fill="none" stroke="#f2b705" stroke-width="7"/><rect x="92" y="68" width="16" height="16" fill="#e2a500"/><rect x="72" y="84" width="56" height="14" rx="4" fill="#2a2150"/><path d="M100 26 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#fff"/></svg>`;
    }
    return '';
  }
  const VEH = LEVELS.map((l, i) => ({ lv: i + 1, kind: l.veh }));
  const VNAME = { bike: T('Cykel', 'Bicicleta', 'Bicycle'), scooter: T('Skoter', 'Scooter', 'Scooter'), mini: T('City Mini', 'City Mini', 'City Mini'), paint: T('Lackverkstad', 'Taller de pintura', 'Paint shop'), sport: T('Sportbil', 'Deportivo', 'Sports car'), suv: T('SUV', 'SUV', 'SUV'), ev: T('Elbil', 'Coche eléctrico', 'Electric car'), premium: T('Premiumbil', 'Coche premium', 'Premium car'), garage: T('Eget garage', 'Garaje exclusivo', 'Own garage'), trophy: T('Guldtrofé', 'Trofeo dorado', 'Gold trophy') };
  KF.vehicle = vehicle;

  // ---------------- achievements (permanent once earned) ----------------
  const ICONS = {
    fire: '<path d="M30 52 Q14 46 16 30 Q18 20 26 12 Q26 24 34 26 Q32 16 40 8 Q50 22 46 38 Q44 50 30 52Z" fill="#ff7a3d"/><path d="M30 50 Q22 44 24 36 Q28 40 32 38 Q32 32 36 28 Q42 38 38 46 Q36 50 30 50Z" fill="#ffd166"/>',
    target: '<circle cx="30" cy="30" r="22" fill="#e63946"/><circle cx="30" cy="30" r="15" fill="#fff"/><circle cx="30" cy="30" r="8" fill="#e63946"/><path d="M30 30 L50 10" stroke="#2a2150" stroke-width="4"/>',
    light: '<rect x="18" y="4" width="24" height="52" rx="10" fill="#2a2150"/><circle cx="30" cy="17" r="6" fill="#e63946"/><circle cx="30" cy="30" r="6" fill="#f2b705"/><circle cx="30" cy="43" r="6" fill="#2a9d4b"/>',
    snow: '<g stroke="#4cc3ff" stroke-width="4" stroke-linecap="round"><path d="M30 6 V54 M9 18 L51 42 M9 42 L51 18"/><path d="M24 10 L30 16 L36 10 M24 50 L30 44 L36 50"/></g>',
    bulb: '<path d="M30 6 Q48 6 48 24 Q48 34 38 40 V46 H22 V40 Q12 34 12 24 Q12 6 30 6Z" fill="#ffd166"/><rect x="22" y="48" width="16" height="6" rx="2" fill="#5c6b7a"/>',
    crown: '<path d="M8 44 L12 16 L24 30 L30 12 L36 30 L48 16 L52 44 Z" fill="#f2b705"/><rect x="8" y="44" width="44" height="8" rx="2" fill="#e2a500"/>',
    star: '<path d="M30 6 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#ffd166"/>',
    medal: '<path d="M18 4 L30 24 L42 4" fill="none" stroke="#2f76e8" stroke-width="7"/><circle cx="30" cy="38" r="16" fill="#f2b705"/><circle cx="30" cy="38" r="9" fill="#ffd166"/>',
    trophy: '<path d="M18 8 H42 V22 Q42 36 30 38 Q18 36 18 22 Z" fill="#f2b705"/><path d="M18 12 H10 Q10 26 20 28 M42 12 H50 Q50 26 40 28" fill="none" stroke="#f2b705" stroke-width="4"/><rect x="26" y="38" width="8" height="8" fill="#e2a500"/><rect x="18" y="46" width="24" height="7" rx="2" fill="#2a2150"/>',
    cross: '<rect x="22" y="4" width="16" height="52" rx="3" fill="#5c6b7a"/><rect x="4" y="22" width="52" height="16" rx="3" fill="#5c6b7a"/><circle cx="30" cy="16" r="5" fill="#7650e8"/><circle cx="44" cy="30" r="5" fill="#ff8a3d"/>',
    eye: '<path d="M4 30 Q30 6 56 30 Q30 54 4 30Z" fill="#fff" stroke="#2a2150" stroke-width="3"/><circle cx="30" cy="30" r="9" fill="#2f76e8"/><circle cx="30" cy="30" r="4" fill="#111"/>',
    p: '<rect x="8" y="8" width="44" height="44" rx="8" fill="#2f76e8"/><text x="30" y="44" font-size="34" text-anchor="middle" fill="#fff" font-family="Arial" font-weight="800">P</text>',
    film: '<rect x="6" y="12" width="48" height="36" rx="8" fill="#2a2150"/><path d="M25 22 L39 30 L25 38 Z" fill="#c8f26c"/>',
    road: '<path d="M22 56 L28 4 H32 L38 56 Z" fill="#5c6b7a"/><path d="M30 8 V16 M30 24 V32 M30 40 V48" stroke="#ffd166" stroke-width="2.5"/>'
  };
  const BADGES = [
    { id: 'first', ic: 'road', n: T('Första steget', 'Primer paso', 'First step'), d: T('Svara på din första fråga', 'Responde tu primera pregunta', 'Answer your first question'), f: p => KF.totals(p).n + p.jx >= 1 },
    { id: 'onfire', ic: 'fire', n: T('On Fire', 'On Fire', 'On Fire'), d: T('Plugga 7 olika dagar', 'Estudia 7 días distintos', 'Study on 7 different days'), f: p => p.days.length >= 7 },
    { id: 'perfect10', ic: 'target', n: T('Perfect 10', 'Perfect 10', 'Perfect 10'), d: T('10 rätt i rad', '10 aciertos seguidos', '10 correct in a row'), f: p => p.bestRun >= 10 },
    { id: 'signgenius', ic: 'light', n: T('Sign Genius', 'Sign Genius', 'Sign Genius'), d: T('Alla vägmärken rätt minst en gång', 'Acierta todas las señales al menos una vez', 'Get every sign right at least once'), f: p => KF.SIGNQ.every(q => (p.ans[q.id] || [0])[0] > 0) },
    { id: 'icequeen', ic: 'snow', n: T('Ice Queen', 'Ice Queen', 'Ice Queen'), d: T('100 % på nivå 6 (vinter)', '100 % en el nivel 6 (invierno)', '100 % on level 6 (winter)'), f: p => (p.best[6] || 0) >= 100 },
    { id: 'brain', ic: 'bulb', n: T('Brain Power', 'Brain Power', 'Brain Power'), d: T('Rätta 50 fel', 'Corrige 50 errores', 'Fix 50 mistakes'), f: p => p.fixed >= 50 },
    { id: 'champ', ic: 'crown', n: T('Family Champion', 'Family Champion', 'Family Champion'), d: T('Vinn en familjebattle eller Sunday Cup', 'Gana una batalla familiar o la Sunday Cup', 'Win a family battle or the Sunday Cup'), f: p => p.wins >= 1 },
    { id: 'comeback', ic: 'star', n: T('Comeback', 'Comeback', 'Comeback'), d: T('Klara en nivå du missat förut', 'Supera un nivel que antes no pasaste', 'Pass a level you missed before'), f: p => Object.keys(p.failed).some(l => KF.passed(p, +l)) },
    { id: 'examready', ic: 'medal', n: T('Exam Ready', 'Exam Ready', 'Exam Ready'), d: T('5 godkända provtester', '5 simulacros aprobados', '5 passed mock tests'), f: p => p.exams.filter(e => e.full && e.pass).length >= 5 },
    { id: 'hero', ic: 'trophy', n: T('Körkort Hero', 'Körkort Hero', 'Körkort Hero'), d: T('Klara det riktiga teoriprovet', 'Aprueba el examen teórico real', 'Pass the real theory test'), f: p => p.real >= 1 },
    { id: 'junction', ic: 'cross', n: T('Korsningsproffs', 'Pro de los cruces', 'Junction pro'), d: T('20 korsningar rätt', '20 cruces acertados', '20 junctions right'), f: p => p.jx + Object.keys(p.cross).length >= 20 },
    { id: 'detective', ic: 'eye', n: T('Detektiv', 'Detective', 'Detective'), d: T('Hitta alla fel och faror', 'Encuentra todos los errores y peligros', 'Find every error and danger'), f: p => KF_ERR.every(e => p.err[e.id]) && KF_HAZ.every(h => p.haz[h.id]) },
    { id: 'parker', ic: 'p', n: T('Parkeringsess', 'As del aparcamiento', 'Parking ace'), d: T('Parkera 3 gånger', 'Aparca 3 veces', 'Park 3 times'), f: p => p.parks >= 3 },
    { id: 'film', ic: 'film', n: T('Filmfantast', 'Cinéfilo', 'Film fan'), d: T('Se alla filmer', 'Mira todos los vídeos', 'Watch every video'), f: p => KF_VIDEOS.every(v => p.vids[v.id]) }
  ];
  const badgeSvg = (b, on) => `<svg viewBox="0 0 60 60" aria-hidden="true" style="${on ? '' : 'filter:grayscale(1)'}">${ICONS[b.ic]}</svg>`;
  KF.badges = () => {
    const p = KF.P(); const got = BADGES.filter(b => !p.badges[b.id] && b.f(p));
    got.forEach(b => p.badges[b.id] = KF.today());
    if (got.length) { KF.toast(t('newBadge') + ' ' + tr(got[0].n), badgeSvg(got[0], true)); KF.touch(); }
    // newly reached levels: tell about vehicle and family reward
    for (let lv = 1; lv <= 10; lv++) {
      const k = 'lv' + lv;
      if (!p.badges[k] && KF.passed(p, lv)) {
        p.badges[k] = KF.today(); KF.touch();
        const rw = KF.rewardFor && KF.rewardFor(lv);
        setTimeout(() => KF.toast(`${LEVELS[lv - 1].n}! ${tr(VNAME[LEVELS[lv - 1].veh])}${rw ? ' · ' + rw : ''}`, vehicle(LEVELS[lv - 1].veh, p.car.paint, p.car.rims)), got.length ? 3500 : 0);
      }
    }
  };
  KF.BADGES = BADGES; KF.badgeSvg = badgeSvg;

  // ---------------- family sync card ----------------
  const FT = {
    title: T('Familjens telefoner', 'Teléfonos de la familia', 'Family phones'),
    intro: T('Koppla ihop familjens telefoner så delar ni profiler, poäng och Sunday Cup. Inget som ni har vunnit försvinner.', 'Conecta los teléfonos de la familia para compartir perfiles, puntos y la Sunday Cup. No se pierde nada de lo ganado.', 'Link the family phones to share profiles, points and the Sunday Cup. Nothing you have earned is lost.'),
    create: T('Skapa familj (första telefonen)', 'Crear familia (primer teléfono)', 'Create family (first phone)'),
    join: T('Jag har en familjekod', 'Tengo un código familiar', 'I have a family code'),
    show: T('Visa familjekoden', 'Ver el código familiar', 'Show the family code'),
    leave: T('Koppla bort den här telefonen', 'Desconectar este teléfono', 'Unlink this phone'),
    codeInfo: T('Skriv koden i de andra telefonerna: Jag > Familjens telefoner > Jag har en familjekod. Dela den bara med familjen.', 'Escribe este código en los otros teléfonos: Yo > Teléfonos de la familia > Tengo un código familiar. Compártelo solo con la familia.', 'Type this code on the other phones: Me > Family phones > I have a family code. Share it with family only.'),
    createQ: T('Gör detta bara på EN telefon. De andra ansluter sedan med koden.', 'Haz esto solo en UN teléfono. Los demás se unen después con el código.', 'Do this on ONE phone only. The others then join with the code.'),
    codeLbl: T('Familjekod (16 tecken)', 'Código familiar (16 caracteres)', 'Family code (16 characters)'),
    joined: T('Klart! Telefonen är kopplad till familjen.', '¡Listo! El teléfono está conectado a la familia.', 'Done! The phone is linked to the family.'),
    left: T('Det fanns inte plats för alla profiler. En kopia finns kvar i den här telefonen.', 'No había sitio para todos los perfiles. Queda una copia en este teléfono.', 'There was no room for every profile. A copy stays on this phone.'),
    bad: T('Koden ska ha 16 tecken. Kontrollera den.', 'El código debe tener 16 caracteres. Revísalo.', 'The code must have 16 characters. Please check it.'),
    nf: T('Hittade ingen familj med den koden.', 'No encontramos ninguna familia con ese código.', 'No family found with that code.'),
    off: T('Ingen anslutning. Försök igen när du har internet.', 'Sin conexión. Inténtalo cuando tengas internet.', 'No connection. Try again when you are online.'),
    leaveQ: T('Telefonen slutar synka. Allt som redan sparats här finns kvar.', 'El teléfono deja de sincronizar. Todo lo guardado aquí se queda.', 'This phone stops syncing. Everything saved here stays.'),
    soon: T('Synkning mellan telefoner aktiveras snart.', 'La sincronización entre teléfonos se activará pronto.', 'Syncing between phones will be switched on soon.')
  };
  KF.famCard = () => `<div class="card" id="famsync"><h3>${esc(tr(FT.title))}</h3><p class="small syncstat"></p>
    ${!KF.Sync.configured() ? `<p class="small">${esc(tr(FT.soon))}</p>` : KF.Sync.linked
      ? `<div class="row"><button class="ghost" id="fs-show">${esc(tr(FT.show))}</button><button class="ghost" id="fs-leave">${esc(tr(FT.leave))}</button></div>`
      : `<p>${esc(tr(FT.intro))}</p><div class="row"><button class="pri" id="fs-join">${esc(tr(FT.join))}</button><button class="ghost" id="fs-new">${esc(tr(FT.create))}</button></div>`}</div>`;
  function showCode(code) {
    KF.modal(`<h2>${esc(tr(FT.title))}</h2><p>${esc(tr(FT.codeInfo))}</p><div class="famcode" id="fs-code"></div>
      <div class="row" style="margin-top:12px"><button class="pri" id="fs-copy">${esc(t('copy'))}</button><button class="ghost" id="fs-x">${esc(t('close'))}</button></div>`, (m, close) => {
      m.querySelector('#fs-code').textContent = code;
      m.querySelector('#fs-copy').onclick = () => { try { navigator.clipboard.writeText(code).then(() => KF.toast(t('copied'))); } catch (e) { } };
      m.querySelector('#fs-x').onclick = close;
    });
  }
  const errMsg = (e) => tr(e && e.message === 'badcode' ? FT.bad : e && e.message === 'notfound' ? FT.nf : FT.off);
  KF.bindFam = (after) => {
    const b = (id) => document.getElementById(id);
    if (b('fs-show')) b('fs-show').onclick = () => showCode(KF.Sync.code);
    if (b('fs-leave')) b('fs-leave').onclick = () => KF.modal(`<h2>${esc(tr(FT.leave))}</h2><p>${esc(tr(FT.leaveQ))}</p><div class="row"><button class="pri grow" id="l-y">OK</button><button class="ghost" id="l-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#l-n').onclick = close; m.querySelector('#l-y').onclick = () => { KF.Sync.leave(); close(); after(); };
    });
    if (b('fs-new')) b('fs-new').onclick = () => KF.modal(`<h2>${esc(tr(FT.create))}</h2><p>${esc(tr(FT.createQ))}</p><div class="row"><button class="pri grow" id="c-y">OK</button><button class="ghost" id="c-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#c-n').onclick = close;
      m.querySelector('#c-y').onclick = async (e) => { e.target.disabled = true; try { const code = await KF.Sync.create(); close(); after(); showCode(code); } catch (err) { e.target.disabled = false; KF.toast(errMsg(err)); } };
    });
    if (b('fs-join')) b('fs-join').onclick = () => KF.modal(`<h2>${esc(tr(FT.join))}</h2><label for="fs-in">${esc(tr(FT.codeLbl))}</label><input id="fs-in" class="field" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">
      <div class="row" style="margin-top:12px"><button class="pri grow" id="j-y">OK</button><button class="ghost" id="j-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#j-n').onclick = close;
      m.querySelector('#j-y').onclick = async (e) => {
        e.target.disabled = true;
        try { const r = await KF.Sync.join(m.querySelector('#fs-in').value); close(); KF.toast(tr(FT.joined)); if (r.left) KF.modal(`<p>${esc(tr(FT.left))}</p>`); KF.render(); }
        catch (err) { e.target.disabled = false; KF.toast(errMsg(err)); }
      };
    });
    KF.status();
  };

  // ---------------- profiles ----------------
  V.profiles = () => {
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('pickProfile'))}</h1><p>${esc(t('tagline'))}</p>
      <div class="pgrid">${S.profiles.map((p, i) => `<div class="pcard ${S.cur === i ? 'sel' : ''}">${KF.avatar(i)}<b>${esc(KF.pname(i))}</b>
        <span class="small">${esc(LEVELS[KF.curLevel(p) - 1].n)} · ${p.xp} XP</span>
        <button class="pri" data-pick="${i}" style="width:100%">${esc(t('start'))}</button><button class="ghost" data-edit="${i}" style="width:100%">${esc(t('edit'))}</button></div>`).join('')}</div>
      <div style="margin-top:16px">${KF.famCard()}</div></div>`;
    KF.bindFam(() => V.profiles());
    document.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { S.cur = +b.dataset.pick; KF.saveLocal(); KF.go('home'); });
    document.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => editProfile(+b.dataset.edit));
  };
  function editProfile(i) {
    const p = S.profiles[i]; let col = p.color;
    KF.modal(`<h2>${esc(t('edit'))}</h2>
      <label for="pf-name">${esc(t('name'))}</label><input id="pf-name" maxlength="20" autocomplete="off">
      <label>${esc(t('color'))}</label><div class="swatches">${['#7650e8', '#2f76e8', '#d95f84', '#1a8a4a', '#ff8a3d', '#e63946'].map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="${c === col}"></button>`).join('')}</div>
      <label for="pf-lang">${esc(t('language'))}</label><select id="pf-lang">${KF.LANGS.map(l => `<option value="${l}" ${p.lang === l ? 'selected' : ''}>${KF_I18N[l].langName}</option>`).join('')}</select>
      <label class="row" style="font-weight:700"><input type="checkbox" id="pf-sv" style="width:auto" ${p.showSv ? 'checked' : ''}> ${esc(t('showSv'))}</label>
      <label class="row" style="font-weight:700"><input type="checkbox" id="pf-par" style="width:auto" ${p.parent ? 'checked' : ''}> ${esc(tr(T('Förälder (kan ställa in familjepriser)', 'Madre/padre (configura los premios familiares)', 'Parent (sets family rewards)')))}</label>
      <div class="row" style="margin-top:16px"><button class="pri grow" id="pf-save">${esc(t('save'))}</button><button class="ghost" id="pf-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#pf-name').value = p.name;
      m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { col = b.dataset.c; m.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      m.querySelector('#pf-x').onclick = close;
      m.querySelector('#pf-save').onclick = () => { p.name = m.querySelector('#pf-name').value.trim().slice(0, 20); p.color = col; p.lang = m.querySelector('#pf-lang').value; p.showSv = m.querySelector('#pf-sv').checked; p.parent = m.querySelector('#pf-par').checked; p.mt = Date.now(); KF.touch(i); close(); KF.render(); };
    });
  }
  KF.editProfile = editProfile;

  // ---------------- home ----------------
  const TILE = {
    road: '<path d="M8 32 L14 2 H20 L26 32 Z" fill="currentColor" opacity=".85"/><path d="M17 6 V11 M17 16 V21 M17 26 V30" stroke="#fff" stroke-width="2"/>',
    signs: '<polygon points="17,2 33,31 1,31" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><rect x="15.5" y="12" width="3" height="9" fill="currentColor"/><rect x="15.5" y="24" width="3" height="3" fill="currentColor"/>',
    cross: '<rect x="12" y="1" width="10" height="32" rx="2" fill="currentColor"/><rect x="1" y="12" width="32" height="10" rx="2" fill="currentColor"/>',
    lab: '<path d="M12 2 H22 M14 2 V12 L4 30 Q3 33 7 33 H27 Q31 33 30 30 L20 12 V2" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M8 24 H26 L29 31 H5Z" fill="currentColor"/>',
    exam: '<rect x="5" y="2" width="24" height="30" rx="4" fill="currentColor"/><path d="M11 17 l4 4 8 -9" stroke="#fff" stroke-width="3" fill="none"/>',
    family: '<circle cx="11" cy="10" r="5" fill="currentColor"/><circle cx="24" cy="11" r="4" fill="currentColor"/><path d="M2 31 Q3 19 11 19 Q19 19 20 31 Z M19 31 Q20 21 24 21 Q31 21 32 31 Z" fill="currentColor"/>',
    play: '<rect x="2" y="9" width="30" height="18" rx="9" fill="currentColor"/><path d="M10 14 v8 M6 18 h8" stroke="#fff" stroke-width="3"/><circle cx="23" cy="16" r="2" fill="#fff"/><circle cx="26" cy="20" r="2" fill="#fff"/>',
    ear: '<path d="M10 30 Q6 30 6 25 M8 14 Q8 3 18 3 Q28 3 28 13 Q28 19 22 23 Q18 26 18 30 Q18 33 14 33" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M14 13 Q14 9 18 9 Q22 9 22 13" fill="none" stroke="currentColor" stroke-width="3"/>'
  };
  KF.TILE = TILE;
  const tile = (go, ic, name, sub) => `<button class="tile" data-go="${go}"><svg viewBox="0 0 34 34" aria-hidden="true">${TILE[ic]}</svg><span>${esc(name)}${sub ? `<br><small>${esc(sub)}</small>` : ''}</span></button>`;
  function ring(pc) { const r = 40, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="10"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--acc)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(c * pc / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="600" fill="currentColor">${pc}%</text></svg>`; }
  function levelProgress(p, lv) {
    const ids = KF.levelIds(lv);
    if (ids.length) { const m = ids.filter(id => (p.ans[id] || [0])[0] > 0).length; return Math.round(Math.max(100 * m / ids.length * 0.8, Math.min(p.best[lv] || 0, 100))); }
    return Math.min(100, p.best[lv] || 0);
  }
  KF.levelProgress = levelProgress;
  // Adaptive tip: the weakest topic gets a visual activity.
  const TIPACT = { 2: ['signs', T('Vägmärken', 'Señales', 'Signs')], 3: ['signs', T('Vägmärken', 'Señales', 'Signs')], 4: ['cross', T('Korsningar', 'Cruces', 'Junctions')], 5: ['lab', T('Bromslabbet', 'Laboratorio de frenado', 'Braking lab')], 6: ['err', T('Hitta felet', 'Detecta el error', 'Spot the error')], 7: ['park', T('Parkering', 'Aparcamiento', 'Parking')], 8: ['video', T('Filmer', 'Vídeos', 'Videos')], 9: ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')], 10: ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')] };
  V.home = () => {
    const p = P(), lv = KF.curLevel(p), L1 = LEVELS[lv - 1], pc = levelProgress(p, lv);
    let weak = null;
    for (let q = 1; q <= 10; q++) { const a = KF.accLv(p, q); if (a.n >= 4 && a.pc < 75 && (!weak || a.pc < weak.pc)) weak = { q, pc: a.pc }; }
    const doneToday = p.daily[KF.today()] != null;
    $('#main').innerHTML = `<div class="wrap">
      <h1>${esc(t('hi'))}, ${esc(KF.pname(S.cur))}!</h1>
      <div class="lvcard"><div><div class="small" style="color:inherit;opacity:.85">${esc(t('level'))} ${lv}</div><div class="big">${esc(L1.n)}</div><div>${p.xp} XP · ${esc(tr(L1.m))}</div></div>${ring(pc)}
        <button class="acc" id="h-daily">${esc(doneToday ? tr(T('Fortsätt träna', 'Seguir entrenando', 'Keep training')) : tr(T('Starta dagens träning', 'Empezar el entrenamiento de hoy', "Start today's training")))} →</button></div>
      ${weak ? `<button class="tip" data-go="${TIPACT[weak.q][0]}" style="width:100%;text-align:start"><svg viewBox="0 0 60 60">${ICONS.bulb}</svg><span><b>${esc(tr(T('Tips för dig', 'Para ti', 'For you')))}:</b> ${esc(tr(T('öva', 'practica', 'practise')))} “${esc(KF_I18N[L()].lvlNames[weak.q - 1])}” ${esc(tr(T('med', 'con', 'with')))} ${esc(tr(TIPACT[weak.q][1]))} (${weak.pc} %)</span></button>` : ''}
      <div class="tiles">
        ${tile('road', 'road', 'Road to Körkort', tr(T('10 nivåer', '10 niveles', '10 levels')))}
        ${tile('signs', 'signs', t('navSigns'), tr(T('Bibliotek med ljud', 'Biblioteca con voz', 'Library with voice')))}
        ${tile('cross', 'cross', t('navCross'), tr(T('Oändliga varianter', 'Variantes infinitas', 'Endless variants')))}
        ${tile('family', 'family', t('navFamily'), tr(T('Battle och Sunday Cup', 'Batallas y Sunday Cup', 'Battles and Sunday Cup')))}
        ${tile('lab', 'lab', tr(T('Labbet', 'Laboratorio', 'Driving lab')), tr(T('Stoppsträcka', 'Distancia de frenado', 'Stopping distance')))}
        ${tile('exam', 'exam', t('navExam'), '70 · 52/65 · 50 min')}
      </div></div>`;
    $('#h-daily').onclick = () => KF.daily();
  };

  // ---------------- Road to Körkort ----------------
  V.road = () => {
    const p = P(), cur = KF.curLevel(p);
    const xs = [90, 270, 90, 270, 90, 270, 90, 270, 90, 270], pts = xs.map((x, i) => [x, 70 + i * 120]);
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; d += ` C${a[0]} ${a[1] + 60} ${b[0]} ${b[1] - 60} ${b[0]} ${b[1]}`; }
    const stops = pts.map(([x, y], i) => {
      const lv = i + 1, ok = KF.unlocked(p, lv), done = KF.passed(p, lv), L1 = LEVELS[i], st = KF.starsOf(p.best[lv] || 0), right = x < 180;
      const tx = right ? x + 62 : x - 62, anchor = right ? 'start' : 'end';
      const rw = KF.rewardFor && KF.rewardFor(lv);
      return `<g class="stop" tabindex="0" role="button" data-lv="${lv}" aria-label="${esc(t('level'))} ${lv} ${esc(L1.n)}">
        ${lv === cur ? `<circle class="cur" cx="${x}" cy="${y}" r="56" fill="none" stroke="var(--acc)" stroke-width="6"/>` : ''}
        <circle cx="${x}" cy="${y}" r="48" fill="${ok ? 'var(--pri)' : 'var(--line)'}" stroke="var(--card)" stroke-width="6"/>
        ${ok ? `<svg x="${x - 40}" y="${y - 24}" width="80" height="44" viewBox="0 0 200 110">${vehicle(L1.veh, done ? p.car.paint : '#ffffff', p.car.rims).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`
          : `<path transform="translate(${x - 14} ${y - 18}) scale(1.6)" d="M3 9 V6 a5 5 0 0 1 10 0 V9 h2 v11 H1 V9 Z M6 9 h4 V6 a2 2 0 0 0 -4 0 Z" fill="var(--soft)"/>`}
        <text x="${tx}" y="${y - 8}" text-anchor="${anchor}" font-size="15" font-weight="800" fill="var(--soft)" font-family="Nunito,sans-serif">${esc(t('level').toUpperCase())} ${lv}</text>
        <text x="${tx}" y="${y + 16}" text-anchor="${anchor}" font-size="21" font-weight="600" fill="var(--ink)" font-family="Fredoka,sans-serif">${esc(L1.n)}</text>
        <g transform="translate(${right ? tx + 8 : tx - 52} ${y + 36})">${[0, 1, 2].map(k => KF.star(k * 22, 0, .8, k < st)).join('')}</g>
        ${rw ? `<g transform="translate(${right ? x - 70 : x + 50} ${y - 52})"><rect width="22" height="18" y="6" rx="3" fill="#ff5d8f"/><rect x="9" y="6" width="4" height="18" fill="#fff"/><path d="M11 6 Q4 -2 3 5 Q4 8 11 6 Q18 -2 19 5 Q18 8 11 6" fill="#ff5d8f"/></g>` : ''}</g>`;
    }).join('');
    $('#main').innerHTML = `<div class="wrap"><h1>Road to Körkort</h1><p>${esc(tr(T('Din resa börjar här! Varje nivå avslutas med en Boss-utmaning. Inget du vunnit försvinner.', '¡Tu viaje empieza aquí! Cada nivel termina con un Boss Level. Nada de lo ganado se pierde.', 'Your journey starts here! Each level ends with a Boss challenge. Nothing you earn is ever lost.')))}</p>
      <svg class="road" viewBox="0 0 360 1260" role="img" aria-label="Road to Körkort"><path d="${d}" fill="none" stroke="var(--t1)" stroke-width="46" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--card)" stroke-width="4" stroke-dasharray="14 14"/>${stops}</svg></div>`;
    document.querySelectorAll('.stop').forEach(g => { const f = () => levelSheet(+g.dataset.lv); g.onclick = f; g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
  };
  const LEARN = { signs: ['signs', T('Vägmärken', 'Señales', 'Signs')], signquiz: ['signs', T('Skyltquiz', 'Quiz de señales', 'Sign quiz')], cross: ['cross', T('Animerade korsningar', 'Cruces animados', 'Animated junctions')], gen: ['cross', T('Korsningsträning', 'Entrenador de cruces', 'Junction trainer')], err: ['err', T('Hitta felet', 'Detecta el error', 'Spot the error')], park: ['park', T('Parkering', 'Aparcamiento', 'Parking')], lab: ['lab', T('Bromslabbet', 'Laboratorio de frenado', 'Braking lab')], haz: ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')], exam: ['exam', T('Provsimulering', 'Simulacro', 'Mock test')] };
  function levelSheet(lv) {
    const p = P(), L1 = LEVELS[lv - 1], ok = KF.unlocked(p, lv), best = p.best[lv] || 0, rw = KF.rewardFor && KF.rewardFor(lv);
    const links = L1.learn.map(k => { if (k.startsWith('video:')) { const v = KF_VIDEOS.find(x => x.id === k.slice(6)); return `<button class="ghost" data-vid="${v.id}">${esc(tr(T('Film', 'Vídeo', 'Video')))}: ${esc(tr(v.title))}</button>`; } return `<button class="ghost" data-go2="${LEARN[k][0]}">${esc(tr(LEARN[k][1]))}</button>`; }).join('');
    const bossTxt = lv === 9 ? tr(T('Boss: klara ett helt provtest (52 av 65).', 'Boss: aprueba un simulacro completo (52 de 65).', 'Boss: pass a full mock test (52 of 65).')) : lv === 10 ? tr(T('Boss: 20 blandade frågor, minst 90 %.', 'Boss: 20 preguntas variadas, al menos 90 %.', 'Boss: 20 mixed questions, at least 90 %.')) : tr(T('Boss: minst 80 % rätt för att låsa upp nästa nivå. Försök hur många gånger du vill.', 'Boss: al menos 80 % para desbloquear el siguiente nivel. Puedes intentarlo las veces que quieras.', 'Boss: at least 80 % to unlock the next level. Try as often as you like.'));
    KF.modal(`<p class="eyebrow">${esc(t('level'))} ${lv} / 10</p><h2>${esc(L1.n)}</h2><p>${esc(tr(L1.m))}</p>
      <div class="garage" style="max-width:220px;margin:0 auto 10px">${vehicle(L1.veh, p.car.paint, p.car.rims)}</div>
      <p class="small center">${esc(tr(T('Pris', 'Premio', 'Prize')))}: ${esc(tr(VNAME[L1.veh]))}${rw ? ' · ' + esc(rw) : ''}</p>
      ${ok ? `<p style="font-weight:800">${esc(tr(T('Lär dig först, visuellt:', 'Aprende primero, viendo:', 'Learn first, visually:')))}</p><div class="row">${links}</div>
        <p style="margin-top:12px">${esc(bossTxt)}${best ? ` ${esc(tr(T('Bästa', 'Mejor', 'Best')))}: ${best} %` : ''}</p>
        <div class="row"><button class="pri grow" id="lv-go">Boss Level</button><button class="ghost" id="lv-x">${esc(t('close'))}</button></div>`
        : `<p>${esc(t('locked'))}</p><button class="ghost" id="lv-x">${esc(t('close'))}</button>`}`, (m, close) => {
      m.querySelector('#lv-x').onclick = close;
      m.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => { close(); KF.go(b.dataset.go2); });
      m.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => { close(); KF.vidId = b.dataset.vid; KF.go('video'); });
      const g = m.querySelector('#lv-go'); if (g) g.onclick = () => { close(); boss(lv); };
    });
  }
  function boss(lv) {
    const p = P(), L1 = LEVELS[lv - 1];
    if (lv === 9) { KF.go('exam'); return; }
    const make = () => {
      if (lv === 10) return KF.shuffle(Object.keys(KF.QBY)).slice(0, 18).map(KF.item).concat([KF.jxItem(), KF.jxItem()]);
      if (lv === 8) { // adaptive mix: weakest questions of levels 3-7 + junctions
        const pool = KF_QUESTIONS.filter(q => q.lv >= 4).map(q => q.id).sort((a, b) => { const x = p.ans[a] || [0, 0], y = p.ans[b] || [0, 0]; return (y[1] - y[0]) - (x[1] - x[0]) || Math.random() - .5; });
        return KF.shuffle(pool.slice(0, 9)).map(KF.item).concat([KF.jxItem(), KF.jxItem(), KF.jxItem()]);
      }
      const ids = KF.shuffle(KF.levelIds(lv)).slice(0, 12); const its = ids.map(KF.item);
      if (lv === 2) its.push(...KF.shuffle(KF.SIGNQ).slice(0, 4).map(q => KF.item(q.id)));
      if (lv === 3) its.push(KF.jxItem(), KF.jxItem(), KF.jxItem());
      return KF.shuffle(its);
    };
    KF.startQuiz({ title: 'Boss · ' + L1.n, items: make(), remake: make, back: 'road', onSave: (pct) => {
      const prev = p.best[lv] || 0, need = lv === 10 ? 90 : 80;
      if (pct > prev) { p.best[lv] = pct; KF.addXp(25 * Math.max(0, KF.starsOf(pct) - KF.starsOf(prev))); }
      if (pct < need && !KF.passed(p, lv)) p.failed[lv] = 1;
      return pct >= need ? `<p>${esc(tr(T('Nivån är klar!', '¡Nivel superado!', 'Level complete!')))} ${esc(tr(VNAME[L1.veh]))}</p>` : `<p>${esc(tr(T(`Du behöver ${need} %. Inget går förlorat – försök igen när du vill.`, `Necesitas ${need} %. No pierdes nada: inténtalo otra vez cuando quieras.`, `You need ${need} %. Nothing is lost – try again whenever you like.`)))}</p>`;
    } });
  }
  KF.levelSheet = levelSheet;

  // ---------------- me: garage, achievements, palette, settings ----------------
  const PAINTS = ['#ff5d8f', '#7650e8', '#2f76e8', '#66e3d5', '#c8f26c', '#ffbb80', '#e63946', '#2a2150', '#ffffff', '#f2b705'];
  V.me = () => {
    const p = P(), unlockedV = VEH.filter(v => KF.passed(p, v.lv) || v.lv === 1);
    if (!unlockedV.some(v => v.lv - 1 === p.car.v)) p.car.v = 0;
    const active = VEH[p.car.v];
    const rimsOk = [true, p.xp >= 300, p.xp >= 800];
    const paintOk = KF.passed(p, 4);
    $('#main').innerHTML = `<div class="wrap">
      <h1>${esc(tr(T('Mitt garage', 'Mi garaje', 'My garage')))}</h1>
      <div class="garage" style="background:${KF.passed(p, 9) ? 'linear-gradient(var(--t1),var(--t2))' : 'var(--t1)'}">${vehicle(active.kind, p.car.paint, p.car.rims, ['mini', 'paint', 'sport', 'suv', 'ev', 'premium'].includes(active.kind) ? p.car.plate : '')}</div>
      <div class="cars" style="margin-top:12px">${VEH.map((v, i) => { const ok = unlockedV.includes(v); return `<button data-v="${i}" aria-pressed="${p.car.v === i}" ${ok ? '' : 'disabled'}>${vehicle(v.kind, ok ? p.car.paint : '#c9c9d6', p.car.rims)}<span>${esc(tr(VNAME[v.kind]))}</span><span class="small">${esc(t('level'))} ${v.lv}</span></button>`; }).join('')}</div>
      <div class="card"><h3>${esc(tr(T('Lack', 'Pintura', 'Paint')))}</h3>${paintOk ? '' : `<p class="small">${esc(tr(T('Fler färger från nivå 4.', 'Más colores desde el nivel 4.', 'More colours from level 4.')))}</p>`}
        <div class="swatches">${PAINTS.map((c, i) => `<button data-paint="${c}" style="background:${c};border:2px solid var(--line)" aria-label="${c}" aria-pressed="${p.car.paint === c}" ${paintOk || i < 3 ? '' : 'disabled'}></button>`).join('')}</div>
        <h3 style="margin-top:14px">${esc(tr(T('Fälgar', 'Llantas', 'Rims')))}</h3><div class="row">${['Silver', 'Gold', 'Black'].map((n, i) => `<button class="${p.car.rims === i ? 'pri' : 'ghost'}" data-rim="${i}" ${rimsOk[i] ? '' : 'disabled'}>${n}${rimsOk[i] ? '' : ` · ${[0, 300, 800][i]} XP`}</button>`).join('')}</div>
        <label style="display:block;font-weight:800;margin-top:14px" for="plate">${esc(tr(T('Påhittad registreringsskylt', 'Matrícula ficticia', 'Made-up number plate')))}</label><input id="plate" class="field" maxlength="7" style="max-width:200px;text-transform:uppercase"></div>
      <h2 style="margin-top:22px">${esc(tr(T('Prestationer', 'Logros', 'Achievements')))}</h2>
      <div class="badges">${BADGES.map(b => `<div class="badge ${p.badges[b.id] ? 'on' : ''}">${badgeSvg(b, !!p.badges[b.id])}<b>${esc(tr(b.n))}</b>${esc(tr(b.d))}</div>`).join('')}</div>
      ${p.real ? '' : `<button class="ghost" id="me-real" style="margin-top:10px">${esc(tr(T('Jag klarade det riktiga teoriprovet!', '¡Aprobé el examen teórico real!', 'I passed the real theory test!')))}</button>`}
      <h2 style="margin-top:22px">${esc(tr(T('Färgtema', 'Paleta de colores', 'Colour theme')))}</h2>
      <div class="pals">${Object.entries(KF.PALS).map(([k, v]) => `<button class="pal" data-pal="${k}" aria-pressed="${p.pal === k}"><span>${v.c.map(c => `<i style="background:${c};border:1px solid rgba(0,0,0,.08)"></i>`).join('')}</span>${esc(v.n)}</button>`).join('')}</div>
      <div class="card" style="margin-top:18px"><h3>${esc(t('progress'))}</h3>${KF_I18N[L()].lvlNames.map((n, k) => { const a = KF.accLv(p, k + 1); return `<div class="brow"><span>${esc(n)}</span><div class="bar"><i style="width:${a.pc || 0}%"></i></div><b>${a.pc == null ? '–' : a.pc + ' %'}</b></div>`; }).join('')}</div>
      ${KF.famCard()}
      <div class="card"><h3>${esc(t('backup'))}</h3><p>${esc(t('backupIntro'))}</p><div class="row"><button id="b-copy">${esc(t('copy'))}</button><button class="ghost" id="b-rest">${esc(t('restore'))}</button></div></div>
      <div class="row" style="margin-top:14px"><button class="ghost" data-go="profiles">${esc(tr(T('Byt profil', 'Cambiar de perfil', 'Switch profile')))}</button><button class="ghost" id="me-edit">${esc(t('edit'))}</button><button class="ghost" data-go="sources">${esc(t('sources'))}</button></div>
      <div class="card" style="margin-top:18px"><h3>${esc(tr(T('Börja om från noll', 'Empezar de cero', 'Start from zero')))}</h3><p class="small">${esc(tr(T('Raderar bara den här profilens framsteg. De andra profilerna påverkas inte.', 'Borra solo el progreso de este perfil. Los demás perfiles no se tocan.', 'Clears only this profile\'s progress. The other profiles are not touched.')))}</p><button class="ghost" id="me-reset" style="color:var(--bad)">${esc(tr(T('Börja om från noll', 'Empezar de cero', 'Start from zero')))}</button></div></div>`;
    KF.bindFam(() => V.me());
    $('#me-reset').onclick = () => KF.modal(`<h2>${esc(tr(T('Börja om från noll?', '¿Empezar de cero?', 'Start from zero?')))}</h2>
      <p>${esc(tr(T('XP, nivåer, garage, prestationer och statistik för', 'Se borrarán XP, niveles, garaje, logros y estadísticas de', 'XP, levels, garage, achievements and stats will be cleared for')))} <b>${esc(KF.pname(S.cur))}</b>. ${esc(tr(T('Det går inte att ångra.', 'No se puede deshacer.', 'This cannot be undone.')))}</p>
      <label class="row" style="font-weight:700"><input type="checkbox" id="rz-name" style="width:auto"> ${esc(tr(T('Radera även namnet (platsen blir ledig)', 'Borrar también el nombre (el hueco queda libre)', 'Also clear the name (frees the place)')))}</label>
      <div class="row" style="margin-top:14px"><button class="pri grow" id="rz-y" style="background:var(--bad)">${esc(tr(T('Ja, börja om', 'Sí, empezar de cero', 'Yes, start over')))}</button><button class="ghost" id="rz-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#rz-n').onclick = close;
      m.querySelector('#rz-y').onclick = () => { const wipe = m.querySelector('#rz-name').checked; KF.resetProfile(S.cur, !wipe); close(); KF.toast(tr(T('Klart, ny start!', '¡Listo, empiezas de cero!', 'Done, fresh start!'))); wipe ? KF.go('profiles') : KF.render(); };
    });
    const pl = $('#plate'); pl.value = p.car.plate; pl.onchange = () => { p.car.plate = pl.value.toUpperCase().replace(/[^A-ZÅÄÖ0-9 ]/g, '').slice(0, 7); p.mt = Date.now(); KF.touch(); V.me(); };
    document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { p.car.v = +b.dataset.v; p.mt = Date.now(); KF.touch(); V.me(); });
    document.querySelectorAll('[data-paint]').forEach(b => b.onclick = () => { p.car.paint = b.dataset.paint; p.mt = Date.now(); KF.touch(); V.me(); });
    document.querySelectorAll('[data-rim]').forEach(b => b.onclick = () => { p.car.rims = +b.dataset.rim; p.mt = Date.now(); KF.touch(); V.me(); });
    document.querySelectorAll('[data-pal]').forEach(b => b.onclick = () => { p.pal = b.dataset.pal; p.mt = Date.now(); KF.touch(); KF.chrome(); V.me(); });
    $('#me-edit').onclick = () => editProfile(S.cur);
    const real = $('#me-real'); if (real) real.onclick = () => KF.modal(`<h2>Körkort Hero</h2><p>${esc(tr(T('Grattis! Bekräfta att du klarat det riktiga kunskapsprovet hos Trafikverket.', '¡Enhorabuena! Confirma que has aprobado el examen teórico real en Trafikverket.', 'Congratulations! Confirm that you passed the real knowledge test at Trafikverket.')))}</p><div class="row"><button class="pri grow" id="r-y">${esc(t('yes'))}</button><button class="ghost" id="r-n">${esc(t('cancel'))}</button></div>`, (m, close) => { m.querySelector('#r-n').onclick = close; m.querySelector('#r-y').onclick = () => { p.real = 1; KF.touch(); KF.badges(); close(); V.me(); }; });
    $('#b-copy').onclick = () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
      KF.modal(`<h2>${esc(t('backup'))}</h2><textarea id="bk" rows="6" readonly></textarea><div class="row" style="margin-top:12px"><button class="pri" id="bk-c">${esc(t('copy'))}</button><button class="ghost" id="bk-x">${esc(t('close'))}</button></div>`, (m, close) => {
        const ta = m.querySelector('#bk'); ta.value = code;
        m.querySelector('#bk-c').onclick = () => { try { navigator.clipboard.writeText(code).then(() => KF.toast(t('copied')), () => ta.select()); } catch (e) { ta.select(); } };
        m.querySelector('#bk-x').onclick = close;
      });
    };
    $('#b-rest').onclick = () => KF.modal(`<h2>${esc(t('restore'))}</h2><textarea id="rs" rows="6"></textarea><div class="row" style="margin-top:12px"><button class="pri" id="rs-ok">${esc(t('restore'))}</button><button class="ghost" id="rs-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#rs-x').onclick = close;
      m.querySelector('#rs-ok').onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob(m.querySelector('#rs').value.trim())))); if (!Array.isArray(d.profiles)) throw 0; d.profiles.slice(0, KF.N).forEach((q, i) => { S.profiles[i] = KF.merge ? KF.merge(S.profiles[i], q) : S.profiles[i]; KF.touch(i); }); close(); KF.toast(t('restoreOk')); KF.render(); } catch (e) { KF.toast(t('restoreBad')); } };
    });
  };

  V.sources = () => {
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('sources'))}</h1><p>${esc(t('sourcesIntro'))}</p>
      <ul class="src">${Object.values(KF_SOURCES).map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a></li>`).join('')}</ul>
      <button class="ghost" data-go="me">${esc(t('close'))}</button></div>`;
  };
})();
