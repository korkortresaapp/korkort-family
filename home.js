// Körkort Family – home, Road to Körkort, profiles, "me" (garage, achievements, palette) and achievements logic.
(() => {
  const { $, esc, T, tr, t, S, P, L, V, LEVELS } = KF;

  // ---------------- vehicles (side view, drawn; front faces right) ----------------
  // Styled like a modern car configurator: shaded paint, tinted glass with a reflection, alloy rims, LED lights.
  const RIMS = ['#d9dde6', '#f2b705', '#2a2150'];
  let vehN = 0;
  function wheel(x, y, r, rim, u) {
    const sp = [0, 72, 144, 216, 288].map(a => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return `<path d="M${x + c * r * .18} ${y + s * r * .18} L${x + c * r * .58} ${y + s * r * .58}" stroke="${RIMS[rim]}" stroke-width="${r * .16}" stroke-linecap="round"/>`; }).join('');
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ty${u})"/><circle cx="${x}" cy="${y}" r="${r * .66}" fill="#2b2d36"/><circle cx="${x}" cy="${y}" r="${r * .64}" fill="none" stroke="${RIMS[rim]}" stroke-width="${r * .1}"/>${sp}<circle cx="${x}" cy="${y}" r="${r * .16}" fill="${RIMS[rim]}"/><circle cx="${x}" cy="${y}" r="${r * .07}" fill="#2b2d36"/>`;
  }
  function vehicle(kind, col, rim = 0, plate = '') {
    const u = 'v' + (++vehN);
    const defs = `<defs><linearGradient id="sh${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
      <linearGradient id="gl${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4660"/><stop offset=".55" stop-color="#1b2030"/><stop offset="1" stop-color="#0e1119"/></linearGradient>
      <radialGradient id="ty${u}"><stop offset=".7" stop-color="#2a2a33"/><stop offset="1" stop-color="#111117"/></radialGradient>
      <linearGradient id="gd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#f2b705"/><stop offset="1" stop-color="#b8860b"/></linearGradient></defs>`;
    const g = (s) => `<svg viewBox="0 0 200 110" aria-hidden="true">${defs}<ellipse cx="100" cy="97" rx="86" ry="6" fill="rgba(0,0,0,.16)"/>${s}</svg>`;
    const pl = plate ? `<rect x="174" y="66" width="22" height="8" rx="1.5" fill="#fff" stroke="#1f1f29" stroke-width=".8"/><rect x="174" y="66" width="3" height="8" fill="#2f76e8"/><text x="186.5" y="72.3" font-size="5" text-anchor="middle" font-family="Arial" font-weight="700" fill="#111">${esc(plate)}</text>` : '';
    // A car: silhouette, glass, wheel positions, door line x, extra details on top.
    const car = (o) => g(`<path d="${o.body}" fill="${col}"/><path d="${o.body}" fill="url(#sh${u})"/>
      <path d="${o.glass}" fill="url(#gl${u})"/><path d="${o.shine}" fill="#fff" opacity=".18"/>
      <path d="M${o.wx[0] - 26} 82 L${o.wx[1] + 24} 82" stroke="rgba(0,0,0,.45)" stroke-width="5"/>
      <path d="${o.belt}" stroke="#fff" stroke-width="1.2" opacity=".45" fill="none"/>
      <path d="M${o.door} ${o.dy} L${o.door} 78" stroke="rgba(0,0,0,.22)" stroke-width="1.2"/><rect x="${o.door + 6}" y="${o.dy + 9}" width="9" height="2.4" rx="1.2" fill="rgba(0,0,0,.35)"/>
      ${o.wx.map(x => `<circle cx="${x}" cy="80" r="18.5" fill="#15161d"/>${wheel(x, 80, 15.5, rim, u)}`).join('')}
      <path d="${o.head}" fill="#fff7d1"/><path d="${o.tail}" fill="#ff3b4e"/>${o.extra || ''}${pl}`);
    switch (kind) {
      case 'bike': return g(`${[50, 150].map(x => `<circle cx="${x}" cy="74" r="23" fill="none" stroke="#1b1c22" stroke-width="5"/><circle cx="${x}" cy="74" r="19.5" fill="none" stroke="${RIMS[rim]}" stroke-width="2"/>${[0, 30, 60, 90, 120, 150].map(a => { const t = a * Math.PI / 180; return `<path d="M${x - Math.cos(t) * 19} ${74 - Math.sin(t) * 19} L${x + Math.cos(t) * 19} ${74 + Math.sin(t) * 19}" stroke="#9aa0ad" stroke-width=".7"/>`; }).join('')}<circle cx="${x}" cy="74" r="3" fill="#2b2d36"/>`).join('')}
        <path d="M50 74 L88 74 L74 40 Z M88 74 L132 40 L74 40 M132 40 L150 74" fill="none" stroke="${col}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M50 74 L88 74 L74 40 Z M88 74 L132 40 L74 40 M132 40 L150 74" fill="none" stroke="#fff" stroke-width="1.2" opacity=".35" stroke-linejoin="round" transform="translate(0 -1.5)"/>
        <path d="M74 40 L71 32" stroke="#2b2d36" stroke-width="3.5"/><path d="M62 30 Q72 27 82 30 L80 33 Q71 31 63 33 Z" fill="#1b1c22"/>
        <path d="M132 40 L129 26 M124 26 L136 25 Q144 25 143 33 Q142 37 138 36" fill="none" stroke="#2b2d36" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="88" cy="74" r="8" fill="#2b2d36"/><circle cx="88" cy="74" r="5.5" fill="none" stroke="#9aa0ad" stroke-width="1.2" stroke-dasharray="2 1.5"/><path d="M88 74 L80 86" stroke="#9aa0ad" stroke-width="3" stroke-linecap="round"/><rect x="74" y="85" width="11" height="3" rx="1.5" fill="#2b2d36"/><path d="M88 66 L50 72" stroke="#2b2d36" stroke-width="1.2" opacity=".6"/>`);
      case 'scooter': return g(`<path d="M150 80 L140 30" stroke="#2b2d36" stroke-width="5" stroke-linecap="round"/><path d="M130 24 L150 22" stroke="#2b2d36" stroke-width="4" stroke-linecap="round"/>
        <path d="M30 70 Q32 54 54 50 L100 48 Q110 48 112 56 L116 66 L134 66 Q140 40 146 34 L156 36 Q150 56 150 70 Q146 78 134 78 L44 78 Q30 78 30 70 Z" fill="${col}"/>
        <path d="M30 70 Q32 54 54 50 L100 48 Q110 48 112 56 L116 66 L134 66 Q140 40 146 34 L156 36 Q150 56 150 70 Q146 78 134 78 L44 78 Q30 78 30 70 Z" fill="url(#sh${u})"/>
        <path d="M52 50 Q54 42 66 42 L98 42 Q106 42 104 48 Z" fill="#1b1c22"/><path d="M152 36 L160 38 L158 44 L151 42 Z" fill="#fff7d1"/><path d="M30 62 L34 62 L34 68 L30 68 Z" fill="#ff3b4e"/>
        <path d="M134 60 Q150 58 160 70" stroke="${col}" stroke-width="6" fill="none"/>${wheel(54, 82, 13, rim, u)}${wheel(152, 82, 13, rim, u)}`);
      case 'mini': return car({ body: 'M20 80 L20 62 Q20 50 34 48 L54 46 L68 28 Q72 23 84 23 L126 23 Q138 23 144 32 L156 47 L172 50 Q184 53 184 66 L184 80 Z', glass: 'M73 30 Q76 27 85 27 L103 27 L103 45 L60 45 Z M108 27 L125 27 Q135 27 140 34 L148 45 L108 45 Z', shine: 'M76 29 L92 29 L80 45 L66 45 Z', belt: 'M30 52 L176 52', wx: [52, 150], door: 106, dy: 47, head: 'M172 55 L183 57 L183 61 L173 60 Z', tail: 'M20 55 L26 55 L26 62 L20 62 Z', extra: `<path d="M150 46 L158 44 L159 49 L152 50 Z" fill="${col}"/>` });
      case 'paint': return car({ body: 'M16 80 L16 64 Q16 54 30 52 L58 48 L74 30 Q80 25 92 25 L130 25 Q142 26 150 36 L160 48 L178 52 Q188 55 188 67 L188 80 Z', glass: 'M79 32 Q83 29 93 29 L110 29 L110 46 L64 46 Z M115 29 L129 29 Q139 30 145 38 L151 46 L115 46 Z', shine: 'M82 31 L98 31 L86 46 L72 46 Z', belt: 'M28 54 L180 54', wx: [52, 154], door: 112, dy: 49, head: 'M176 57 L187 59 L187 63 L177 62 Z', tail: 'M16 57 L22 57 L22 64 L16 64 Z', extra: `<path d="M16 66 L188 66" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M16 71 L188 71" stroke="#fff" stroke-width="1.5" opacity=".6"/>` });
      case 'sport': return car({ body: 'M8 80 L8 66 Q10 58 26 56 L62 50 Q76 36 100 33 L126 33 Q142 34 156 46 L180 52 Q192 56 192 68 L192 80 Z', glass: 'M78 41 Q88 37 102 37 L114 37 L114 49 L66 50 Z M119 37 L126 37 Q138 38 148 48 L119 49 Z', shine: 'M86 39 L100 38 L88 50 L76 50 Z', belt: 'M24 58 L184 58', wx: [46, 158], door: 116, dy: 51, head: 'M178 57 L191 61 L191 64 L180 62 Z', tail: 'M8 60 L16 59 L16 64 L8 65 Z', extra: `<path d="M8 56 L2 50 L18 50 L22 56 Z" fill="${col}"/><path d="M8 56 L2 50 L18 50 L22 56 Z" fill="rgba(0,0,0,.25)"/><path d="M70 74 L130 74" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` });
      case 'suv': return car({ body: 'M14 82 L14 50 Q14 40 26 38 L48 16 Q52 12 62 12 L150 12 Q160 12 165 20 L178 38 Q188 41 188 54 L188 82 Z', glass: 'M54 19 L98 19 L98 37 L37 37 Z M103 19 L146 19 Q155 19 159 26 L166 37 L103 37 Z', shine: 'M58 20 L76 20 L62 37 L45 37 Z', belt: 'M22 42 L180 42', wx: [52, 152], door: 100, dy: 38, head: 'M176 44 L187 46 L187 51 L177 50 Z', tail: 'M14 44 L20 44 L20 54 L14 54 Z', extra: `<rect x="58" y="7" width="86" height="3.5" rx="1.7" fill="#2b2d36"/><path d="M14 74 L188 74" stroke="rgba(0,0,0,.3)" stroke-width="6"/>` });
      case 'ev': return car({ body: 'M14 80 L14 64 Q14 54 30 52 L56 48 Q70 28 96 24 L124 24 Q146 26 160 44 L178 50 Q188 53 188 66 L188 80 Z', glass: 'M68 44 Q78 30 96 28 L108 28 L108 46 L62 47 Z M113 28 L124 28 Q142 30 152 45 L113 46 Z', shine: 'M76 38 Q84 31 94 29 L80 46 L68 46 Z', belt: 'M26 54 L180 54', wx: [52, 154], door: 110, dy: 48, head: 'M170 53 L188 56 L188 58 L172 57 Z', tail: 'M14 56 L60 56 L60 58 L14 58 Z', extra: '<path d="M96 60 L90 69 L96 69 L93 77 L103 65 L97 65 L100 60 Z" fill="#fff" opacity=".9"/>' });
      case 'premium': return car({ body: 'M6 80 L6 64 Q8 54 26 52 L60 48 Q74 30 98 26 L136 26 Q152 28 162 42 L176 48 Q194 52 194 66 L194 80 Z', glass: 'M72 44 Q82 32 98 30 L114 30 L114 46 L66 47 Z M119 30 L135 30 Q148 31 156 44 L119 46 Z', shine: 'M80 38 Q88 32 98 31 L84 46 L72 46 Z', belt: 'M22 55 L186 55', wx: [48, 160], door: 116, dy: 48, head: 'M176 54 L193 57 L193 60 L178 59 Z', tail: 'M6 57 L20 57 L20 60 L6 60 Z', extra: `<path d="M22 55 L186 55" stroke="url(#gd${u})" stroke-width="2"/><rect x="186" y="62" width="7" height="8" rx="2" fill="#1b1c22"/>` });
      case 'garage': return `<svg viewBox="0 0 200 110" aria-hidden="true">${defs}<ellipse cx="100" cy="102" rx="90" ry="5" fill="rgba(0,0,0,.16)"/>
        <path d="M18 100 L18 46 L100 14 L182 46 L182 100 Z" fill="${col}"/><path d="M18 100 L18 46 L100 14 L182 46 L182 100 Z" fill="url(#sh${u})"/><path d="M10 48 L100 10 L190 48" stroke="#2b2d36" stroke-width="7" stroke-linejoin="round" fill="none"/>
        <rect x="46" y="50" width="108" height="50" rx="3" fill="#1b1c22"/>${[0, 1, 2, 3].map(i => `<rect x="50" y="${54 + i * 11}" width="100" height="8" rx="2" fill="#2d303b"/>`).join('')}<rect x="46" y="86" width="108" height="14" fill="#ffd88a" opacity=".35"/>
        <circle cx="100" cy="33" r="9" fill="url(#gd${u})"/><path d="M100 27 l2 4 4.5 .5 -3.3 3 1 4.4 -4.2 -2.4 -4.2 2.4 1 -4.4 -3.3 -3 4.5 -.5z" fill="#fff"/></svg>`;
      case 'trophy': return `<svg viewBox="0 0 200 110" aria-hidden="true">${defs}<ellipse cx="100" cy="100" rx="44" ry="5" fill="rgba(0,0,0,.16)"/>
        <path d="M72 22 Q50 20 52 40 Q54 56 76 56 M128 22 Q150 20 148 40 Q146 56 124 56" fill="none" stroke="url(#gd${u})" stroke-width="6"/>
        <path d="M68 12 H132 V40 Q132 68 100 72 Q68 68 68 40 Z" fill="url(#gd${u})"/><path d="M78 18 Q76 46 92 62" stroke="#fff" stroke-width="4" opacity=".45" fill="none" stroke-linecap="round"/>
        <path d="M92 70 H108 L112 84 H88 Z" fill="#c9940a"/><rect x="74" y="84" width="52" height="14" rx="3" fill="#2b2d36"/><rect x="88" y="88" width="24" height="5" rx="1" fill="url(#gd${u})"/>
        <path d="M100 26 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#fff"/></svg>`;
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
    { id: 'first', pr: p => [Math.min(KF.totals(p).n + p.jx, 1), 1], ic: 'road', n: T('Första steget', 'Primer paso', 'First step'), d: T('Svara på din första fråga', 'Responde tu primera pregunta', 'Answer your first question'), f: p => KF.totals(p).n + p.jx >= 1 },
    { id: 'onfire', pr: p => [p.days.length, 7], ic: 'fire', n: T('On Fire', 'On Fire', 'On Fire'), d: T('Plugga 7 olika dagar', 'Estudia 7 días distintos', 'Study on 7 different days'), f: p => p.days.length >= 7 },
    { id: 'perfect10', pr: p => [p.bestRun, 10], ic: 'target', n: T('Perfect 10', 'Perfect 10', 'Perfect 10'), d: T('10 rätt i rad', '10 aciertos seguidos', '10 correct in a row'), f: p => p.bestRun >= 10 },
    { id: 'signgenius', pr: p => [KF.SIGNQ.filter(q => (p.ans[q.id] || [0])[0] > 0).length, KF.SIGNQ.length], ic: 'light', n: T('Sign Genius', 'Sign Genius', 'Sign Genius'), d: T('Alla vägmärken rätt minst en gång', 'Acierta todas las señales al menos una vez', 'Get every sign right at least once'), f: p => KF.SIGNQ.every(q => (p.ans[q.id] || [0])[0] > 0) },
    { id: 'icequeen', ic: 'snow', n: T('Ice Queen', 'Ice Queen', 'Ice Queen'), d: T('100 % på nivå 6 (vinter)', '100 % en el nivel 6 (invierno)', '100 % on level 6 (winter)'), f: p => (p.best[6] || 0) >= 100 },
    { id: 'brain', pr: p => [p.fixed, 50], ic: 'bulb', n: T('Brain Power', 'Brain Power', 'Brain Power'), d: T('Rätta 50 fel', 'Corrige 50 errores', 'Fix 50 mistakes'), f: p => p.fixed >= 50 },
    { id: 'champ', ic: 'crown', n: T('Family Champion', 'Family Champion', 'Family Champion'), d: T('Vinn en familjebattle eller Sunday Cup', 'Gana una batalla familiar o la Sunday Cup', 'Win a family battle or the Sunday Cup'), f: p => p.wins >= 1 },
    { id: 'comeback', ic: 'star', n: T('Comeback', 'Comeback', 'Comeback'), d: T('Klara en nivå du missat förut', 'Supera un nivel que antes no pasaste', 'Pass a level you missed before'), f: p => Object.keys(p.failed).some(l => KF.passed(p, +l)) },
    { id: 'examready', pr: p => [p.exams.filter(e => e.full && e.pass && !e.free).length, 5], ic: 'medal', n: T('Exam Ready', 'Exam Ready', 'Exam Ready'), d: T('5 godkända provtester', '5 simulacros aprobados', '5 passed mock tests'), f: p => p.exams.filter(e => e.full && e.pass && !e.free).length >= 5 },
    { id: 'hero', ic: 'trophy', n: T('Körkort Hero', 'Körkort Hero', 'Körkort Hero'), d: T('Klara det riktiga teoriprovet', 'Aprueba el examen teórico real', 'Pass the real theory test'), f: p => p.real >= 1 },
    { id: 'junction', pr: p => [p.jx + Object.keys(p.cross).length, 20], ic: 'cross', n: T('Korsningsproffs', 'Pro de los cruces', 'Junction pro'), d: T('20 korsningar rätt', '20 cruces acertados', '20 junctions right'), f: p => p.jx + Object.keys(p.cross).length >= 20 },
    { id: 'detective', ic: 'eye', n: T('Detektiv', 'Detective', 'Detective'), d: T('Hitta alla fel och faror', 'Encuentra todos los errores y peligros', 'Find every error and danger'), f: p => KF_ERR.every(e => p.err[e.id]) && KF_HAZ.every(h => p.haz[h.id]) },
    { id: 'parker', pr: p => [p.parks, 3], ic: 'p', n: T('Parkeringsess', 'As del aparcamiento', 'Parking ace'), d: T('Parkera 3 gånger', 'Aparca 3 veces', 'Park 3 times'), f: p => p.parks >= 3 },
    { id: 'film', ic: 'film', n: T('Filmfantast', 'Cinéfilo', 'Film fan'), d: T('Se alla filmer', 'Mira todos los vídeos', 'Watch every video'), f: p => KF_VIDEOS.every(v => p.vids[v.id]) }
  ];
  // Achievement medal: coloured ring with a shine, the icon on a white face; locked medals are grey with a padlock.
  const MEDAL = { first: ['#7650e8', '#b39dff'], onfire: ['#ff5f3d', '#ffb347'], perfect10: ['#e63946', '#ff8fa3'], signgenius: ['#1a8a4a', '#7ee0a1'],
    icequeen: ['#2f9be8', '#9fe3ff'], brain: ['#f2a900', '#ffe08a'], champ: ['#b5179e', '#f28bd8'], comeback: ['#ff8a3d', '#ffd166'],
    examready: ['#2f76e8', '#8fb8ff'], hero: ['#d4a017', '#fff0a8'], junction: ['#0f9fb5', '#8ff0e0'], detective: ['#5b4bd6', '#c2b8ff'], parker: ['#2f76e8', '#a8d1ff'] };
  const badgeSvg = (b, on) => {
    const [c1, c2] = on ? (MEDAL[b.id] || ['#7650e8', '#c8f26c']) : ['#b9b4cc', '#e4e1ee'], g = 'md-' + b.id + (on ? 1 : 0);
    return `<svg viewBox="0 0 80 80" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs>
      ${on ? `<path d="M24 58 L16 78 L28 72 L32 80 L38 62Z M56 58 L64 78 L52 72 L48 80 L42 62Z" fill="${c1}" opacity=".85"/>` : ''}
      <circle cx="40" cy="38" r="34" fill="url(#${g})"/><circle cx="40" cy="38" r="26" fill="#fff"/>
      <path d="M14 30 A28 28 0 0 1 36 10" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
      <g transform="translate(20 18) scale(.6667)" style="${on ? '' : 'filter:grayscale(1);opacity:.45'}">${ICONS[b.ic]}</g>
      ${on ? '' : '<circle cx="62" cy="60" r="12" fill="#6b6390"/><rect x="56" y="59" width="12" height="9" rx="2" fill="#fff"/><path d="M58.5 59 V56 A3.5 3.5 0 0 1 65.5 56 V59" stroke="#fff" stroke-width="2.2" fill="none"/>'}</svg>`;
  };
  KF.badges = () => {
    const p = KF.P(); const got = BADGES.filter(b => !p.badges[b.id] && b.f(p));
    got.forEach(b => p.badges[b.id] = KF.today());
    if (got.length) { KF.toast(t('newBadge') + ' ' + tr(got[0].n), badgeSvg(got[0], true)); KF.touch(); setTimeout(() => KF.sfx && KF.sfx('badge'), 700); }
    // newly reached levels: tell about vehicle and family reward
    for (let lv = 1; lv <= 10; lv++) {
      const k = 'lv' + lv;
      if (!p.badges[k] && KF.passed(p, lv)) {
        p.badges[k] = KF.today(); KF.touch();
        const rw = KF.rewardFor && KF.rewardFor(lv);
        setTimeout(() => KF.toast(`${LEVELS[lv - 1].n}! ${tr(VNAME[LEVELS[lv - 1].veh])}${rw ? ' · ' + rw : ''}`, vehicle(LEVELS[lv - 1].veh, p.car.paint, p.car.rims)), got.length ? 3500 : 0);
        if (KF.rewardPending && KF.rewardPending(p).includes(lv)) setTimeout(() => { if (!document.querySelector('.modal')) KF.pickReward(lv); }, got.length ? 6500 : 3000);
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
    createQ: T('Gör detta bara på EN telefon (oftast förälderns). Har någon i familjen redan skapat familjen? Tryck Avbryt och välj ”Jag har en familjekod”, annars hamnar du i en egen, separat familj.', 'Haz esto solo en UN teléfono (normalmente el de la madre o el padre). ¿Alguien de tu familia ya la creó? Pulsa Cancelar y elige «Tengo un código familiar»; si no, quedarás en una familia aparte.', 'Do this on ONE phone only (usually a parent\'s). Has someone in your family already created it? Tap Cancel and choose “I have a family code”, or you will end up in a separate family.'),
    codeLbl: T('Familjekod (16 tecken)', 'Código familiar (16 caracteres)', 'Family code (16 characters)'),
    joined: T('Klart! Telefonen är kopplad till familjen.', '¡Listo! El teléfono está conectado a la familia.', 'Done! The phone is linked to the family.'),
    left: T('Det fanns inte plats för alla profiler. En kopia finns kvar i den här telefonen.', 'No había sitio para todos los perfiles. Queda una copia en este teléfono.', 'There was no room for every profile. A copy stays on this phone.'),
    bad: T('Koden ska ha 16 tecken. Kontrollera den.', 'El código debe tener 16 caracteres. Revísalo.', 'The code must have 16 characters. Please check it.'),
    nf: T('Hittade ingen familj med den koden.', 'No encontramos ninguna familia con ese código.', 'No family found with that code.'),
    off: T('Ingen anslutning. Försök igen när du har internet.', 'Sin conexión. Inténtalo cuando tengas internet.', 'No connection. Try again when you are online.'),
    leaveQ: T('Telefonen slutar synka. Allt som redan sparats här finns kvar.', 'El teléfono deja de sincronizar. Todo lo guardado aquí se queda.', 'This phone stops syncing. Everything saved here stays.'),
    wipe: T('Radera familjens data i molnet', 'Borrar los datos de la familia en la nube', 'Delete the family data in the cloud'),
    wipeQ: T('Familjens kopia i molnet raderas och den här telefonen kopplas bort. Framstegen finns kvar i telefonen. Koppla bort de andra telefonerna också, annars laddar de upp sin kopia igen.', 'Se borra la copia de la familia en la nube y se desconecta este teléfono. El progreso se queda en el teléfono. Desconecta también los demás teléfonos; si no, volverán a subir su copia.', 'The family copy in the cloud is deleted and this phone is unlinked. Progress stays on the phone. Unlink the other phones too, or they will upload their copy again.'),
    wiped: T('Molndata raderade.', 'Datos de la nube borrados.', 'Cloud data deleted.'),
    soon: T('Synkning mellan telefoner aktiveras snart.', 'La sincronización entre teléfonos se activará pronto.', 'Syncing between phones will be switched on soon.')
  };
  // Date the rules behind the questions were last checked against the official texts (monthly law watch,
  // tools/law-watch.mjs). Change it when a check is published.
  KF.LAWREV = '2026-12-14';
  const revDate = (l) => { try { return new Date(KF.LAWREV + 'T12:00:00').toLocaleDateString({ sv: 'sv-SE', es: 'es-ES', en: 'en-GB' }[l], { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return KF.LAWREV; } };
  // ---------------- beta: feedback, privacy, anonymous stats ----------------
  const BT = {
    fb: T('Skicka åsikt', 'Enviar opinión', 'Send feedback'),
    kinds: { idea: T('Idé', 'Idea', 'Idea'), error: T('Fel i en fråga eller i appen', 'Error en una pregunta o en la app', 'Mistake in a question or the app'), question: T('Fråga', 'Pregunta', 'Question'), other: T('Annat', 'Otro', 'Other') },
    noPers: T('Skriv inga personuppgifter (namn, telefon, e-post).', 'No escribas datos personales (nombre, teléfono, email).', 'Do not write personal details (name, phone, email).'),
    thanks: T('Tack! Vi har fått din åsikt.', '¡Gracias! Hemos recibido tu opinión.', 'Thank you! We received your feedback.'),
    fail: T('Kunde inte skickas. Försök igen när du har internet.', 'No se pudo enviar. Inténtalo cuando tengas internet.', 'Could not send. Try again when you are online.'),
    priv: T('Integritet och villkor', 'Privacidad y condiciones', 'Privacy and terms'),
    stats: T('Skicka anonym statistik (bara antal öppningar per dag)', 'Enviar estadísticas anónimas (solo cuántas veces se abre al día)', 'Send anonymous statistics (only daily open counts)'),
    unoff: T(`Övningsmaterial, inte officiellt. Officiell källa: Transportstyrelsen och Trafikverket. Reglerna senast kontrollerade: ${revDate('sv')}.`, `Material de estudio, no oficial. La fuente oficial son Transportstyrelsen y Trafikverket. Normas revisadas por última vez: ${revDate('es')}.`, `Study material, not official. The official source is Transportstyrelsen and Trafikverket. Rules last checked: ${revDate('en')}.`)
  };
  KF.BT = BT;
  KF.unoffText = () => BT.unoff;
  KF.privLink = () => `<a href="privacy.html#${L()}">${esc(tr(BT.priv))}</a>`;
  // Screenshots: shrunk in the phone to a JPEG of about 100 KB (longest side up to 1280 px), so they
  // fit inside the feedback document on the free Firebase plan. Videos are not accepted.
  const IMGMAX = 2, IMGLIM = 140000;
  async function shrink(file) {
    if (!/^image\//.test(file.type || '')) throw new Error('type');
    let src;
    try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
    catch (e) { src = await new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(file); im.onload = () => { URL.revokeObjectURL(u); ok(im); }; im.onerror = no; im.src = u; }); }
    const W = src.width, H = src.height;
    for (const side of [1280, 1024, 800, 640]) {
      const k = Math.min(1, side / Math.max(W, H)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, c.width, c.height);
      for (const qy of [0.72, 0.6, 0.5, 0.4]) { const u = c.toDataURL('image/jpeg', qy); if (u.startsWith('data:image/jpeg') && u.length <= IMGLIM) return u; }
    }
    throw new Error('big');
  }
  const FBT = {
    add: T('📷 Lägg till skärmbild', '📷 Añadir captura', '📷 Add screenshot'),
    imgInfo: T('Högst 2 skärmbilder. De förminskas i telefonen. Inga videor: skicka dem hellre via WhatsApp.', 'Máximo 2 capturas. Se reducen en el teléfono. Vídeos no: mejor envíalos por WhatsApp.', 'Up to 2 screenshots. They are shrunk on the phone. No videos: send those by WhatsApp instead.'),
    imgPriv: T('Kontrollera att skärmbilden inte visar personuppgifter eller familjekoden.', 'Comprueba que la captura no muestre datos personales ni el código familiar.', 'Check the screenshot shows no personal details or the family code.'),
    imgBad: T('Bara bilder (inga videor).', 'Solo imágenes (vídeos no).', 'Images only (no videos).'),
    rm: T('Ta bort', 'Quitar', 'Remove'),
    reply: T('Du får ett besked här i appen när vi har tittat på det.', 'Te avisaremos aquí en la app cuando lo hayamos revisado.', 'We will let you know here in the app once we have looked at it.')
  };
  KF.feedbackForm = (kind = 'idea', q = '') => {
    if (!KF.Sync.configured()) return KF.toast(tr(BT.fail));
    const imgs = [];
    KF.modal(`<h2>${esc(tr(BT.fb))}</h2>${q ? `<p class="small">${esc(tr(T('Fråga', 'Pregunta', 'Question')))}: <b>${esc(q)}</b></p>` : ''}
      <label for="fb-k">${esc(tr(T('Typ', 'Tipo', 'Type')))}</label><select id="fb-k">${Object.entries(BT.kinds).map(([k, v]) => `<option value="${k}" ${k === kind ? 'selected' : ''}>${esc(tr(v))}</option>`).join('')}</select>
      <label for="fb-t">${esc(tr(T('Ditt meddelande', 'Tu mensaje', 'Your message')))}</label><textarea id="fb-t" rows="5" maxlength="1000"></textarea>
      <div class="fb-imgs" id="fb-imgs"></div>
      <label class="btn ghost" id="fb-add" style="display:inline-flex;cursor:pointer">${esc(tr(FBT.add))}<input type="file" id="fb-f" accept="image/*" multiple style="display:none"></label>
      <p class="small">${esc(tr(FBT.imgInfo))}</p>
      <p class="small">${esc(tr(BT.noPers))} ${esc(tr(FBT.imgPriv))} ${KF.privLink()}</p>
      <p class="small">${esc(tr(FBT.reply))}</p>
      <div class="row" style="margin-top:10px"><button class="pri grow" id="fb-s">${esc(tr(T('Skicka', 'Enviar', 'Send')))}</button><button class="ghost" id="fb-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      const box = m.querySelector('#fb-imgs'), add = m.querySelector('#fb-add'), inp = m.querySelector('#fb-f');
      const draw = () => {
        box.innerHTML = imgs.map((u, i) => `<div class="fb-img"><img alt="" src="${u}"><button class="ghost small" data-rm="${i}" aria-label="${esc(tr(FBT.rm))}">✕</button></div>`).join('');
        box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { imgs.splice(+b.dataset.rm, 1); draw(); });
        add.style.display = imgs.length >= IMGMAX ? 'none' : 'inline-flex';
      };
      inp.onchange = async () => {
        for (const f of [...inp.files]) {
          if (imgs.length >= IMGMAX) break;
          try { imgs.push(await shrink(f)); } catch (e) { KF.toast(tr(FBT.imgBad)); }
        }
        inp.value = ''; draw();
      };
      m.querySelector('#fb-x').onclick = close;
      m.querySelector('#fb-s').onclick = async (e) => {
        const txt = m.querySelector('#fb-t').value.trim(); if (!txt) return m.querySelector('#fb-t').focus();
        e.target.disabled = true;
        try { await Promise.race([KF.Sync.feedback(m.querySelector('#fb-k').value, txt, q, imgs), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 20000))]); close(); KF.toast(tr(BT.thanks)); }
        catch (err) { e.target.disabled = false; KF.toast(tr(BT.fail)); }
      };
    });
  };
  // "Your report is fixed": shown once per answer, only on the phone that sent the feedback.
  const RT = {
    fixed: T('✓ Din rapport är redan fixad. Tack!', '✓ Tu reporte ya está arreglado. ¡Gracias!', '✓ Your report has been fixed. Thank you!'),
    seen: T('👀 Vi har sett din åsikt och tittar på den. Tack!', '👀 Hemos visto tu opinión y la estamos mirando. ¡Gracias!', '👀 We have seen your feedback and are looking into it. Thank you!'),
    answer: T('💬 Svar på din åsikt', '💬 Respuesta a tu opinión', '💬 Reply to your feedback'),
    sent: T('Skickad', 'Enviada', 'Sent')
  };
  KF.showReplies = async (force) => {
    const l = await KF.Sync.replies(force); if (!l.length) return;
    const day = (ms) => new Date(ms).toLocaleDateString({ sv: 'sv-SE', es: 'es-ES', en: 'en-GB' }[L()], { day: 'numeric', month: 'long' });
    KF.modal(`${l.map(x => `<div class="card fb-reply"><h3>${esc(tr(RT[x.st] || RT.answer))}</h3>
      <p class="small">${esc(tr(BT.kinds[x.k] || BT.kinds.other))} · ${esc(tr(RT.sent))} ${esc(day(x.ft))}</p>${x.r ? `<p>${esc(x.r)}</p>` : ''}</div>`).join('')}
      <div class="row" style="margin-top:10px"><button class="pri grow" id="fr-x">OK</button></div>`, (m, close) => { m.querySelector('#fr-x').onclick = close; });
  };
  KF.betaCard = () => `<div class="card" id="beta"><h3 id="bt-h">Beta 🧪</h3><p class="small">${esc(tr(BT.unoff))}</p>
    <div class="row">${KF.Sync.configured() ? `<button class="pri" id="bt-fb">💬 ${esc(tr(BT.fb))}</button>` : ''}${KF.Sync.configured() && KF.Sync.isAdminPhone() ? `<a class="btn pri" id="bt-adm" href="admin.html">📬 ${esc(tr(AT.btn))} <span class="adm-n" id="bt-adm-n" hidden></span></a>` : ''}<a class="btn ghost" href="privacy.html#${L()}">🔒 ${esc(tr(BT.priv))}</a>${KF.Sync.configured() && KF.Sync.mine().length ? `<button class="ghost" id="bt-rp">📬 ${esc(tr(T('Svar på mina åsikter', 'Respuestas a mis opiniones', 'Replies to my feedback')))}</button>` : ''}</div>
    ${KF.Sync.configured() ? `<label class="row" style="font-weight:700;margin-top:10px;flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="bt-st" style="width:auto;margin-top:5px;flex:none" ${KF.Sync.statsOn() ? 'checked' : ''}> ${esc(tr(BT.stats))}</label>` : ''}</div>`;
  KF.bindBeta = () => {
    const f = document.getElementById('bt-fb'); if (f) f.onclick = () => KF.feedbackForm();
    const rp = document.getElementById('bt-rp'); if (rp) rp.onclick = async () => { rp.disabled = true; const n = document.querySelectorAll('.modal').length; await KF.showReplies(true); rp.disabled = false; if (document.querySelectorAll('.modal').length === n) KF.toast(tr(T('Inget nytt svar ännu.', 'Todavía no hay respuestas nuevas.', 'No new replies yet.'))); };
    const st = document.getElementById('bt-st'); if (st) st.onchange = () => KF.Sync.setStats(st.checked);
    // Admin: the button only shows on the phone where the app's Google account signed in (admin.html).
    // First time: tap the "Beta" title 5 times to open admin.html. Without that account it shows nothing.
    const n = document.getElementById('bt-adm-n');
    if (n) KF.Sync.adminNew().then(c => { if (c) { n.textContent = c; n.hidden = false; } });
    const h = document.getElementById('bt-h'); let taps = 0, tt = 0;
    if (h) h.onclick = () => { clearTimeout(tt); tt = setTimeout(() => taps = 0, 1500); if (++taps >= 5) location.href = 'admin.html'; };
  };
  const AT = {
    btn: T('Åsikter', 'Opiniones', 'Feedback'),
    nudge: (c) => T(`📬 ${c} nya åsikter`, `📬 Tienes ${c} ${c === 1 ? 'opinión nueva' : 'opiniones nuevas'}`, `📬 ${c} new feedback`)
  };
  KF.adminNudge = async () => { const c = await KF.Sync.adminNew(); if (c) KF.toast(tr(AT.nudge(c))); };
  KF.famCard = () => `<div class="card" id="famsync"><h3>${esc(tr(FT.title))}</h3><p class="small syncstat"></p>
    ${!KF.Sync.configured() ? `<p class="small">${esc(tr(FT.soon))}</p>` : KF.Sync.linked
      ? `<div class="row"><button class="ghost" id="fs-show">${esc(tr(FT.show))}</button><button class="ghost" id="fs-leave">${esc(tr(FT.leave))}</button><button class="ghost" id="fs-wipe" style="color:var(--bad)">${esc(tr(FT.wipe))}</button></div>`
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
    if (b('fs-wipe')) b('fs-wipe').onclick = () => KF.askPin(() => KF.modal(`<h2>${esc(tr(FT.wipe))}</h2><p>${esc(tr(FT.wipeQ))}</p><div class="row"><button class="pri grow" id="w-y" style="background:var(--bad)">OK</button><button class="ghost" id="w-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#w-n').onclick = close;
      m.querySelector('#w-y').onclick = async (e) => { e.target.disabled = true; try { await KF.Sync.wipe(); close(); KF.toast(tr(FT.wiped)); after(); } catch (err) { e.target.disabled = false; KF.toast(errMsg(err)); } };
    }));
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
    const list = S.profiles.map((p, i) => i).filter(i => KF.used(S.profiles[i]));
    const free = S.profiles.findIndex(p => !KF.used(p));
    const card = (i) => {
      const p = S.profiles[i], lv = KF.curLevel(p), pal = (KF.PALS[p.pal] || KF.PALS.lavender).c;
      const best = VEH.filter(v => v.lv === 1 || KF.passed(p, v.lv)).pop();
      return `<div class="pcard ${S.cur === i ? 'sel' : ''}" style="--c1:${p.color};--c2:${pal[1]}">
        <button class="pgo" data-pick="${i}" aria-label="${esc(t('start'))} ${esc(KF.pname(i))}">
          ${KF.avatar(i, 66)}<b>${esc(KF.pname(i))}</b>
          <span class="plv">${esc(t('level'))} ${lv} · ${esc(LEVELS[lv - 1].n)}</span>
          <span class="pveh">${vehicle(best.kind, p.car.paint, p.car.rims)}</span>
          <span class="pxp">⭐ ${p.xp} XP</span></button>
        <button class="pedit" data-edit="${i}" aria-label="${esc(t('edit'))}">✏️</button></div>`;
    };
    $('#main').innerHTML = `<div class="wrap">
      <section class="hero phero"><img class="biglogo" src="icons/logo-full.png" alt="Körkort Family"><h1>${esc(t('pickProfile'))}</h1><p>${esc(t('tagline'))}</p>${scene(['mini', 'bike', 'sport'])}</section>
      <div class="pgrid">${list.map(card).join('')}
        ${free >= 0 ? `<button class="pcard padd${list.length ? '' : ' wide'}" id="p-add"><span class="plus">+</span><b>${esc(tr(T('Ny spelare', 'Añadir jugador', 'Add player')))}</b><span class="plv">${esc(tr(T(`Upp till ${KF.N} personer`, `Hasta ${KF.N} personas`, `Up to ${KF.N} people`)))}</span></button>` : ''}</div>
      <div style="margin-top:16px">${KF.famCard()}</div>
      <p class="small center" style="margin-top:14px;opacity:.8">${esc(tr(BT.unoff))} · ${KF.privLink()}</p></div>`;
    KF.bindFam(() => V.profiles());
    document.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { S.cur = +b.dataset.pick; KF.saveLocal(); KF.go('home'); });
    document.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => editProfile(+b.dataset.edit));
    const add = $('#p-add'); if (add) add.onclick = () => editProfile(free, true);
  };
  // Animated road scene for the headers: sun, clouds, hills, road and bouncing vehicles.
  function scene(kinds, paint) {
    const cars = kinds.map((k, n) => `<g class="drive d${n}"><svg x="${30 + n * 120}" y="62" width="96" height="53" viewBox="0 0 200 110">${vehicle(k, paint || ['#ff5d8f', '#ffd166', '#4cc9f0'][n % 3], 0).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`).join('');
    return `<svg class="scene" viewBox="0 0 400 130" aria-hidden="true">
      <circle cx="350" cy="30" r="18" fill="var(--acc)"/><g class="cloud c1" fill="#fff" opacity=".55"><ellipse cx="60" cy="26" rx="26" ry="9"/><ellipse cx="74" cy="20" rx="15" ry="9"/></g>
      <g class="cloud c2" fill="#fff" opacity=".4"><ellipse cx="230" cy="40" rx="22" ry="7"/><ellipse cx="242" cy="35" rx="12" ry="7"/></g>
      <path d="M0 92 Q60 58 130 86 Q200 54 270 84 Q340 60 400 82 V130 H0 Z" fill="rgba(255,255,255,.16)"/>
      <rect x="0" y="104" width="400" height="26" fill="rgba(20,16,50,.55)"/><line class="lane" x1="0" y1="117" x2="400" y2="117" stroke="#fff" stroke-width="3" stroke-dasharray="18 14" opacity=".8"/>
      ${cars}</svg>`;
  }
  KF.scene = scene;
  const EMOJIS = ['🦊', '🐼', '🦄', '🐯', '🐸', '🐨', '🦉', '🐙', '🦁', '🐧', '🐶', '🐱', '🐰', '🐻', '🐵', '🐢', '🦋', '🐝', '🌸', '⚡', '🚗', '🏎️', '👵', '👴', '😎', '🤩', '🌟', '🎧', '⚽', '🎨'];
  // Parent role: only someone who knows the parent PIN can give or take it. The first parent must create the PIN.
  const PT = {
    pin: T('Föräldra-PIN', 'PIN de padres', 'Parent PIN'),
    ask: T('Skriv föräldrarnas PIN (4 siffror).', 'Escribe el PIN de padres (4 cifras).', 'Type the parent PIN (4 digits).'),
    make: T('Välj en PIN med 4 siffror. Den behövs för att göra någon till förälder och för att ändra familjepriserna. Berätta den inte för barnen.', 'Elige un PIN de 4 cifras. Hará falta para dar el rol de madre/padre y para cambiar los premios. No se lo digas a tus hijos.', 'Choose a 4-digit PIN. It is needed to make someone a parent and to change the prizes. Do not tell the kids.'),
    four: T('PIN:en ska ha 4 siffror.', 'El PIN debe tener 4 cifras.', 'The PIN must have 4 digits.'),
    lock: T('🔒 Kräver föräldrarnas PIN', '🔒 Requiere el PIN de padres', '🔒 Needs the parent PIN'),
    noPin: T('Bara en förälder kan göra det. Förälder: tryck först på Skapa PIN under Familj.', 'Solo una madre/padre puede hacerlo. Madre/padre: pulsa primero «Crear PIN» en Familia.', 'Only a parent can do this. Parent: first tap Create PIN in Family.')
  };
  const pinBox = (title, text) => `<h2>${esc(title)}</h2><p>${esc(text)}</p><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" class="field">
    <div class="row" style="margin-top:12px"><button class="pri grow" id="pin-ok">OK</button><button class="ghost" id="pin-x">${esc(t('cancel'))}</button></div>`;
  KF.askPin = (after) => KF.hasPin() ? KF.modal(pinBox(tr(PT.pin), tr(PT.ask)), (m, close) => {
    const inp = m.querySelector('#pin'); setTimeout(() => inp.focus(), 50);
    m.querySelector('#pin-x').onclick = close;
    m.querySelector('#pin-ok').onclick = async () => { const ok = await KF.checkPin(inp.value); inp.value = ''; if (ok) { close(); after(); } else KF.toast('PIN ✗'); };
  }) : after();
  KF.setPin = (after) => KF.modal(pinBox(tr(PT.pin), tr(PT.make)), (m, close) => {
    const inp = m.querySelector('#pin'); setTimeout(() => inp.focus(), 50);
    m.querySelector('#pin-x').onclick = close;
    m.querySelector('#pin-ok').onclick = async () => {
      const v = inp.value.replace(/\D/g, ''); if (v.length !== 4) return KF.toast(tr(PT.four));
      inp.value = ''; await KF.savePin(v); close(); after && after();
    };
  });
  // Ask before changing the parent flag of profile i to `want`; calls ok() when allowed.
  KF.guardParent = (i, want, ok) => {
    const other = S.profiles.some((q, k) => k !== i && KF.used(q) && q.parent);
    if (KF.hasPin()) return KF.askPin(ok);
    if (other) return KF.toast(tr(PT.noPin));
    if (want) return KF.setPin(ok);
    ok();
  };
  function editProfile(i, isNew = false) {
    const p = S.profiles[i]; let col = p.color, emo = p.emo || KF.EMO[i % KF.EMO.length], pal = p.pal;
    KF.modal(`<h2>${esc(isNew ? tr(T('Ny spelare', 'Nuevo jugador', 'New player')) : t('edit'))}</h2>
      <label for="pf-name">${esc(t('name'))}</label><input id="pf-name" maxlength="20" autocomplete="off" placeholder="${esc(tr(T('Namn eller smeknamn', 'Nombre o apodo', 'Name or nickname')))}">
      <label>${esc(tr(T('Din figur', 'Tu personaje', 'Your character')))}</label><div class="emos">${EMOJIS.map(e => `<button data-e="${e}" aria-pressed="${e === emo}">${e}</button>`).join('')}</div>
      <label>${esc(t('color'))}</label><div class="swatches">${KF.COLORS.map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="${c === col}"></button>`).join('')}</div>
      <label>${esc(tr(T('Färgtema', 'Paleta de colores', 'Colour theme')))}</label><div class="pals mini">${Object.entries(KF.PALS).map(([k, v]) => `<button class="pal" data-pl="${k}" aria-pressed="${pal === k}"><span>${v.c.map(c => `<i style="background:${c}"></i>`).join('')}</span>${esc(v.n)}</button>`).join('')}</div>
      <label for="pf-lang">${esc(t('language'))}</label><select id="pf-lang">${KF.LANGS.map(l => `<option value="${l}" ${p.lang === l ? 'selected' : ''}>${KF_I18N[l].langName}</option>`).join('')}</select>
      <label class="row" style="font-weight:700"><input type="checkbox" id="pf-sv" style="width:auto" ${p.showSv ? 'checked' : ''}> ${esc(t('showSv'))}</label>
      <label class="row" style="font-weight:700"><input type="checkbox" id="pf-par" style="width:auto" ${p.parent ? 'checked' : ''}> ${esc(tr(T('Förälder (kan ställa in familjepriser)', 'Madre/padre (configura los premios familiares)', 'Parent (sets family rewards)')))}</label>
      <p class="small" style="margin:-4px 0 0">${esc(tr(PT.lock))}</p>
      <div class="row" style="margin-top:16px"><button class="pri grow" id="pf-save">${esc(isNew ? tr(T('Kör!', '¡Vamos!', "Let's go!")) : t('save'))}</button><button class="ghost" id="pf-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      const nameIn = m.querySelector('#pf-name'); nameIn.value = p.name;
      const pick = (sel, attr, set) => m.querySelectorAll(`[${sel}]`).forEach(b => b.onclick = () => { set(b.getAttribute(sel)); m.querySelectorAll(`[${sel}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      pick('data-e', 0, v => emo = v); pick('data-c', 0, v => col = v); pick('data-pl', 0, v => pal = v);
      m.querySelector('#pf-x').onclick = close;
      const par = m.querySelector('#pf-par');
      par.onchange = () => { const want = par.checked; par.checked = !want; KF.guardParent(i, want, () => { par.checked = want; }); };
      m.querySelector('#pf-save').onclick = () => {
        const name = nameIn.value.trim().slice(0, 20);
        if (isNew && !name) { nameIn.focus(); KF.toast(tr(T('Skriv ett namn', 'Escribe un nombre', 'Type a name'))); return; }
        Object.assign(p, { name, emo, color: col, pal, lang: m.querySelector('#pf-lang').value, showSv: m.querySelector('#pf-sv').checked, parent: m.querySelector('#pf-par').checked, mt: Date.now() });
        KF.touch(i); close();
        if (isNew) { S.cur = i; KF.saveLocal(); KF.go('home'); } else KF.render();
      };
    });
  }
  KF.editProfile = editProfile;

  // ---------------- home ----------------
  const TILE = {
    photo: '<rect x="2" y="7" width="30" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 7 L13 3 H21 L23 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="18" r="6" fill="none" stroke="currentColor" stroke-width="3"/>',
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
  function levelProgress(p, lv) { if (KF.passed(p, lv)) return 100; const r = KF.req(p, lv); return Math.min(99, r.ready ? 90 + Math.round(Math.min(p.best[lv] || 0, 100) / 10) - 1 : Math.round(r.pc * 0.9)); }
  KF.levelProgress = levelProgress;
  // What to do now to finish level lv: one sentence, the button label and what the button does.
  function nextStep(p, lv) {
    const r = KF.req(p, lv), sheet = () => levelSheet(lv), plan = tr(T('Se vad som saknas', 'Ver qué me falta', "See what's left"));
    if (KF.passed(p, lv)) return { txt: tr(T('Du har klarat alla nivåer!', '¡Has superado todos los niveles!', 'You have completed every level!')), btn: tr(T('Se nivån', 'Ver el nivel', 'See the level')), run: sheet };
    if (r.ready) return { txt: tr(T('Allt klart: gör bossprovet!', 'Ya lo tienes todo: ¡haz la prueba final!', 'All set: take the Boss test!')), btn: tr(T('Gör bossprovet', 'Hacer la prueba final', 'Take the Boss test')), run: () => boss(lv) };
    if (!r.okM && r.now) return { txt: tr(T(`${r.now} frågor kan ge framsteg i dag.`, `Hoy puedes avanzar en ${r.now} ${r.now === 1 ? 'pregunta' : 'preguntas'}.`, `${r.now} ${r.now === 1 ? 'question' : 'questions'} can move you forward today.`)), btn: tr(T(`10 frågor för nivå ${lv}`, `10 preguntas para el nivel ${lv}`, `10 questions for level ${lv}`)), run: () => practiseLevel(lv) };
    if (!r.okM) return { wait: 1, txt: tr(T(`Klart för nu! Nästa repetition ${KF.whenTxt(r.next)}.`, `¡Hecho por ahora! El próximo repaso toca ${KF.whenTxt(r.next)}.`, `Done for now! Your next review is ${KF.whenTxt(r.next)}.`)), btn: plan, run: sheet };
    const n = r.days - r.d, today = p.days.includes(KF.today());
    return today ? { wait: 1, txt: tr(T(`I dag är räknad. Öva ${n} ${n === 1 ? 'dag' : 'dagar'} till, från i morgon.`, `El día de hoy ya cuenta. Practica ${n} ${n === 1 ? 'día' : 'días'} más, desde mañana.`, `Today already counts. Practise ${n} more ${n === 1 ? 'day' : 'days'}, from tomorrow.`)), btn: plan, run: sheet }
      : { txt: tr(T(`Öva ${n} ${n === 1 ? 'dag' : 'dagar'} till. Några frågor räcker för i dag.`, `Practica ${n} ${n === 1 ? 'día' : 'días'} más. Con unas preguntas ya cuenta el día de hoy.`, `Practise ${n} more ${n === 1 ? 'day' : 'days'}. A few questions are enough for today.`)), btn: tr(T('10 frågor för i dag', '10 preguntas para hoy', '10 questions for today')), run: () => practiseLevel(lv) };
  }
  // The three requirements as small counters, on the home level card and after each round that counted.
  function lvChips(p, lv) {
    const r = KF.req(p, lv), c = (ok, v, n) => `<span class="${ok ? 'ok' : ''}"><b>${v}</b>${esc(n)}</span>`;
    // Questions with 1 or 2 of the 3 right answers: without them a first good round looks like no progress at all.
    const k = r.steps[1] + r.steps[2], way = r.okM || !k ? '' : `<span class="lvway"><span class="lvsteps" aria-hidden="true">${[3, 2, 1, 0].map(n => r.steps[n] ? `<i class="s${n}" style="flex:${r.steps[n]}"></i>` : '').join('')}</span><span>📈 ${esc(tr(T(`${k} på väg (1 eller 2 av 3 rätt)`, `${k} en camino (1 o 2 de 3 aciertos)`, `${k} on the way (1 or 2 of 3 right)`)))}</span></span>`;
    return `<span class="lvchips">${c(r.okM, `${r.okM ? '✓ ' : ''}${Math.min(r.m, r.need)}/${r.need}`, tr(T('behärskade', 'dominadas', 'mastered')))}${c(r.okD, `${r.okD ? '✓ ' : ''}${Math.min(r.d, r.days)}/${r.days}`, tr(T('dagar', 'días', 'days')))}${c(false, r.ready ? '🏁' : '🔒', tr(T('bossprov', 'prueba final', 'Boss test')))}</span>${way}`;
  }
  const lvGoal = (lv) => lv < 10 ? tr(T(`För att nå nivå ${lv + 1}`, `Para pasar al nivel ${lv + 1}`, `To reach level ${lv + 1}`)) : tr(T('För att klara nivå 10', 'Para superar el nivel 10', 'To complete level 10'));
  function lvGuide(p, lv) {
    if (KF.passed(p, lv)) return '';
    return `<button class="lvguide" id="h-guide"><span class="lvg-h"><b>${esc(lvGoal(lv))}</b><span>${esc(tr(T('Detaljer', 'Detalles', 'Details')))} ›</span></span>${lvChips(p, lv)}
      <span class="lvg-n">👉 ${esc(nextStep(p, lv).txt)}</span>${p.pts ? '' : `<span class="lvg-n">🧪 ${esc(tr(T('Övningsläge: svar utan poäng räknas inte för nivån.', 'Modo práctica: sin puntuar, no cuenta para el nivel.', 'Practice mode: answers without points do not count.')))}</span>`}</button>`;
  }
  KF.levelLine = () => { const p = P(), lv = KF.curLevel(p); return p.free || KF.passed(p, lv) ? '' : `<div class="lvline"><b>${esc(lvGoal(lv))}</b>${lvChips(p, lv)}<p class="small">👉 ${esc(nextStep(p, lv).txt)}</p></div>`; };
  // Adaptive tip: the weakest topic gets a visual activity.
  const TIPACT = { 1: ['theory', T('Teori i 2 minuter', 'Teoría en 2 minutos', 'Theory in 2 minutes')], 2: ['signs', T('Vägmärken', 'Señales', 'Signs')], 3: ['signs', T('Vägmärken', 'Señales', 'Signs')], 4: ['cross', T('Korsningar', 'Cruces', 'Junctions')], 5: ['lab', T('Bromslabbet', 'Laboratorio de frenado', 'Braking lab')], 6: ['err', T('Hitta felet', 'Detecta el error', 'Spot the error')], 7: ['park', T('Parkering', 'Aparcamiento', 'Parking')], 8: ['video', T('Filmer', 'Vídeos', 'Videos')], 9: ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')], 10: ['haz', T('Hitta faran', 'Encuentra el peligro', 'Find the danger')] };
  // Colourful illustrated icons for the home tiles (viewBox 0 0 60 60).
  const ILL = {
    road: '<path d="M4 52 Q16 30 30 34 Q44 38 56 22 V56 H4Z" fill="#7bd389"/><path d="M22 56 L28 14 H32 L38 56Z" fill="#4a4a5e"/><path d="M30 18 V24 M30 30 V37 M30 43 V52" stroke="#ffd166" stroke-width="2.4"/><path d="M34 6 V16" stroke="#2a2150" stroke-width="2"/><path d="M34 6 H46 L42 9 L46 12 H34Z" fill="#ff5d8f"/>',
    signs: '<path d="M30 5 L56 51 H4Z" fill="#fff" stroke="#e63946" stroke-width="6" stroke-linejoin="round"/><path d="M30 5 L56 51 H4Z" fill="#ffd166" transform="translate(7.5 10) scale(.75)"/><rect x="27.5" y="21" width="5" height="16" rx="2" fill="#1f1f29"/><circle cx="30" cy="43" r="3" fill="#1f1f29"/>',
    cross: '<rect x="4" y="4" width="52" height="52" rx="12" fill="#7bd389"/><rect x="22" y="4" width="16" height="52" fill="#4a4a5e"/><rect x="4" y="22" width="52" height="16" fill="#4a4a5e"/><path d="M30 6 V20 M30 40 V54 M6 30 H20 M40 30 H54" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/><rect x="31" y="41" width="6" height="11" rx="2" fill="#7650e8"/><rect x="41" y="23" width="11" height="6" rx="2" fill="#ff8a3d"/>',
    family: '<circle cx="18" cy="20" r="8" fill="#ffb4a2"/><circle cx="42" cy="20" r="8" fill="#e0a370"/><circle cx="30" cy="30" r="6" fill="#f6c28b"/><path d="M6 54 Q6 32 18 32 Q30 32 30 54Z" fill="#7650e8"/><path d="M30 54 Q30 32 42 32 Q54 32 54 54Z" fill="#2f76e8"/><path d="M20 54 Q20 40 30 40 Q40 40 40 54Z" fill="#ff5d8f"/>',
    lab: '<path d="M6 44 A24 24 0 0 1 54 44" fill="none" stroke="#e5e1fa" stroke-width="9" stroke-linecap="round"/><path d="M6 44 A24 24 0 0 1 22 22" fill="none" stroke="#7bd389" stroke-width="9" stroke-linecap="round"/><path d="M22 22 A24 24 0 0 1 42 23" fill="none" stroke="#ffd166" stroke-width="9"/><path d="M42 23 A24 24 0 0 1 54 44" fill="none" stroke="#e63946" stroke-width="9" stroke-linecap="round"/><path d="M30 44 L44 28" stroke="#2a2150" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="44" r="5" fill="#2a2150"/>',
    exam: '<rect x="10" y="8" width="40" height="48" rx="7" fill="#fff" stroke="#2a2150" stroke-width="3"/><rect x="21" y="4" width="18" height="9" rx="3" fill="#7650e8"/><path d="M17 26 l4 4 7 -8 M17 42 l4 4 7 -8" stroke="#1a8a4a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M32 27 H43 M32 43 H43" stroke="#c9c3e8" stroke-width="3.4" stroke-linecap="round"/>',
    play: '<rect x="4" y="16" width="52" height="30" rx="15" fill="#7650e8"/><path d="M17 25 V37 M11 31 H23" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="27" r="3.6" fill="#ffd166"/><circle cx="46" cy="34" r="3.6" fill="#ff5d8f"/>'
  };
  KF.ILL = ILL;
  const btile = (go, ic, name, sub, cls) => `<button class="btile ${cls}" data-go="${go}"><span class="bub"><svg viewBox="0 0 60 60" aria-hidden="true">${ILL[ic]}</svg></span><span class="bt">${esc(name)}</span><small>${esc(sub)}</small></button>`;
  const dk = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function streak(p) { const d = new Date(); if (!p.days.includes(dk(d))) d.setDate(d.getDate() - 1); let n = 0; while (p.days.includes(dk(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
  KF.streak = streak;
  // Exam readiness from real answers only: needs 100 different questions and all 5 official areas.
  // Per area: share of answered questions whose latest answer was right; overall = mean of the 5 areas.
  const KF_AREAS_N = { fm: T('Fordon och manövrering', 'Vehículo y maniobras', 'Vehicle and handling'), mi: T('Miljö', 'Medio ambiente', 'Environment'), ts: T('Trafiksäkerhet', 'Seguridad vial', 'Road safety'), tr: T('Trafikregler', 'Normas de tráfico', 'Traffic rules'), pf: T('Personliga förutsättningar', 'Factores personales', 'Personal factors') };
  KF.AREAS_N = KF_AREAS_N;
  KF.readiness = (p) => readiness(p);
  function readiness(p) {
    const by = { fm: [0, 0], mi: [0, 0], ts: [0, 0], tr: [0, 0], pf: [0, 0] }; let n = 0;
    Object.entries(p.ans).forEach(([id, a]) => { const q = KF.QBY[id]; if (!q) return; const ar = q.ar || 'tr'; if (!by[ar]) return; n++; by[ar][0]++; if (a[2] === 1) by[ar][1]++; });
    const miss = Object.keys(by).filter(k => by[k][0] < 5), full = p.exams.filter(e => e.full).slice(-1)[0];
    if (n < 100 || miss.length) return { ok: false, n, miss };
    const pcs = Object.keys(by).map(k => [k, by[k][1] / by[k][0]]), pc = Math.round(100 * pcs.reduce((s, x) => s + x[1], 0) / 5);
    return { ok: true, n, pc, weak: pcs.sort((x, y) => x[1] - y[1])[0][0], last: full ? `${full.s}/${full.n}` : '' };
  }
  const QIC = { book: '<path d="M3 5 Q7.5 3 12 6 Q16.5 3 21 5 V19 Q16.5 17 12 20 Q7.5 17 3 19 Z M12 6 V20"/>', car: '<path d="M4 16 V12 L6 7 Q6.6 6 8 6 H16 Q17.4 6 18 7 L20 12 V16 Z M4 12 H20"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4 V3 H15 V4 M8.5 13 l2.5 2.5 4.5 -5"/>', cup: '<path d="M7 4 H17 V9 Q17 14 12 14 Q7 14 7 9 Z M7 6 H4 Q4 10 7 10 M17 6 H20 Q20 10 17 10 M12 14 V18 M8 21 H16 M9 18 H15"/>' };
  const qtile = (go, ic, name, sub, cls) => `<button class="qtile ${cls}" data-go="${go}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${QIC[ic]}</svg><b>${esc(name)}</b><span>${esc(sub)}</span></button>`;
  V.home = () => {
    const p = P(), lv = KF.curLevel(p), L1 = LEVELS[lv - 1], pc = levelProgress(p, lv);
    let weak = null;
    for (let q = 1; q <= 10; q++) { const a = KF.accLv(p, q); if (a.n >= 4 && a.pc < 75 && (!weak || a.pc < weak.pc)) weak = { q, pc: a.pc }; }
    const doneToday = p.daily[KF.today()] != null, st = streak(p), wk = p.week[KF.weekKey()] || 0;
    const unlockedV = VEH.filter(v => KF.passed(p, v.lv) || v.lv === 1), car = (VEH[p.car.v] && unlockedV.includes(VEH[p.car.v])) ? VEH[p.car.v] : unlockedV[unlockedV.length - 1];
    const act = KF.active(), cup = act.map(i => ({ i, pts: S.profiles[i].week[KF.weekKey()] || 0 })).sort((a, b) => b.pts - a.pts), pos = cup.findIndex(c => c.i === S.cur) + 1;
    const rw = KF.rewardFor && KF.rewardFor(lv);
    const nextV = VEH.find(v => v.lv > 1 && !KF.passed(p, v.lv));
    // Level track 1–10 (done = check, current = white, rest = dim).
    const track = LEVELS.map((l, k) => { const n = k + 1, done = KF.passed(p, n), cur = n === lv;
      return `<span class="st ${done ? 'done' : cur ? 'cur' : ''}" aria-label="${esc(t('level'))} ${n}">${done ? '<svg viewBox="0 0 16 16"><path d="M3.5 8.5 l3 3 6 -7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : n}</span>`; }).join('<i></i>');
    const rd = readiness(p), AR = KF_AREAS_N;
    const pend = KF.rewardPending ? KF.rewardPending(p) : [];
    $('#main').innerHTML = `<div class="wrap home2">
      <div class="greet"><div><h1>${esc(t('hi'))}, ${esc(KF.pname(S.cur))}!</h1><p>${esc(tr(T('Redo för nästa steg?', '¿Listo para el siguiente paso?', 'Ready for the next step?')))}</p></div>
        <span class="streak">🔥 ${st} ${esc(st === 1 ? tr(T('dag', 'día', 'day')) : tr(T('dagar', 'días', 'days')))}</span></div>
      ${pend.length ? `<button class="card nextrow" id="h-pick" style="border:2px solid var(--acc)"><span class="nv" style="font-size:26px">🎁</span><span><b>${esc(tr(T('Välj ditt pris', 'Elige tu premio', 'Choose your prize')))}</b><span class="small">${esc(t('level'))} ${pend[0]} · ${esc(tr(T('Föräldrarna har gett dig flera alternativ', 'Tus padres te dan varias opciones', 'Your parents gave you several options')))}</span></span><span class="chev">›</span></button>` : ''}
      <section class="hero lvhero">
        <div class="hero-head"><div><div class="eyebrow">${esc(t('level'))} ${lv} · ${esc(L1.n)}</div><h2>${esc(tr(T('Din körkortsresa', 'Tu ruta al carné', 'Your road to the licence')))}</h2>
          <p>${esc(tr(T('Nästa mål', 'Siguiente objetivo', 'Next goal')))}: <b>${esc(tr(L1.m))}</b></p></div>${ring(pc)}</div>
        <div class="track">${track}</div>
        ${lvGuide(p, lv)}
        <button class="acc go" id="h-go">${esc(nextStep(p, lv).btn)} →</button>
        <div class="hero-foot"><button class="ghostw" id="h-daily">${doneToday ? '💪 ' + esc(tr(T('Fortsätt träna', 'Seguir entrenando', 'Keep training'))) : '⚡ ' + esc(tr(T('Dagens utmaning', 'Reto de hoy', "Today's challenge"))) + ' · +20 XP'}</button><span><span>⭐ ${p.xp} XP</span>${act.length > 1 ? `<span>🏆 #${pos}</span>` : ''}</span></div>
      </section>
      <button class="card ready" data-go="exam"><span class="eyebrow">${esc(tr(T('Din övning per område', 'Tu práctica por áreas', 'Your practice by area')))}</span>
        ${rd.ok ? `<span class="rrow"><b class="big">${rd.pc} %</b><span>${esc(tr(T('Provet: 52 av 65 (80 %)', 'Examen: 52 de 65 (80 %)', 'Test: 52 of 65 (80 %)')))}</span></span>
          <span class="bar"><i style="width:${rd.pc}%;background:${rd.pc >= 80 ? 'var(--ok)' : 'var(--pri)'}"></i></span>
          <span class="small">${esc(rd.pc >= 80 ? tr(T('Bra! Testa ett helt provtest.', '¡Bien! Prueba un simulacro completo.', 'Great! Try a full mock test.')) : tr(T('Öva mer på', 'Practica más', 'Practise more')) + ': ' + tr(AR[rd.weak]))}${' · ' + esc(tr(T('Ett övningsmått, ingen prognos för provet.', 'Es una medida de práctica, no predice el resultado del examen.', 'A practice measure, not a prediction of the test result.')))}${rd.last ? ' · ' + esc(tr(T('Senaste provtest', 'Último simulacro', 'Last mock'))) + `: ${rd.last}` : ''}</span>`
        : `<span class="rrow"><b>${esc(tr(T('Inte nog med data än', 'Aún no hay datos suficientes', 'Not enough data yet')))}</b></span>
          <span class="bar"><i style="width:${Math.round(100 * Math.min(rd.n, 100) / 100)}%"></i></span>
          <span class="small">${esc(tr(T(`Svara på minst 100 olika frågor från alla 5 områden (${rd.n}/100`, `Responde al menos 100 preguntas distintas de las 5 áreas (${rd.n}/100`, `Answer at least 100 different questions from all 5 areas (${rd.n}/100`)) + (rd.miss.length ? `; ${tr(T('saknas', 'faltan', 'missing'))}: ${rd.miss.map(a => tr(AR[a])).join(', ')}` : '') + ').')}</span>`}</button>
      ${weak && TIPACT[weak.q] ? `<button class="tip" data-go="${TIPACT[weak.q][0]}" style="width:100%;text-align:start"><svg viewBox="0 0 60 60">${ICONS.bulb}</svg><span><b>${esc(tr(T('Tips för dig', 'Para ti', 'For you')))}:</b> ${esc(tr(T('öva', 'practica', 'practise')))} “${esc(KF_I18N[L()].lvlNames[weak.q - 1])}” ${esc(tr(T('med', 'con', 'with')))} ${esc(tr(TIPACT[weak.q][1]))} (${weak.pc} %)</span></button>` : ''}
      <div class="qtiles">
        ${qtile('learn', 'book', tr(T('Lär dig', 'Aprender', 'Learn')), tr(T('Teori och skyltar', 'Teoría y señales', 'Theory and signs')), 'q1')}
        ${qtile('lab', 'car', tr(T('Körlabbet', 'Laboratorio', 'Driving lab')), tr(T('Interaktiva övningar', 'Ejercicios interactivos', 'Interactive exercises')), 'q2')}
        ${qtile('exam', 'clip', tr(T('Teoriprov', 'Simulacro', 'Mock test')), tr(T('Testa dig själv', 'Ponte a prueba', 'Test yourself')), 'q3')}
        ${qtile('family', 'cup', 'Family Battle', tr(T('Spela tillsammans', 'Jugad juntos', 'Play together')), 'q4')}
      </div>
      <button class="card nextrow" data-go="me"><span class="nv">${vehicle((nextV || { kind: 'trophy' }).kind, p.car.paint, p.car.rims)}</span>
        <span><b>${esc(tr(T('Nästa belöning', 'Próxima recompensa', 'Next reward')))}${nextV ? ': ' + esc(tr(VNAME[nextV.kind])) : ''}</b><span class="small">${nextV ? esc(tr(T(`Klara nivå ${nextV.lv}`, `Supera el nivel ${nextV.lv}`, `Pass level ${nextV.lv}`))) : esc(tr(T('Du har vunnit alla fordon!', '¡Has ganado todos los vehículos!', 'You have won every vehicle!')))}${rw ? ` · 🎁 ${esc(rw)}` : ''}</span></span><span class="chev">›</span></button>
      <button class="card nextrow" data-go="road"><span class="nv rd"><svg viewBox="0 0 24 24"><path d="M9 3 L6 21 M15 3 L18 21 M12 5 V8 M12 11 V14 M12 17 V20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span><b>Road to Körkort</b><span class="small">${esc(tr(T('Alla nivåer och bossprov', 'Todos los niveles y pruebas finales', 'All levels and Boss tests')))}</span></span><span class="chev">›</span></button>
      ${act.length > 1 ? `<button class="card podium" data-go="family"><span class="trail-h"><b>Sunday Cup</b><span>${esc(tr(T('Veckans poäng', 'Puntos de la semana', 'Points this week')))}</span></span>
        ${cup.slice(0, 3).map((c, k) => `<span class="prow">${['🥇', '🥈', '🥉'][k]} ${KF.avatar(c.i, 30)}<span class="pn">${esc(KF.pname(c.i))}</span><span class="bar"><i style="width:${Math.round(100 * c.pts / Math.max(1, cup[0].pts))}%;background:${S.profiles[c.i].color}"></i></span><b>${c.pts}</b></span>`).join('')}</button>` : ''}
      </div>`;
    $('#h-go').onclick = () => nextStep(p, lv).run();
    if ($('#h-guide')) $('#h-guide').onclick = () => levelSheet(lv);
    if ($('#h-pick')) $('#h-pick').onclick = () => KF.pickReward(pend[0]);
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
    const bossTxt = lv === 9 ? tr(T('Boss: klara ett helt provtest (52 av 65).', 'Boss: aprueba un simulacro completo (52 de 65).', 'Boss: pass a full mock test (52 of 65).')) : lv === 10 ? tr(T('Boss: 20 blandade frågor, minst 90 %.', 'Boss: 20 preguntas variadas, al menos 90 %.', 'Boss: 20 mixed questions, at least 90 %.')) : tr(T('Boss: minst 85 % rätt. Försök hur många gånger du vill.', 'Boss: al menos 85 %. Puedes intentarlo las veces que quieras.', 'Boss: at least 85 %. Try as often as you like.'));
    const rq = KF.req(p, lv), done = KF.passed(p, lv), bar = (v, n) => `<span class="bar"><i style="width:${Math.round(100 * Math.min(1, v / n))}%;background:${v >= n ? 'var(--ok)' : 'var(--pri)'}"></i></span>`;
    const reqHtml = done ? `<p class="small center">✅ ${esc(tr(T('Nivån är klar.', 'Nivel superado.', 'Level complete.')))}</p>` : `<div class="lvreq">
        <div><b>${rq.okM ? '✅' : '①'} ${esc(tr(T('Behärskade frågor', 'Preguntas dominadas', 'Mastered questions')))}</b><span>${rq.m} / ${rq.need}</span>
          <span class="lvsteps" aria-hidden="true">${[3, 2, 1, 0].map(k => rq.steps[k] ? `<i class="s${k}" style="flex:${rq.steps[k]}"></i>` : '').join('')}</span>
          <ul class="lvleg">${[[3, T('behärskade (3 av 3 rätt)', 'dominadas (3 de 3 aciertos)', 'mastered (3 of 3 right)')], [2, T('med 2 av 3 rätt', 'con 2 de 3 aciertos', 'with 2 of 3 right')], [1, T('med 1 av 3 rätt', 'con 1 de 3 aciertos', 'with 1 of 3 right')], [0, T('utan rätt svar som räknats', 'sin aciertos que cuenten', 'with no right answers counted')]].map(([k, x]) => `<li><i class="s${k}"></i><b>${rq.steps[k]}</b> ${esc(tr(x))}</li>`).join('')}</ul>
          <small>${esc(tr(T(`Svara rätt på samma fråga 3 gånger: en dag, nästa dag och 3 dagar senare. Fler svar samma dag räknas inte. Du behöver ${rq.need} av ${lv <= 7 ? 'nivåns' : 'alla'} ${rq.pool} frågor.`, `Acierta la misma pregunta 3 veces: un día, al día siguiente y 3 días después. Repetirla el mismo día no suma. Necesitas ${rq.need} de las ${rq.pool} preguntas ${lv <= 7 ? 'del nivel' : 'de la app'}.`, `Get the same question right 3 times: one day, the next day and 3 days later. Repeating it the same day does not add up. You need ${rq.need} of the ${rq.pool} questions in the ${lv <= 7 ? 'level' : 'app'}.`)))}</small></div>
        <div><b>${rq.okD ? '✅' : '②'} ${esc(tr(T('Dagar med svar som räknas', 'Días con respuestas que puntúan', 'Days with answers that count')))}</b><span>${rq.d} / ${rq.days}</span>${bar(rq.d, rq.days)}</div>
        <div><b>${(p.best[lv] || 0) >= (rq.boss || 101) ? '✅' : '③'} ${esc(tr(T('Bossprov', 'Prueba final (Boss)', 'Boss test')))}</b><small>${esc(bossTxt)}${rq.ready ? '' : ' ' + esc(tr(T('Öppnas när ① och ② är klara.', 'Se abre cuando tengas ① y ②.', 'Opens when ① and ② are done.')))}</small></div></div>`;
    const ns = ok && !done ? nextStep(p, lv) : null;
    const nowHtml = ns ? `<div class="lvnow"><b>${esc(lvGoal(lv))}</b><p>👉 ${esc(ns.txt)}</p>${p.pts ? '' : `<p>🧪 ${esc(tr(T('Du är i övningsläge. Dina vanliga svar sparas inte för nivån förrän du börjar räkna poäng.', 'Estás en modo práctica. Tus respuestas normales no cuentan para el nivel hasta que empieces a puntuar.', 'You are in practice mode. Your normal answers do not count for the level until you start scoring.')))}</p><div class="ptsrow">${KF.ptsPill()}</div>`}
      ${rq.ready ? '' : `<button class="pri" id="lv-pr" style="width:100%;margin-top:12px">${esc(tr(T('Svara på 10 frågor', 'Responder 10 preguntas', 'Answer 10 questions')))} →</button>
      <p class="small">${esc(p.pts && ns.wait ? tr(T('🏆 De ger poäng (XP), men nivån går inte framåt just nu.', '🏆 Suman puntos (XP), pero ahora mismo no hacen avanzar el nivel.', '🏆 They earn points (XP), but the level does not move right now.')) : p.pts ? tr(T('🏆 Räknas för nivån. Du kan göra hur många omgångar du vill.', '🏆 Puntúan para el nivel. Puedes hacer todas las rondas que quieras.', '🏆 They count for the level. Do as many rounds as you like.')) : tr(T('Innan du börjar väljer du om de ska räknas.', 'Antes de empezar eliges si puntúan o no.', 'Before you start you choose whether they count.')))}</p>`}</div>` : '';
    KF.modal(`<p class="eyebrow">${esc(t('level'))} ${lv} / 10</p><h2>${esc(L1.n)}</h2><p>${esc(tr(L1.m))}</p>
      <div class="garage" style="max-width:220px;margin:0 auto 10px">${vehicle(L1.veh, p.car.paint, p.car.rims)}</div>
      <p class="small center">${esc(tr(T('Pris', 'Premio', 'Prize')))}: ${esc(tr(VNAME[L1.veh]))}${rw ? ' · ' + esc(rw) : ''}</p>
      ${ok ? `${nowHtml}${reqHtml}${best ? `<p class="small">${esc(tr(T('Bästa bossresultat', 'Mejor resultado en la prueba final', 'Best Boss score')))}: ${best} %</p>` : ''}
        <p style="font-weight:800">${esc(tr(T('Lär dig visuellt:', 'Aprende viendo:', 'Learn visually:')))}</p><div class="row" style="margin-bottom:14px">${links}</div>
        <div class="row"><button class="${done || rq.ready ? 'pri grow' : 'ghost'}" id="lv-go" ${rq.ready || done ? '' : 'disabled'}>${rq.ready || done ? '' : '🔒 '}${esc(tr(T('Bossprov', 'Prueba final (Boss)', 'Boss test')))}</button><button class="ghost" id="lv-x">${esc(t('close'))}</button></div>`
        : `<p>${esc(t('locked'))}</p><button class="ghost" id="lv-x">${esc(t('close'))}</button>`}`, (m, close) => {
      m.querySelector('#lv-x').onclick = close;
      if (m.querySelector('#pts-tg')) KF.ptsBind(() => { close(); KF.soft(); levelSheet(lv); });
      m.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => { close(); KF.go(b.dataset.go2); });
      m.querySelectorAll('[data-vid]').forEach(b => b.onclick = () => { close(); KF.vidId = b.dataset.vid; KF.go('video'); });
      const g = m.querySelector('#lv-go'); if (g) g.onclick = () => { close(); boss(lv); };
      const pr = m.querySelector('#lv-pr'); if (pr) pr.onclick = () => { close(); practiseLevel(lv); };
    });
  }
  // Practice for mastery: only questions where a right answer moves the level forward now, reviews first, then new ones.
  // Once enough are mastered (or nothing is due) it falls back to the smart set, which still counts the practice day.
  function practiseLevel(lv) {
    const pick = () => { const p = P(), r = KF.req(p, lv), pool = r.okM ? [] : KF.levelPool(lv).filter(id => KF.openIds(p).includes(id) && !KF.mastered(p, id) && KF.advances(p.ans[id]));
      const ids = [...KF.shuffle(pool.filter(id => p.ans[id])), ...KF.shuffle(pool.filter(id => !p.ans[id]))].slice(0, 10);
      return ids.length ? ids : KF.smartIds(p, 10); };
    const run = (o) => KF.startQuiz(Object.assign({ title: t('level') + ' ' + lv + ' · ' + LEVELS[lv - 1].n, more: 1, items: pick().map(KF.item), remake: () => pick().map(KF.item), back: 'home' }, o));
    // Scoring is on: start. In practice mode ask first, because a round without points would not move the level.
    if (P().pts) return run({});
    KF.graded(() => run({ graded: true }), () => run({ practice: true }), tr(T('För att gå upp i nivå måste rundan räknas. Då ger dina svar poäng och räknas för nivån och familjens statistik.', 'Para subir de nivel, la ronda tiene que puntuar. Tus respuestas suman puntos y cuentan para el nivel y las estadísticas de la familia.', 'To move up a level the round has to count. Your answers then earn points and count for the level and the family stats.')));
  }
  KF.practiseLevel = practiseLevel;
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
      if (lv > 1) { // review: 3 questions from earlier levels, weakest first
        const own = new Set(KF.levelIds(lv)), rev = KF.openUpTo(lv - 1).filter(id => !own.has(id) && !KF.QBY[id].isSign).sort((a, b) => { const x = p.ans[a] || [0, 0], y = p.ans[b] || [0, 0]; return (y[1] - y[0]) - (x[1] - x[0]) || Math.random() - .5; });
        its.push(...KF.shuffle(rev.slice(0, 8)).slice(0, 3).map(KF.item));
      }
      if (lv === 2) its.push(...KF.shuffle(KF.SIGNQ).slice(0, 4).map(q => KF.item(q.id)));
      if (lv === 3) its.push(KF.jxItem(), KF.jxItem(), KF.jxItem());
      return KF.shuffle(its);
    };
    KF.graded(() => KF.startQuiz({ title: 'Boss · ' + L1.n, items: make(), remake: make, back: 'road', graded: true, onSave: (pct) => {
      const prev = p.best[lv] || 0, need = KF.req(p, lv).boss;
      if (pct > prev) { p.best[lv] = pct; KF.addXp(25 * Math.max(0, KF.starsOf(pct) - KF.starsOf(prev))); }
      if (pct < need && !KF.passed(p, lv)) p.failed[lv] = 1;
      if (pct >= need && KF.req(p, lv).ready && KF.winLevel(p, lv)) setTimeout(() => KF.sfx && KF.sfx('win'), 900);
      return KF.passed(p, lv) && pct >= need ? `<p>${esc(tr(T('Nivån är klar!', '¡Nivel superado!', 'Level complete!')))} ${esc(tr(VNAME[L1.veh]))}</p>${KF.cardBtn ? KF.cardBtn({ emoji: '🏁', eyebrow: `${t('level')} ${lv} / 10`, big: `${pct} %`, title: L1.n, sub: tr(VNAME[L1.veh]) + ' · ' + KF.pname(S.cur) }) : ''}` : `<p>${esc(tr(T(`Du behöver ${need} %. Inget går förlorat – försök igen när du vill.`, `Necesitas ${need} %. No pierdes nada: inténtalo otra vez cuando quieras.`, `You need ${need} %. Nothing is lost – try again whenever you like.`)))}</p>`;
    } }), () => KF.startQuiz({ title: tr(T('Öva', 'Practicar', 'Practise')) + ' · Boss · ' + L1.n, items: make(), remake: make, back: 'road', practice: true }));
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
    const nextV = VEH.find(v => !unlockedV.includes(v));
    const howTo = (lv) => lv === 9 ? T('klara ett helt provtest (52 av 65).', 'aprueba un simulacro completo (52 de 65).', 'pass a full mock test (52 of 65).')
      : T(`klara bossprovet med minst ${lv === 10 ? 90 : 80} %.`, `aprueba su prueba final (Boss) con al menos un ${lv === 10 ? 90 : 80} %.`, `pass its Boss test with at least ${lv === 10 ? 90 : 80} %.`);
    $('#main').innerHTML = `<div class="wrap">
      <h1>${esc(tr(T('Mitt garage', 'Mi garaje', 'My garage')))}</h1>
      <p>${esc(tr(T('Varje nivå du klarar ger dig ett nytt pris här. Tryck på ett pris du vunnit för att visa det.', 'Cada nivel que superas te regala un premio nuevo aquí. Toca un premio ganado para mostrarlo.', 'Every level you pass gives you a new prize here. Tap a prize you have won to show it.')))}</p>
      <div class="garage" style="background:${KF.passed(p, 9) ? 'linear-gradient(var(--t1),var(--t2))' : 'var(--t1)'}">${vehicle(active.kind, p.car.paint, p.car.rims, ['mini', 'paint', 'sport', 'suv', 'ev', 'premium'].includes(active.kind) ? p.car.plate : '')}</div>
      <div class="cars" style="margin-top:12px">${VEH.map((v, i) => { const ok = unlockedV.includes(v); return `<button data-v="${i}" aria-pressed="${p.car.v === i}" ${ok ? '' : 'disabled'}>${vehicle(v.kind, ok ? p.car.paint : '#c9c9d6', p.car.rims)}<span>${ok ? '' : '🔒 '}${esc(tr(VNAME[v.kind]))}</span><span class="small">${p.car.v === i ? esc(tr(T('Visas nu', 'Mostrando', 'Showing'))) : ok ? esc(tr(T('Vunnen', 'Ganado', 'Won'))) : `${esc(t('level'))} ${v.lv}`}</span></button>`; }).join('')}</div>
      ${nextV ? `<div class="card nextprize"><div>${vehicle(nextV.kind, '#c9c9d6', 0)}</div><div><b>${esc(tr(T('Nästa pris', 'Próximo premio', 'Next prize')))}: ${esc(tr(VNAME[nextV.kind]))}</b>
        <p class="small" style="margin:4px 0 8px">${esc(tr(T(`Klara nivå ${nextV.lv} (${LEVELS[nextV.lv - 1].n}): `, `Supera el nivel ${nextV.lv} (${LEVELS[nextV.lv - 1].n}): `, `Pass level ${nextV.lv} (${LEVELS[nextV.lv - 1].n}): `)) + tr(howTo(nextV.lv)))}</p>
        <button class="pri" data-go="road">${esc(tr(T('Gå till nivåerna', 'Ir a los niveles', 'Go to the levels')))}</button></div></div>`
      : `<div class="card"><b>🏆 ${esc(tr(T('Du har vunnit alla priser!', '¡Has ganado todos los premios!', 'You have won every prize!')))}</b></div>`}
      <div class="card"><h3>${esc(tr(T('Lack', 'Pintura', 'Paint')))}</h3><p class="small">${esc(paintOk ? tr(T('Välj färg på dina fordon.', 'Elige el color de tus vehículos.', 'Choose the colour of your vehicles.')) : tr(T('3 färger är gratis. Resten låses upp när du vinner Lackverkstaden på nivå 4.', '3 colores son gratis. El resto se desbloquea al ganar el Taller de pintura en el nivel 4.', '3 colours are free. The rest unlock when you win the Paint shop at level 4.')))}</p>
        <div class="swatches">${PAINTS.map((c, i) => `<button data-paint="${c}" style="background:${c};border:2px solid var(--line)" aria-label="${c}" aria-pressed="${p.car.paint === c}" ${paintOk || i < 3 ? '' : 'disabled'}></button>`).join('')}</div>
        <h3 style="margin-top:14px">${esc(tr(T('Fälgar', 'Llantas', 'Rims')))}</h3><p class="small">${esc(tr(T(`Låses upp med XP (poäng för varje svar). Du har ${p.xp} XP.`, `Se desbloquean con XP (puntos que ganas al responder). Tienes ${p.xp} XP.`, `Unlocked with XP (points you earn by answering). You have ${p.xp} XP.`)))}</p><div class="row">${['Silver', 'Gold', 'Black'].map((n, i) => `<button class="${p.car.rims === i ? 'pri' : 'ghost'}" data-rim="${i}" ${rimsOk[i] ? '' : 'disabled'}>${n}${rimsOk[i] ? '' : ` · ${[0, 300, 800][i]} XP`}</button>`).join('')}</div>
        <label style="display:block;font-weight:800;margin-top:14px" for="plate">${esc(tr(T('Påhittad registreringsskylt', 'Matrícula ficticia', 'Made-up number plate')))}</label><input id="plate" class="field" maxlength="7" style="max-width:200px;text-transform:uppercase"></div>
      <h2 style="margin-top:22px">${esc(tr(T('Prestationer', 'Logros', 'Achievements')))}</h2>
      <p class="small">${esc(tr(T(`${BADGES.filter(b => p.badges[b.id]).length} av ${BADGES.length} vunna. Det du vunnit förlorar du aldrig.`, `${BADGES.filter(b => p.badges[b.id]).length} de ${BADGES.length} conseguidos. Lo que ganas no se pierde nunca.`, `${BADGES.filter(b => p.badges[b.id]).length} of ${BADGES.length} earned. What you earn is never lost.`)))}</p>
      <div class="badges">${BADGES.map(b => { const on = !!p.badges[b.id], pr = !on && b.pr ? b.pr(p) : null, cur = pr ? Math.min(pr[0], pr[1]) : 0;
        return `<div class="badge ${on ? 'on' : ''}">${badgeSvg(b, on)}<b>${esc(tr(b.n))}</b><span>${esc(tr(b.d))}</span>${pr && pr[1] > 1 ? `<div class="bar mini" aria-label="${cur}/${pr[1]}"><i style="width:${Math.round(100 * cur / pr[1])}%"></i></div><span class="small">${cur} / ${pr[1]}</span>` : ''}</div>`; }).join('')}</div>
      ${p.real ? '' : `<button class="ghost" id="me-real" style="margin-top:10px">${esc(tr(T('Jag klarade det riktiga teoriprovet!', '¡Aprobé el examen teórico real!', 'I passed the real theory test!')))}</button>`}
      <h2 style="margin-top:22px">${esc(tr(T('Färgtema', 'Paleta de colores', 'Colour theme')))}</h2>
      <div class="pals">${Object.entries(KF.PALS).map(([k, v]) => `<button class="pal" data-pal="${k}" aria-pressed="${p.pal === k}"><span>${v.c.map(c => `<i style="background:${c};border:1px solid rgba(0,0,0,.08)"></i>`).join('')}</span>${esc(v.n)}</button>`).join('')}</div>
      <div class="card" style="margin-top:18px"><h3>${esc(t('progress'))}</h3>${KF_I18N[L()].lvlNames.map((n, k) => { const a = KF.accLv(p, k + 1); return `<div class="brow"><span>${esc(n)}</span><div class="bar"><i style="width:${a.pc || 0}%"></i></div><b>${a.pc == null ? '–' : a.pc + ' %'}</b></div>`; }).join('')}</div>
      <div class="card"><label class="row" style="font-weight:800;flex-wrap:nowrap"><input type="checkbox" id="me-free" style="width:auto;flex:none" ${KF.free(p) ? 'checked' : ''}> 🗝️ ${esc(tr(T('Fritt läge: öva på alla frågor och provet nu', 'Modo libre: practica todas las preguntas y el examen ya', 'Free mode: practise all questions and the exam now')))}</label>
        <p class="small" style="margin:6px 0 0">${esc(tr(T('För dig som har provet snart. Det räknas inte för nivåer eller priser – dem tjänar du fortfarande på vanligt sätt.', 'Para quien tiene el examen pronto. No cuenta para subir de nivel ni para premios: esos se siguen ganando de la forma normal.', 'For when your test is soon. It does not count towards levels or prizes – you still earn those the normal way.')))}</p></div>
      <div class="card"><label class="row" style="font-weight:800;flex-wrap:nowrap"><input type="checkbox" id="me-sfx" style="width:auto;flex:none" ${KF.sfxOn() ? 'checked' : ''}> 🔊 ${esc(tr(T('Ljudeffekter (följer iPhonens ljudlösa läge)', 'Efectos de sonido (respetan el modo silencio del iPhone)', 'Sound effects (follow the iPhone silent switch)')))}</label></div>
      ${KF.famCard()}
      ${KF.betaCard()}
      <div class="card"><h3>${esc(t('backup'))}</h3><p>${esc(t('backupIntro'))}</p><div class="row"><button id="b-copy">${esc(t('copy'))}</button><button class="ghost" id="b-rest">${esc(t('restore'))}</button></div></div>
      <div class="row" style="margin-top:14px"><button class="ghost" data-go="profiles">${esc(tr(T('Byt profil', 'Cambiar de perfil', 'Switch profile')))}</button><button class="ghost" id="me-edit">${esc(t('edit'))}</button><button class="ghost" data-go="sources">${esc(t('sources'))}</button></div>
      <div class="card" style="margin-top:18px"><h3>${esc(tr(T('Börja om från noll', 'Empezar de cero', 'Start from zero')))}</h3><p class="small">${esc(tr(T('Raderar bara den här profilens framsteg. De andra profilerna påverkas inte.', 'Borra solo el progreso de este perfil. Los demás perfiles no se tocan.', 'Clears only this profile\'s progress. The other profiles are not touched.')))}</p><button class="ghost" id="me-reset" style="color:var(--bad)">${esc(tr(T('Börja om från noll', 'Empezar de cero', 'Start from zero')))}</button></div></div>`;
    KF.bindFam(() => V.me()); KF.bindBeta(); $('#me-free').onchange = (e) => { const q = P(); q.free = e.target.checked; q.mt = Date.now(); KF.touch(); KF.toast(tr(e.target.checked ? T('Fritt läge på', 'Modo libre activado', 'Free mode on') : T('Fritt läge av', 'Modo libre desactivado', 'Free mode off'))); }; $('#me-sfx').onchange = (e) => { KF.setSfx(e.target.checked); if (e.target.checked) KF.sfx('ok'); };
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
    document.querySelectorAll('button[data-pal]').forEach(b => b.onclick = () => { p.pal = b.dataset.pal; p.mt = Date.now(); KF.touch(); KF.chrome(); V.me(); });
    $('#me-edit').onclick = () => editProfile(S.cur);
    const real = $('#me-real'); if (real) real.onclick = () => KF.modal(`<h2>Körkort Hero</h2><p>${esc(tr(T('Grattis! Bekräfta att du klarat det riktiga kunskapsprovet hos Trafikverket.', '¡Enhorabuena! Confirma que has aprobado el examen teórico real en Trafikverket.', 'Congratulations! Confirm that you passed the real knowledge test at Trafikverket.')))}</p><div class="row"><button class="pri grow" id="r-y">${esc(t('yes'))}</button><button class="ghost" id="r-n">${esc(t('cancel'))}</button></div>`, (m, close) => { m.querySelector('#r-n').onclick = close; m.querySelector('#r-y').onclick = () => { p.real = 1; KF.touch(); KF.badges(); close(); V.me(); }; });
    $('#b-copy').onclick = () => {
      const code = btoa(unescape(encodeURIComponent(JSON.stringify({ cur: S.cur, lang: S.lang, profiles: S.profiles })))); // no family data (PIN) in backup codes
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
    $('#main').innerHTML = `<div class="wrap"><h1>${esc(t('sources'))}</h1><p><b>${esc(tr(BT.unoff))}</b></p><p>${esc(t('sourcesIntro'))}</p>
      <ul class="src">${Object.values(KF_SOURCES).map(s => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a></li>`).join('')}</ul>
      <p>${KF.privLink()}</p><button class="ghost" data-go="me">${esc(t('close'))}</button></div>`;
  };
})();
