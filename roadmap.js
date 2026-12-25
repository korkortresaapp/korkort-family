// Körkort Family – the level road as a night drive through Sweden (Valeria, Dec 25: the plain road was boring).
// Level 1 is at the bottom, the licence at sunrise on top. Each level has its own place; the part already driven glows,
// and the player's own vehicle stands where their progress really is. Replaces V.road of home.js.
(() => {
  const { $, esc, T, tr, t, P, V } = KF, LV = KF.LEVELS;
  const W = 360, STEP = 158, H = LV.length * STEP + 150;
  // Neon colour and place of each level.
  const ZONE = [
    ['#7ee081', T('Byn', 'El pueblo', 'The village')], ['#ffd23f', T('Skyltarna', 'Las señales', 'The signs')], ['#4cc9f0', T('Storstan', 'La ciudad', 'The city')], ['#5b9dff', T('Rondellen', 'La glorieta', 'The roundabout')], ['#ff8a5c', T('Bron', 'El puente', 'The bridge')],
    ['#9be7ff', T('Norrskenet', 'La aurora boreal', 'Northern lights')], ['#ff6b8b', T('Järnvägen', 'El paso a nivel', 'The railway')], ['#c49bff', T('Fjällen', 'Las montañas', 'The mountains')], ['#f7f7ff', T('Provbanan', 'El circuito', 'The test track')], ['#ffcf5c', T('Målet', 'La meta', 'The finish')]
  ];
  const X = [104, 256, 104, 256, 104, 256, 104, 256, 104, 256], Y = (i) => H - 96 - i * STEP;
  const lit = (x, y, w, h, c = '#ffd98a') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${c}"/>`;
  const fir = (x, y, s, c, snow) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="-6" width="4" height="7" fill="#2b2140"/><path d="M0 -46 L11 -27 H6 L15 -14 H9 L18 -4 H-18 L-9 -14 H-15 L-6 -27 H-11 Z" fill="${c}"/>${snow ? '<path d="M0 -46 L11 -27 L4 -30 L0 -26 L-5 -30 L-11 -27 Z M-15 -14 L-7 -19 L0 -14 L8 -19 L15 -14 L9 -14 L0 -10 L-9 -14 Z" fill="#eaf6ff"/>' : ''}</g>`;
  const sign = (id, x, y, s) => { const g = window.KF_SIGN && KF_SIGN[id]; return `<rect x="${x + s / 2 - 1.5}" y="${y + s - 4}" width="3" height="${-y - s + 4}" fill="#8f97ad"/>${g ? g.svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${s}" height="${s}" `) : ''}`; };
  const tower = (x, w, h, c, seed) => { let s = `<rect x="${x}" y="${-h}" width="${w}" height="${h}" fill="${c}"/>`; for (let r = 0; r < Math.floor(h / 9) - 1; r++) for (let k = 0; k < Math.floor(w / 8); k++) if ((r * 7 + k * 5 + seed) % 3) s += lit(x + 3 + k * 8, -h + 5 + r * 9, 3.5, 4.5, (r + k + seed) % 4 ? '#ffd98a' : '#8fe3ff'); return s; };
  // Scenery of each level, standing on y = 0, about 150 wide and 70 high.
  const SCENE = [
    () => `${fir(-62, 0, 1.1, '#1f6b52')}${fir(-44, 0, .8, '#28805f')}<path d="M-22 0 V-26 L4 -46 L30 -26 V0 Z" fill="#a8322d"/><path d="M-27 -24 L4 -49 L35 -24" fill="none" stroke="#2b1a2e" stroke-width="5" stroke-linejoin="round"/><path d="M-22 0 V-26 M30 0 V-26" stroke="#fff" stroke-width="2.5"/>${lit(-14, -22, 10, 10)}${lit(12, -22, 10, 10)}<rect x="0" y="-15" width="8" height="15" fill="#fff"/><path d="M-9 -22 V-12 M-14 -17 H-4 M17 -22 V-12 M12 -17 H22" stroke="#fff" stroke-width="1"/><path d="M56 0 V-34" stroke="#e8e6f2" stroke-width="3.5"/><circle cx="56" cy="-42" r="15" fill="#3c9a6d"/><circle cx="66" cy="-34" r="10" fill="#328560"/>`,
    () => sign('crossing', -66, -62, 36) + sign('stop', -20, -72, 40) + sign('yield', 30, -58, 36),
    () => tower(-72, 26, 44, '#4a4a9c', 1) + tower(-44, 22, 66, '#5a50b0', 2) + tower(-20, 30, 52, '#46509f', 4) + tower(12, 20, 72, '#6a5cc4', 3) + tower(34, 30, 40, '#4b4a9e', 5) + `<path d="M22 -72 V-82" stroke="#ff6b8b" stroke-width="2"/><circle cx="22" cy="-83" r="2.5" fill="#ff6b8b" class="rm-blink"/>`,
    () => tower(-70, 24, 30, '#46569f', 2) + tower(44, 26, 36, '#46569f', 1) + sign('round', -38, -64, 38) + sign('parking', 6, -56, 34),
    () => `<path d="M-78 -2 H78" stroke="#1a5b8a" stroke-width="10"/><path d="M-70 0 H-40 M-20 3 H20 M44 0 H70" stroke="#7fd4ff" stroke-width="1.5" opacity=".7"/><path d="M-78 -16 H78" stroke="#dfe6ff" stroke-width="4"/>${[-34, 34].map(x => `<path d="M${x} 0 V-68" stroke="#fff" stroke-width="4"/>${[10, 20, 30, 40].map(d => `<path d="M${x} ${-66 + d * .4} L${x - d} -17 M${x} ${-66 + d * .4} L${x + d} -17" stroke="#ffb59a" stroke-width="1"/>`).join('')}<circle cx="${x}" cy="-70" r="2.5" fill="#ff5a5a" class="rm-blink"/>`).join('')}${lit(-62, -21, 8, 4, '#fff3b0')}${lit(4, -21, 8, 4, '#ff6b6b')}${lit(56, -21, 8, 4, '#fff3b0')}`,
    () => `${fir(-60, 0, 1.25, '#2a5f7d', 1)}${fir(-34, 0, .95, '#357394', 1)}${fir(40, 0, 1.4, '#2a5f7d', 1)}${fir(66, 0, .9, '#357394', 1)}<path d="M-12 0 Q-12 -14 2 -14 Q16 -14 16 0 Z" fill="#fff"/><circle cx="2" cy="-21" r="9" fill="#fff"/><circle cx="5" cy="-23" r="1.3" fill="#20243f"/><path d="M8 -20 L16 -18.500 L8 -18 Z" fill="#ff8a3d"/>`,
    () => `<path d="M-78 -3 H78" stroke="#8f97ad" stroke-width="2.5"/><path d="M-76 0 H76" stroke="#5a5f7d" stroke-width="3" stroke-dasharray="4 6"/><g class="rm-train"><rect x="-74" y="-32" width="48" height="26" rx="4" fill="#e7e9f5"/><rect x="-24" y="-32" width="52" height="26" rx="4" fill="#e7e9f5"/><path d="M28 -6 V-32 H38 Q54 -30 60 -12 V-6 Z" fill="#ff6b8b"/><path d="M38 -28 Q48 -27 53 -17 H38 Z" fill="#1b2030"/>${[-68, -57, -46, -35, -18, -7, 4, 15].map(x => lit(x, -26, 7, 8)).join('')}<path d="M-74 -11 H58" stroke="#ff6b8b" stroke-width="2.5"/></g>`,
    () => `<path d="M-80 0 L-46 -48 L-22 -18 L10 -74 L42 -26 L56 -42 L80 0 Z" fill="#4b3f94"/><path d="M10 -74 L-6 -46 L2 -50 L9 -42 L17 -50 L27 -48 Z M-46 -48 L-57 -32 L-48 -36 L-41 -30 L-35 -34 Z M56 -42 L49 -33 L57 -36 L63 -31 Z" fill="#f3f0ff"/>${fir(-66, 2, .6, '#2e2a66')}${fir(62, 2, .7, '#2e2a66')}`,
    () => `<path d="M-58 0 V-58 M58 0 V-58" stroke="#dfe3f5" stroke-width="5"/><rect x="-64" y="-68" width="128" height="22" rx="4" fill="#12142b"/>${Array.from({ length: 32 }, (_, k) => (k % 16 + (k >> 4)) % 2 ? '' : `<rect x="${-60 + (k % 16) * 7.5}" y="${-64 + (k >> 4) * 7.5}" width="7.500" height="7.500" fill="#fff"/>`).join('')}${[-40, -20, 0, 20, 40].map((x, k) => `<circle cx="${x}" cy="-34" r="5" fill="${k < 3 ? '#ff5a5a' : '#3a3f63'}"/>`).join('')}`,
    () => `<g transform="translate(0 -36) rotate(-6)"><rect x="-46" y="-28" width="92" height="56" rx="8" fill="#ffd9e6"/><rect x="-46" y="-28" width="92" height="13" rx="6" fill="#ff7eb0"/><rect x="-38" y="-9" width="24" height="29" rx="3" fill="#fff"/><circle cx="-26" cy="1" r="6" fill="#7650e8"/><path d="M-36 20 Q-36 9 -26 9 Q-16 9 -16 20 Z" fill="#7650e8"/><path d="M-6 -4 H36 M-6 5 H28 M-6 14 H34" stroke="#a5557c" stroke-width="3.500" stroke-linecap="round"/><circle cx="38" cy="22" r="13" fill="#1a8a4a"/><path d="M32 22 l4.500 4.500 8 -9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g>`
  ];
  // Hills: one soft layer per level, colder and darker in the middle of the night.
  const HILL = ['#1f3f5c', '#24376a', '#262c63', '#262a5e', '#23305f', '#31577a', '#2e2a5f', '#3a2f74', '#553a80', '#8a4a86'];

  const road = () => { let d = `M${X[0] - 40} ${H + 10} C${X[0] - 40} ${H - 40} ${X[0]} ${Y(0) + 50} ${X[0]} ${Y(0)}`; for (let i = 1; i < LV.length; i++) d += ` C${X[i - 1]} ${Y(i - 1) - 78} ${X[i]} ${Y(i) + 78} ${X[i]} ${Y(i)}`; return d; };
  const inner = (kind, col, rim) => KF.vehicle(kind, col, rim).replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const stars = (n, y0, y1) => Array.from({ length: n }, (_, k) => { const r = (k * 9301 + 49297) % 233280 / 233280, q = (k * 4271 + 1733) % 9973 / 9973; return `<circle cx="${(r * W).toFixed(0)}" cy="${(y0 + q * (y1 - y0)).toFixed(0)}" r="${k % 5 ? .8 : 1.5}" fill="#fff" opacity="${(.35 + .5 * r).toFixed(2)}"${k % 5 ? '' : ' class="rm-blink"'}/>`; }).join('');

  V.road = () => {
    const p = P(), cur = KF.curLevel(p), all = KF.passed(p, LV.length), pc = all ? 100 : KF.lvUi.progress(p, cur), d = road(), nx = KF.lvUi.next(p, cur);
    const hills = LV.map((_, i) => { const y = Y(i) + 46, s = i % 2 ? 1 : -1; return `<path d="M0 ${y - 20 * s} C90 ${y - 46 - 10 * s} 150 ${y + 8} 220 ${y - 14} S330 ${y - 30 + 16 * s} 360 ${y - 12 + 12 * s} V${y + STEP + 60} H0 Z" fill="${HILL[i]}"/>`; }).reverse().join('');
    const places = LV.map((_, i) => `<g transform="translate(${X[i] < 180 ? 291 : 69} ${Y(i) - 42}) scale(.76)" opacity="${KF.unlocked(p, i + 1) ? 1 : .85}">${SCENE[i]()}</g>`).join('');
    const stops = LV.map((l, i) => {
      const lv = i + 1, x = X[i], y = Y(i), c = ZONE[i][0], done = KF.passed(p, lv), ok = KF.unlocked(p, lv), now = lv === cur && !all, left = x < 180, st = KF.starsOf(p.best[lv] || 0), bx = left ? 166 : 10, R = 41, C = 2 * Math.PI * R;
      const rw = KF.rewardFor && KF.rewardFor(lv);
      return `<g class="stop${ok ? '' : ' shut'}" tabindex="0" role="button" data-lv="${lv}" aria-label="${esc(t('level'))} ${lv}, ${esc(l.n)}${now ? `, ${pc} %` : ok ? '' : ', 🔒'}">
        ${now ? `<circle class="rm-halo" cx="${x}" cy="${y}" r="52" fill="${c}" opacity=".28"/>` : ''}
        <circle cx="${x}" cy="${y}" r="${R}" fill="#14132e" stroke="${ok ? c : '#565a86'}" stroke-width="${done ? 6 : 3}" ${done ? `filter="url(#rm-glow)"` : ''}/>
        ${now ? `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * Math.max(pc, 3) / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>` : ''}
        <svg x="${x - 33}" y="${y - 21}" width="66" height="38" viewBox="0 0 200 110" ${ok ? '' : 'opacity=".45"'}>${inner(l.veh, done ? p.car.paint : ok ? c : '#8d92bd', p.car.rims)}</svg>
        ${done ? `<circle cx="${x + 29}" cy="${y + 29}" r="12" fill="#1a8a4a" stroke="#14132e" stroke-width="2.500"/><path d="M${x + 23.5} ${y + 29} l4 4 7 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
          : ok ? '' : `<circle cx="${x + 29}" cy="${y + 29}" r="12" fill="#565a86" stroke="#14132e" stroke-width="2.500"/><path transform="translate(${x + 23} ${y + 21.500}) scale(.75)" d="M3 9 V6 a5 5 0 0 1 10 0 V9 h2 v11 H1 V9 Z M6 9 h4 V6 a2 2 0 0 0 -4 0 Z" fill="#fff"/>`}
        <rect x="${bx}" y="${y - 28}" width="184" height="${ok ? 68 : 48}" rx="16" fill="#14132e" opacity=".78"/>
        <text x="${bx + 14}" y="${y - 10}" class="rm-k" fill="${ok ? c : '#c3c6e6'}">${esc(t('level').toUpperCase())} ${lv} · ${esc(tr(ZONE[i][1]))}</text>
        <text x="${bx + 14}" y="${y + 11}" class="rm-n">${esc(l.n)}</text>
        ${ok ? `<g transform="translate(${bx + 22} ${y + 27}) scale(.75)">${[0, 1, 2].map(k => KF.star(k * 22, 0, .8, k < st)).join('')}</g>${now ? `<text x="${bx + 80}" y="${y + 31}" class="rm-k" fill="#fff">${pc} %</text>` : ''}` : ''}
        ${rw ? `<text x="${bx + 160}" y="${y + 12}" font-size="17" text-anchor="middle">🎁</text>` : ''}</g>`;
    }).join('');
    const veh = LV[Math.min(p.car.v || 0, LV.length - 1)].veh, ride = ['garage', 'trophy'].includes(veh) ? 'premium' : veh;
    $('#main').innerHTML = `<div class="wrap rmwrap"><div class="rmhd"><h1>Road to Körkort</h1><p>${esc(tr(T('Kör från byn till målet. Tryck på en nivå för att se vad som krävs.', 'Conduce desde el pueblo hasta la meta. Toca un nivel para ver qué hace falta.', 'Drive from the village to the finish. Tap a level to see what it takes.')))}</p></div>
      <svg class="road rm" viewBox="0 0 ${W} ${H}" role="group" aria-label="Road to Körkort">
        <defs><linearGradient id="rm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b"/><stop offset=".07" stop-color="#f2738c"/><stop offset=".17" stop-color="#6b3f94"/><stop offset=".32" stop-color="#241f5c"/><stop offset=".6" stop-color="#15173f"/><stop offset="1" stop-color="#2a2a6b"/></linearGradient>
          <linearGradient id="rm-go" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7ee081"/><stop offset=".5" stop-color="#4cc9f0"/><stop offset="1" stop-color="#ffcf5c"/></linearGradient>
          <filter id="rm-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.500" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <linearGradient id="rm-beam" x1="0" x2="1"><stop offset="0" stop-color="#fff6c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></linearGradient></defs>
        <rect width="${W}" height="${H}" fill="url(#rm-sky)"/><circle cx="180" cy="64" r="46" fill="#ffe9a8"/><circle cx="180" cy="64" r="78" fill="#ffe9a8" opacity=".25"/>
        ${stars(70, 260, H - 80)}${hills}
        <g class="rm-aur"><path d="M-10 ${Y(5) - 96} Q80 ${Y(5) - 150} 170 ${Y(5) - 104} T370 ${Y(5) - 128}" stroke="#5cf2b8" stroke-width="22" fill="none" opacity=".28"/><path d="M-10 ${Y(5) - 78} Q90 ${Y(5) - 122} 190 ${Y(5) - 84} T370 ${Y(5) - 104}" stroke="#8d7bff" stroke-width="16" fill="none" opacity=".3"/></g>
        ${places}
        ${Array.from({ length: 14 }, (_, k) => `<circle class="rm-snow" style="animation-delay:${(-k * .7).toFixed(1)}s" cx="${12 + k * 25}" cy="${Y(5) - 90 + (k * 37) % 60}" r="${1.4 + k % 3 * .5}" fill="#fff"/>`).join('')}
        <path d="${d}" fill="none" stroke="#0c0c20" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#3b3c66" stroke-width="34" stroke-linecap="round"/>
        <path id="rm-done" d="${d}" fill="none" stroke="url(#rm-go)" stroke-width="34" stroke-linecap="butt" opacity=".9"/>
        <path id="rm-path" d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="12 14" opacity=".85"/>
        ${stops}
        <g id="rm-car"><g id="rm-flip"><path d="M20 -4 L74 -20 V14 Z" fill="url(#rm-beam)"/><svg x="-30" y="-24" width="60" height="33" viewBox="0 0 200 110">${inner(ride, p.car.paint, p.car.rims)}</svg></g></g>
      </svg>${all ? '' : `<div class="qbar"><button class="acc qnext" id="rm-go-b">${esc(nx.btn)} →</button></div>`}</div>`;

    // Where each level lies along the road, and the vehicle between this level and the next.
    const path = $('#rm-path'), len = path.getTotalLength(), done = $('#rm-done');
    const at = (i) => { let a = 0, b = len; for (let k = 0; k < 18; k++) { const m = (a + b) / 2; path.getPointAtLength(m).y > Y(i) ? a = m : b = m; } return a; };
    const s0 = at(cur - 1), s1 = cur < LV.length ? at(cur) : len, span = s1 - s0;
    const goal = all ? len : cur < LV.length ? s0 + span * (.36 + .28 * pc / 100) : s0; // kept clear of both circles
    const put = (s) => { const q = path.getPointAtLength(s), r = path.getPointAtLength(Math.min(len, s + 4)); $('#rm-car').setAttribute('transform', `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`); $('#rm-flip').setAttribute('transform', r.x < q.x ? 'scale(-1 1)' : ''); done.setAttribute('stroke-dasharray', `${s.toFixed(1)} ${(len + 50).toFixed(0)}`); };
    if (cur === LV.length) $('#rm-car').style.display = 'none';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) put(goal);
    else {
      const from = Math.max(0, s0 - 10), t0 = performance.now(), a = KF.setAnim({ raf: 0 }); put(from);
      const step = (now) => { const k = Math.min(1, Math.max(0, (now - t0 - 250) / 1300)), e = 1 - Math.pow(1 - k, 3); put(from + (goal - from) * e); if (k < 1 && a === KF.anim()) a.raf = requestAnimationFrame(step); };
      a.raf = requestAnimationFrame(step);
    }
    const g = document.querySelector(`.rm .stop[data-lv="${cur}"]`), m = $('#main');
    setTimeout(() => { if (g.isConnected) m.scrollTop += g.getBoundingClientRect().top - m.getBoundingClientRect().top - m.clientHeight * .5; }, 0); // the road opens at the player's level
    document.querySelectorAll('.stop').forEach(g => { const f = () => KF.lvUi.sheet(+g.dataset.lv); g.onclick = f; g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    const b = $('#rm-go-b'); if (b) b.onclick = () => nx.run();
  };

  // The way in from Home: a strip of the same landscape instead of a plain row.
  const home = V.home;
  V.home = () => {
    home(); const b = document.querySelector('#main [data-go="road"]'); if (!b) return;
    const p = P(), lv = KF.curLevel(p), i = lv - 1, c = ZONE[i][0];
    b.className = 'rmcard';
    b.innerHTML = `<svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="rc-s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#15173f"/><stop offset=".7" stop-color="#5a3a90"/><stop offset="1" stop-color="#f2738c"/></linearGradient></defs><rect width="360" height="120" fill="url(#rc-s)"/>${stars(16, 4, 60)}<path d="M0 84 Q90 60 190 82 T360 74 V120 H0 Z" fill="${HILL[i]}"/><g transform="translate(272 84)">${SCENE[i]()}</g><path d="M-10 112 C90 84 210 128 370 98" fill="none" stroke="#0c0c20" stroke-width="22"/><path d="M-10 112 C90 84 210 128 370 98" fill="none" stroke="${c}" stroke-width="2.500" stroke-dasharray="12 12"/></svg>
      <span class="rmtx"><b>Road to Körkort</b><small>${esc(t('level'))} ${lv} · ${esc(tr(ZONE[i][1]))}</small></span><span class="chev">›</span>`;
  };
})();
