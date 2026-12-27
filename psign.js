// Körkort Family – parking signs with several plates (Valeria, Dec 26: hours, days, loading, fee, resident and special
// permits, up to five plates). Every question is put together here and the answer is worked out from the plates, so a sign and
// its answer can never disagree. Rules used (checked on riksdagen.se 2026-12-26): VMF 2 kap. 8 § (C35–C40, C45), 12 § (E19, E30),
// 30 § (T6–T8, T16–T19, T22, T24), TF 3 kap. 49 a §, 54 § and 10 kap. 8 §.
(function () {
  const T = (sv, es, en) => ({ sv, es, en }), KF = window.KF; if (!KF) return;
  const { $, esc, tr, t, V, P } = KF;
  const DAY = [T('måndag', 'lunes', 'Monday'), T('tisdag', 'martes', 'Tuesday'), T('onsdag', 'miércoles', 'Wednesday'), T('torsdag', 'jueves', 'Thursday'), T('fredag', 'viernes', 'Friday'), T('lördag', 'sábado', 'Saturday'), T('söndag', 'domingo', 'Sunday')];
  const SV = ['Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag', 'Söndag'];
  // Two weeks: an ordinary one, and one where Thursday is a public holiday. wd = plain digits, sat = (brackets), red = red digits.
  const WEEK = [['wd', 'wd', 'wd', 'wd', 'wd', 'sat', 'red'], ['wd', 'wd', 'sat', 'red', 'wd', 'sat', 'red']];
  const KEYS = ['wd', 'sat', 'red'];

  // ---------- is a plate in force? h counts hours from Monday 0:00 ----------
  // hrs: null = always, { wd, sat, red } = hours per kind of day, { dow, h } = a named weekday. 22–6 runs into the next day.
  const typeOf = (wk, d) => WEEK[wk][(d + 7) % 7];
  function active(hrs, wk, h) {
    if (!hrs) return true;
    const d = Math.floor(h / 24), o = h - d * 24;
    const at = (day, x) => { const r = hrs.h ? ((day + 7) % 7 === hrs.dow ? hrs.h : null) : hrs[typeOf(wk, day)]; return !!r && x >= r[0] && x < (r[1] > r[0] ? r[1] : r[1] + 24); };
    return at(d, o) || at(d - 1, o + 24);
  }

  // ---------- signs. s = { head, hh (hours of the head), rows: [{ k, hrs, max, area, p }] } ----------
  // head: P (E19), NP (C35), NS (C39), L (loading place C40), O / E (odd / even dates C36 / C37)
  // rows: fee, max, disc, res(ident), perm(it), dis(abled), ev, mc, no (C45: parking ban inside another sign). p = E30, "P" in the plate.
  const cond = (r) => r.k === 'fee' || r.k === 'max' || r.k === 'disc';
  // Odd / even dates: does the ban cover the date at hour h? The date changes at midnight, also while the car is standing there.
  const dateBan = (s, q, h) => (s.head === 'O') === ((q.date + Math.floor(h / 24) - Math.floor(q.h / 24)) % 2 === 1);
  function state(s, q, h) {
    const on = (x) => active(x, q.wk, h);
    const no = s.rows.some(r => r.k === 'no' && on(r.hrs));
    if (no) return { k: s.head !== 'P' && on(s.hh) ? 'two' : 'ban' }; // 'two' bans at once: not a clear question
    if (s.head !== 'P' && on(s.hh)) {
      if (s.head === 'L') return { k: 'load' };
      if (s.head === 'NS') return { k: 'stop' };
      if (s.head === 'NP' || dateBan(s, q, h)) return { k: 'ban' };
    }
    for (const w of ['ev', 'mc', 'dis', 'perm']) if (s.rows.some(r => r.k === w && on(r.hrs))) { if (q.who !== w) return { k: 'who_' + w }; if (w === 'perm') return { k: 'permok' }; }
    if (q.who === 'res' && s.rows.some(r => r.k === 'res' && on(r.hrs))) return { k: 'res' };
    const c = s.rows.filter(r => cond(r) && on(r.hrs)), m = c.find(r => r.max);
    return { k: 'yes', fee: c.some(r => r.k === 'fee'), disc: c.some(r => r.k === 'disc'), max: m ? m.max : 0 };
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const isNo = (k) => k === 'two' || k === 'ban' || k === 'load' || k === 'stop' || /^who/.test(k);
  // The answer, or null when the situation is not a clear question.
  function result(s, q) {
    const a = state(s, q, q.h);
    if (a.k === 'two') return null;
    if (q.act === 'drop') return a.k === 'ban' || a.k === 'load' ? { k: 'dropok' } : a.k === 'stop' ? { k: 'dropno' } : null;
    if (q.act === 'load') return a.k === 'load' ? { k: 'loadok' } : a.k === 'stop' ? { k: 'dropno' } : null;
    if (q.who === 'dis' && s.head !== 'P') return a.k === 'load' ? { k: 'load' } : a.k === 'ban' && s.head === 'NP' && !s.rows.length && q.dur <= 3 && active(s.hh, q.wk, q.h + q.dur - .01) ? { k: 'dis3' } : null;
    if (isNo(a.k)) return a;
    for (let x = .5; x < q.dur; x += .5) { const b = state(s, q, q.h + x); if (isNo(b.k)) return b.k === 'ban' || b.k === 'two' ? { k: 'later', at: (q.h + x) % 24 } : null; if (!same(a, b)) return null; }
    if (a.k !== 'yes') return a;
    if (a.max && q.dur > a.max) return { k: 'long', max: a.max };
    if (!a.fee && !a.max) return { k: q.who !== 'res' && q.who !== 'perm' && s.rows.some(r => r.k === q.who) ? 'match' : s.rows.some(cond) ? 'free' : s.head !== 'P' || s.rows.some(r => r.k === 'no') ? 'open' : 'idle' };
    return a;
  }
  const hm = (h) => { const o = ((h % 24) + 24) % 24, m = Math.round((o % 1) * 60); return Math.floor(o) + (m ? '.' + String(m).padStart(2, '0') : ''); };
  const clock = (h) => { const o = ((h % 24) + 24) % 24; return String(Math.floor(o)).padStart(2, '0') + ':' + String(Math.round((o % 1) * 60)).padStart(2, '0'); };
  const tim = (n, w) => n < 1 ? T(`${n * 60} minuter`, `${n * 60} minutos`, `${n * 60} minutes`)[w] : n === 1 ? T('1 timme', '1 hora', '1 hour')[w] : T(`${n} timmar`, `${n} horas`, `${n} hours`)[w];
  const NEED = { ev: T('bilar som kan laddas med sladd', 'coches enchufables', 'plug-in cars'), mc: T('motorcyklar', 'motos', 'motorcycles'), dis: T('den som har parkeringstillstånd för rörelsehindrade', 'quien tiene la tarjeta de movilidad reducida', 'people with a disabled parking permit'), perm: T('den som har tillstånd', 'quien tiene el permiso', 'permit holders') };
  function say(r) {
    const both = (f) => T(f('sv'), f('es'), f('en'));
    if (r.k === 'ban') return T('Nej, just nu är det förbjudet att parkera', 'No, a esta hora está prohibido aparcar', 'No, parking is banned at this time');
    if (r.k === 'stop') return T('Nej, du får varken stanna eller parkera', 'No, no se puede parar ni aparcar', 'No, you may neither stop nor park');
    if (r.k === 'load') return T('Nej, platsen är till för lastning och lossning nu', 'No, a esta hora es zona de carga y descarga', 'No, it is a loading place at this time');
    if (r.k === 'later') return T(`Nej, parkeringsförbudet börjar klockan ${clock(r.at)}`, `No, la prohibición empieza a las ${clock(r.at)}`, `No, the parking ban starts at ${clock(r.at)}`);
    if (r.k === 'long') return both(w => T('Nej, du får stå högst ', 'No, el máximo es ', 'No, the limit is ')[w] + tim(r.max, w));
    if (/^who/.test(r.k)) { const n = NEED[r.k.slice(4)]; return both(w => T('Nej, platsen är bara för ', 'No, la plaza es solo para ', 'No, the space is only for ')[w] + n[w]); }
    if (r.k === 'open') return T('Ja, förbudet gäller inte just nu', 'Sí, la prohibición no vale a esta hora', 'Yes, the ban does not apply at this time');
    if (r.k === 'idle') return T('Ja, tavlan gäller inte just nu', 'Sí, la placa no vale a esta hora', 'Yes, the plate does not apply at this time');
    if (r.k === 'match') return T('Ja, platsen är till för dig', 'Sí, la plaza es para ti', 'Yes, the space is meant for you');
    if (r.k === 'free') return T('Ja, utan avgift och utan tidsgräns från tavlan just nu', 'Sí, sin tasa y sin el límite de la placa a esta hora', 'Yes, with no fee and no limit from the plate at this time');
    if (r.k === 'res') return T('Ja, enligt villkoren i ditt boendetillstånd', 'Sí, con las condiciones de tu permiso de residente', 'Yes, on the terms of your resident permit');
    if (r.k === 'permok') return T('Ja, med ditt tillstånd', 'Sí, con tu permiso', 'Yes, with your permit');
    if (r.k === 'dis3') return T('Ja, i högst 3 timmar med ditt tillstånd', 'Sí, hasta 3 horas con tu tarjeta', 'Yes, for up to 3 hours with your permit');
    if (r.k === 'dropok') return T('Ja, det räknas inte som parkering', 'Sí, eso no cuenta como aparcar', 'Yes, that does not count as parking');
    if (r.k === 'dropno') return T('Nej, här får du inte ens stanna', 'No, aquí no puedes ni parar', 'No, you may not even stop here');
    if (r.k === 'loadok') return T('Ja, det är precis det platsen är till för', 'Sí, la plaza es justo para eso', 'Yes, that is what the place is for');
    return both(w => T('Ja, ', 'Sí, ', 'Yes, ')[w] + [r.fee ? T('med avgift', 'pagando la tasa', 'if you pay the fee')[w] : '', r.max ? T('i högst ', 'como máximo ', 'for at most ')[w] + tim(r.max, w) : '', r.disc ? T('med parkeringsskiva', 'con disco', 'with a parking disc')[w] : ''].filter(Boolean).join(w === 'sv' ? ', ' : ', '));
  }

  // ---------- drawing ----------
  const lines = (hrs) => !hrs ? [] : hrs.h ? [{ s: SV[hrs.dow] }, { s: hrs.h.map(hm).join('–') }] : KEYS.filter(k => hrs[k]).map(k => ({ s: k === 'sat' ? `(${hrs[k].map(hm).join('–')})` : hrs[k].map(hm).join('–'), red: k === 'red' }));
  const pic = (id) => (KF_SIGNS.find(s => s.id === id) || {}).svg || '';
  const place = (svg, x, y, w, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  const W = 170;
  function plate(r, y) {
    const yellow = r.k === 'no' || r.y, bg = yellow ? '#fdd20a' : '#155196', fg = yellow ? '#1a1a1a' : '#fff', edge = r.k === 'no' ? '#ef2a3c' : fg;
    if (r.k === 'dis' || r.k === 'ev') return { h: 78, s: place(pic(r.k === 'dis' ? 'plDisabled' : 'plCharge'), W / 2 - 38, y, 76, 76) };
    const word = r.k === 'fee' ? 'Avgift' : r.k === 'res' ? 'Boende ' + r.area : r.k === 'perm' ? 'Tillstånd krävs' : r.k === 'max' || r.k === 'disc' ? (r.max < 1 ? r.max * 60 + ' min' : r.max + ' tim') : '';
    const ls = (word ? [{ s: word }] : []).concat(lines(r.hrs), r.rest ? [{ s: 'övrig tid' }] : []), mc = r.k === 'mc', side = r.k === 'no' || r.k === 'disc' || r.p, h = mc ? 52 : 14 + ls.length * 23;
    let s = `<rect x="6" y="${y}" width="${W - 12}" height="${h}" rx="7" fill="${bg}" stroke="${bg}"/><rect x="9" y="${y + 3}" width="${W - 18}" height="${h - 6}" rx="5" fill="none" stroke="${edge}" stroke-width="2.500"/>`;
    const cx = side ? 104 : W / 2, m = y + h / 2;
    if (r.k === 'no') s += `<circle cx="33" cy="${m}" r="14" fill="#155196" stroke="#ef2a3c" stroke-width="4"/><path d="M23 ${m - 10} L43 ${m + 10}" stroke="#ef2a3c" stroke-width="4"/>`;
    if (r.p) s += `<text x="32" y="${m + 11}" text-anchor="middle" font-size="31" font-weight="800" fill="#fff" font-family="Arial,sans-serif">P</text>`;
    if (r.k === 'disc') s += `<g transform="translate(34 ${m})"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M-9 -1 A9 9 0 0 1 9 -1 Z" fill="#fff"/><path d="M0 -3 V-9" stroke="#155196" stroke-width="2.500"/><text y="13" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Arial,sans-serif">P</text></g>`;
    if (mc) s += `<g transform="translate(${W / 2} ${m + 2})" stroke="#fff" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="-24" cy="8" r="10"/><circle cx="24" cy="8" r="10"/><path d="M-24 8 L-10 -4 H8 L24 8 M8 -4 L14 -16 H20 M-20 -8 H-4"/><path d="M-10 -3 H8 L2 8 H-8 Z" fill="#fff"/></g>`;
    ls.forEach((l, i) => { const ty = y + 24 + i * 23, wide = l.s.length > 11 ? 16 : 20;
      if (l.red && !yellow) s += `<rect x="${cx - 40}" y="${ty - 16}" width="80" height="20" rx="3" fill="#fff"/>`;
      if (!mc) s += `<text x="${cx}" y="${ty}" text-anchor="middle" font-size="${wide}" font-weight="800" fill="${l.red ? '#d6101f' : fg}" font-family="Arial,sans-serif">${l.s}</text>`; });
    return { h, s };
  }
  // The post with everything on it, in a drawing W wide.
  function draw(s) {
    let y = 4, o = ''; const id = { P: 'parking', NP: 'noPark', NS: 'noStop', L: 'reserved', O: 'noParkOdd', E: 'noParkEven' }[s.head], S = s.head === 'L' ? 128 : 96;
    const add = (r) => { const p = plate(r, y); o += p.s; y += p.h + 4; };
    o += place(pic(id), W / 2 - S / 2, y, S, S); y += S + 4;
    if (s.hh) add({ k: 'time', hrs: s.hh, y: 1 });
    s.rows.forEach(add);
    return `<svg class="psign" viewBox="0 0 ${W} ${y + 26}" role="img" aria-label="${esc(tr(T('Parkeringsskylt med tavlor', 'Señal de aparcamiento con placas', 'Parking sign with plates')))}"><rect x="${W / 2 - 4}" y="0" width="8" height="${y + 26}" fill="#8b929c"/>${o}</svg>`;
  }

  // ---------- reading the sign, line by line ----------
  function hours(hrs) {
    if (!hrs) return T('gäller alltid', 'vale siempre', 'always applies');
    if (hrs.h) { const d = DAY[hrs.dow], r = hrs.h.map(clock).join('–'); return T(`varje ${d.sv} ${r}, även om det är helgdag`, `cada ${d.es} ${r}, aunque sea festivo`, `every ${d.en} ${r}, even on a public holiday`); }
    const N = { wd: T('vanliga vardagar', 'de lunes a viernes no festivos', 'ordinary weekdays'), sat: T('dag före sön- och helgdag, oftast lördag', 'víspera de domingo o festivo, casi siempre sábado', 'the day before a Sunday or public holiday, usually Saturday'), red: T('sön- och helgdagar', 'domingos y festivos', 'Sundays and public holidays') };
    const f = (w) => KEYS.filter(k => hrs[k]).map(k => `${k === 'sat' ? `(${hrs[k].map(hm).join('–')})` : hrs[k].map(hm).join('–')}: ${N[k][w]}`).join('; ');
    return T(f('sv'), f('es'), f('en'));
  }
  const HEAD = { P: T('Parkering är tillåten här', 'Aquí se puede aparcar', 'Parking is allowed here'), NP: T('Förbud att parkera', 'Prohibido aparcar', 'No parking'), NS: T('Förbud att stanna och parkera', 'Prohibido parar y aparcar', 'No stopping or parking'), L: T('Lastplats: bara för att lasta och lossa tungt eller skrymmande gods', 'Zona de carga: solo para cargar o descargar cosas pesadas o voluminosas', 'Loading place: only for loading or unloading heavy or bulky goods'), O: T('Parkeringsförbud på udda datum (1, 3, 5…)', 'Prohibido aparcar en fechas impares (1, 3, 5…)', 'No parking on odd dates (1, 3, 5…)'), E: T('Parkeringsförbud på jämna datum (2, 4, 6…)', 'Prohibido aparcar en fechas pares (2, 4, 6…)', 'No parking on even dates (2, 4, 6…)') };
  function rowText(r) {
    const m = r.max ? (w) => tim(r.max, w) : null;
    return { fee: T('Avgift: du ska betala', 'Avgift: hay que pagar', 'Avgift: you must pay'), res: T(`Boende ${r.area}: egna villkor för boende med tillstånd`, `Boende ${r.area}: condiciones propias para residentes con permiso`, `Boende ${r.area}: special terms for residents with a permit`), perm: T('Tillstånd krävs', 'Tillstånd krävs: hace falta permiso', 'Tillstånd krävs: a permit is needed'),
      dis: T('Bara med parkeringstillstånd för rörelsehindrade', 'Solo con tarjeta de movilidad reducida', 'Only with a disabled parking permit'), ev: T('Laddplats: bara bilar som kan laddas med sladd', 'Plaza de carga eléctrica: solo coches enchufables', 'Charging place: only plug-in cars'), mc: T('Bara motorcyklar', 'Solo motos', 'Only motorcycles'), no: T('Gul tavla: parkeringsförbud', 'Placa amarilla: prohibido aparcar', 'Yellow plate: no parking'),
      max: m && T(`Högst ${m('sv')}`, `Máximo ${m('es')}`, `At most ${m('en')}`), disc: m && T(`Högst ${m('sv')} med parkeringsskiva`, `Máximo ${m('es')} con disco`, `At most ${m('en')} with a parking disc`) }[r.k];
  }
  function reading(s, q) {
    const it = [{ n: HEAD[s.head], hrs: s.head === 'P' ? null : s.hh, h: s.head !== 'P', dated: s.head === 'O' || s.head === 'E', on: s.head === 'O' || s.head === 'E' ? dateBan(s, q, q.h) && active(s.hh, q.wk, q.h) : active(s.hh, q.wk, q.h) }].concat(s.rows.map(r => ({ n: rowText(r), hrs: r.hrs, rest: r.rest, h: true, on: s.head === 'L' && r.k !== 'no' && active(s.hh, q.wk, q.h) ? false : active(r.hrs, q.wk, q.h) })));
    return `<ol class="psread">${it.map(x => { const later = !x.on && q.act === 'park' && x.hrs && active(x.hrs, q.wk, q.h + q.dur - .5) && (!x.dated || dateBan(s, q, q.h + q.dur - .5));
      return `<li class="${x.on ? 'on' : ''}"><b>${esc(tr(x.n))}</b>${x.h ? `<br><small>${esc(x.rest ? tr(T('gäller all annan tid', 'vale el resto del tiempo', 'applies at all other times')) : tr(hours(x.hrs)))}</small>` : ''}<span>${x.on ? '✓ ' + esc(tr(T('gäller nu', 'vale ahora', 'applies now'))) : later ? '⏰ ' + esc(tr(T('börjar medan du står här', 'empieza mientras estás aparcado', 'starts while you are parked'))) : '– ' + esc(tr(T('gäller inte nu', 'no vale ahora', 'does not apply now')))}</span></li>`; }).join('')}</ol>`;
  }
  const WHY = { ban: T('Förbudet gäller just nu. Då spelar det ingen roll vad de andra tavlorna säger.', 'La prohibición vale ahora. Entonces da igual lo que digan las demás placas.', 'The ban applies now. Then it does not matter what the other plates say.'), stop: T('Korset betyder att du inte får stanna alls, inte ens för att släppa av någon.', 'La cruz significa que no puedes parar, ni para dejar a alguien.', 'The cross means no stopping at all, not even to drop someone off.'),
    load: T('Under lastplatsens tider får du bara lasta eller lossa tungt eller skrymmande gods. På- och avstigning går bra om du inte hindrar.', 'En el horario de la zona de carga solo se cargan o descargan cosas pesadas o voluminosas. Subir o bajar personas sí se puede, si no estorbas.', 'During the loading hours you may only load or unload heavy or bulky goods. Letting people in or out is fine if you are not in the way.'),
    later: T('Räkna hela tiden bilen ska stå, inte bara när du kommer.', 'Cuenta todo el tiempo que va a estar el coche, no solo la hora de llegada.', 'Count the whole time the car will stand there, not just when you arrive.'), long: T('Du vill stå längre än tavlan tillåter vid den här tiden.', 'Quieres quedarte más tiempo del que permite la placa a esta hora.', 'You want to stay longer than the plate allows at this time.'),
    who: T('Platsen är reserverad. Andra får bara stanna för på- eller avstigning.', 'La plaza está reservada. Los demás solo pueden parar para que alguien suba o baje.', 'The space is reserved. Others may only stop to let someone in or out.'), open: T('Utanför tiderna på tavlan gäller inte förbudet. De vanliga reglerna gäller förstås ändå.', 'Fuera del horario de la placa la prohibición no vale. Las reglas normales siguen valiendo, claro.', 'Outside the hours on the plate the ban does not apply. The ordinary rules still do, of course.'),
    idle: T('Utanför tiderna på tavlan krävs inget tillstånd.', 'Fuera del horario de la placa no hace falta permiso.', 'Outside the hours on the plate no permit is needed.'), match: T('Tavlan reserverar platsen för just dig. Andra får bara stanna för på- eller avstigning.', 'La placa reserva la plaza justo para ti. Los demás solo pueden parar para que alguien suba o baje.', 'The plate reserves the space for you. Others may only stop to let someone in or out.'),
    free: T('Villkoren gäller bara på tiderna som står. På gator gäller ändå högst 24 timmar i följd på vanliga vardagar.', 'Las condiciones solo valen en las horas escritas. En la calle sigue el máximo de 24 horas seguidas en días laborables normales.', 'The terms only apply at the times shown. On streets the limit of 24 hours in a row on ordinary weekdays still applies.'), res: T('Boende med tillstånd för området har egna villkor. De andra tavlorna gäller för alla andra. Men ett parkeringsförbud gäller även dig.', 'Los residentes con permiso de esa zona tienen sus propias condiciones. Las otras placas son para los demás. Pero una prohibición de aparcar también vale para ti.', 'Residents with a permit for the area have their own terms. The other plates are for everyone else. But a parking ban applies to you too.'),
    permok: T('Tavlan släpper in den som har rätt tillstånd.', 'La placa deja aparcar a quien tiene el permiso correcto.', 'The plate lets in those with the right permit.'), dis3: T('Med tillståndet får du stå högst 3 timmar där parkering är förbjuden genom en lokal föreskrift. Det gäller inte på en lastplats.', 'Con la tarjeta puedes estar hasta 3 horas donde una norma local prohíbe aparcar. No vale en una zona de carga.', 'With the permit you may stay up to 3 hours where a local rule bans parking. It does not work in a loading place.'),
    dropok: T('Att släppa av eller hämta någon är att stanna, inte att parkera. Stå inte kvar längre än det tar.', 'Dejar o recoger a alguien es parar, no aparcar. No te quedes más de lo necesario.', 'Dropping off or picking up is stopping, not parking. Do not stay longer than it takes.'), dropno: T('Märket med kors förbjuder även att stanna, så länge det gäller.', 'La señal con cruz prohíbe también parar mientras vale.', 'The sign with a cross also bans stopping while it applies.'), loadok: T('Ett kylskåp är tungt och skrymmande gods. Kör därifrån när du är klar.', 'Una nevera es una carga pesada y voluminosa. Vete cuando termines.', 'A fridge is heavy, bulky goods. Drive away when you are done.'),
    yes: T('Följ alla villkor som gäller just nu, på samma gång.', 'Cumple a la vez todas las condiciones que valen ahora.', 'Follow every condition that applies right now, all at once.') };
  const lawOf = (s, r) => [s.head === 'P' ? 'VMF 2:12' : 'VMF 2:8', 'VMF 2:30'].concat(r.k === 'dis3' ? ['TF 10:8'] : r.k === 'free' ? ['TF 3:49a'] : s.head === 'L' || /^who_(ev|mc|dis)/.test(r.k) ? ['TF 3:54'] : []).join(',');

  // ---------- making signs: one list per number of plates ----------
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const day = (sat, red) => { const w = pick([[7, 19], [8, 18], [9, 18], [8, 17]]), o = { wd: w }; if (sat) o.sat = pick([[8, 15], [9, 15], [9, 14]]); if (red) o.red = pick([[10, 16], [11, 17], [10, 15]]); return o; };
  const clean = () => ({ k: 'no', hrs: { dow: pick([0, 1, 2, 3, 4]), h: pick([[0, 6], [0, 7], [8, 16], [10, 14]]) } });
  const area = () => pick(['Kv', 'Sö', 'Vr', 'M', 'He']);
  const fee = (h, x) => ({ k: 'fee', hrs: h, ...x }), max = (n, h) => ({ k: 'max', max: n, hrs: h }), disc = (n, h) => ({ k: 'disc', max: n, hrs: h }), res = () => ({ k: 'res', area: area(), hrs: null }), only = (k, h) => ({ k, hrs: h || null });
  const LV = [
    [() => ({ head: 'NP', hh: day(1) }), () => ({ head: 'NP', hh: { wd: [22, 6], sat: [22, 6], red: [22, 6] } }), () => ({ head: 'NS', hh: day() }), () => ({ head: 'L', hh: day(1) }), () => ({ head: 'P', rows: [fee(day(1))] }), () => ({ head: 'P', rows: [disc(pick([1, 2]), day())] }), () => ({ head: 'P', rows: [max(pick([.5, 1, 2, 4]), null)] }), () => ({ head: 'P', rows: [only('dis')] }), () => ({ head: 'P', rows: [only('ev')] }), () => ({ head: 'P', rows: [only('mc')] }), () => ({ head: 'P', rows: [only('perm', day())] }), () => ({ head: pick(['O', 'E']), hh: { wd: [0, 6], sat: [0, 6], red: [0, 6] } }), () => ({ head: 'NP', hh: { dow: pick([1, 2, 3]), h: [8, 12] } })],
    [() => ({ head: 'P', rows: [fee(day(1, 1)), max(pick([1, 2, 3]), null)] }), () => ({ head: 'P', rows: [fee(day(1)), clean()] }), () => ({ head: 'P', rows: [fee(day(1)), res()] }), () => ({ head: 'P', rows: [disc(2, day(1)), clean()] }), () => ({ head: 'L', hh: day(1), rows: [fee(null, { p: 1, rest: 1 })] }), () => ({ head: 'P', rows: [only('ev'), max(3, null)] }), () => ({ head: 'P', rows: [only('dis'), fee(day())] }), () => ({ head: 'P', rows: [only('mc'), clean()] }), () => ({ head: 'P', rows: [only('perm', { wd: [7, 17] }), clean()] })],
    [() => ({ head: 'P', rows: [fee(day(1, 1)), res(), clean()] }), () => ({ head: 'P', rows: [only('ev'), fee(day(1)), max(3, null)] }), () => ({ head: 'L', hh: day(1), rows: [fee(null, { p: 1, rest: 1 }), clean()] }), () => ({ head: 'P', rows: [fee(day(1)), max(2, null), clean()] }), () => ({ head: 'L', hh: { wd: [6, 11] }, rows: [fee(null, { p: 1, rest: 1 }), res()] }), () => ({ head: 'P', rows: [only('dis'), max(3, null), clean()] }), () => ({ head: 'P', rows: [disc(2, day(1)), res(), clean()] })],
    [() => ({ head: 'P', rows: [fee(day(1, 1)), max(2, day()), res(), clean()] }), () => ({ head: 'L', hh: { wd: [7, 16], sat: [7, 12] }, rows: [fee(null, { p: 1, rest: 1 }), res(), clean()] }), () => ({ head: 'P', rows: [only('ev'), fee(day(1, 1)), max(3, day()), clean()] })],
    [() => { const m = day(); return { head: 'L', hh: { wd: [6, 11], sat: [6, 10] }, rows: [fee(null, { p: 1, rest: 1 }), max(2, { wd: [11, m.wd[1]] }), res(), clean()] }; }, () => ({ head: 'P', rows: [fee(day(1, 1)), max(2, { wd: [9, 18], sat: [9, 14] }), res(), { k: 'no', hrs: { dow: 1, h: [0, 6] } }, { k: 'no', hrs: { dow: 4, h: [10, 14] } }] })]
  ];
  function situation(s) {
    const wk = Math.random() < .22 ? 1 : 0, special = wk ? pick([2, 3]) : pick([0, 1, 2, 3, 4, 5, 6]), no = s.rows.find(r => r.k === 'no');
    let d = special, o = pick([8.5, 9.5, 10, 10.5, 12, 13.5, 14.5, 16, 17, 19.5, 20.5, 23]), dur = pick([.5, 1, 1, 1, 2, 3]), act = 'park', who = 'car';
    // Aim at the plate with a named day now and then: that day, or the evening before it.
    if (no && Math.random() < .45) { if (no.hrs.h[0] === 0) { if (Math.random() < .6) { d = no.hrs.dow - 1; o = 20; dur = 12; } } else d = no.hrs.dow; if (Math.random() < .5 && dur < 12) o = no.hrs.h[0] + 1; }
    if (s.hh && s.hh.h && Math.random() < .6) d = s.hh.dow;
    if (s.head === 'O' || s.head === 'E' || (s.hh && s.hh.wd && s.hh.wd[0] === 22)) o = pick([1, 2.5, 4, 12, 23]);
    if (s.rows.some(r => r.k === 'res') && Math.random() < .45) who = 'res';
    for (const w of ['ev', 'mc', 'dis', 'perm']) if (s.rows.some(r => r.k === w) && Math.random() < .6) who = w;
    if (s.head === 'NP' && Math.random() < .15) who = 'dis';
    if (/^(NP|NS|L)$/.test(s.head) && who === 'car' && Math.random() < .4) act = s.head === 'L' ? pick(['drop', 'load', 'load']) : 'drop';
    if (d < 0) d += 7;
    return { wk, h: d * 24 + o, d, o, dur, act, who, date: 1 + Math.floor(Math.random() * 28) };
  }
  const id = (r) => tr(say(r));
  // Wrong answers: what people get when they read the wrong line, then other possible answers. Never one that could be right too.
  function wrong(s, q, r) {
    const out = [], add = (x) => { if (!x || x.k === r.k && x.k !== 'yes') return; const y = id(x); if (y !== id(r) && !out.some(z => id(z) === y) && !clash(x, r) && !out.some(z => clash(z, x))) out.push(x); };
    // Two answers that can both be true (or say the same thing) never stand side by side.
    const ALLOW = ['yes', 'free', 'open', 'idle', 'match', 'permok'], NO = ['ban', 'load', 'stop', 'later', 'two'];
    const within = (a, b) => (!a.fee || b.fee) && (!a.max || b.max === a.max) && (!a.disc || b.disc);
    const clash = (a, b) => {
      if (a.k === 'yes' && b.k === 'yes') return within(a, b) || within(b, a);
      if (ALLOW.includes(a.k) && ALLOW.includes(b.k)) return !(a.k === 'yes' && (b.k === 'free' || b.k === 'open')) && !(b.k === 'yes' && (a.k === 'free' || a.k === 'open'));
      const no = (x) => NO.includes(x.k) || /^who/.test(x.k);
      return no(a) && no(b) && !(['load', 'later'].includes(a.k) && ['load', 'later'].includes(b.k)) && !(/^who/.test(a.k) && b.k === 'load') && !(/^who/.test(b.k) && a.k === 'load') || ['dropno,stop', 'later,long'].includes([a.k, b.k].sort().join());
    };
    if (q.act !== 'park') { (q.act === 'drop' ? [{ k: r.k === 'dropok' ? 'dropno' : 'dropok' }, s.head === 'L' ? { k: 'load' } : { k: 'who_perm' }] : [{ k: 'dropno' }, { k: r.k === 'dropno' ? 'loadok' : 'who_perm' }, { k: 'who_perm' }]).forEach(add); return out.slice(0, 2); }
    const alt = []; for (const d of [0, 2, 5, 6]) for (const o of [10, 20]) alt.push(result(s, { ...q, wk: 0, h: d * 24 + o }));
    ['car', 'res'].forEach(w => alt.push(result(s, { ...q, who: w })));
    const has = (k) => s.rows.some(x => x.k === k), fill = [has('no') || s.head !== 'P' ? { k: 'ban' } : null, has('fee') || s.head === 'P' ? { k: 'yes', fee: true, max: 0, disc: false } : null, has('disc') ? { k: 'yes', fee: false, max: 2, disc: false } : null, { k: has('fee') || has('max') || has('disc') ? 'free' : 'open' }, { k: 'yes', fee: false, max: 2, disc: false }, { k: 'long', max: 1 }, has('res') && q.who !== 'res' ? { k: 'load' } : null, { k: 'ban' }, { k: 'who_perm' }, { k: 'load' }];
    KF.shuffle(alt.filter(Boolean)).forEach(add);
    // At least one "yes" and one "no" among the three, so that the answer is not given away.
    const yes = (x) => !isNo(x.k) && x.k !== 'later' && x.k !== 'long';
    fill.forEach(add);
    const opp = out.find(x => yes(x) !== yes(r)), rest = out.filter(x => x !== opp);
    return [opp, rest[0]].filter(Boolean);
  }
  function make(lv) {
    for (let n = 0; n < 400; n++) {
      const s = pick(LV[lv - 1])(); s.rows = s.rows || []; s.hh = s.hh || null;
      const q = situation(s), r = result(s, q); if (!r) continue;
      const w = wrong(s, q, r); if (w.length < 2) continue;
      return { s, q, r, opts: KF.shuffle([[r, 1], [w[0], 0], [w[1], 0]]) };
    }
    return null;
  }
  KF.psign = { make, result, state, active, draw, say, LV }; // tests

  // ---------- the page ----------
  const WHO = { car: T('🚗 Vanlig bil, inget tillstånd', '🚗 Coche normal, sin permisos', '🚗 Ordinary car, no permits'), ev: T('🔌 Elbil som kan laddas', '🔌 Coche eléctrico enchufable', '🔌 Plug-in electric car'), mc: T('🏍️ Motorcykel', '🏍️ Moto', '🏍️ Motorcycle'), dis: T('♿ Tillstånd för rörelsehindrade', '♿ Tarjeta de movilidad reducida', '♿ Disabled parking permit'), perm: T('🪪 Du har tillståndet', '🪪 Tienes el permiso', '🪪 You have the permit') };
  let lv = 1, cur = null, streak = 0, done = false;
  SIMPLES();
  function SIMPLES() {
    window.KF_SIMPLE = Object.assign(window.KF_SIMPLE || {}, { psign: T('Fråga dig tre saker. Vilken dag är det? Vad är klockan? Hur länge ska bilen stå? Stryk sedan varje tavla som inte gäller då. Det som är kvar bestämmer. Exempel: är det söndag kan du hoppa över siffror utan parentes.', 'Hazte tres preguntas. ¿Qué día es? ¿Qué hora es? ¿Cuánto tiempo va a estar el coche? Después tacha cada placa que no vale en ese momento. Lo que queda es lo que manda. Ejemplo: si es domingo, puedes saltarte los números sin paréntesis.', 'Ask yourself three things. What day is it? What time is it? How long will the car stand there? Then cross out every plate that does not apply then. What is left decides. Example: on a Sunday you can skip the digits without brackets.') });
  }
  V.psign = () => {
    if (!cur || done) { cur = make(lv); done = false; }
    const { s, q, r, opts } = cur, ty = typeOf(q.wk, q.d), d = DAY[q.d];
    KF.mid = () => streak > 0 && !done ? { label: T('Tillbaka till parkeringsskyltarna', 'Volver a las señales de aparcar', 'Back to the parking signs'), resume: () => {} } : null;
    const who = q.who === 'res' ? T(`🏠 Boendetillstånd ${s.rows.find(x => x.k === 'res').area}`, `🏠 Permiso de residente ${s.rows.find(x => x.k === 'res').area}`, `🏠 Resident permit ${s.rows.find(x => x.k === 'res').area}`) : WHO[q.who];
    const note = q.wk ? (ty === 'red' ? T('helgdag', 'festivo', 'public holiday') : ty === 'sat' && q.d !== 5 ? T('dag före helgdag', 'víspera de festivo', 'day before a public holiday') : null) : null;
    const dl = tr(d), chips = [`📅 ${dl[0].toUpperCase() + dl.slice(1)}${s.head === 'O' || s.head === 'E' ? ' ' + q.date : ''}${note ? ` <b>(${esc(tr(note))})</b>` : ''}`, `🕒 ${clock(q.o)}`, q.act === 'park' ? `⏱ ${esc(tr(T('Du vill stå ', 'Quieres estar ', 'You want to stay ')))}${esc(tim(q.dur, KF.L ? KF.L() : 'sv'))}` : '', esc(tr(who))].filter(Boolean);
    const ask = q.act === 'drop' ? T('Du vill bara släppa av en kompis. Får du det här?', 'Solo quieres dejar a un amigo. ¿Puedes hacerlo aquí?', 'You just want to drop off a friend. May you do it here?') : q.act === 'load' ? T('Du ska lasta ur ett kylskåp. Får du stanna här?', 'Vas a descargar una nevera. ¿Puedes parar aquí?', 'You are unloading a fridge. May you stop here?') : T('Får du parkera här?', '¿Puedes aparcar aquí?', 'May you park here?');
    $('#main').innerHTML = `<div class="wrap">${KF.sub(tr(T('Parkeringsskyltar', 'Señales de aparcar', 'Parking signs')), tr(T('Läs alla tavlor och bestäm om du får stå där.', 'Lee todas las placas y decide si puedes quedarte.', 'Read every plate and decide if you may stay.')), 'signs')}
      <div class="seg pslv" role="group" aria-label="${esc(tr(T('Antal tavlor', 'Número de placas', 'Number of plates')))}">${[1, 2, 3, 4, 5].map(n => `<button data-pl="${n}" aria-pressed="${n === lv}">${n}</button>`).join('')}</div>
      <p class="center small">${esc(tr(T('Antal tavlor på stolpen', 'Número de placas en el poste', 'Number of plates on the post')))} · ${esc(tr(T('Rätt i rad', 'Aciertos seguidos', 'Right in a row')))}: <b>${streak}</b></p>
      <div class="pswrap"><div class="pspost">${draw(s)}</div><ul class="pssit">${chips.map(c => `<li>${c}</li>`).join('')}</ul></div>
      <p class="cap">${esc(tr(ask))}</p><div class="opts" style="max-width:720px;margin:0 auto">${opts.map(([o, ok], k) => `<button class="opt" data-ps="${ok}"><span class="k">${k + 1}</span><span>${esc(tr(say(o)))}</span></button>`).join('')}</div>
      <div id="ps-fb"></div>
      <div class="card" style="margin-top:14px"><h3>${esc(tr(T('Så läser du tiderna', 'Cómo leer las horas', 'How to read the times')))}</h3><table class="pskey"><tr><td><i>8–18</i></td><td>${esc(tr(T('Vanliga vardagar, oftast måndag–fredag', 'Días laborables normales, casi siempre de lunes a viernes', 'Ordinary weekdays, usually Monday to Friday')))}</td></tr><tr><td><i>(8–15)</i></td><td>${esc(tr(T('Dag före sön- och helgdag, oftast lördag', 'Víspera de domingo o festivo, casi siempre sábado', 'The day before a Sunday or public holiday, usually Saturday')))}</td></tr><tr><td><i class="r">10–16</i></td><td>${esc(tr(T('Röda siffror: sön- och helgdagar', 'Números rojos: domingos y festivos', 'Red digits: Sundays and public holidays')))}</td></tr><tr><td><i class="y">Tisdag 0–6</i></td><td>${esc(tr(T('Just den veckodagen, även om det är helgdag', 'Ese día de la semana, aunque sea festivo', 'That very weekday, even on a public holiday')))}</td></tr></table></div></div>`;
    KF.ptsMount();
    document.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => { lv = +b.dataset.pl; cur = null; V.psign(); });
    document.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => {
      const ok = b.dataset.ps === '1'; done = true;
      document.querySelectorAll('[data-ps]').forEach(x => { x.onclick = null; x.setAttribute('aria-disabled', 'true'); if (x.dataset.ps === '1') x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      streak = ok ? streak + 1 : 0; KF.addXp(ok ? 10 : 2); KF.markDay(); KF.touch(); KF.badges();
      window.KF_LAW_SC.psign_now = lawOf(s, r);
      const why = tr(WHY[/^who/.test(r.k) ? 'who' : r.k]) + (r.k === 'later' && (s.head === 'O' || s.head === 'E') ? ' ' + tr(T('Vid midnatt blir det ett nytt datum, så udda blir jämnt och tvärtom.', 'A medianoche cambia la fecha: de impar a par, o al revés.', 'At midnight the date changes, so odd becomes even, or the other way round.')) : '');
      $('#ps-fb').innerHTML = `<div class="fb" style="max-width:720px;margin:14px auto 0"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3><p>${esc(why)}</p>${reading(s, q)}<p class="small">${esc(tr(T('Regel', 'Regla', 'Rule')))}: ${KF.srcFull({ id: 'psign_now', src: 'VMF' })}</p><div class="row"><button class="ghost" id="ps-say">${esc(t('listen'))}</button>${KF.simpleBtn('psign')}</div></div>`;
      $('#ps-say').onclick = () => { KF.hush(); KF.speak(tr(say(r)) + '. ' + why); };
      KF.putNext($('#ps-fb'), 'ps-next').onclick = () => { V.psign(); KF.top(); }; KF.showFb();
    });
  };
})();
