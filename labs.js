// Körkort Family – more driving-lab experiments (Labs 5–9), added under the four in learn.js by KF.labMore().
// Plain physics with stated assumptions: reaction time 1 s and the same braking values as Lab 1 (dry 7.8, wet 5, ice 1.5 m/s²).
// Every lab has a small challenge that turns green when solved. Nothing here scores points.
(() => {
  const { $, esc, T, tr } = KF;
  const A = { dry: 7.8, wet: 5, ice: 1.5 };
  const SN = { dry: T('Torrt', 'Seco', 'Dry'), wet: T('Vått', 'Mojado', 'Wet'), ice: T('Is', 'Hielo', 'Ice') };
  const st = { d: { v: 50, s: 2 }, o: { v: 50, d: 30, f: 'dry' }, c: { v: 60, r: 100, f: 'dry' }, p: { v: 90, w: 70 }, h: { v: 100, l: 90, km: 20 } };
  const solved = {};
  const num = (x, n = 0) => x.toLocaleString(KF.VOICE[KF.L()], { maximumFractionDigits: n, minimumFractionDigits: n });
  const bare = (x, y, a, col) => KF_G.car(x, y, a, col, '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>'); // car without the letter badge
  const carAt = (x, y, col, lab = '') => lab ? KF_G.car(x, y, 0, col, lab, {}) : bare(x, y, 0, col);

  const range = (id, label, min, max, step, val, unit) => `<div class="row"><span class="grow small">${esc(tr(label))}</span><b class="lbv" id="${id}-v">${val} ${unit}</b></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${esc(tr(label))}">`;
  const surf = (k, cur) => `<div class="seg" style="margin:10px 0" data-seg="${k}">${Object.keys(A).map(f => `<button data-f="${f}" aria-pressed="${f === cur}">${esc(tr(SN[f]))}</button>`).join('')}</div>`;
  const card = (id, n, col, ic, name, title, body, goal, note) => `<div class="card lab" id="lab-${id}" style="--lc:${col}"><div class="labhd"><span class="labic" aria-hidden="true">${ic}</span><div><small>${esc(tr(T('Labb', 'Lab', 'Lab')))} ${n} · ${esc(tr(name))}</small><h2>${esc(tr(title))}</h2></div></div>
      ${body}<svg id="${id}-svg" viewBox="0 0 400 120" style="width:100%;display:block;border-radius:18px;overflow:hidden;margin-top:8px"></svg>
      <p id="${id}-t" class="labres" aria-live="polite"></p><p class="labgoal${solved[id] ? ' ok' : ''}" id="${id}-g">🎯 ${esc(tr(goal))}</p><p class="small" style="margin-bottom:0">${esc(tr(note))}</p></div>`;
  const win = (id, ok) => { if (!ok || solved[id]) return; solved[id] = 1; const g = $(`#${id}-g`); g.classList.add('ok'); };
  const road = (col = '#4f5663') => { let s = `<rect width="400" height="120" fill="#6fbf73"/><rect y="24" width="400" height="72" fill="${col}"/>`; for (let x = 0; x < 400; x += 36) s += `<rect x="${x}" y="59" width="20" height="3" fill="#fff" opacity=".8"/>`; return s; };
  const roadCol = (f) => f === 'ice' ? '#8fa9bd' : f === 'wet' ? '#3f4a5a' : '#4f5663';

  // Impact speed (m/s) when an obstacle appears d metres ahead; 0 = stops in time.
  const impact = (v, d, a) => { const left = d - v; return left <= 0 ? v : Math.sqrt(Math.max(0, v * v - 2 * a * left)); };
  // Overtaking at constant speed: 2 s gap before (own speed) and after (B's speed) plus both car lengths (2 × 4.5 m).
  const passing = (v, w) => { const rel = v - w; if (rel <= 0) return null; const gap = 2 * v + 2 * w + 9, t = gap / rel; return { t, own: v * t }; };
  KF.labCalc = { impact, passing };

  const draw = {
    d() {
      const v = st.d.v / 3.6, m = v * st.d.s, sx = Math.min(330, m * 330 / 170);
      $('#d-svg').innerHTML = road() + `<rect x="40" y="66" width="${sx.toFixed(1)}" height="26" fill="#111" opacity=".55"/><text x="${(40 + Math.max(34, sx / 2)).toFixed(0)}" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${num(m)} m</text>` + carAt(28, 78, '#e63946');
      const cars = m / 4.5;
      $('#d-t').textContent = tr(T(`Du kör ${num(m)} meter utan att se vägen. Det är som ${num(cars)} bilar på rad.`, `Recorres ${num(m)} metros sin ver la vía. Es como ${num(cars)} coches en fila.`, `You drive ${num(m)} metres without seeing the road. That is like ${num(cars)} cars in a row.`));
      win('d', st.d.v === 120 && st.d.s === 3);
    },
    o() {
      const o = st.o, v = o.v / 3.6, a = A[o.f], stop = v + v * v / (2 * a), hit = impact(v, o.d, a) * 3.6, S = 300 / 70, x = 50 + o.d * S;
      let g = road(roadCol(o.f)); const end = Math.min(o.d, stop), r = Math.min(v, o.d);
      g += `<rect x="50" y="98" width="${(r * S).toFixed(1)}" height="8" fill="#a993ff"/><rect x="${(50 + r * S).toFixed(1)}" y="98" width="${Math.max(0, (end - r) * S).toFixed(1)}" height="8" fill="#ffbb80"/>`;
      // the child runs in from the pavement; the line on top is the distance from the car's front when the child appears
      const cx = x + 13;
      g += `<path d="M50 14 H${x.toFixed(1)} M50 8 v12 M${x.toFixed(1)} 8 v12" stroke="#1b1f3b" stroke-width="2.500"/><path d="M${x.toFixed(1)} 20 V96" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><rect x="${((50 + x) / 2 - 21).toFixed(1)}" y="3" width="42" height="22" rx="7" fill="#fff" stroke="#1b1f3b" stroke-width="1.500"/><text x="${((50 + x) / 2).toFixed(1)}" y="19" text-anchor="middle" font-size="14" font-weight="800" fill="#1b1f3b">${o.d} m</text>`;
      g += `<path d="M${(cx + 16).toFixed(1)} 26 V58 m-5 -8 l5 8 l5 -8" stroke="#ffcd00" stroke-width="3" fill="none"/><g transform="translate(${cx.toFixed(1)} 76)"><path d="M-2 5 L-6 14 M2 5 L6 13" stroke="#2b3a67" stroke-width="3.500" stroke-linecap="round"/><path d="M-5 -3 L-9 4 M5 -3 L9 -8" stroke="#ff8a3d" stroke-width="3.200" stroke-linecap="round"/><rect x="-5.500" y="-6" width="11" height="12" rx="4" fill="#ff8a3d" stroke="rgba(0,0,0,.4)"/><circle cy="-12" r="5.500" fill="#ffd8b0" stroke="#5a3b22"/><path d="M-5.600 -12.500 A5.600 5.600 0 0 1 5.600 -12.500 Z" fill="#5a3b22"/></g>` + carAt(50 + end * S - 22, 78, '#e63946');
      if (hit > 0.5) g += `<path transform="translate(${(x + 1).toFixed(1)} 64)" d="M0 -13 L4 -5 L12 -8 L8 0 L13 7 L4 6 L0 13 L-4 6 L-13 7 L-8 0 L-12 -8 L-4 -5 Z" fill="#ffcd00" stroke="#ff3b30" stroke-width="2.500"/>`;
      $('#o-svg').innerHTML = g;
      const el = $('#o-t'); el.style.color = hit > 0.5 ? 'var(--bad)' : 'var(--ok)';
      el.textContent = hit > 0.5 ? tr(T(`Du hinner inte stanna. Du träffar barnet i ${num(hit)} km/h.`, `No te da tiempo a parar. Atropellas al niño a ${num(hit)} km/h.`, `You cannot stop in time. You hit the child at ${num(hit)} km/h.`)) : tr(T(`Du stannar i tid, med ${num(o.d - stop, 1)} meter kvar.`, `Paras a tiempo y te sobran ${num(o.d - stop, 1)} metros.`, `You stop in time, with ${num(o.d - stop, 1)} metres to spare.`));
      win('o', o.f === 'wet' && o.d === 30 && hit <= 0.5 && o.touched && o.v + 5 > maxV(o.d, A.wet));
    },
    c() {
      const c = st.c, v = c.v / 3.6, need = v * v / c.r, a = A[c.f], vmax = Math.sqrt(a * c.r) * 3.6, slide = need > a, use = Math.round(100 * need / a);
      const R = 60 + (c.r - 30) * 0.5, off = slide ? Math.min(46, 14 + (use - 100) * 0.4) : 0;
      // the drawing is taller than the view: scale the road so that the run-off area is always inside the picture
      let g = `<rect width="400" height="120" fill="#6fbf73"/><path d="M0 92 H190 A${R} ${R} 0 0 0 ${190 + R} ${92 - R} V-60" fill="none" stroke="${roadCol(c.f)}" stroke-width="40"/><path d="M0 92 H190 A${R} ${R} 0 0 0 ${190 + R} ${92 - R} V-60" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="14 12"/>`.replace('<rect width="400" height="120" fill="#6fbf73"/>', '<rect width="400" height="120" fill="#6fbf73"/><g transform="translate(40 -4) scale(.72)"><rect x="-60" y="72" width="80" height="40" fill="' + roadCol(c.f) + '"/>');
      const th = 0.6, cx = 190 + (R + 10 + off) * Math.sin(th), cy = 92 - R + (R + 10 + off) * Math.cos(th);
      g += bare(cx, cy, slide ? -8 : -th * 57.3, '#e63946');
      if (slide) g += `<g transform="translate(${(cx + 46).toFixed(0)} ${(cy - 2).toFixed(0)})"><path d="M0 -15 L16 13 H-16 Z" fill="#ffcd00" stroke="#d6202f" stroke-width="4" stroke-linejoin="round"/><path d="M0 -5 V4" stroke="#111" stroke-width="3.500" stroke-linecap="round"/><circle cy="9" r="2" fill="#111"/></g><path d="M${(cx - 60).toFixed(0)} ${(cy - off * .55).toFixed(0)} Q${(cx - 38).toFixed(0)} ${(cy - 4).toFixed(0)} ${(cx - 24).toFixed(0)} ${cy.toFixed(0)}" stroke="#222" stroke-width="3" fill="none" stroke-dasharray="6 4"/>`;
      g += '</g>';
      $('#c-svg').innerHTML = g;
      const el = $('#c-t'); el.style.color = slide ? 'var(--bad)' : use > 70 ? 'var(--ink)' : 'var(--ok)';
      el.textContent = slide ? tr(T(`Greppet räcker inte. Bilen glider ut ur kurvan. I modellen släpper greppet vid ungefär ${num(vmax)} km/h.`, `No hay agarre suficiente. El coche se sale de la curva. En este modelo se pierde el agarre a unos ${num(vmax)} km/h.`, `Not enough grip. The car slides out of the bend. In this model grip runs out at about ${num(vmax)} km/h.`)) : tr(T(`Bilen klarar kurvan och använder ${use} % av greppet.${use > 70 ? ' Liten marginal.' : ''}`, `El coche pasa la curva y usa el ${use} % del agarre.${use > 70 ? ' Poco margen.' : ''}`, `The car makes the bend, using ${use} % of the grip.${use > 70 ? ' Small margin.' : ''}`));
      win('c', slide && c.f === 'ice' && c.v <= 50);
    },
    p() {
      const p = st.p, r = passing(p.v / 3.6, p.w / 3.6), el = $('#p-t');
      let g = road();
      if (!r) { g += carAt(120, 78, '#e63946', 'A') + carAt(190, 78, '#1d6fdc', 'B'); el.style.color = 'var(--bad)'; el.textContent = tr(T('Du kör inte fortare än B, så du kommer aldrig förbi.', 'No vas más rápido que B, así que nunca lo adelantas.', 'You are not faster than B, so you never get past.')); }
      else {
        const free = r.own + r.t * 90 / 3.6, w1 = r.own / free * 360, w2 = 360; // the whole road you need to see always fills the width, so both parts stay comparable
        const bar = (x, w, c, txt) => `<rect x="${x.toFixed(1)}" y="98" width="${w.toFixed(1)}" height="20" fill="${c}"/><text x="${(x + w / 2).toFixed(1)}" y="113" text-anchor="middle" font-size="13" font-weight="800" fill="#1b1f3b">${txt}</text>`;
        g += bar(20, w1, '#c9baff', `A: ${num(r.own)} m`) + bar(20 + w1, w2 - w1, '#ffbb80', `C: ${num(free - r.own)} m`) + `<path d="M${(20 + w1).toFixed(1)} 24 V118" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 4"/>` + carAt(42, 78, '#e63946', 'A') + carAt(96, 78, '#1d6fdc', 'B') + `<path d="M62 70 Q80 46 104 44 H${(4 + w1).toFixed(1)} m-9 -6 l9 6 l-9 6" stroke="#e63946" stroke-width="3" stroke-dasharray="7 5" fill="none"/>` + KF_G.car(360, 42, 180, '#ffb703', 'C', {});
        el.style.color = ''; el.textContent = tr(T(`Omkörningen tar ${num(r.t)} sekunder och ${num(r.own)} meter. Under tiden kör en mötande bil C i 90 km/h ${num(free - r.own)} meter. Du behöver alltså se minst ${num(free)} meter fri väg, plus marginal.`, `Adelantar te lleva ${num(r.t)} segundos y ${num(r.own)} metros. Mientras tanto, un coche C que viene de frente a 90 km/h recorre ${num(free - r.own)} metros. Necesitas ver al menos ${num(free)} metros libres, más un margen.`, `Overtaking takes ${num(r.t)} seconds and ${num(r.own)} metres. Meanwhile an oncoming car C at 90 km/h covers ${num(free - r.own)} metres. So you need to see at least ${num(free)} metres of clear road, plus a margin.`));
        win('p', r.t >= 30);
      }
      $('#p-svg').innerHTML = g;
    },
    h() {
      const h = st.h, t1 = h.km / h.l * 3600, t2 = h.km / h.v * 3600, gain = t1 - t2, b = (x) => x / 3.6 + (x / 3.6) ** 2 / (2 * A.dry), extra = b(h.v) - b(h.l);
      const ms = (s) => { s = Math.round(Math.abs(s)); return s >= 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`; };
      const w = (t) => (t / Math.max(t1, t2) * 330).toFixed(1);
      $('#h2-svg').innerHTML = `<rect width="400" height="120" fill="#e9edf6"/><text x="20" y="24" font-size="15" font-weight="800" fill="#14663a">${h.l} km/h · ${ms(t1)}</text><rect x="20" y="31" width="${w(t1)}" height="20" rx="8" fill="#2a9d4b"/><text x="20" y="78" font-size="15" font-weight="800" fill="#a3141f">${h.v} km/h · ${ms(t2)}</text><rect x="20" y="85" width="${w(t2)}" height="20" rx="8" fill="#e63946"/>`;
      $('#h2-t').textContent = gain <= 0 ? (Math.round(gain) === 0 ? tr(T('Samma fart, samma tid.', 'Misma velocidad, mismo tiempo.', 'Same speed, same time.')) : tr(T(`Här kör du under gränsen: ${ms(gain)} längre tid, men ${num(-extra)} meter kortare stoppsträcka.`, `Aquí vas por debajo del límite: tardas ${ms(gain)} más, pero paras ${num(-extra)} metros antes.`, `Here you drive below the limit: ${ms(gain)} longer, but you stop ${num(-extra)} metres sooner.`))) : tr(T(`Du tjänar ${ms(gain)}, men behöver ${num(extra)} meter mer för att stanna.`, `Ganas ${ms(gain)}, pero necesitas ${num(extra)} metros más para parar.`, `You gain ${ms(gain)}, but need ${num(extra)} more metres to stop.`));
      win('h2', h.touched && gain > 0 && gain < 60);
    }
  };
  // Highest speed (km/h, steps of 5) that still stops within d metres.
  function maxV(d, a) { let v = 5; while (impact((v + 5) / 3.6, d, a) * 3.6 <= 0.5) v += 5; return v; }

  KF.labMore = () => {
    const box = document.querySelector('#main .wrap'); if (!box) return;
    box.insertAdjacentHTML('beforeend', [
      card('d', 5, '#7650e8', '📱', T('Mobilen', 'El móvil', 'The phone'), T('Hur långt kör du i blindo?', '¿Cuánto recorres a ciegas?', 'How far do you drive blind?'),
        range('d-r', T('Hastighet', 'Velocidad', 'Speed'), 30, 120, 10, st.d.v, 'km/h') + range('d-s', T('Sekunder med blicken på mobilen', 'Segundos mirando el móvil', 'Seconds looking at the phone'), 1, 5, 1, st.d.s, 's'),
        T('Utmaning: hur få sekunder räcker för 100 meter i blindo i 120 km/h?', 'Reto: ¿con cuántos segundos llegas a 100 metros a ciegas a 120 km/h?', 'Challenge: how few seconds give 100 metres blind at 120 km/h?'),
        T('Sträcka = hastighet × tid. Du får inte hålla mobilen i handen när du kör bil, och annan användning får inte störa körningen (TF 4 kap. 10 e §).', 'Distancia = velocidad × tiempo. No puedes llevar el móvil en la mano mientras conduces, y ningún otro uso puede afectar a la conducción (TF cap. 4 § 10 e).', 'Distance = speed × time. You may not hold a phone while driving, and any other use must not affect your driving (TF ch. 4 § 10 e).')),
      card('o', 6, '#e63946', '🧒', T('Hindret', 'El obstáculo', 'The obstacle'), T('Ett barn springer ut. Hinner du stanna?', 'Un niño sale corriendo. ¿Paras a tiempo?', 'A child runs out. Can you stop in time?'),
        range('o-r', T('Hastighet', 'Velocidad', 'Speed'), 20, 90, 5, st.o.v, 'km/h') + range('o-d', T('Avstånd till barnet', 'Distancia hasta el niño', 'Distance to the child'), 10, 70, 5, st.o.d, 'm') + surf('o', st.o.f),
        T('Utmaning: barnet är 30 meter bort och vägen är våt. Hitta den högsta farten där du hinner stanna.', 'Reto: el niño está a 30 metros y el suelo está mojado. Encuentra la velocidad más alta a la que paras a tiempo.', 'Challenge: the child is 30 metres away and the road is wet. Find the highest speed at which you stop in time.'),
        T('Förenklad modell: 1 sekunds reaktion och sedan full broms. I verkligheten tar det ofta längre tid.', 'Modelo simplificado: 1 segundo de reacción y luego frenada a fondo. En la realidad suele tardarse más.', 'Simplified model: 1 second to react, then full braking. In reality it often takes longer.')),
      card('c', 7, '#1d9bd6', '↪️', T('Kurvan', 'La curva', 'The bend'), T('När släpper greppet?', '¿Cuándo se pierde el agarre?', 'When does the grip run out?'),
        range('c-r', T('Hastighet', 'Velocidad', 'Speed'), 20, 120, 5, st.c.v, 'km/h') + range('c-d', T('Kurvans radie (liten = skarp kurva)', 'Radio de la curva (pequeño = curva cerrada)', 'Radius of the bend (small = sharp)'), 30, 200, 10, st.c.r, 'm') + surf('c', st.c.f),
        T('Utmaning: få bilen att glida i 50 km/h eller långsammare.', 'Reto: haz que el coche derrape a 50 km/h o menos.', 'Challenge: make the car slide at 50 km/h or less.'),
        T('Accelerationen i sidled växer med farten i kvadrat: v² / r. Förenklad modell med plan väg och bra däck, inte en rekommenderad fart. Bromsa före kurvan, inte i den.', 'La aceleración lateral crece con el cuadrado de la velocidad: v² / r. Modelo simplificado, con la vía plana y buenos neumáticos; no es una velocidad recomendada. Frena antes de la curva, no dentro.', 'The sideways acceleration grows with the square of the speed: v² / r. Simplified model with a flat road and good tyres, not a recommended speed. Brake before the bend, not in it.')),
      card('p', 8, '#ff8a3d', '🚗', T('Omkörningen', 'El adelantamiento', 'Overtaking'), T('Hur mycket väg behöver du för att köra om?', '¿Cuánta vía necesitas para adelantar?', 'How much road do you need to overtake?'),
        range('p-r', T('Din fart (A)', 'Tu velocidad (A)', 'Your speed (A)'), 70, 120, 5, st.p.v, 'km/h') + range('p-w', T('Bilen framför (B)', 'El coche de delante (B)', 'The car ahead (B)'), 40, 100, 5, st.p.w, 'km/h'),
        T('Utmaning: hitta en omkörning som tar mer än 30 sekunder. Så ser en dålig idé ut.', 'Reto: encuentra un adelantamiento que dure más de 30 segundos. Así es una mala idea.', 'Challenge: find an overtaking that takes more than 30 seconds. That is what a bad idea looks like.'),
        T('Räknat med jämn fart, 2 sekunders avstånd före och efter, och bilar på 4,5 meter. Du får aldrig köra fortare än gränsen för att hinna om.', 'Calculado con velocidad constante, 2 segundos de distancia antes y después, y coches de 4,5 metros. Nunca puedes superar el límite para adelantar.', 'Calculated at constant speed, with a 2-second gap before and after, and cars 4.5 metres long. You may never exceed the limit to get past.')),
      card('h2', 9, '#2a9d4b', '⏱️', T('Bråttom', 'La prisa', 'In a hurry'), T('Hur mycket tid tjänar du egentligen?', '¿Cuánto tiempo ganas de verdad?', 'How much time do you really gain?'),
        range('h-r', T('Om du kör fortare', 'Si vas más rápido', 'If you go faster'), 50, 130, 10, st.h.v, 'km/h') + range('h-l', T('Gränsen', 'El límite', 'The limit'), 40, 110, 10, st.h.l, 'km/h') + range('h-k', T('Resans längd', 'Longitud del viaje', 'Length of the trip'), 5, 50, 5, st.h.km, 'km'),
        T('Utmaning: hitta en resa där fortkörningen ger mindre än en minut.', 'Reto: encuentra un viaje en el que correr te ahorre menos de un minuto.', 'Challenge: find a trip where speeding saves less than a minute.'),
        T('Räknat utan köer och trafikljus. Med dem blir vinsten ofta ännu mindre. Att köra över gränsen är förbjudet (TF 3 kap. 17 §).', 'Calculado sin atascos ni semáforos. Con ellos sueles ganar todavía menos. Superar el límite está prohibido (TF cap. 3 § 17).', 'Calculated without queues and traffic lights. With them you often gain even less. Driving over the limit is not allowed (TF ch. 3 § 17).'))
    ].join(''));
    const bind = (id, o, k, unit, f) => { $('#' + id).oninput = (e) => { o[k] = +e.target.value; o.touched = 1; $(`#${id}-v`).textContent = `${o[k]} ${unit}`; f(); }; };
    bind('d-r', st.d, 'v', 'km/h', draw.d); bind('d-s', st.d, 's', 's', draw.d);
    bind('o-r', st.o, 'v', 'km/h', draw.o); bind('o-d', st.o, 'd', 'm', draw.o);
    bind('c-r', st.c, 'v', 'km/h', draw.c); bind('c-d', st.c, 'r', 'm', draw.c);
    bind('p-r', st.p, 'v', 'km/h', draw.p); bind('p-w', st.p, 'w', 'km/h', draw.p);
    bind('h-r', st.h, 'v', 'km/h', draw.h); bind('h-l', st.h, 'l', 'km/h', draw.h); bind('h-k', st.h, 'km', 'km', draw.h);
    box.querySelectorAll('[data-seg]').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => { const o = st[s.dataset.seg]; o.f = b.dataset.f; o.touched = 1; s.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw[s.dataset.seg](); }));
    Object.values(draw).forEach(f => f());
    // Jump menu: nine labs are too many to scroll through blindly.
    const cards = [...box.querySelectorAll('.card.lab')];
    cards[0].insertAdjacentHTML('beforebegin', `<div class="pills" id="labnav">${cards.map((c, i) => `<button data-lab="${i}">${c.querySelector('.labic').textContent} ${esc(c.querySelector('.labhd small').textContent.split('· ')[1] || i + 1)}</button>`).join('')}</div>`);
    box.querySelectorAll('[data-lab]').forEach(b => b.onclick = () => cards[+b.dataset.lab].scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };
})();
