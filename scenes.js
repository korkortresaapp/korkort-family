// Animated junction scenarios and explainer "videos" (drawn live as SVG, no video files).
// Right-hand traffic. Junction drawing: viewBox 0 0 400 400, roads cross at the centre.
(function () {
  const C = { road: '#3d4450', line: '#f4f4f4', grass: '#6fbf73', walk: '#fff' };

  // ---- geometry helpers ----
  const lane = {
    S: { s: [215, 430], e: [215, 245] }, N: { s: [185, -30], e: [185, 155] },
    W: { s: [-30, 215], e: [155, 215] }, E: { s: [430, 185], e: [245, 185] }
  };
  const exitL = {
    N: { s: [215, 155], e: [215, -40] }, S: { s: [185, 245], e: [185, 440] },
    W: { s: [155, 185], e: [-40, 185] }, E: { s: [245, 215], e: [440, 215] }
  };
  function route(from, to) {
    const a = lane[from], b = exitL[to];
    const vert = (k) => k === 'N' || k === 'S';
    let ctrl;
    if (vert(from) !== vert(to)) ctrl = vert(from) ? [a.e[0], b.s[1]] : [b.s[0], a.e[1]];
    else ctrl = [(a.e[0] + b.s[0]) / 2, (a.e[1] + b.s[1]) / 2];
    const pts = [a.s, a.e];
    for (let i = 1; i <= 12; i++) {
      const t = i / 12, u = 1 - t;
      pts.push([u * u * a.e[0] + 2 * u * t * ctrl[0] + t * t * b.s[0], u * u * a.e[1] + 2 * u * t * ctrl[1] + t * t * b.s[1]]);
    }
    pts.push(b.e);
    return poly(pts);
  }
  function poly(pts) {
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    return { pts, seg, L, stop: Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]) };
  }
  function at(r, d) {
    d = Math.max(0, Math.min(r.L, d));
    for (let i = 0; i < r.seg.length; i++) {
      if (d <= r.seg[i] || i === r.seg.length - 1) {
        const f = r.seg[i] ? d / r.seg[i] : 0, p = r.pts[i], q = r.pts[i + 1];
        return { x: p[0] + (q[0] - p[0]) * f, y: p[1] + (q[1] - p[1]) * f, a: Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI };
      }
      d -= r.seg[i];
    }
  }

  // ---- sprites ----
  function car(x, y, ang, col, label, opt = {}) {
    // Emergency vehicles: checked sides (police blue and yellow, ambulance green on yellow) and a blue light bar, lit on both ends in turn.
    const amb = opt.siren === 'amb', body = amb ? '#ffd60a' : col, chk = amb ? ['#1c8a4a', '#ffd60a'] : ['#0b4fb3', '#ffd60a'];
    const blue = opt.siren ? [-11, 7].map((yy, r) => [0, 1, 2, 3, 4].map(i => `<rect x="${-16 + i * 6}" y="${yy}" width="6" height="4" fill="${chk[(i + r) % 2]}"/>`).join('')).join('') + `<rect x="-5" y="-10" width="6" height="20" rx="2" fill="#0a2a66"/><rect x="-5" y="${opt.flash ? -10 : 1}" width="6" height="9" rx="2" fill="#4db8ff"/>` + (amb ? `<path d="M-14 0 h8 M-10 -4 v8 M-13 -3 l6 6 M-13 3 l6 -6" stroke="#0b4fb3" stroke-width="1.6"/>` : '') : '';
    const bc = opt.flash ? '#ffb000' : '#7a5a00', blink = opt.blink === 'B' ? [-9, 9].map(y => `<circle cx="16" cy="${y}" r="3.4" fill="${bc}"/><circle cx="-19" cy="${y}" r="3" fill="${bc}"/>`).join('') : opt.blink ? `<circle cx="16" cy="${opt.blink === 'L' ? -9 : 9}" r="3.4" fill="${bc}"/>` : '';
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})">
      <ellipse cx="2" cy="3" rx="22" ry="13" fill="rgba(0,0,0,.25)"/>
      <rect x="-20" y="-11" width="40" height="22" rx="7" fill="${body}"/>
      <rect x="2" y="-9" width="10" height="18" rx="3" fill="rgba(255,255,255,.55)"/>
      <rect x="-15" y="-9" width="7" height="18" rx="2" fill="rgba(255,255,255,.35)"/><path d="M13 -10 Q20 -10 20 -4 V4 Q20 10 13 10 Z" fill="rgba(0,0,0,.14)"/><rect x="16.5" y="-10" width="4" height="6" rx="1.5" fill="#fff6b0" stroke="rgba(0,0,0,.3)" stroke-width=".6"/><rect x="16.5" y="4" width="4" height="6" rx="1.5" fill="#fff6b0" stroke="rgba(0,0,0,.3)" stroke-width=".6"/><rect x="-21" y="-10" width="3" height="6" rx="1" fill="#d0021b"/><rect x="-21" y="4" width="3" height="6" rx="1" fill="#d0021b"/>${opt.rev ? '<path d="M-21 -4 L-46 -14 L-46 14 L-21 4 Z" fill="rgba(255,255,255,.35)"/><rect x="-22" y="-3.5" width="3" height="7" rx="1" fill="#fff"/><g transform="translate(-34 0)"><path d="M6 0 H-6 M-1 -5 L-7 0 L-1 5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' : ''}${blue}${blink}
      <g transform="rotate(${(-ang).toFixed(1)})"><circle r="10" cx="0" cy="-22" fill="#fff" stroke="${opt.siren ? '#0b4fb3' : col}" stroke-width="2.5"/><text x="0" y="-18" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">${label}</text></g></g>`;
  }
  function parked(x, y, ang, col) { return car(x, y, ang, col, '').replace(/<g transform="rotate[^]*?<\/g>/, ''); }
  function walker(x, y, label, phase, led) {
    const s = Math.sin(phase) * 5;
    const cyc = led ? `<g transform="translate(${led > 0 ? -6 : 6} 30) scale(${led > 0 ? 1.15 : -1.15} 1.15)"><ellipse cy="8" rx="17" ry="2.500" fill="rgba(0,0,0,.25)"/><circle cx="-10" cy="1" r="6.500" fill="rgba(255,255,255,.3)" stroke="#111" stroke-width="2.200"/><circle cx="10" cy="1" r="6.500" fill="rgba(255,255,255,.3)" stroke="#111" stroke-width="2.200"/><path d="M-10 1 L-4 -8 L6 -8 L10 1 M-4 -8 L0 1 L-10 1 M0 1 L6 -8 M-4 -8 L-5 -11 M6 -8 L5 -13 L1 -13" stroke="#ff7a00" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -11.500 H-2" stroke="#111" stroke-width="2.800" stroke-linecap="round"/></g>` : '';
    const jk = ['#e2007a', '#ff8a3d', '#2a9d4b', '#7b4fd6', '#1d9bd6'][(String(label).charCodeAt(0) || 0) % 5], l = 3 + s * .8, a = s * .9;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${cyc}<ellipse cx="1" cy="17" rx="8" ry="2.5" fill="rgba(0,0,0,.22)"/>
      <path d="M-2.5 5 L${(-l).toFixed(1)} 15 M2.5 5 L${l.toFixed(1)} 15" stroke="#2b3a67" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="${(-l - 1).toFixed(1)}" cy="16.2" rx="2.8" ry="1.6" fill="#222"/><ellipse cx="${(l + 1).toFixed(1)}" cy="16.2" rx="2.8" ry="1.6" fill="#222"/>
      <path d="M-6 -4 L${(-9 - a).toFixed(1)} 5 M6 -4 L${(9 + a).toFixed(1)} 5" stroke="${jk}" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="${(-9 - a).toFixed(1)}" cy="6" r="2" fill="#ffd8b0"/><circle cx="${(9 + a).toFixed(1)}" cy="6" r="2" fill="#ffd8b0"/>
      <rect x="-6.5" y="-7" width="13" height="14" rx="4.5" fill="${jk}" stroke="rgba(0,0,0,.35)" stroke-width="1"/>
      <circle cx="0" cy="-12.5" r="5.5" fill="#ffd8b0" stroke="#5a3b22" stroke-width="1"/><path d="M-5.6 -13 A5.6 5.6 0 0 1 5.6 -13 L4 -15.5 L-4 -15.5 Z" fill="#5a3b22"/>${led ? `<path d="M${led > 0 ? -6 : 6} -3 L${led > 0 ? -12 : 12} 13" stroke="${jk}" stroke-width="3.600" stroke-linecap="round"/><circle cx="${led > 0 ? -12.5 : 12.5}" cy="15" r="2.400" fill="#ffd8b0"/>` : ''}
      <circle r="10" cx="0" cy="-30" fill="#fff" stroke="#e2007a" stroke-width="2.5"/><text x="0" y="-26" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">${label}</text></g>`;
  }
  const tag = (y, col, label) => label ? `<circle r="10" cx="0" cy="${y}" fill="#fff" stroke="${col}" stroke-width="2.5"/><text x="0" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">${label}</text>` : '';
  // Straight left or right the bike is drawn from the side, upright, like the walkers. In every other direction it is drawn
  // from above like the cars, so the rider never looks as if lying on the road. top: true keeps the view from above (curved routes).
  function bike(x, y, ang, label, top) {
    const c = Math.cos(ang * Math.PI / 180);
    if (top || Math.abs(c) < 0.999) return twoWheel(x, y, ang, label, 'bike');
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="scale(${c < 0 ? -1 : 1} 1)"><ellipse cx="0" cy="8" rx="16" ry="3" fill="rgba(0,0,0,.25)"/>
      <circle cx="-10" cy="1" r="6.5" fill="rgba(255,255,255,.25)" stroke="#111" stroke-width="2.4"/><circle cx="10" cy="1" r="6.5" fill="rgba(255,255,255,.25)" stroke="#111" stroke-width="2.4"/>
      <path d="M-10 1 L-3 -7 L7 -7 L10 1 M-3 -7 L0 1 L-10 1 M7 -7 L6 -11 L9 -12" stroke="#1d6fdc" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-3 -9 L1 -1 L0 2 M-3 -9 L-1 -3 L3 1" stroke="#2b3a67" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M-3 -9 L1 -19" stroke="#ff7a00" stroke-width="5" stroke-linecap="round"/><path d="M0 -17 L7 -12" stroke="#ff7a00" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="3" cy="-23" r="4.2" fill="#ffd8b0" stroke="#5a3b22" stroke-width="1"/><path d="M-1.4 -23.5 A4.6 4.6 0 0 1 7.4 -24.5 L3 -26.5 Z" fill="#1d6fdc"/></g>
      ${tag(-38, '#ff7a00', label)}</g>`;
  }
  // Two-wheelers and rider seen from above, front towards ang. kind: 'bike' | 'moped' | 'mc'; rider false = parked without a rider.
  function twoWheel(x, y, ang, label, kind, col, rider = true) {
    const bikeK = kind === 'bike', mc = kind === 'mc', c = col || (bikeK ? '#ff7a00' : mc ? '#1d6fdc' : '#e2007a'), w = bikeK ? 3 : mc ? 7 : 5.5, L = mc ? 23 : 20;
    let v = `<rect x="${-L}" y="${-w / 2 + 2}" width="${2 * L}" height="${w + 2}" rx="3" fill="rgba(0,0,0,.25)"/><rect x="${-L}" y="${-w / 2}" width="15" height="${w}" rx="${w / 2}" fill="#111"/><rect x="${L - 15}" y="${-w / 2}" width="15" height="${w}" rx="${w / 2}" fill="#111"/>`;
    v += bikeK ? `<path d="M-13 0 H13" stroke="#1d6fdc" stroke-width="2.6"/><path d="M-3 -5 H2 M-1 5 H4" stroke="#222" stroke-width="2.6" stroke-linecap="round"/>`
      : `<path d="M-15 0 Q-14 -6 -6 -5 L6 -6 Q15 -5 16 0 Q15 5 6 6 L-6 5 Q-14 6 -15 0 Z" fill="${c}" stroke="rgba(0,0,0,.45)" stroke-width="1"/><rect x="-12" y="-3" width="13" height="6" rx="3" fill="#222"/><rect x="15" y="-3" width="4" height="6" rx="1.5" fill="#fff6b0" stroke="rgba(0,0,0,.4)" stroke-width=".6"/><rect x="-17" y="-2.5" width="3" height="5" rx="1" fill="#d0021b"/>`;
    v += `<path d="M10 -9 V9" stroke="#222" stroke-width="2.6" stroke-linecap="round"/>`;
    if (rider) v += `<path d="M-2 -7 L9 -8.500 M-2 7 L9 8.500" stroke="${c}" stroke-width="4" stroke-linecap="round"/><ellipse cx="-3.500" rx="5" ry="9" fill="${c}" stroke="rgba(0,0,0,.45)" stroke-width="1"/><circle cx="0" cy="0" r="5.200" fill="${bikeK ? '#fff' : '#222'}" stroke="#222" stroke-width="1.300"/>${bikeK ? '<path d="M-4 0 H4" stroke="#1d6fdc" stroke-width="2"/>' : '<path d="M3 -3 Q5 0 3 3" stroke="#9fd6ff" stroke-width="2" fill="none"/>'}`;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="rotate(${ang.toFixed(1)}) scale(1.150)">${v}</g>${tag(-37, c, label)}</g>`;
  }
  const moto = (x, y, ang, label, o = {}) => twoWheel(x, y, ang, label, o.kind || 'mc', o.col, o.rider !== false);
  const bikeMark = (x, y, a = 0, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${k})" stroke="#fff" stroke-width="1.6" fill="none"><circle cx="-5" cy="2" r="3.5"/><circle cx="5" cy="2" r="3.5"/><path d="M-5 2 L-1 -3 L4 -3 L5 2 M-1 -3 L1 2 L-5 2 M3 -5 L5 -5"/></g>`;
  function junction(extra = '') {
    let dash = '';
    for (let i = 0; i < 400; i += 26) {
      if (i < 150 || i > 240) { dash += `<rect x="198" y="${i}" width="4" height="13" fill="${C.line}"/><rect x="${i}" y="198" width="13" height="4" fill="${C.line}"/>`; }
    }
    return `<rect width="400" height="400" fill="${C.grass}"/>
      <circle cx="40" cy="40" r="26" fill="#4f9d55"/><circle cx="360" cy="40" r="22" fill="#4f9d55"/><circle cx="40" cy="360" r="22" fill="#4f9d55"/><rect x="300" y="300" width="70" height="60" rx="6" fill="#e0c9a6"/><polygon points="295,302 335,270 375,302" fill="#b5523b"/>
      <rect x="160" y="0" width="80" height="400" fill="${C.road}"/><rect x="0" y="160" width="400" height="80" fill="${C.road}"/>${dash}${extra}`;
  }
  const signAt = (id, x, y, s = 34) => `<g transform="translate(${x} ${y})"><rect class="post" x="-1.5" y="0" width="3" height="${s / 2 + 18}" fill="#777"/><svg x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" viewBox="0 0 100 100">${KF_SIGN[id].svg.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`;
  const zebra = (side) => {
    let z = '';
    if (side === 'S') for (let x = 164; x < 238; x += 12) z += `<rect x="${x}" y="250" width="7" height="22" fill="${C.walk}"/>`;
    return z;
  };
  // Zebra on any arm (stripes run along the traffic direction), seen from above.
  const zebraArm = (side) => {
    let z = '';
    if (side === 'E' || side === 'W') { const x0 = side === 'E' ? 250 : 128; for (let y = 164; y < 238; y += 12) z += `<rect x="${x0}" y="${y}" width="22" height="7" fill="${C.walk}"/>`; }
    else { const y0 = side === 'S' ? 250 : 128; for (let x = 164; x < 238; x += 12) z += `<rect x="${x}" y="${y0}" width="7" height="22" fill="${C.walk}"/>`; }
    return z;
  };
  // Traffic signal for cars (3 lamps) and for pedestrians (red/green figure); state 'r' | 'g' (cars also 'y').
  const lamp = (x, y, st) => `<g transform="translate(${x} ${y})"><rect x="-1.5" y="22" width="3" height="16" fill="#777"/><rect x="-7" y="-20" width="14" height="42" rx="4" fill="#222"/><circle cy="-11" r="4.5" fill="${st === 'r' ? '#ff3b30' : '#4a1d1d'}"/><circle cy="1" r="4.5" fill="${st === 'y' ? '#ffb000' : '#4a3d10'}"/><circle cy="13" r="4.5" fill="${st === 'g' ? '#34e36a' : '#173d22'}"/></g>`;
  const pedLamp = (x, y, st) => `<g transform="translate(${x} ${y})"><rect x="-1.5" y="12" width="3" height="14" fill="#777"/><rect x="-7" y="-14" width="14" height="27" rx="3" fill="#222"/><circle cy="-6" r="4" fill="${st === 'r' ? '#ff3b30' : '#4a1d1d'}"/><circle cy="5" r="4" fill="${st === 'g' ? '#34e36a' : '#173d22'}"/></g>`;
  // Straight two-way street (no junction) with a zebra across it at y 200-222.
  function street(extra = '', zeb = true) {
    let dash = '';
    for (let i = 0; i < 400; i += 26) if (i < 190 || i > 226) dash += `<rect x="198" y="${i}" width="4" height="13" fill="${C.line}"/>`;
    let z = ''; if (zeb) for (let x = 164; x < 238; x += 12) z += `<rect x="${x}" y="200" width="7" height="22" fill="${C.walk}"/>`;
    if (!zeb) dash = ''; if (!zeb) for (let i = 0; i < 400; i += 26) dash += `<rect x="198" y="${i}" width="4" height="13" fill="${C.line}"/>`;
    return `<rect width="400" height="400" fill="${C.grass}"/><rect x="40" y="40" width="80" height="110" rx="6" fill="#d9cbb5"/><rect x="290" y="250" width="80" height="110" rx="6" fill="#cfd8e3"/><circle cx="330" cy="70" r="24" fill="#4f9d55"/><circle cx="70" cy="320" r="22" fill="#4f9d55"/>
      <rect x="146" y="0" width="14" height="400" fill="#b9b2a7"/><rect x="240" y="0" width="14" height="400" fill="#b9b2a7"/><rect x="160" y="0" width="80" height="400" fill="${C.road}"/>${dash}${z}${extra}`;
  }
  // Parking strip beside the right-hand lane (x 240-270), y0 to y1, so that a parked car never blocks the lane.
  // bays: y of the lines that mark the spaces. kerb: draw the pavement outside it.
  function parkLane(y0, y1, bays = [], kerb = true) {
    const a = y0 > 0 ? 14 : 0, b = y1 < 400 ? 14 : 0, shape = (w) => `M239 ${y0} L${240 + w} ${y0 + a} V${y1 - b} L239 ${y1} Z`;
    return (kerb ? `<path d="${shape(44)}" fill="#b9b2a7"/>` : '') + `<path d="${shape(30)}" fill="#59616e"/>` + bays.map(y => `<rect x="240" y="${y - 1}" width="30" height="2.500" fill="#fff"/>`).join('') +
      (bays.length ? `<path d="M241 ${bays[0]} V${bays[bays.length - 1]}" stroke="#fff" stroke-width="2.500" stroke-dasharray="7 5"/>` : '');
  }
  // Points on a circle round the centre (200,200); angles in degrees, y down (90 = bottom, 0 = right).
  const arc = (R, a0, a1, n = 24) => [...Array(n + 1).keys()].map(i => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [200 + R * Math.cos(a), 200 + R * Math.sin(a)]; });
  // Roundabout seen from above: ring 50-110 px round the centre, four arms.
  function ring(extra = '') {
    let dash = '';
    for (let i = 0; i < 400; i += 26) { if (i < 80 || i > 310) dash += `<rect x="198" y="${i}" width="4" height="13" fill="${C.line}"/><rect x="${i}" y="198" width="13" height="4" fill="${C.line}"/>`; }
    return `<rect width="400" height="400" fill="${C.grass}"/><circle cx="40" cy="40" r="24" fill="#4f9d55"/><circle cx="360" cy="360" r="22" fill="#4f9d55"/>
      <rect x="160" y="0" width="80" height="400" fill="${C.road}"/><rect x="0" y="160" width="400" height="80" fill="${C.road}"/><circle cx="200" cy="200" r="112" fill="${C.road}"/>${dash}
      <circle cx="200" cy="200" r="50" fill="#5fae63" stroke="#e8e8e8" stroke-width="4"/><circle cx="200" cy="200" r="20" fill="#4f9d55"/>${extra}`;
  }
  const cone = (x, y) => `<polygon points="${x - 5},${y + 6} ${x + 5},${y + 6} ${x},${y - 7}" fill="#ff7a00" stroke="#fff" stroke-width="1.2"/>`;
  function bus(x, y, ang, col, label) {
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><rect x="-34" y="-10" width="72" height="26" rx="5" fill="rgba(0,0,0,.22)"/>
      <rect x="-36" y="-13" width="72" height="26" rx="5" fill="${col}"/><rect x="24" y="-11" width="9" height="22" rx="2" fill="#cfe8ff"/><rect x="-30" y="-9" width="50" height="18" rx="3" fill="rgba(255,255,255,.35)"/>
      <g transform="rotate(${(-ang).toFixed(1)})"><circle r="10" cx="0" cy="-26" fill="#fff" stroke="${col}" stroke-width="2.5"/><text x="0" y="-22" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">${label}</text></g></g>`;
  }
  // Stop line in the right-hand lane of an arm of the junction drawing.
  const stopLine = (arm) => ({ S: '<rect x="202" y="242" width="38" height="6" fill="#fff"/>', N: '<rect x="160" y="152" width="38" height="6" fill="#fff"/>', W: '<rect x="152" y="202" width="6" height="38" fill="#fff"/>', E: '<rect x="242" y="160" width="6" height="38" fill="#fff"/>' })[arm];
  // ---- what the driver sees through the windscreen: (x, y) is the point on the road, k the size ----
  const rearCar = (x, y, k, col, o = {}) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="1" rx="36" ry="5" fill="rgba(0,0,0,.3)"/><rect x="-28" y="-10" width="11" height="12" rx="3" fill="#111"/><rect x="17" y="-10" width="11" height="12" rx="3" fill="#111"/><path d="M-20 -46 H20 L27 -28 H-27 Z" fill="${col}"/><path d="M-17 -43 H17 L22 -29 H-22 Z" fill="#26364d"/><rect x="-32" y="-29" width="64" height="24" rx="6" fill="${col}"/><rect x="-30" y="-24" width="${o.brake ? 14 : 11}" height="8" rx="2" fill="${o.brake ? '#ff2a2a' : '#a30d1c'}"/><rect x="${o.brake ? 16 : 19}" y="-24" width="${o.brake ? 14 : 11}" height="8" rx="2" fill="${o.brake ? '#ff2a2a' : '#a30d1c'}"/>${o.brake ? '<rect x="-7" y="-41" width="14" height="3" rx="1" fill="#ff2a2a"/>' : ''}<rect x="-9" y="-16" width="18" height="6" rx="1" fill="#fff"/></g>`;
  const frontCar = (x, y, k, col) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="1" rx="36" ry="5" fill="rgba(0,0,0,.3)"/><rect x="-28" y="-10" width="11" height="12" rx="3" fill="#111"/><rect x="17" y="-10" width="11" height="12" rx="3" fill="#111"/><path d="M-20 -46 H20 L27 -28 H-27 Z" fill="${col}"/><path d="M-18 -44 H18 L24 -29 H-24 Z" fill="#cfe8ff"/><rect x="-32" y="-29" width="64" height="24" rx="7" fill="${col}"/><circle cx="-23" cy="-19" r="6" fill="#fff6b0" stroke="rgba(0,0,0,.4)"/><circle cx="23" cy="-19" r="6" fill="#fff6b0" stroke="rgba(0,0,0,.4)"/><rect x="-12" y="-21" width="24" height="7" rx="2" fill="#222"/></g>`;
  const rearBike = (x, y, k, col = '#ff7a00') => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="10" ry="3" fill="rgba(0,0,0,.3)"/><rect x="-2" y="-22" width="4" height="22" rx="2" fill="#111"/><path d="M-14 -32 H14" stroke="#222" stroke-width="3" stroke-linecap="round"/><path d="M-4 -26 L-6 -9 M4 -26 L6 -14" stroke="#2b3a67" stroke-width="5" stroke-linecap="round"/><path d="M-7 -46 L-13 -33 M7 -46 L13 -33" stroke="${col}" stroke-width="4.500" stroke-linecap="round"/><rect x="-8" y="-50" width="16" height="26" rx="6" fill="${col}"/><circle cy="-57" r="6.500" fill="#ffd8b0"/><path d="M-7.500 -57 A7.500 7.500 0 0 1 7.500 -57 Z" fill="#1d6fdc"/><circle cy="-21" r="2.500" fill="#ff2a2a"/></g>`;
  const rearHorse = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="16" ry="4" fill="rgba(0,0,0,.3)"/><path d="M-8 -22 V0 M8 -22 V0" stroke="#5a3418" stroke-width="6" stroke-linecap="round"/><path d="M5 -58 q7 -14 3 -20 l-9 3 l-4 16 z" fill="#6b4020"/><ellipse cy="-34" rx="15" ry="19" fill="#7a4a24"/><path d="M0 -46 q-6 16 0 34 q6 -18 0 -34" fill="#2b1a0d"/><path d="M-9 -56 L-17 -30 M9 -56 L17 -30" stroke="#e9e2d0" stroke-width="6" stroke-linecap="round"/><path d="M-17 -30 v9 M17 -30 v9" stroke="#111" stroke-width="6" stroke-linecap="round"/><rect x="-9" y="-80" width="18" height="28" rx="6" fill="#d8ff3e" stroke="#7a8f00"/><circle cy="-87" r="6.500" fill="#ffd8b0"/><path d="M-8 -87 A8 8 0 0 1 8 -87 Z" fill="#111"/></g>`;
  const fir = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-10" width="6" height="10" fill="#5a3b22"/><path d="M0 -70 L18 -36 H10 L24 -10 H-24 L-10 -36 H-18 Z" fill="#2d5233"/></g>`;
  // Dashed red "forbidden" path with a cross.
  const banned = (d, x, y) => `<path d="${d}" stroke="#ff3b30" stroke-width="4" stroke-dasharray="8 6" fill="none"/><g transform="translate(${x} ${y})"><circle r="13" fill="#fff" stroke="#ff3b30" stroke-width="3"/><path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#ff3b30" stroke-width="3.5" stroke-linecap="round"/></g>`;
  // Speed limit sign (C31) with any figure.
  const limitSign = (n, x, y, s) => `<g transform="translate(${x} ${y})"><rect x="-1.500" y="0" width="3" height="${s / 2 + 18}" fill="#777"/><circle r="${s / 2}" fill="#ffcd00"/><circle r="${s / 2 - 2.500}" fill="none" stroke="#d6202f" stroke-width="5"/><text y="${(s * .17).toFixed(1)}" text-anchor="middle" font-size="${(s * .46).toFixed(1)}" font-weight="800" fill="#111" font-family="Arial,sans-serif">${n}</text></g>`;
  // Measured distance between two points: arrow at both ends and the figure in a badge beside the line.
  const dim = (x1, y1, x2, y2, txt, bx, by) => {
    const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, w = 14 + String(txt).length * 9.5, tip = (x, y, r) => `<path d="M0 0 L-9 -5 L-9 5 Z" transform="translate(${x} ${y}) rotate(${r})" fill="#ffcd00"/>`;
    return `<g><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffcd00" stroke-width="3"/>${tip(x2, y2, a)}${tip(x1, y1, a + 180)}<rect x="${bx - w / 2}" y="${by - 13}" width="${w}" height="26" rx="8" fill="#fff" stroke="#b98900" stroke-width="2"/><text x="${bx}" y="${by + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#111" font-family="Arial,sans-serif">${txt}</text></g>`;
  };
  const bikeLane = `<rect x="240" y="245" width="14" height="155" fill="#b8473f"/><rect x="254" y="245" width="2" height="155" fill="#fff"/>`;

  // Cycle crossing over the two-way street (road x 160-240): speed table, squares (M16) and give way lines (M14), whose tips point at the approaching driver.
  const cycleOver = (y) => `<rect x="160" y="${y - 22}" width="80" height="66" fill="#565e6b"/><path d="M160 ${y - 22} H240 M160 ${y + 44} H240" stroke="#8b93a0" stroke-width="2"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${161 + i * 10.3}" y="${y - 3}" width="6" height="6" fill="#fff"/><rect x="${161 + i * 10.3}" y="${y + 19}" width="6" height="6" fill="#fff"/>`).join('') +
    [0, 1, 2, 3].map(i => `<path d="M${203 + i * 9} ${y + 31} h7 l-3.500 9 Z M${162 + i * 9} ${y - 9} h7 l-3.500 -9 Z" fill="#fff"/>`).join('');
  // Police officer at the centre of the junction. front: facing A with a raised palm and the other arm out (P1 with P2); otherwise turned
  // to the side, facing B's road, so the same stop sign now holds B and frees A.
  const officer = (front) => `<g transform="translate(${front ? 178 : 174} 176)"><ellipse cx="0" cy="20" rx="12" ry="4" fill="rgba(0,0,0,.25)"/>` + (front
    ? `<circle cy="-22" r="6" fill="#ffd8b0" stroke="#222" stroke-width="1.5"/><rect x="-6" y="-29" width="12" height="4" fill="#1a2a55"/><rect x="-7" y="-15" width="14" height="20" rx="3" fill="#d7ff3a" stroke="#1a2a55" stroke-width="1.5"/><path d="M7 -12 L9 -40" stroke="#1a2a55" stroke-width="3" stroke-linecap="round"/><g transform="translate(9 -47)"><path d="M-6 8 V-3 M-3 6 V-8 M1 6 V-9 M5 6 V-7 M8 8 L10 1" stroke="#ffd8b0" stroke-width="3.2" stroke-linecap="round"/><rect x="-6" y="0" width="13" height="10" rx="4" fill="#ffd8b0" stroke="#222" stroke-width="1"/></g><path d="M-7 -12 L-30 -12" stroke="#1a2a55" stroke-width="3" stroke-linecap="round"/><circle cx="-33" cy="-12" r="3.5" fill="#ffd8b0" stroke="#222" stroke-width="1.2"/><rect x="-6" y="5" width="5" height="14" fill="#1a2a55"/><rect x="1" y="5" width="5" height="14" fill="#1a2a55"/>`
    : `<circle cy="-22" r="6" fill="#ffd8b0" stroke="#222" stroke-width="1.5"/><path d="M-6 -22 l-3 2 l3 1 Z" fill="#ffd8b0" stroke="#222" stroke-width="1"/><path d="M-10 -25 H6 V-29 H-5 Z" fill="#1a2a55"/><rect x="-5" y="-15" width="10" height="20" rx="3" fill="#d7ff3a" stroke="#1a2a55" stroke-width="1.5"/><path d="M-2 -12 L-16 -26" stroke="#1a2a55" stroke-width="3" stroke-linecap="round"/><rect x="-21" y="-39" width="6" height="14" rx="3" fill="#ffd8b0" stroke="#222" stroke-width="1"/><rect x="-4" y="5" width="4" height="14" fill="#1a2a55"/><rect x="0" y="5" width="4" height="14" fill="#1a2a55"/><path d="M-6 19 h6" stroke="#111" stroke-width="3" stroke-linecap="round"/>`) + `</g>`;

  // ---- junction scenarios ----
  // actors: {id, kind:'car'|'ped'|'bike', from, to, col, siren}; order: groups of ids in the right order.
  const T = (sv, es, en) => ({ sv, es, en });
  const CROSS = [
    { id: 'right', title: T('Högerregeln', 'La regla de la derecha', 'The right-hand rule'),
      bg: junction(), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946' }, { id: 'B', from: 'E', to: 'W', col: '#1d6fdc' }],
      order: [['B'], ['A']],
      ex: T('Inga skyltar eller signaler: högerregeln gäller. B kommer från A:s högra sida, så A väjer.', 'Sin señales ni semáforos rige la regla de la derecha. B viene por la derecha de A, así que A cede.', 'No signs or signals: the right-hand rule applies. B comes from A\'s right, so A gives way.'), src: 'TF' },
    { id: 'yield', title: T('Väjningsplikt slår högerregeln', 'El ceda el paso manda sobre la regla de la derecha', 'Give way beats the right-hand rule'),
      bg: junction(signAt('yield', 262, 268)), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', blink: 0 }, { id: 'B', from: 'W', to: 'E', col: '#1d6fdc' }],
      order: [['B'], ['A']],
      ex: T('A har märket väjningsplikt. Därför väjer A för B, trots att B kommer från vänster.', 'A tiene la señal de ceda el paso. Por eso A cede a B, aunque B venga por la izquierda.', 'A has a give way sign, so A gives way to B even though B comes from the left.'), src: 'VMF' },
    { id: 'left', title: T('Vänstersväng mot mötande', 'Giro a la izquierda con tráfico de frente', 'Turning left across oncoming traffic'),
      bg: junction(), actors: [{ id: 'A', from: 'S', to: 'W', col: '#e63946', blink: 'L' }, { id: 'B', from: 'N', to: 'S', col: '#1d6fdc' }],
      order: [['B'], ['A']],
      ex: T('A svänger vänster och korsar B:s väg. Den som svänger vänster väjer för mötande trafik.', 'A gira a la izquierda y cruza la trayectoria de B. Quien gira a la izquierda cede al que viene de frente.', 'A turns left across B\'s path. When turning left you give way to oncoming traffic.'), src: 'TF' },
    { id: 'ped', title: T('Övergångsställe', 'Paso de peatones', 'Pedestrian crossing'),
      bg: junction(zebra('S') + signAt('crossing', 128, 250, 30) + signAt('crossing', 274, 250, 30)), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', wait: 120, go: 2.4 }, { id: 'P', kind: 'ped', path: [[140, 262], [262, 262]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('Vid obevakat övergångsställe ska föraren väja för gående som är på väg ut eller går över.', 'En un paso sin semáforo el conductor cede a los peatones que cruzan o van a cruzar.', 'At an uncontrolled crossing the driver gives way to pedestrians crossing or about to.'), src: 'TF' },
    { id: 'pedR', title: T('Högersväng mot övergångsställe', 'Giro a la derecha hacia un paso de peatones', 'Right turn into a crossing'),
      bg: junction(zebraArm('E') + lamp(262, 290, 'g') + pedLamp(288, 140, 'g')), actors: [{ id: 'A', from: 'S', to: 'E', col: '#e63946', blink: 'R', go: 2.6 }, { id: 'P', kind: 'ped', path: [[261, 140], [261, 262]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('A har grönt och svänger höger. P har också grönt och går över övergångsstället som A ska passera. Efter en sväng ska föraren köra med låg hastighet och väja för gående som är ute på eller just ska gå ut på ett bevakat övergångsställe (TF 3 kap. 60 §).', 'A tiene verde y gira a la derecha. P también tiene verde y cruza el paso que A va a atravesar. Después de girar, el conductor debe ir despacio y ceder el paso a los peatones que están cruzando o a punto de cruzar un paso con semáforo (TF cap. 3 § 60).', 'A has green and turns right. P also has green and is crossing where A is heading. After turning, a driver must go slowly and give way to pedestrians on or about to step onto a signal-controlled crossing (TF ch. 3 § 60).'), src: 'TF' },
    { id: 'pedRed', title: T('Gående har rött', 'El peatón tiene rojo', 'Pedestrian has red'),
      // the signals change after A has left: P steps out only on green
      bg: (t) => junction(zebraArm('E') + lamp(262, 290, t < 2.4 ? 'g' : t < 3.2 ? 'y' : 'r') + pedLamp(288, 140, t < 3.8 ? 'r' : 'g')), actors: [{ id: 'A', from: 'S', to: 'E', col: '#e63946', blink: 'R', go: 0 }, { id: 'P', kind: 'ped', path: [[261, 140], [261, 262]], go: 4.2 }],
      order: [['A'], ['P']], dur: 7.6,
      ex: T('A har grönt och P har rött och väntar. Då får A köra först. P går över när gångsignalen har slagit om till grönt. Väjningsplikten gäller gående som gått ut "på rätt sätt", alltså på grönt. A ska ändå köra lugnt efter svängen och vara beredd att stanna (TF 3 kap. 60 §).', 'A tiene verde y P tiene rojo y espera. Entonces A pasa primero. P cruza cuando su semáforo se pone en verde. La obligación de ceder es con los peatones que cruzan «de forma correcta», o sea con verde. Aun así, A debe ir despacio tras el giro y estar listo para frenar (TF cap. 3 § 60).', 'A has green and P has red and is waiting, so A goes first. P crosses when the pedestrian signal turns green. The duty to give way covers pedestrians who stepped out "correctly", that is on green. A should still drive slowly after the turn and be ready to stop (TF ch. 3 § 60).'), src: 'TF' },
    { id: 'pedLate', title: T('Grönt, men någon går kvar', 'Verde, pero aún hay alguien cruzando', 'Green, but someone is still crossing'),
      bg: junction(zebraArm('S') + lamp(262, 300, 'g') + pedLamp(140, 236, 'r')), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', wait: 120, go: 1.8 }, { id: 'P', kind: 'ped', path: [[176, 262], [262, 262]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('Ljuset har just slagit om: A har fått grönt, men P gick ut på grönt och är fortfarande på övergångsstället. Föraren ska låta P gå klart, även med grönt ljus (TF 3 kap. 60 §).', 'El semáforo acaba de cambiar: A tiene verde, pero P empezó a cruzar con verde y aún está en el paso. El conductor debe dejar que P termine de cruzar, aunque tenga verde (TF cap. 3 § 60).', 'The lights have just changed: A has green, but P stepped out on green and is still on the crossing. The driver must let P finish crossing, even on green (TF ch. 3 § 60).'), src: 'TF' },
    { id: 'pedL', title: T('Vänstersväng och gående', 'Giro a la izquierda y peatón', 'Left turn and pedestrian'),
      bg: junction(zebraArm('W') + signAt('crossing', 112, 262, 30)), actors: [{ id: 'A', from: 'S', to: 'W', col: '#e63946', blink: 'L', go: 2.2 }, { id: 'P', kind: 'ped', path: [[139, 262], [139, 140]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('Det finns ett obevakat övergångsställe (utan ljus) på vägen A svänger in på. A har väjningsplikt mot gående som är ute på eller just ska gå ut på det. Titta åt det håll du svänger innan du kör (TF 3 kap. 61 §).', 'En la calle a la que gira A hay un paso de peatones sin semáforo. A debe ceder el paso a quien está cruzando o va a cruzar. Mira hacia donde giras antes de avanzar (TF cap. 3 § 61).', 'There is an uncontrolled crossing (no lights) on the road A turns into. A must give way to pedestrians on it or about to step onto it. Look where you are turning before you go (TF ch. 3 § 61).'), src: 'TF' },
    { id: 'pedBike', title: T('Leder cykeln', 'Lleva la bici a mano', 'Walking the bike'),
      bg: junction(zebra('S') + signAt('crossing', 100, 262, 30) + signAt('crossing', 300, 262, 30)), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', wait: 108, go: 2.2 }, { id: 'P', kind: 'ped', led: 1, path: [[266, 238], [144, 238]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('P leder sin cykel och räknas då som gående (TF 1 kap. 4 §). Vid ett obevakat övergångsställe har A väjningsplikt mot P (TF 3 kap. 61 §). Den regeln gäller gående, inte den som cyklar över.', 'P lleva la bici a mano y por eso cuenta como peatón (TF cap. 1 § 4). En un paso sin semáforo, A debe cederle el paso (TF cap. 3 § 61). Esa regla es para peatones, no para quien cruza montado en la bici.', 'P is walking the bike, so P counts as a pedestrian (TF ch. 1 § 4). At an uncontrolled crossing, A must give way to P (TF ch. 3 § 61). That rule covers pedestrians, not someone riding across.'), src: 'TF' },
    { id: 'pedPass', title: T('Bil stannar före övergångsstället', 'Un coche para antes del paso', 'Car stopped before the crossing'),
      bg: street(banned('M 215 318 C 190 300, 185 285, 185 240', 185, 262) + signAt('crossing', 272, 180, 30)), actors: [{ id: 'B', col: '#1d6fdc', path: [[215, 430], [215, -40]], wait: 165, go: 1.9 }, { id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 95, go: 2.5 }, { id: 'P', kind: 'ped', path: [[262, 211], [140, 211]], go: 0 }],
      order: [['P'], ['B'], ['A']], dur: 6.4,
      ex: T('B har stannat före övergångsstället, och bakom B kan en gående vara dold. A får inte köra om strax före eller på ett obevakat övergångsställe (TF 3 kap. 40 §). P går först, sedan kör B och A.', 'B se ha detenido antes del paso, y detrás de B puede haber un peatón escondido. A no puede adelantar justo antes ni sobre un paso sin semáforo (TF cap. 3 § 40). Primero cruza P, luego siguen B y A.', 'B has stopped before the crossing, and a pedestrian may be hidden behind B. A must not overtake just before or on an uncontrolled crossing (TF ch. 3 § 40). P crosses first, then B and A drive on.'), src: 'TF' },
    { id: 'rbIn', title: T('In i cirkulationsplatsen', 'Entrar en la rotonda', 'Entering a roundabout'),
      bg: ring(signAt('yield', 262, 345, 30) + signAt('round', 262, 300, 30)), actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, 330], ...arc(80, 72, -80), [216, 90], [216, -40]], wait: 90, go: 1.8 }, { id: 'B', col: '#1d6fdc', path: [...arc(80, 165, 12), [300, 215], [440, 215]], wait: 0, go: 0 }],
      order: [['B'], ['A']],
      ex: T('Den som kör in i en cirkulationsplats har väjningsplikt mot alla fordon som redan är i cirkulationen (TF 3 kap. 22 §). B är redan inne, så A väntar. I cirkulationsplatsen kör man moturs (3 kap. 13 §).', 'Quien entra en una rotonda debe ceder el paso a todos los vehículos que ya circulan por ella (TF cap. 3 § 22). B ya está dentro, así que A espera. En la rotonda se circula en sentido antihorario (cap. 3 § 13).', 'A driver entering a roundabout must give way to every vehicle already in it (TF ch. 3 § 22). B is already inside, so A waits. You drive anticlockwise in a roundabout (ch. 3 § 13).'), src: 'TF' },
    { id: 'rbPed', title: T('Ut ur cirkulationsplatsen', 'Salir de la rotonda', 'Leaving a roundabout'),
      bg: ring(zebraArm('E').replace(/x="250"/g, 'x="326"') + signAt('crossing', 372, 262, 30)), actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [...arc(80, 175, 12), [300, 215], [440, 215]], wait: 0, go: 1.0 }, { id: 'P', kind: 'ped', path: [[337, 140], [337, 262]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('A blinkar höger och ska lämna cirkulationsplatsen. På utfarten finns ett obevakat övergångsställe, och där har A väjningsplikt mot gående som är ute på eller just ska gå ut på det (TF 3 kap. 61 §).', 'A pone el intermitente derecho para salir de la rotonda. En la salida hay un paso de peatones sin semáforo, y allí A debe ceder el paso a quien cruza o va a cruzar (TF cap. 3 § 61).', 'A signals right to leave the roundabout. There is an uncontrolled crossing on the exit, and A must give way to pedestrians on it or about to step onto it (TF ch. 3 § 61).'), src: 'TF' },
    { id: 'zip', title: T('Körfälten går ihop (blixtlås)', 'Los carriles se juntan (cremallera)', 'Lanes merge (zip)'),
      bg: `<rect width="400" height="400" fill="${C.grass}"/><rect x="140" y="0" width="120" height="400" fill="${C.road}"/><polygon points="140,0 200,0 200,120 140,210" fill="${C.grass}"/><rect x="126" y="0" width="14" height="400" fill="#b9b2a7"/>` + [...Array(8).keys()].map(i => `<rect x="198" y="${215 + i * 26}" width="4" height="13" fill="${C.line}"/>`).join('') + signAt('merge', 300, 300, 34),
      actors: [{ id: 'B', col: '#1d6fdc', path: [[230, 430], [230, -40]], wait: 190, go: 0 }, { id: 'A', col: '#e63946', blink: 'R', path: [[170, 430], [170, 230], [230, 130], [230, -40]], wait: 160, go: 0.55 }, { id: 'C', col: '#2a9d4b', path: [[230, 430], [230, -40]], wait: 95, go: 1.3 }],
      order: [['B'], ['A'], ['C']], dur: 6,
      ex: T('Två körfält blir ett. Båda förarna ska anpassa sig med ömsesidig hänsyn (TF 3 kap. 44 §, märket E15 Sammanvävning). Ingen av dem har förtur enligt lag. Blixtlåset är ett praktiskt råd: den som ligger först kör först, sedan varannan bil. B kör, sedan A, som blinkar höger, sedan C.', 'Dos carriles se convierten en uno. Ambos conductores deben adaptarse con consideración mutua (TF cap. 3 § 44, señal E15). La ley no da preferencia a ninguno. La cremallera es un consejo práctico: pasa primero quien va delante y luego uno y uno. Pasa B, luego A con el intermitente derecho y luego C.', 'Two lanes become one. Both drivers must adapt with mutual consideration (TF ch. 3 § 44, sign E15 Merge). The law gives neither of them priority. The zip is practical advice: whoever is ahead goes first, then one car from each lane. B goes, then A, signalling right, then C.'), src: 'TF' },
    { id: 'parkOut', title: T('Ut från en parkering', 'Salir de un aparcamiento', 'Leaving a car park'),
      bg: street(`<rect x="254" y="140" width="146" height="120" fill="#8a919c"/>` + [0, 1, 2, 3].map(i => `<rect x="${300 + i * 26}" y="140" width="3" height="34" fill="#fff"/><rect x="${300 + i * 26}" y="226" width="3" height="34" fill="#fff"/>`).join('') + parked(313, 160, -90, '#7b8794') + parked(339, 240, 90, '#2a9d4b') + parked(365, 160, -90, '#f2b705') + signAt('parking', 372, 110, 28), false),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [[352, 200], [258, 200], [215, 160], [215, -40]], wait: 40, go: 1.5 }, { id: 'B', col: '#1d6fdc', path: [[215, 430], [215, -40]], wait: 90, go: 0 }],
      order: [['B'], ['A']],
      ex: T('A kör ut på vägen från en parkeringsplats. Då har A väjningsplikt mot alla fordon vars kurs A korsar eller kör in i (TF 3 kap. 21 §). Det gäller även fast B kommer från vänster, högerregeln gäller inte här.', 'A sale a la calle desde un aparcamiento. Entonces A debe ceder el paso a todo vehículo con el que se cruce (TF cap. 3 § 21). Aunque B venga por la izquierda, aquí no rige la regla de la derecha.', 'A is driving out onto the road from a car park, so A must give way to every vehicle whose path it crosses (TF ch. 3 § 21). This applies even though B comes from the left: the right-hand rule does not apply here.'), src: 'TF' },
    { id: 'busLaneSc', title: T('Svänga över ett bussfält', 'Girar cruzando un carril bus', 'Turning across a bus lane'),
      bg: `<rect width="400" height="400" fill="${C.grass}"/><rect x="146" y="0" width="14" height="400" fill="#b9b2a7"/><rect x="240" y="0" width="14" height="140" fill="#b9b2a7"/><rect x="240" y="196" width="14" height="204" fill="#b9b2a7"/><rect x="160" y="0" width="80" height="400" fill="${C.road}"/><rect x="240" y="140" width="160" height="56" fill="${C.road}"/>` + [...Array(16).keys()].map(i => i * 26).filter(y => y < 130 || y > 200).map(y => `<rect x="198" y="${y}" width="5" height="13" fill="#f4f4f4"/>`).join('') + `<text x="220" y="292" text-anchor="middle" font-family="Arial" font-weight="900" font-size="13" fill="#f4f4f4" transform="rotate(-90 220 292)">BUSS</text><text x="220" y="80" text-anchor="middle" font-family="Arial" font-weight="900" font-size="13" fill="#f4f4f4" transform="rotate(-90 220 80)">BUSS</text><rect x="290" y="250" width="80" height="110" rx="6" fill="#cfd8e3"/><rect x="40" y="40" width="80" height="110" rx="6" fill="#d9cbb5"/>` + signAt('busLane', 272, 300, 30),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [[180, 430], [180, 250], [196, 214], [222, 190], [262, 178], [440, 178]], wait: 130, go: 2.6 }, { id: 'B', kind: 'bus', col: '#f2b705', path: [[220, 470], [220, -80]], wait: 112, go: 0.2 }],
      order: [['B'], ['A']],
      ex: T('Det högra körfältet är bussfält (märke D10). Där får bara fordon i linjetrafik köra, och cykel och moped klass II när fältet ligger till höger (TF 8 kap. 2 §). Andra fordon får bara korsa det (3 kap. 10 §), till exempel för att svänga. A ska svänga höger över bussfältet. Det får bara ske utan fara eller onödigt hinder (3 kap. 43 §), så A väntar på bussen B.', 'El carril derecho es un carril bus (señal D10). Solo pueden circular vehículos de línea y, si el carril está a la derecha, bicicletas y ciclomotores clase II (TF cap. 8 § 2). Los demás solo pueden cruzarlo (cap. 3 § 10), por ejemplo para girar. A quiere girar a la derecha cruzando el carril bus. Solo puede hacerlo sin peligro ni molestias (cap. 3 § 43), así que espera al autobús B.', 'The right-hand lane is a bus lane (sign D10). Only scheduled-service vehicles may drive in it, plus bicycles and class II mopeds when it is on the right (TF ch. 8 § 2). Other vehicles may only cross it (ch. 3 § 10), for example to turn. A wants to turn right across the bus lane. That may only be done without danger or unnecessary obstruction (ch. 3 § 43), so A waits for bus B.'), src: 'TF' },
    { id: 'parkPar', title: T('Någon ska backa in och fickparkera', 'Alguien va a aparcar en línea', 'Someone is reversing into a parallel space'),
      bg: street(`<rect x="240" y="0" width="24" height="400" fill="#6b7380"/><rect x="264" y="0" width="12" height="400" fill="#b9b2a7"/>` + [60, 130, 220, 290, 360].map(y => `<rect x="240" y="${y}" width="24" height="2" fill="#f4f4f4"/>`).join('') + parked(252, 95, -90, '#7b8794') + parked(252, 325, -90, '#2a9d4b'), false),
      actors: [{ id: 'A', col: '#e63946', revTo: 999, revBlink: true, blink: 'R', stay: true, path: [[222, 112], [222, 148], [234, 168], [248, 186], [252, 206]], wait: 0, go: 3.6, slow: 0.35 }, { id: 'B', col: '#1d6fdc', path: [[215, 470], [215, 260], [186, 214], [186, 100], [215, 50], [215, -40]], wait: 130, go: 0.4 }],
      order: [['B'], ['A']], dur: 9,
      ex: T('A har stannat, blinkar höger och ska backa in mellan bilarna. Den som backar får bara göra det utan fara eller hinder för andra (TF 3 kap. 46 §), så A väntar tills B har passerat. B får köra förbi om det kan ske säkert och inget möter, men ska hålla avstånd och inte köra upp tätt bakom A, så att A får plats (3 kap. 2 § och 2 kap. 1 §). Är det trångt eller möte: vänta en stund.', 'A ha parado, pone el intermitente derecho y va a meterse marcha atrás entre los coches. Solo se puede ir marcha atrás sin peligro ni molestias para otros (TF cap. 3 § 46), así que A espera a que pase B. B puede adelantarlo si es seguro y no viene nadie de frente, pero debe dejar distancia y no pegarse detrás de A, para que tenga sitio (cap. 3 § 2 y cap. 2 § 1). Si está estrecho o viene alguien: espera un momento.', 'A has stopped, signals right and is about to reverse in between the cars. Reversing is only allowed without danger or obstruction to others (TF ch. 3 § 46), so A waits until B has passed. B may pass if it is safe and nothing is coming, but should keep a distance and not drive up close behind A, so A has room (ch. 3 § 2 and ch. 2 § 1). If it is narrow or traffic is coming: wait a moment.'), src: 'TF' },
    { id: 'narrow', title: T('Smalt förbi ett hinder', 'Estrechamiento por obras', 'Narrow gap past an obstacle'),
      bg: street(`<rect x="204" y="170" width="34" height="62" rx="4" fill="#f2b705" opacity=".35"/>` + [175, 190, 205, 220].map(y => cone(221, y)).join('') + signAt('yieldOnc', 272, 300, 30) + signAt('oncYield', 128, 100, 30), false),
      actors: [{ id: 'A', col: '#e63946', blink: 'L', path: [[215, 430], [215, 280], [185, 245], [185, 160], [215, 125], [215, -40]], wait: 140, go: 2.4 }, { id: 'B', col: '#1d6fdc', path: [[185, -30], [185, 430]], wait: 72, go: 0 }],
      order: [['B'], ['A']],
      ex: T('A har märket B6 Väjningsplikt mot mötande trafik. A får inte köra förbi hindret om det hindrar mötande B, så A väntar (Vägmärkesförordningen 2 kap. 6 §). B har märket B7 Mötande trafik har väjningsplikt.', 'A tiene la señal B6 «ceda el paso al tráfico de frente». No puede pasar el estrechamiento si molesta a B, que viene de frente, así que espera (VMF cap. 2 § 6). B tiene la señal B7, que le da preferencia.', 'A has sign B6 Give way to oncoming traffic. A may not pass the obstacle if that would hinder oncoming B, so A waits (VMF ch. 2 § 6). B has sign B7 Oncoming traffic gives way.'), src: 'VMF' },
    { id: 'bus', title: T('Bussen lämnar hållplatsen', 'El autobús sale de la parada', 'Bus leaving the stop'),
      bg: street(`<path d="M240 120 L262 140 L262 270 L240 290 Z" fill="${C.road}"/><rect x="236" y="140" width="4" height="130" fill="#fff" opacity=".7"/>` + signAt('busStop', 286, 150, 28) + signAt('speed30', 128, 330, 30), false),
      actors: [{ id: 'B', kind: 'bus', col: '#f2b705', blink: 'L', path: [[248, 245], [248, 215], [215, 150], [215, -60]], wait: 0, go: 1.0, slow: 0.75 }, { id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 40, go: 2.6 }],
      order: [['B'], ['A']],
      ex: T('Bussen blinkar för att lämna hållplatsen. Där högsta tillåtna hastighet är 50 km/h eller lägre ska A sakta ner och ge bussen möjlighet att köra ut, och stanna om det behövs (TF 3 kap. 45 §). Bussföraren ska ändå vara särskilt försiktig.', 'El autobús pone el intermitente para salir de la parada. Donde el límite es 50 km/h o menos, A debe frenar y dejarle salir, y parar si hace falta (TF cap. 3 § 45). Aun así, el conductor del autobús debe tener especial cuidado.', 'The bus signals to leave the stop. Where the limit is 50 km/h or lower, A must slow down and let the bus pull out, stopping if needed (TF ch. 3 § 45). The bus driver must still take special care.'), src: 'TF' },
    { id: 'rbTwo', title: T('Cirkulationsplats med två körfält', 'Rotonda de dos carriles', 'Two-lane roundabout'),
      bg: ring([...Array(36).keys()].map(i => { const a = i * 10 * Math.PI / 180; return `<circle cx="${(200 + 81 * Math.cos(a)).toFixed(1)}" cy="${(200 + 81 * Math.sin(a)).toFixed(1)}" r="2" fill="#f4f4f4"/>`; }).join('')),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [...arc(65, 150, 25), [287, 212], [305, 215], [440, 215]], wait: 0, go: 1.4 }, { id: 'B', col: '#1d6fdc', path: [...arc(97, 120, -80), [216, 90], [216, -40]], wait: 0, go: 0 }],
      order: [['B'], ['A']],
      ex: T('A kör i det inre körfältet och ska ut. Då måste A byta till det yttre körfältet, där B kör vidare. Ett körfältsbyte får bara göras utan fara eller onödigt hinder för andra (TF 3 kap. 43 §), så A väntar på B. A blinkar höger i god tid innan avfarten (3 kap. 65 §).', 'A va por el carril interior y quiere salir. Para eso tiene que pasar al carril exterior, por donde sigue B. Solo se puede cambiar de carril sin peligro ni molestias para otros (TF cap. 3 § 43), así que A espera a B. A pone el intermitente derecho con tiempo antes de la salida (cap. 3 § 65).', 'A is in the inner lane and wants to exit, so A must move into the outer lane, where B is driving on. A lane change may only be made without danger or unnecessary obstruction to others (TF ch. 3 § 43), so A waits for B. A signals right in good time before the exit (ch. 3 § 65).'), src: 'TF' },
    { id: 'rbEnter2', title: T('In i en cirkulationsplats med två körfält', 'Entrar en una rotonda de dos carriles', 'Entering a two-lane roundabout'),
      bg: ring([...Array(36).keys()].map(i => { const a = i * 10 * Math.PI / 180; return `<circle cx="${(200 + 81 * Math.cos(a)).toFixed(1)}" cy="${(200 + 81 * Math.sin(a)).toFixed(1)}" r="2" fill="#f4f4f4"/>`; }).join('') + signAt('yield', 262, 345, 30)),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [[215, 430], [215, 330], ...arc(97, 75, 15), [305, 215], [440, 215]], wait: 90, go: 1.9 }, { id: 'B', col: '#1d6fdc', path: [...arc(65, 170, -60), [208, 108], [216, 90], [216, -40]], wait: 0, go: 0 }],
      order: [['B'], ['A']],
      ex: T('Den som kör in i en cirkulationsplats har väjningsplikt mot varje fordon som är i cirkulationen (TF 3 kap. 22 §). Det gäller även B i det inre körfältet, så A väntar tills B har passerat. Sedan kör A in i det yttre körfältet och blinkar höger före avfarten (3 kap. 65 §).', 'Quien entra en una rotonda debe ceder el paso a todo vehículo que ya está dentro (TF cap. 3 § 22). También a B, aunque vaya por el carril interior, así que A espera a que B pase. Luego A entra por el carril exterior y pone el intermitente derecho antes de la salida (cap. 3 § 65).', 'A driver entering a roundabout must give way to every vehicle already in it (TF ch. 3 § 22). That includes B in the inner lane, so A waits until B has passed. Then A enters the outer lane and signals right before the exit (ch. 3 § 65).'), src: 'TF' },
    { id: 'rbLight', title: T('Cirkulationsplats med trafiksignaler', 'Rotonda con semáforos', 'Roundabout with traffic lights'),
      bg: (t) => ring('<rect x="202" y="322" width="38" height="6" fill="#fff"/><rect x="72" y="202" width="6" height="38" fill="#fff"/>' + lamp(262, 332, t < 4.4 ? 'r' : 'g') + lamp(84, 266, t < 2 ? 'g' : t < 2.8 ? 'y' : 'r')),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, 330], ...arc(80, 72, -80), [216, 90], [216, -40]], wait: 80, go: 4.8 }, { id: 'B', col: '#1d6fdc', path: [[-30, 215], [92, 215], ...arc(80, 168, 100), [186, 292], [186, 440]], wait: 78, go: 0.4 }],
      order: [['B'], ['A']], dur: 8.6,
      ex: T('Infarterna har trafiksignaler. A har rött och får inte passera stopplinjen (Vägmärkesförordningen 3 kap. 6 §), även om cirkulationen ser tom ut. B har grönt och kör in. A kör först när det blir grönt, och väjer då för fordon som redan är i cirkulationen (TF 3 kap. 22 §).', 'Las entradas tienen semáforos. A tiene rojo y no puede pasar la línea de detención (VMF cap. 3 § 6), aunque la rotonda parezca vacía. B tiene verde y entra. A sigue solo cuando se pone en verde, y entonces cede el paso a quien ya esté dentro (TF cap. 3 § 22).', 'The entries have traffic lights. A has red and may not pass the stop line (VMF ch. 3 § 6), even if the roundabout looks empty. B has green and enters. A goes only when it turns green, and then gives way to vehicles already in the roundabout (TF ch. 3 § 22).'), src: 'VMF' },
    { id: 'rbCycleLane', title: T('Cykelfält i cirkulationsplatsen', 'Carril bici en la rotonda', 'Cycle lane in the roundabout'),
      bg: ring(`<circle cx="200" cy="200" r="106" fill="none" stroke="#b5523b" stroke-width="12"/><circle cx="200" cy="200" r="99.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 5"/><rect x="0" y="228" width="96" height="12" fill="#b5523b"/><rect x="228" y="0" width="12" height="96" fill="#b5523b"/><rect x="304" y="228" width="96" height="12" fill="#b5523b"/><rect x="160" y="304" width="12" height="96" fill="#b5523b"/>` + [30, 120, 210, 300].map(d => { const r = d * Math.PI / 180; return bikeMark(200 + 106 * Math.cos(r), 200 + 106 * Math.sin(r), d - 90, .8); }).join('') + bikeMark(40, 234, 0, .8) + bikeMark(234, 40, -90, .8) + bikeMark(360, 234, 0, .8) + bikeMark(166, 360, -90, .8)),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [...arc(74, 130, 22), [300, 213], [440, 213]], wait: 0, go: 3.4 }, { id: 'K', kind: 'bike', path: [...arc(106, 178, -82), [234, 94], [234, -40]], go: 0 }],
      order: [['K'], ['A']],
      ex: T('Cyklisten K kör i cykelfältet längst ut i cirkulationsplatsen och ska vidare. A ska ut och måste då korsa cykelfältet. Ett byte av placering i sidled får bara göras utan fara eller onödigt hinder för andra (TF 3 kap. 43 §), så A låter K passera först. Titta i spegeln och över axeln åt höger.', 'El ciclista K va por el carril bici, en el borde exterior de la rotonda, y sigue adelante. A quiere salir y tiene que cruzar el carril bici. Solo se puede cambiar de posición lateral sin peligro ni molestias para otros (TF cap. 3 § 43), así que A deja pasar primero a K. Mira por el espejo y por encima del hombro derecho.', 'Cyclist K rides in the cycle lane on the outer edge of the roundabout and is carrying on. A wants to exit and must cross the cycle lane. A sideways move may only be made without danger or unnecessary obstruction to others (TF ch. 3 § 43), so A lets K pass first. Check the mirror and look over your right shoulder.'), src: 'TF' },
    { id: 'rbCycleFar', title: T('Cyklisten långt bakom', 'El ciclista lejos, detrás', 'Cyclist far behind'),
      bg: ring(`<circle cx="200" cy="200" r="106" fill="none" stroke="#b5523b" stroke-width="12"/><circle cx="200" cy="200" r="99.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="6 5"/><rect x="0" y="228" width="96" height="12" fill="#b5523b"/><rect x="228" y="0" width="12" height="96" fill="#b5523b"/><rect x="304" y="228" width="96" height="12" fill="#b5523b"/><rect x="160" y="304" width="12" height="96" fill="#b5523b"/>` + [30, 120, 210, 300].map(d => { const r = d * Math.PI / 180; return bikeMark(200 + 106 * Math.cos(r), 200 + 106 * Math.sin(r), d - 90, .8); }).join('') + bikeMark(40, 234, 0, .8) + bikeMark(234, 40, -90, .8) + bikeMark(360, 234, 0, .8) + bikeMark(166, 360, -90, .8)),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [...arc(74, 130, 22), [300, 213], [440, 213]], wait: 0, go: 0.3 }, { id: 'K', kind: 'bike', path: [...arc(106, 320, 14), [304, 234], [440, 234]], go: 0 }],
      order: [['A'], ['K']],
      ex: T('Cyklisten K kör i cykelfältet men är långt bakom A. A tittar i spegeln och över axeln åt höger, ser att K är långt borta och kan korsa cykelfältet utan fara eller onödigt hinder (TF 3 kap. 43 §). Vid sväng ska man vara särskilt uppmärksam på trafiken bakifrån (3 kap. 26 §). Är cyklisten nära eller bredvid dig: vänta och låt den passera först.', 'El ciclista K va por el carril bici, pero lejos, detrás de A. A mira por el espejo y por encima del hombro derecho, ve que K está lejos y puede cruzar el carril bici sin peligro ni molestias (TF cap. 3 § 43). Al girar hay que prestar especial atención al tráfico que viene detrás (cap. 3 § 26). Si el ciclista está cerca o a tu lado: espera y déjalo pasar primero.', 'Cyclist K is in the cycle lane but far behind A. A checks the mirror and over the right shoulder, sees K is far away and can cross the cycle lane without danger or unnecessary obstruction (TF ch. 3 § 43). When turning, pay special attention to traffic behind (ch. 3 § 26). If the cyclist is close or beside you: wait and let them pass first.'), src: 'TF' },
    { id: 'rbBike', title: T('Cykelpassage vid utfarten', 'Paso ciclista a la salida', 'Cycle passage at the exit'),
      bg: ring([164, 176, 188, 200, 212, 224].map(y => `<rect x="326" y="${y}" width="6" height="6" fill="#fff"/><rect x="342" y="${y}" width="6" height="6" fill="#fff"/>`).join('')), actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [...arc(80, 175, 12), [300, 215], [440, 215]], wait: 0, go: 0.3 }, { id: 'K', kind: 'bike', path: [[337, 110], [337, 262]], go: 0 }],
      order: [['K'], ['A']],
      ex: T('A ska lämna cirkulationsplatsen och korsa en obevakad cykelpassage. Då ska A köra med låg hastighet och låta cyklisten K som är ute på eller just ska ut på passagen passera (TF 3 kap. 61 §).', 'A sale de la rotonda y cruza un paso ciclista sin semáforo. Debe ir despacio y dejar pasar al ciclista K, que está cruzando o a punto de cruzar (TF cap. 3 § 61).', 'A is leaving the roundabout across an uncontrolled cycle passage. A must drive slowly and let cyclist K, who is on it or about to ride onto it, pass (TF ch. 3 § 61).'), src: 'TF' },
    { id: 'accel', title: T('Påfart med accelerationsfält', 'Incorporación con carril de aceleración', 'Joining via an acceleration lane'),
      bg: `<rect width="400" height="400" fill="${C.grass}"/><rect x="166" y="0" width="14" height="400" fill="#b9b2a7"/><rect x="180" y="0" width="80" height="400" fill="${C.road}"/><polygon points="260,140 300,200 300,400 260,400" fill="${C.road}"/>` + [...Array(16).keys()].map(i => `<rect x="218" y="${i * 26}" width="4" height="13" fill="${C.line}"/>`).join('') + [...Array(8).keys()].map(i => `<rect x="258" y="${200 + i * 26}" width="4" height="9" fill="${C.line}"/>`).join('') + `<rect x="180" y="0" width="3" height="400" fill="#fff"/>`,
      actors: [{ id: 'B', col: '#1d6fdc', path: [[240, 430], [240, -40]], wait: 130, go: 0 }, { id: 'A', col: '#e63946', blink: 'L', path: [[280, 430], [280, 220], [240, 140], [240, -40]], wait: 110, go: 0.3, slow: 0.75 }],
      order: [['B'], ['A']],
      ex: T('A anpassar farten i accelerationsfältet till trafiken och kör in bakom B så snart det kan ske utan fara (TF 3 kap. 23 §). B ska i sin tur underlätta när någon vill köra in i hans körfält (3 kap. 43 §). Stanna inte i accelerationsfältet om det inte behövs.', 'A adapta la velocidad en el carril de aceleración y se incorpora detrás de B en cuanto puede hacerlo sin peligro (TF cap. 3 § 23). B, por su parte, debe facilitar la entrada (cap. 3 § 43). No te pares en el carril de aceleración si no hace falta.', 'A matches the traffic speed in the acceleration lane and merges behind B as soon as it is safe (TF ch. 3 § 23). B in turn should make it easier for others to merge (ch. 3 § 43). Do not stop in the acceleration lane unless needed.'), src: 'TF' },
    { id: 'ovRight', title: T('Köra om till höger', 'Adelantar por la derecha', 'Overtaking on the right'),
      bg: street(`<rect x="0" y="160" width="160" height="80" fill="${C.road}"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${i * 30 + 4}" y="198" width="16" height="4" fill="${C.line}"/>`).join(''), false),
      actors: [{ id: 'C', col: '#2a9d4b', path: [[176, -30], [176, 430]], wait: 72, go: 0 }, { id: 'B', col: '#1d6fdc', blink: 'L', path: [[207, 430], [207, 262], [207, 225], [160, 185], [-40, 185]], wait: 150, go: 2.6 }, { id: 'A', col: '#e63946', path: [[207, 430], [207, 380], [233, 340], [233, -40]], wait: 40, go: 0.2 }],
      order: [['C', 'A'], ['B']],
      ex: T('B ska svänga vänster och väntar på mötande C. Omkörning ska normalt ske till vänster, men när föraren framför svänger vänster eller tydligt förbereder det ska omkörningen ske till höger (TF 3 kap. 31 §). Därför kan både C och A köra före B.', 'B va a girar a la izquierda y espera a C, que viene de frente. Normalmente se adelanta por la izquierda, pero si el de delante gira a la izquierda o se prepara claramente para hacerlo, se adelanta por la derecha (TF cap. 3 § 31). Por eso tanto C como A pasan antes que B.', 'B is turning left and waits for oncoming C. You normally overtake on the left, but when the vehicle ahead turns left or clearly prepares to, you overtake on the right (TF ch. 3 § 31). So both C and A go before B.'), src: 'TF' },
    { id: 'driveway', title: T('Ut från en tomt över trottoaren', 'Salir de una casa cruzando la acera', 'Out of a driveway across the pavement'),
      bg: street(`<rect x="254" y="40" width="146" height="360" fill="#7fbf6f"/><rect x="262" y="230" width="120" height="120" rx="6" fill="#8fcf7c"/><circle cx="300" cy="300" r="16" fill="#4f9a4c"/><circle cx="350" cy="270" r="10" fill="#e8a0b8"/>` + `<rect x="254" y="182" width="84" height="36" fill="#c9b8a0"/>` + [0, 1, 2, 3, 4, 5].map(i => `<line x1="${262 + i * 13}" y1="182" x2="${262 + i * 14}" y2="218" stroke="#b3a288" stroke-width="1.5"/>`).join('') + `<rect x="256" y="40" width="7" height="140" rx="3" fill="#3f7f3c"/><rect x="256" y="220" width="7" height="180" rx="3" fill="#3f7f3c"/><rect x="257" y="174" width="6" height="8" fill="#6b4a2b"/><rect x="257" y="218" width="6" height="8" fill="#6b4a2b"/>` + `<rect x="290" y="70" width="100" height="100" rx="4" fill="#e0c9a6"/><polygon points="282,74 340,36 398,74" fill="#b5523b"/><rect x="306" y="96" width="18" height="16" fill="#9fd3ff" stroke="#fff" stroke-width="2"/><rect x="350" y="96" width="18" height="16" fill="#9fd3ff" stroke="#fff" stroke-width="2"/><rect x="330" y="132" width="16" height="38" fill="#8a5a3b"/>` + `<rect x="336" y="168" width="54" height="64" rx="3" fill="#d9c3a0" stroke="#a8916e" stroke-width="2"/><rect x="336" y="178" width="6" height="44" fill="#55595f"/><path d="M344 172 H388 V228 H344" fill="none" stroke="#b5523b" stroke-width="5"/>` + `<rect x="240" y="182" width="14" height="36" fill="#b9b2aa"/><line x1="240" y1="182" x2="240" y2="218" stroke="#e8e4de" stroke-width="2"/>`, false),
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [[312, 200], [262, 200], [232, 186], [215, 160], [215, -40]], wait: 0, go: 3.5 }, { id: 'P', kind: 'ped', path: [[247, 110], [247, 330]], go: 0 }],
      order: [['P'], ['A']],
      ex: T('När du kör ut från en fastighet har du väjningsplikt mot gående på trottoaren (TF 3 kap. 58 §) och sedan mot fordonen på vägen (3 kap. 21 §). Kör ut långsamt och titta åt båda hållen.', 'Al salir de una propiedad debes ceder el paso a los peatones de la acera (TF cap. 3 § 58) y después a los vehículos de la calle (cap. 3 § 21). Sal despacio y mira a ambos lados.', 'Coming out of a property you must give way to pedestrians on the pavement (TF ch. 3 § 58) and then to vehicles on the road (ch. 3 § 21). Pull out slowly and look both ways.'), src: 'TF' },
    { id: 'gangfart', title: T('Gågata', 'Calle peatonal', 'Pedestrian street'),
      bg: street(`<rect x="160" y="0" width="80" height="400" fill="#c9b9a6"/>` + [...Array(14).keys()].map(i => `<rect x="160" y="${i * 30}" width="80" height="2" fill="#b3a28d"/>`).join('') + signAt('pedStreet', 272, 330, 32), false),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 100, go: 0.8, slow: 0.4 }, { id: 'P', kind: 'ped', path: [[150, 205], [262, 190]], go: 0 }],
      order: [['P'], ['A']], dur: 7,
      ex: T('På en gågata får fordon bara köras i gångfart, får inte parkeras och föraren har väjningsplikt mot gående (TF 8 kap. 1 §). P går först.', 'En una calle peatonal los vehículos solo pueden ir al paso, no pueden aparcar y el conductor debe ceder el paso a los peatones (TF cap. 8 § 1). P pasa primero.', 'On a pedestrian street vehicles may only go at walking pace, may not park, and drivers must give way to pedestrians (TF ch. 8 § 1). P goes first.'), src: 'TF' },
    { id: 'cycleOver', title: T('Cykelöverfart', 'Paso para bicicletas con preferencia', 'Cycle crossing with priority'),
      bg: street(cycleOver(200) + signAt('cycleCross', 272, 250, 30) + signAt('cycleCross', 128, 160, 30), false),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 130, go: 1.6 }, { id: 'K', kind: 'bike', path: [[120, 211], [300, 211]], go: 0 }],
      order: [['K'], ['A']],
      ex: T('Det här är en cykelöverfart: märket B8, vita rutor (M16) och väjningslinje med trianglar (M14, VMF 4 kap. 8 §). Föraren har väjningsplikt mot cyklister som är ute på eller just ska ut på den (TF 3 kap. 61 a §).', 'Esto es un paso para bicicletas con preferencia con señal B8, cuadrados blancos (M16) y línea de ceda el paso con triángulos (M14, VMF cap. 4 § 8). El conductor debe ceder el paso a los ciclistas que lo cruzan o van a cruzarlo (TF cap. 3 § 61 a).', 'This is a cycle crossing: sign B8, white squares (M16) and a give way line of triangles (M14, VMF ch. 4 § 8). Drivers must give way to cyclists on it or about to ride onto it (TF ch. 3 § 61 a).'), src: 'TF' },
    { id: 'cyclePass', title: T('Cykelpassage', 'Paso para bicicletas sin preferencia', 'Cycle passage without priority'),
      bg: street([164, 176, 188, 200, 212, 224, 236].map(x => `<rect x="${x - 2}" y="196" width="6" height="6" fill="#fff"/><rect x="${x - 2}" y="220" width="6" height="6" fill="#fff"/>`).join(''), false),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 140, go: 0 }, { id: 'K', kind: 'bike', path: [[120, 211], [300, 211]], go: 2.2 }],
      order: [['A'], ['K']],
      ex: T('En cykelpassage har bara "sockerbitar" och inget märke B8. Cyklisten ska sänka farten och får bara korsa om det kan ske utan fara (TF 6 kap. 6 §). Föraren ska ändå anpassa farten så att det inte blir farligt för cyklister på passagen (3 kap. 61 §).', 'Un paso ciclista sin preferencia solo tiene marcas de cuadrados y no la señal B8. El ciclista debe reducir y solo puede cruzar si no hay peligro (TF cap. 6 § 6). Aun así, el conductor debe adaptar la velocidad para no poner en peligro a los ciclistas que ya están cruzando (cap. 3 § 61).', 'A cycle passage only has square markings and no B8 sign. The cyclist must slow down and may only cross if it is safe (TF ch. 6 § 6). The driver must still adapt speed so cyclists on the passage are not endangered (ch. 3 § 61).'), src: 'TF' },
    { id: 'tram', title: T('Spårvagn i korsningen', 'Tranvía en el cruce', 'Tram at the junction'),
      bg: junction(`<rect x="0" y="193" width="400" height="3" fill="#9aa3ad"/><rect x="0" y="205" width="400" height="3" fill="#9aa3ad"/>`), actors: [{ id: 'T', kind: 'tram', col: '#2a6ad8', path: [[-60, 200], [480, 200]], wait: 100, go: 0, slow: 0.8 }, { id: 'A', from: 'S', to: 'N', col: '#e63946', go: 3.4 }],
      order: [['T'], ['A']], dur: 7.5,
      ex: T('Alla trafikanter ska lämna fri väg för spårvagn, om inte spårvagnen har väjningsplikt utmärkt med vägmärke (TF 2 kap. 5 §). Högerregeln gäller inte mot spårvagnen här.', 'Todos deben dejar paso libre al tranvía, salvo que una señal le obligue a él a ceder (TF cap. 2 § 5). Aquí no se aplica la regla de la derecha frente al tranvía.', 'Everyone must make way for a tram unless a sign tells the tram to give way (TF ch. 2 § 5). The right-hand rule does not apply to the tram here.'), src: 'TF' },
    { id: 'police', title: T('Polisen dirigerar', 'Un policía dirige el tráfico', 'A police officer directs traffic'),
      bg: (t) => junction(lamp(262, 300, 'g') + officer(t < 2.8)),
      actors: [{ id: 'A', path: [[215, 430], [215, 205], [218, 190], [218, -40]], wait: 160, col: '#e63946', go: 3.4 }, { id: 'B', from: 'W', to: 'E', col: '#1d6fdc' }],
      order: [['B'], ['A']], dur: 7,
      ex: T('Polisen står vänd mot A med handflatan mot A: det är tecken P1, stopp för den som kommer framifrån eller bakifrån (VMF 7 kap. 2 §). För B, som kommer från sidan, betyder P1 att vägen är fri. När polisen sedan vänder sig mot B:s väg är det tvärtom, och då kör A. Polisens tecken gäller före trafiksignaler, vägmärken och trafikregler (TF 2 kap. 3 §), så A väntar trots grönt.', 'El policía está de frente a A y le muestra la palma: es la señal P1, que obliga a parar a quien viene de frente o por detrás (VMF cap. 7 § 2). Para B, que viene de lado, P1 significa vía libre. Cuando el policía se gira hacia la calle de B, es al revés y entonces pasa A. Las señales del policía van por delante de semáforos, señales y normas (TF cap. 2 § 3), así que A espera aunque tenga verde.', 'The officer faces A with the palm toward A: that is sign P1, stop for anyone coming from the front or from behind (VMF ch. 7 § 2). For B, coming from the side, P1 means the way is clear. When the officer turns to face B\'s road it is the other way round, and then A goes. Police signs come before signals, signs and traffic rules (TF ch. 2 § 3), so A waits despite the green light.'), src: 'VMF' },
    { id: 'lightSign', title: T('Grönt ljus och väjningspliktsmärke', 'Semáforo en verde y señal de ceda', 'Green light and give way sign'),
      bg: (t) => junction(stopLine('S') + stopLine('E') + signAt('yield', 262, 268) + lamp(262, 318, t < 2 ? 'g' : t < 2.8 ? 'y' : 'r') + lamp(262, 122, t < 3.6 ? 'r' : 'g')), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', wait: 156 }, { id: 'B', from: 'E', to: 'W', col: '#1d6fdc', wait: 156, go: 4 }],
      order: [['A'], ['B']], dur: 7.4,
      ex: T('A har både väjningspliktsmärke och grönt ljus. Fast sken i en trafiksignal gäller före stopplikt eller väjningsplikt på vägmärke (TF 2 kap. 2 §). B har rött och väntar tills det blir grönt. Märket gäller igen om signalen släcks eller blinkar gult.', 'A tiene una señal de ceda el paso y además semáforo en verde. La luz fija del semáforo va por delante de la señal de stop o ceda (TF cap. 2 § 2). B tiene rojo y espera hasta que se ponga verde. Si el semáforo se apaga o parpadea en ámbar, vuelve a valer la señal.', 'A has a give way sign and a green light. A steady signal light comes before a stop or give way sign (TF ch. 2 § 2). B has red and waits until it turns green. If the signal goes dark or flashes amber, the sign applies again.'), src: 'TF' },
    { id: 'reverse', title: T('Backa ut från parkeringen', 'Salir marcha atrás del aparcamiento', 'Reversing out of a parking space'),
      bg: street(`<rect x="254" y="150" width="146" height="110" fill="#8a919c"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${262 + i * 30}" y="150" width="3" height="50" fill="#fff"/>`).join('') + parked(308, 176, -90, '#7b8794') + parked(338, 176, -90, '#2a9d4b') + signAt('parking', 372, 120, 28), false),
      actors: [{ id: 'A', col: '#e63946', revTo: 84, blink: 'R', path: [[278, 172], [278, 210], [290, 230], [312, 240], [262, 240], [236, 228], [215, 200], [215, -40]], wait: 0, go: 3.0, slow: 0.4 }, { id: 'P', kind: 'ped', path: [[380, 238], [246, 238], [246, 340]], go: 0 }],
      order: [['P'], ['A']], dur: 12,
      ex: T('Du får bara backa om det kan ske utan fara eller hinder för andra (TF 3 kap. 46 §). P går bakom bilen, där A ser sämst. Vänta, titta bakåt och backa långsamt.', 'Solo puedes ir marcha atrás si no creas peligro ni molestias a otros (TF cap. 3 § 46). P pasa por detrás del coche, donde A ve peor. Espera, mira hacia atrás y retrocede despacio.', 'You may only reverse if it causes no danger or obstruction to others (TF ch. 3 § 46). P walks behind the car, where A sees worst. Wait, look back and reverse slowly.'), src: 'TF' },
    { id: 'kidsGroup', title: T('Barngrupp med ledare', 'Grupo de niños con monitor', 'Group of children with a leader'),
      bg: street(signAt('warnKids', 128, 330, 30), false),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 120, go: 4.4 }, { id: 'L', kind: 'ped', path: [[268, 190], [140, 190]], go: 0 }, { id: 'B', kind: 'ped', path: [[290, 210], [150, 210]], go: 0.6 }, { id: 'C', kind: 'ped', path: [[312, 200], [160, 200]], go: 1.2 }],
      order: [['L', 'B', 'C'], ['A']], dur: 8,
      ex: T('En grupp barn under en ledares uppsikt får inte brytas eller hindras (TF 2 kap. 6 §). Vänta tills hela gruppen har gått över. Visa särskild hänsyn mot barn (2 kap. 1 §).', 'No se puede cortar ni estorbar a un grupo de niños que va con un monitor (TF cap. 2 § 6). Espera a que haya cruzado todo el grupo. Ten especial cuidado con los niños (cap. 2 § 1).', 'A group of children supervised by a leader must not be broken up or obstructed (TF ch. 2 § 6). Wait until the whole group has crossed. Show special care for children (ch. 2 § 1).'), src: 'TF' },
    { id: 'sirenBehind', title: T('Utryckningsfordon bakifrån', 'Emergencia por detrás', 'Emergency vehicle from behind'),
      bg: junction(), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946', go: 4.0 }, { id: 'U', col: '#f4f4f4', siren: true, path: [[185, 385], [185, -40]], wait: 0, go: 0.6 }, { id: 'B', from: 'E', to: 'W', col: '#1d6fdc', go: 2.6 }],
      order: [['U'], ['B'], ['A']], dur: 7,
      ex: T('Utryckningsfordonet U kommer bakifrån med blåljus och siren. Alla ska lämna fri väg och stanna om det behövs (TF 2 kap. 5 §), så både A och B väntar. Sedan gäller vanliga regler: B kommer från höger om A och kör före A (3 kap. 18 §).', 'El vehículo de emergencia U viene por detrás con luces azules y sirena. Todos deben dejarle paso libre y parar si hace falta (TF cap. 2 § 5), así que A y B esperan. Después vuelven las normas de siempre: B viene por la derecha de A y pasa antes que A (cap. 3 § 18).', 'Emergency vehicle U comes from behind with blue lights and siren. Everyone must make way and stop if needed (TF ch. 2 § 5), so both A and B wait. Then the normal rules apply again: B comes from A\'s right and goes before A (ch. 3 § 18).'), src: 'TF' },
    { id: 'siren', title: T('Utryckningsfordon', 'Vehículo de emergencia', 'Emergency vehicle'),
      bg: junction(), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946' }, { id: 'B', from: 'W', to: 'E', col: '#f4f4f4', siren: true }],
      order: [['B'], ['A']],
      ex: T('B är ett utryckningsfordon med blåljus och siren. Alla ska lämna fri väg, även A som annars hade haft företräde.', 'B es un vehículo de emergencia con luces azules y sirena. Todos deben dejarle paso, también A, que tendría preferencia.', 'B is an emergency vehicle with blue lights and siren. Everyone makes way, even A who would otherwise have priority.'), src: 'TF' },
    { id: 'three', title: T('Tre bilar, högerregeln', 'Tres coches, regla de la derecha', 'Three cars, right-hand rule'),
      bg: junction(), actors: [{ id: 'A', from: 'S', to: 'N', col: '#e63946' }, { id: 'B', from: 'W', to: 'E', col: '#1d6fdc' }, { id: 'C', from: 'N', to: 'S', col: '#2a9d4b' }],
      order: [['A'], ['B'], ['C']],
      ex: T('A har ingen till höger och kör först. B har A till höger och kör sedan. C har B till höger och kör sist.', 'A no tiene a nadie a su derecha y pasa primero. B tenía a A a su derecha y pasa después. C tenía a B a su derecha y pasa el último.', 'A has nobody on the right and goes first. B had A on its right and goes next. C had B on its right and goes last.'), src: 'TF' },
    { id: 'stop', title: T('Stopplikt', 'Stop', 'Stop sign'),
      bg: junction(stopLine('S') + signAt('stop', 262, 268)), actors: [{ id: 'A', from: 'S', to: 'E', col: '#e63946', wait: 156, blink: 'R' }, { id: 'B', from: 'W', to: 'E', col: '#1d6fdc' }],
      order: [['B'], ['A']],
      ex: T('A har stopplikt: stanna helt vid linjen och väj sedan för B, som kör in i samma körfält.', 'A tiene un stop: debe detenerse por completo y ceder a B, que va al mismo carril.', 'A has a stop sign: stop fully at the line, then give way to B, who heads into the same lane.'), src: 'VMF' },
    { id: 'bikeZebra', title: T('Cyklist på övergångsstället', 'Ciclista montado por el paso de peatones', 'Cyclist riding over a zebra crossing'),
      bg: street(`<rect x="0" y="204" width="146" height="14" fill="#b5523b"/><rect x="254" y="204" width="146" height="14" fill="#b5523b"/>` + bikeMark(60, 211, 0, .8) + bikeMark(330, 211, 0, .8) + signAt('crossing', 128, 268, 28)),
      actors: [{ id: 'A', col: '#e63946', path: [[215, 430], [215, -40]], wait: 100, go: 0.6 }, { id: 'K', kind: 'bike', path: [[-40, 211], [440, 211]], go: 2.6 }],
      order: [['A'], ['K']],
      ex: T('K cyklar ut på övergångsstället utan att kliva av. Väjningsplikten vid ett obevakat övergångsställe gäller mot gående (TF 3 kap. 61 §), och den som cyklar är inte gående. K kommer från en cykelbana ut på vägen och har därför väjningsplikt (3 kap. 21 §). Leder K cykeln räknas K som gående (1 kap. 4 §), och då ska A väja.', 'K cruza montado en la bici por el paso de peatones. El deber de ceder el paso en un paso de peatones sin semáforo es hacia los peatones (TF cap. 3 § 61), y quien va montado en bici no es peatón. K sale de un carril bici a la calzada, así que es K quien cede el paso (cap. 3 § 21). Si K cruzara andando con la bici, contaría como peatón (cap. 1 § 4) y A tendría que ceder.', 'K rides onto the zebra crossing without getting off. The duty to give way at an uncontrolled crossing is towards pedestrians (TF ch. 3 § 61), and a person riding a bike is not a pedestrian. K is coming out onto the road from a cycle track and must therefore give way (ch. 3 § 21). If K walked the bike, K would count as a pedestrian (ch. 1 § 4) and A would have to give way.'), src: 'TF' },
    { id: 'bikeInner', title: T('Cykelfält till vänster om svängfältet', 'Carril bici por dentro, junto al carril de giro', 'Cycle lane inside the turning lane'),
      bg: `<rect width="400" height="400" fill="${C.grass}"/><rect x="146" y="0" width="14" height="400" fill="#b9b2a7"/><rect x="160" y="0" width="80" height="400" fill="${C.road}"/><rect x="240" y="120" width="160" height="56" fill="${C.road}"/><rect x="240" y="0" width="14" height="120" fill="#b9b2a7"/><rect x="240" y="176" width="14" height="224" fill="#b9b2a7"/><rect x="200" y="176" width="14" height="224" fill="#b5523b"/><rect x="200" y="0" width="14" height="120" fill="#b5523b"/>` + bikeMark(207, 300, -90, .8) + bikeMark(207, 60, -90, .8) + `<path d="M227 330 V300 Q227 288 236 288 H242" stroke="#f4f4f4" stroke-width="3" fill="none"/><path d="M240 282 L248 288 L240 294 Z" fill="#f4f4f4"/><path d="M180 330 V296" stroke="#f4f4f4" stroke-width="3"/><path d="M174 298 L180 288 L186 298 Z" fill="#f4f4f4"/><rect x="40" y="40" width="80" height="110" rx="6" fill="#d9cbb5"/><rect x="290" y="250" width="80" height="110" rx="6" fill="#cfd8e3"/>`,
      actors: [{ id: 'A', col: '#e63946', blink: 'R', path: [[176, 430], [176, 360], [204, 318], [227, 290], [227, 200], [240, 164], [270, 150], [440, 150]], wait: 70, go: 2.2 }, { id: 'K', kind: 'bike', path: [[207, 470], [207, -40]], go: 0 }],
      order: [['K'], ['A']],
      ex: T('Cykelfältet ligger mellan körfältet rakt fram och svängfältet till höger. A ska svänga höger och måste då korsa cykelfältet för att komma in i svängfältet. Ett byte av körfält eller placering i sidled får bara göras utan fara eller onödigt hinder för andra (TF 3 kap. 43 §) och med blinkers i god tid (3 kap. 65 §). A låter därför K passera först. Titta i spegeln och över axeln.', 'El carril bici va entre el carril para seguir recto y el carril para girar a la derecha. A quiere girar a la derecha y tiene que cruzar el carril bici para entrar en el de giro. Solo se puede cambiar de carril o de posición lateral sin peligro ni molestias para otros (TF cap. 3 § 43) y con el intermitente a tiempo (cap. 3 § 65). Por eso A deja pasar primero a K. Mira por el espejo y por encima del hombro.', 'The cycle lane runs between the straight-on lane and the right-turn lane. A wants to turn right and must cross the cycle lane to get into the turning lane. A change of lane or sideways position may only be made without danger or unnecessary obstruction to others (TF ch. 3 § 43) and with the indicator in good time (ch. 3 § 65). So A lets K pass first. Check the mirror and look over your shoulder.'), src: 'TF' },
    { id: 'bike', title: T('Högersväng och cyklist', 'Giro a la derecha y ciclista', 'Right turn and cyclist'),
      bg: junction(bikeLane), actors: [{ id: 'A', from: 'S', to: 'E', col: '#e63946', blink: 'R' }, { id: 'K', kind: 'bike', path: [[247, 420], [247, -30]] }],
      order: [['K'], ['A']],
      ex: T('A svänger höger och korsar cykelbanan. Cyklisten K som kör rakt fram har företräde. Kolla döda vinkeln!', 'A gira a la derecha y cruza el carril bici. El ciclista K que sigue recto tiene preferencia. ¡Mira el ángulo muerto!', 'A turns right across the cycle lane. Cyclist K going straight has priority. Check your blind spot!'), src: 'TF' }
  ];

  // Topic groups shown as chips in the junction view; scenes are listed group by group.
  const GROUPS = [
    { id: 'jx', ic: '🚦', n: T('Korsningar', 'Cruces', 'Junctions'), ids: ['right', 'yield', 'left', 'three', 'stop', 'siren', 'sirenBehind', 'tram', 'lightSign', 'police'] },
    { id: 'ped', ic: '🚶', n: T('Gående', 'Peatones', 'Pedestrians'), ids: ['ped', 'pedR', 'pedRed', 'pedLate', 'pedL', 'pedBike', 'kidsGroup'] },
    { id: 'rb', ic: '🔄', n: T('Cirkulationsplatser', 'Rotondas', 'Roundabouts'), ids: ['rbIn', 'rbTwo', 'rbEnter2', 'rbLight', 'rbPed', 'rbBike', 'rbCycleLane', 'rbCycleFar'] },
    { id: 'road', ic: '🛣️', n: T('Köra om och köra in', 'Adelantar e incorporarse', 'Overtaking and merging'), ids: ['zip', 'accel', 'ovRight', 'pedPass', 'narrow', 'busLaneSc'] },
    { id: 'bk', ic: '🚲', n: T('Cyklister', 'Ciclistas', 'Cyclists'), ids: ['bike', 'cycleOver', 'cyclePass', 'bikeZebra', 'bikeInner'] },
    { id: 'city', ic: '🏙️', n: T('Stad och parkering', 'Ciudad y aparcamiento', 'Town and parking'), ids: ['parkOut', 'reverse', 'parkPar', 'driveway', 'gangfart', 'bus'] }
  ];
  const ORDERED = GROUPS.flatMap(g => g.ids.map(id => { const c = CROSS.find(x => x.id === id); c.g = g.id; return c; }));
  CROSS.forEach(c => { if (!c.g) { c.g = 'jx'; GROUPS[0].ids.push(c.id); ORDERED.push(c); } });
  CROSS.length = 0; CROSS.push(...ORDERED);

  // Build a renderer for one scenario. t = seconds since play (null = waiting state).
  function crossRenderer(sc) {
    const R = {};
    sc.actors.forEach(a => {
      if (a.path) R[a.id] = poly(a.path);
      else R[a.id] = route(a.from, a.to);
    });
    const SPEED = 120; // px per second
    return function (t) {
      let s = typeof sc.bg === 'function' ? sc.bg(t || 0) : sc.bg; // a function when signals or gestures change during the scene
      const groupOf = {}; sc.order.forEach((g, i) => g.forEach(id => groupOf[id] = i));
      const flash = Math.floor((t || performance.now() / 1000) * 3) % 2 === 0;
      if (t == null) sc.actors.forEach(a => { // before play: show where everyone is heading (dashed route + arrow)
        const r = R[a.id], d0 = a.kind === 'ped' ? 0 : a.kind === 'bike' ? r.L * 0.2 : (a.wait != null ? a.wait : r.stop - 18), d1 = Math.min(r.L - 4, d0 + 175);
        if (d1 - d0 < 30) return;
        const pts = []; for (let d = d0 + 14; d <= d1; d += 5) { const p = at(r, d); pts.push(p.x.toFixed(1) + ' ' + p.y.toFixed(1)); }
        const e = at(r, d1), col = a.kind === 'ped' ? '#e2007a' : a.kind === 'bike' ? '#ff7a00' : a.col;
        const head = `<path d="M8 0 L-6 -7 L-6 7 Z" transform="translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) rotate(${e.a.toFixed(1)})" fill="${col}" stroke="rgba(0,0,0,.45)" stroke-width="1.5"/>`;
        s += `<polyline points="${pts.join(' ')}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="6" stroke-linecap="round"/><polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="3.5" stroke-dasharray="7 6" stroke-linecap="round"/>${head}`;
      });
      sc.actors.forEach(a => {
        const r = R[a.id], slow = a.slow || (a.kind === 'ped' ? 0.35 : a.kind === 'bike' ? 0.7 : 1);
        let d;
        if (a.kind === 'ped' || a.kind === 'bike') d = a.kind === 'bike' ? r.L * 0.2 : 0;
        else d = a.wait != null ? a.wait : r.stop - 18;
        if (t != null) {
          const start = a.go != null ? a.go : groupOf[a.id] * 1.8;
          if (t > start) d += (t - start) * SPEED * slow;
        }
        if (a.stay) d = Math.min(d, r.L - 2);
        else if (a.kind !== 'ped' && d >= r.L - 1) return; // has left the picture: never pile up at the edge
        if (a.kind === 'ped') {
          const p = at(r, d); s += walker(p.x, p.y, a.id, d / 6, a.led);
        } else if (a.kind === 'bus' || a.kind === 'tram') {
          const p = at(r, d); s += bus(p.x, p.y, p.a, a.col, a.id);
        } else if (a.kind === 'bike') {
          const p = at(r, d); s += bike(p.x, p.y, p.a, a.id, r.pts.length > 2);
        } else {
          const p = at(r, d), rv = a.rev || (a.revTo && d < a.revTo); s += car(p.x, p.y, rv ? p.a + 180 : p.a, a.col, a.id, { siren: a.siren, blink: rv && !a.revBlink ? null : a.blink, flash, rev: rv });
        }
      });
      return s;
    };
  }

  // ---- explainer videos ----
  // Each video: {id, title, dur (s), caps:[[from s, T()]], draw(t, opt) -> svg inner (viewBox 0 0 400 220)}
  const sky = (c1, c2) => `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="220" fill="url(#sk)"/>`;
  // Side view, front to the RIGHT: low hood + sloped windscreen + headlight at the front, upright rear with a red tail light.
  const sideCar = (x, y, col, s = 1) => `<g transform="translate(${x.toFixed(1)} ${y}) scale(${s})"><path d="M-32 0 L-32 -15 L-24 -17 L-15 -28 L4 -28 L16 -17 L30 -14 L34 -7 L34 0 Z" fill="${col}"/><path d="M-12 -25 L-4 -25 L-4 -17 L-19 -17 Z M0 -25 L3 -25 L12 -17 L0 -17 Z" fill="#cfe8ff"/><rect x="-33" y="-14" width="4" height="6" rx="1" fill="#b3001b"/><ellipse cx="31" cy="-9" rx="3" ry="2.4" fill="#fff6b0"/><circle cx="-18" cy="1" r="7" fill="#222"/><circle cx="20" cy="1" r="7" fill="#222"/><circle cx="-18" cy="1" r="3" fill="#aaa"/><circle cx="20" cy="1" r="3" fill="#aaa"/></g>`;
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="#ff3d6e"/><path d="M${x - 8} ${y} Q${x} ${y - 6} ${x + 8} ${y}" stroke="#fff" stroke-width="2" fill="none"/>`;

  const VIDEOS = [
    { id: 'stop', title: T('Stoppsträcka', 'Distancia de detención', 'Stopping distance'), dur: 9, controls: 'speed',
      caps: [[0, T('En boll rullar ut 30 meter framför bilen.', 'Una pelota sale rodando 30 metros delante del coche.', 'A ball rolls out 30 metres ahead of the car.')],
             [1.5, T('Reaktionssträcka (orange): här räknar vi med 1 sekund, och då kör bilen vidare i full fart. En trött förare behöver längre tid.', 'Distancia de reacción (naranja): aquí contamos 1 segundo, y el coche sigue a la misma velocidad. Un conductor cansado tarda más.', 'Reaction distance (orange): here we count 1 second, and the car keeps full speed. A tired driver needs longer.')],
             [3.5, T('Bromssträcka (röd): växer med farten i kvadrat (förenklad modell). Testa 30, 50, 70 och 90 km/h, och halka.', 'Distancia de frenado (rojo): crece con el cuadrado de la velocidad (modelo simplificado). Prueba 30, 50, 70 y 90 km/h, y hielo.', 'Braking distance (red): grows with speed squared (simplified model). Try 30, 50, 70 and 90 km/h, and ice.')]],
      draw(t, o) {
        const v = o.kmh / 3.6, a = o.ice ? 2 : 7, dr = v * 1, db = v * v / (2 * a), tb = v / a;
        const pxm = 4.4, x0 = 74, hz = x0 + 30 * pxm;
        const L = (window.KF && KF.L && KF.L()) || 'es', word = (w) => w[L] || w.es;
        const t0 = Math.max(0, t - 1.2); // ball appears at t=1.2
        let d;
        if (t < 1.2) d = -v * (1.2 - t); else if (t0 < 1) d = v * t0; else { const tt = Math.min(t0 - 1, tb); d = dr + v * tt - a * tt * tt / 2; }
        const cx = x0 + d * pxm, hit = (dr + db) > 30;
        let s = sky(o.ice ? '#cfe3f5' : '#9fd6ff', o.ice ? '#eef6ff' : '#e8f6ff') + `<rect y="150" width="400" height="70" fill="${o.ice ? '#c9d6e3' : '#4a515c'}"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        for (let i = 0; i < 400; i += 40) s += `<rect x="${i}" y="183" width="22" height="3" fill="#fff"/>`;
        if (t >= 1.2) {
          s += `<rect x="${x0}" y="196" width="${(Math.min(d, dr) * pxm).toFixed(1)}" height="10" fill="#ff9f1c"/>`;
          if (d > dr) s += `<rect x="${x0 + dr * pxm}" y="196" width="${((d - dr) * pxm).toFixed(1)}" height="10" fill="#e63946"/>`;
          s += ball(hz + 9, 156 + Math.min(40, (t - 1.2) * 20)); // the ball rolls across the road, always 30 m from where A was
        }
        s += `<line x1="${x0}" y1="140" x2="${hz}" y2="140" stroke="#1b1f3b" stroke-width="2.500"/><path d="M${x0} 134 v12 M${hz} 134 v12" stroke="#1b1f3b" stroke-width="2.500"/><rect x="${(x0 + hz) / 2 - 24}" y="126" width="48" height="22" rx="7" fill="#fff" stroke="#1b1f3b" stroke-width="1.500"/><text x="${(x0 + hz) / 2}" y="142" text-anchor="middle" font-size="14" font-weight="800" fill="#1b1f3b" font-family="Nunito,Arial">30 m</text><line x1="${hz}" y1="150" x2="${hz}" y2="214" stroke="${o.ice ? '#1b1f3b' : '#fff'}" stroke-dasharray="4 4"/>`;
        s += sideCar(cx - 32, 178, '#e63946', 0.9);
        const done = t0 >= 1 + tb;
        s += `<g font-family="Nunito,Arial" font-weight="800"><rect x="10" y="10" width="190" height="60" rx="10" fill="rgba(255,255,255,.9)"/><text x="20" y="32" font-size="15" fill="#0a4ea2">${o.kmh} km/h${o.ice ? ' · ' + word({ sv: 'is', es: 'hielo', en: 'ice' }) : ''}</text>
          <text x="20" y="52" font-size="13" fill="#333">${Math.round(dr)} m + ${Math.round(db)} m = ${Math.round(dr + db)} m</text>
          ${done ? `<text x="20" y="66" font-size="12" fill="${hit ? '#e63946' : '#1a7f37'}">${hit ? '✗' : '✓'}</text>` : ''}</g>`;
        return s;
      } },
    { id: 'blind', title: T('Döda vinkeln', 'El ángulo muerto', 'The blind spot'), dur: 10,
      caps: [[0, T('Backspeglarna visar mycket, men inte allt.', 'Los retrovisores muestran mucho, pero no todo.', 'The mirrors show a lot, but not everything.')],
             [3, T('I de röda zonerna syns en bil eller cyklist inte i speglarna: döda vinkeln.', 'En las zonas rojas un coche o ciclista no se ve en los espejos: es el ángulo muerto.', 'In the red zones a car or cyclist is not visible in the mirrors: the blind spot.')],
             [6.5, T('Gör alltid en axelkoll – vrid huvudet – innan du byter körfält eller svänger.', 'Mira siempre por encima del hombro antes de cambiar de carril o girar.', 'Always look over your shoulder before changing lanes or turning.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#4a515c"/><rect y="0" width="400" height="6" fill="#2f7d3a"/><rect y="214" width="400" height="6" fill="#2f7d3a"/>`;
        for (let i = -40; i < 440; i += 50) s += `<rect x="${(i - (t * 60) % 50).toFixed(1)}" y="108" width="28" height="4" fill="#fff"/>`;
        const cy = 160, cx = 200;
        if (t > 1) s += `<path d="M${cx - 8} ${cy - 14} L${cx - 140} ${cy - 80} L${cx - 140} ${cy - 40} Z" fill="rgba(80,220,120,.35)"/><path d="M${cx - 8} ${cy + 14} L${cx - 140} ${cy + 60} L${cx - 140} ${cy + 30} Z" fill="rgba(80,220,120,.35)"/>`;
        if (t > 3) s += `<rect x="${cx - 60}" y="${cy - 82}" width="60" height="44" rx="6" fill="rgba(230,57,70,.45)" ${t % 1 < .5 ? '' : 'opacity=".75"'}/>`;
        const ox = cx - 220 + Math.min(t, 9) * 24;
        s += car(ox, cy - 60, 0, '#1d6fdc', 'B');
        s += car(cx, cy, 0, '#e63946', 'A');
        if (t > 6.5) s += `<path d="M${cx + 4} ${cy - 2} q -30 -40 -60 -48" stroke="#ffcd00" stroke-width="4" fill="none" stroke-dasharray="6 5"/><circle cx="${cx + 4}" cy="${cy - 2}" r="6" fill="#ffcd00"/>`;
        return s;
      } },
    { id: 'zip', title: T('Blixtlåsprincipen', 'El principio de la cremallera', 'The zip merge'), dur: 10,
      caps: [[0, T('Två körfält blir ett. Kör i båda körfälten ända fram.', 'Dos carriles se convierten en uno. Usa ambos carriles hasta el final.', 'Two lanes become one. Use both lanes all the way.')],
             [3.5, T('Bilarna byter in växelvis, en från varje körfält – som ett blixtlås.', 'Los coches se incorporan alternándose, uno de cada carril, como una cremallera.', 'Cars merge alternately, one from each lane – like a zip.')],
             [7, T('Den som kör i det fortsatta körfältet ska underlätta. Det ger jämnare och kortare köer.', 'Quien va por el carril que sigue debe facilitar. Así las colas son más cortas y fluidas.', 'Drivers in the continuing lane must make room. It gives shorter, smoother queues.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><path d="M0 50 L240 50 L320 80 L400 80 L400 140 L0 140 Z" fill="#4a515c"/>`;
        for (let i = 0; i < 240; i += 30) s += `<rect x="${i}" y="94" width="16" height="3" fill="#fff"/>`;
        s += signAt('merge', 60, 24, 34);
        const cars = [];
        for (let k = 0; k < 8; k++) {
          const top = k % 2 === 0, start = -40 - k * 46 + t * 52;
          let x = start, y = top ? 74 : 118;
          if (x > 230) { const f = Math.min(1, (x - 230) / 70); y = top ? 74 + f * 36 : 118 - f * 8; }
          if (x > 300) y = 110;
          cars.push(car(x, y, 0, top ? '#1d6fdc' : '#e63946', top ? 'B' : 'A'));
        }
        return s + cars.join('');
      } },
    { id: 'gap', title: T('Tresekundersregeln', 'La regla de los tres segundos', 'The three-second rule'), dur: 9,
      caps: [[0, T('Välj en punkt, t.ex. en stolpe. När bilen framför passerar den börjar du räkna.', 'Elige un punto, por ejemplo un poste. Cuando el coche de delante lo pase, empieza a contar.', 'Pick a point, e.g. a post. Start counting when the car ahead passes it.')],
             [3, T('Tjugoett, tjugotvå, tjugotre…', 'Uno, dos, tres…', 'One thousand one, two, three…')],
             [6, T('Når du punkten före tre sekunder? Öka avståndet. I mörker, regn och halka: ännu mer.', '¿Llegas al punto antes de tres segundos? Aumenta la distancia. De noche, con lluvia o hielo: aún más.', 'Reach the point before three seconds? Drop back. In darkness, rain or ice: even more.')]],
      draw(t) {
        let s = sky('#9fd6ff', '#e8f6ff') + `<rect y="150" width="400" height="70" fill="#4a515c"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        const post = 230; s += `<rect x="${post}" y="96" width="6" height="56" fill="#ddd"/><rect x="${post - 6}" y="92" width="18" height="10" fill="#ffcd00"/>`;
        const lead = 120 + t * 40, me = lead - 120;
        s += sideCar(lead, 178, '#1d6fdc', .85) + sideCar(me, 178, '#e63946', .85);
        const tPass = (post - 120) / 40;
        if (t > tPass) { const c = Math.min(3, t - tPass); s += `<g font-family="Fredoka,Nunito,Arial" font-weight="700"><rect x="150" y="20" width="100" height="56" rx="14" fill="#0a4ea2"/><text x="200" y="60" font-size="34" text-anchor="middle" fill="#fff">${c.toFixed(1)} s</text></g>`; }
        return s;
      } },
    { id: 'round', title: T('Cirkulationsplats', 'Glorieta', 'Roundabout'), dur: 10,
      caps: [[0, T('Väj för trafiken som redan är i cirkulationsplatsen (märket väjningsplikt).', 'Cede el paso al tráfico que ya está en la glorieta (señal de ceda el paso).', 'Give way to traffic already in the roundabout (give way sign).')],
             [3.4, T('Kör moturs runt mitten.', 'Circula en sentido antihorario.', 'Drive anticlockwise around the centre.')],
             [6.2, T('Blinka höger strax innan du kör ut, så vet andra vad du ska göra.', 'Pon el intermitente derecho justo antes de salir para avisar a los demás.', 'Signal right just before your exit so others know what you will do.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect x="170" y="0" width="60" height="220" fill="#4a515c"/><rect x="0" y="80" width="400" height="60" fill="#4a515c"/><circle cx="200" cy="110" r="72" fill="#4a515c"/><circle cx="200" cy="110" r="34" fill="#5fae64" stroke="#ddd" stroke-width="4"/>`;
        s += signAt('yield', 245, 172, 26);
        // väjningslinje (hajtänder) where A must stop
        for (let k = 0; k < 4; k++) s += `<path d="M${203 + k * 7} 186 l3 6 l3 -6 Z" fill="#fff"/>`;
        // A: slows down, waits at the give-way line until B has passed, then enters (anticlockwise) and exits north.
        const ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : u * (2 - u);
        let x = 215, y, a = -90, blink = null;
        if (t < 1.6) y = 244 - 36 * ease(t / 1.6);
        else if (t < 3.2) y = 208;
        else if (t < 4) y = 208 - 47 * (t - 3.2) / 0.8;
        else if (t < 7.7) { const th = 74 - (t - 4) * 40, rad = th * Math.PI / 180; x = 200 + 53 * Math.cos(rad); y = 110 + 53 * Math.sin(rad); a = th - 90; }
        else y = 59 - (t - 7.7) * 40;
        if (t > 6.3 && t < 8.3 && !(arguments[1] && arguments[1].noBlink)) blink = 'R';
        s += car(x, y, a, '#e63946', 'A', { blink, flash: Math.floor(t * 3) % 2 === 0 });
        // B: already in the roundabout, passes A's entry and leaves to the east.
        const thB = 170 - t * 50;
        if (thB > 15) { const r = thB * Math.PI / 180; s += car(200 + 53 * Math.cos(r), 110 + 53 * Math.sin(r), thB - 90, '#1d6fdc', 'B'); }
        else s += car(251 + (t - 3.1) * 60, 124, 0, '#1d6fdc', 'B');
        if (t > 1.3 && t < 3.2) s += `<g font-family="Arial,sans-serif" font-weight="800"><rect x="236" y="196" width="22" height="22" rx="11" fill="#fff" stroke="#e63946" stroke-width="2.5"/><text x="247" y="212" font-size="15" text-anchor="middle" fill="#e63946">!</text></g>`;
        return s;
      } },
    { id: 'dark', title: T('Synas i mörker', 'Ser visto de noche', 'Being seen in the dark'), dur: 9,
      caps: [[0, T('I mörker ser föraren bara det halvljuset når. Mörka kläder syns mycket sent.', 'De noche el conductor solo ve lo que alcanza la luz de cruce. La ropa oscura se ve muy tarde.', 'At night the driver only sees what the dipped beam reaches. Dark clothes are seen very late.')],
             [4, T('Med reflex syns den gående mycket tidigare. Som förare: sänk farten och var beredd.', 'Con reflectante el peatón se ve mucho antes. Como conductor: reduce y prepárate.', 'With a reflector the pedestrian is seen much earlier. As a driver: slow down and be ready.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#0b1430"/><circle cx="340" cy="34" r="14" fill="#f2f2d0"/><rect y="150" width="400" height="70" fill="#1d2230"/>`;
        s += `<path d="M70 168 L330 140 L330 200 Z" fill="rgba(255,240,170,.22)"/>`;
        s += sideCar(40, 178, '#e63946', .85);
        const refl = t > 4;
        const px = 300;
        const lit = refl ? 1 : Math.max(0, Math.min(1, (t - 2.5) / 1.5));
        s += `<g transform="translate(${px} 160)" opacity="${refl ? 1 : (0.15 + lit * 0.4).toFixed(2)}"><circle cx="0" cy="-14" r="6" fill="#555"/><rect x="-5" y="-8" width="10" height="22" fill="#333"/><rect x="-5" y="14" width="4" height="14" fill="#333"/><rect x="1" y="14" width="4" height="14" fill="#333"/></g>`;
        if (refl) s += `<circle cx="${px + 6}" cy="166" r="5" fill="#eaffff"/><circle cx="${px + 6}" cy="166" r="${8 + (t * 8 % 6)}" fill="none" stroke="#eaffff" stroke-width="1.5" opacity=".7"/>`;
        return s;
      } },
    { id: 'zebraV', title: T('Övergångsställe', 'Paso de peatones', 'Pedestrian crossing'), dur: 10,
      caps: [[0, T('Vid övergångsställen ska du hålla låg hastighet (TF 3 kap. 15 §). Titta efter gående på båda sidor.', 'En los pasos de peatones hay que ir despacio (TF cap. 3 § 15). Mira si hay peatones a ambos lados.', 'Keep a low speed at pedestrian crossings (TF ch. 3 § 15). Look for pedestrians on both sides.')],
             [3, T('P är på väg ut. Du har väjningsplikt mot gående som är ute på eller just ska gå ut på ett obevakat övergångsställe (3 kap. 61 §).', 'P va a cruzar. Debes ceder el paso a quien está cruzando o va a cruzar un paso sin semáforo (cap. 3 § 61).', 'P is about to cross. You must give way to pedestrians on or about to step onto an uncontrolled crossing (ch. 3 § 61).')],
             [6.5, T('Stanna före linjen, inte på övergångsstället. Du får inte stanna eller parkera närmare än 10 m före det (3 kap. 53 §).', 'Para antes de la línea, no encima del paso. No puedes parar ni aparcar a menos de 10 m antes de él (cap. 3 § 53).', 'Stop before the line, not on the crossing. You may not stop or park within 10 m before it (ch. 3 § 53).')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="62" width="400" height="12" fill="#b9b2a7"/><rect y="166" width="400" height="12" fill="#b9b2a7"/><rect y="74" width="400" height="92" fill="#4a515c"/>`;
        for (let x = 0; x < 400; x += 36) if (x < 236 || x > 300) s += `<rect x="${x}" y="118" width="20" height="4" fill="#fff"/>`;
        for (let y = 78; y < 164; y += 12) s += `<rect x="246" y="${y}" width="40" height="7" fill="#fff"/>`;
        s += signAt('crossing', 304, 40, 28);
        // car: approaches slowly, brakes to a stop before the crossing (front at x 236), waits, drives on
        const ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) * (1 - u);
        let x;
        if (t < 4) x = -30 + 240 * ease(t / 4); else if (t < 7.6) x = 210; else x = 210 + (t - 7.6) * 110;
        // pedestrian: waits at the kerb, crosses 3.2–7.4 s
        const py = t < 3.2 ? 182 : t < 7.4 ? 182 - (t - 3.2) * 32 : 48;
        s += walker(266, py, 'P', t * 6);
        s += car(x, 142, 0, '#e63946', 'A', {});
        if (t > 3 && t < 7.6) s += `<rect x="232" y="128" width="4" height="28" fill="#ffcd00"/>`;
        return s;
      } },
    { id: 'overtakeV', title: T('Säker omkörning', 'Adelantar con seguridad', 'Overtaking safely'), dur: 12,
      caps: [[0, T('A ligger bakom en långsam traktor. Mötande trafik: vänta. Vägen måste vara fri tillräckligt långt (TF 3 kap. 36 §).', 'A va detrás de un tractor lento. Viene tráfico de frente: espera. El carril debe estar libre en un tramo suficiente (TF cap. 3 § 36).', 'A is behind a slow tractor. Oncoming traffic: wait. The lane must be clear for long enough (TF ch. 3 § 36).')],
             [4.2, T('Fritt! Speglar, blinka vänster, axelkoll – och kör om i god fart.', '¡Libre! Retrovisores, intermitente izquierdo, mirar por encima del hombro y adelantar con decisión.', 'Clear! Mirrors, signal left, shoulder check, then overtake briskly.')],
             [8, T('Kör tillbaka till höger så snart det går utan fara för den du kört om (3 kap. 37 §). Den som blir omkörd får inte öka farten (3 kap. 38 §).', 'Vuelve a la derecha en cuanto puedas sin peligro para quien has adelantado (cap. 3 § 37). Quien es adelantado no debe acelerar (cap. 3 § 38).', 'Move back to the right as soon as it is safe for the vehicle you passed (ch. 3 § 37). The one being overtaken must not speed up (ch. 3 § 38).')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="70" width="400" height="90" fill="#4a515c"/>`;
        for (let i = -40; i < 440; i += 40) s += `<rect x="${(i - (t * 30) % 40).toFixed(1)}" y="113" width="22" height="4" fill="#fff"/>`;
        // camera follows the tractor (slow); tractor fixed at x 210
        const cam = Math.max(0, t - 6) * 45, tr = 210 - cam; // from 6 s the camera follows A, so its return to the right stays in the picture
        s += `<g transform="translate(${tr} 138)"><rect x="-22" y="-12" width="44" height="24" rx="4" fill="#2a9d4b"/><rect x="-4" y="-10" width="16" height="20" rx="3" fill="#cfe8ff"/><rect x="-24" y="-15" width="14" height="6" fill="#222"/><rect x="-24" y="9" width="14" height="6" fill="#222"/>
          <g><circle r="10" cx="0" cy="-24" fill="#fff" stroke="#2a9d4b" stroke-width="2.5"/><text x="0" y="-20" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">T</text></g></g>`;
        // oncoming C passes 0.5–4 s
        const cx = 440 - (t - 0.5) * 150; if (cx > -40 && cx < 440) s += car(cx, 92, 180, '#1d6fdc', 'C', {});
        // A: waits 70 px behind, pulls out from 4.6 s, passes, returns from ~8 s
        let ax = 140, ay = 138, ang = 0;
        if (t > 4.6) { const u = t - 4.6; ax = 140 + u * 62; ay = 138 - Math.min(1, u / 1) * 46; ang = u < 1 ? -24 : 0; }
        if (t > 8) { const u = t - 8; ay = 92 + Math.min(1, u / 1) * 46; ang = u < 1 ? 24 : 0; }
        ax -= cam;
        s += car(ax, ay, ang, '#e63946', 'A', { blink: t > 3.8 && t < 5.4 ? 'L' : t > 7.6 && t < 9 ? 'R' : null, flash: Math.floor(t * 3) % 2 === 0 });
        return s;
      } },
    { id: 'mergeV', title: T('Köra in på motorvägen', 'Entrar en la autopista', 'Joining the motorway'), dur: 10,
      caps: [[0, T('I accelerationsfältet ska du anpassa farten till trafiken i körfältet du ska in i (TF 3 kap. 23 §).', 'En el carril de aceleración adapta tu velocidad a la del carril al que vas a entrar (TF cap. 3 § 23).', 'In the acceleration lane, match the speed of the lane you are joining (TF ch. 3 § 23).')],
             [3.5, T('Blinka, titta i spegeln och över axeln. Hitta en lucka och kör in så snart det kan ske utan fara.', 'Intermitente, retrovisor y mirar por encima del hombro. Busca un hueco y entra en cuanto sea seguro.', 'Signal, check the mirror and over your shoulder. Find a gap and merge as soon as it is safe.')],
             [7, T('Den som redan kör på motorvägen ska underlätta när någon vill köra in (3 kap. 43 §). Stanna inte i accelerationsfältet om det inte behövs.', 'Quien ya va por la autopista debe facilitar la entrada (cap. 3 § 43). No te pares en el carril de aceleración si no hace falta.', 'Drivers already on the motorway should make it easier to merge (ch. 3 § 43). Do not stop in the acceleration lane unless needed.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="40" width="400" height="100" fill="#4a515c"/><polygon points="0,140 300,140 360,140 0,180" fill="#4a515c"/><rect y="40" width="400" height="3" fill="#fff"/>`;
        for (let i = -40; i < 440; i += 40) s += `<rect x="${(i - (t * 40) % 40).toFixed(1)}" y="88" width="22" height="4" fill="#fff"/>`;
        for (let i = 0; i < 300; i += 24) s += `<rect x="${i}" y="138" width="12" height="4" fill="#fff"/>`;
        // motorway traffic in the right lane (y 115), moving relative to camera
        [[-10, '#1d6fdc', 'B'], [170, '#5c6b7a', ''], [370, '#f2b705', '']].forEach(([x0, c, l], i) => { const x = x0 + t * 18; if (x < 440) s += car(x, 115, 0, c, l || String.fromCharCode(67 + i), {}); });
        // A: accelerates in the acceleration lane (y 158), merges behind B at ~5 s into the gap
        let ax = 30 + Math.min(t, 5) * 24 + Math.max(0, t - 5) * 18, ay = t < 4.6 ? 158 : t < 5.8 ? 158 - (t - 4.6) / 1.2 * 43 : 115;
        s += car(ax, ay, t > 4.6 && t < 5.8 ? -18 : 0, '#e63946', 'A', { blink: t > 3 && t < 6 ? 'L' : null, flash: Math.floor(t * 3) % 2 === 0 });
        return s;
      } },
    { id: 'mooseV', title: T('Vilt på vägen', 'Animales en la carretera', 'Wildlife on the road'), dur: 10,
      caps: [[0, T('Varningsmärket för älg betyder: här korsar djur ofta vägen. Sänk farten, särskilt i gryning och skymning.', 'La señal de peligro por alces avisa de que los animales cruzan a menudo. Reduce, sobre todo al amanecer y al anochecer.', 'The moose warning sign means animals often cross here. Slow down, especially at dawn and dusk.')],
             [3.5, T('Ett djur på vägen? Bromsa, tuta gärna – och räkna med att fler kan komma efter.', '¿Un animal en la vía? Frena, puedes tocar el claxon, y cuenta con que pueden venir más.', 'An animal on the road? Brake, maybe sound the horn, and expect more to follow.')],
             [7, T('Har du kört på ett större vilt, som älg eller rådjur, ska du märka ut platsen och anmäla till polisen (jaktförordningen 40 §).', 'Si atropellas a un animal grande, como un alce o un corzo, debes señalizar el lugar y avisar a la policía (jaktförordningen § 40).', 'If you hit larger game such as a moose or roe deer, you must mark the place and report it to the police (Hunting Ordinance § 40).')]],
      draw(t) {
        let s = sky('#f6b27a', '#fde3c7') + `<rect y="120" width="400" height="30" fill="#3d6b42"/>` + [20, 70, 330, 370].map(x => `<polygon points="${x},122 ${x + 18},60 ${x + 36},122" fill="#2d5233"/>`).join('') + `<rect y="150" width="400" height="70" fill="#4a515c"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        for (let i = 0; i < 400; i += 40) s += `<rect x="${i}" y="183" width="22" height="3" fill="#fff"/>`;
        s += signAt('moose', 140, 108, 30);
        const ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) * (1 - u);
        const cx = t < 3 ? -40 + t * 55 : 125 + 85 * ease((t - 3) / 2.2);
        // moose walks onto the road from the right at 3 s, a calf follows at 5 s
        const mx = Math.max(300, 420 - Math.max(0, t - 2.6) * 60);
        const moose = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-26" y="-34" width="48" height="24" rx="10" fill="#5a3b22"/><rect x="-22" y="-12" width="5" height="22" fill="#4a2f1b"/><rect x="12" y="-12" width="5" height="22" fill="#4a2f1b"/><rect x="-14" y="-12" width="5" height="22" fill="#4a2f1b"/><rect x="4" y="-12" width="5" height="22" fill="#4a2f1b"/><path d="M-26 -30 l-14 -10 l-6 8 l12 10 Z" fill="#5a3b22"/><path d="M-38 -40 l-6 -10 M-38 -40 l4 -12 M-38 -40 l-14 -4" stroke="#c8b08a" stroke-width="3"/></g>`;
        if (t > 2.4) s += moose(mx, 178, 1);
        if (t > 5) s += moose(Math.max(350, 430 - (t - 5) * 50), 182, 0.7);
        s += sideCar(cx, 178, '#e63946', .9);
        return s;
      } },
    { id: 'aquaV', title: T('Vattenplaning', 'Aquaplaning', 'Aquaplaning'), dur: 9,
      caps: [[0, T('På en våt väg pressar däcken undan vattnet. I hög fart hinner de inte.', 'En la carretera mojada los neumáticos apartan el agua. A mucha velocidad no les da tiempo.', 'On a wet road the tyres push the water away. At high speed they cannot keep up.')],
             [3, T('Då flyter bilen på en vattenhinna: ratten känns lätt och bilen går inte att styra.', 'Entonces el coche flota sobre una capa de agua: el volante se nota ligero y no responde.', 'Then the car floats on a film of water: the steering feels light and does not respond.')],
             [6, T('Släpp gasen, håll ratten rakt och bromsa inte hårt. Förebygg: lägre fart i regn och däck med bra mönsterdjup.', 'Suelta el acelerador, mantén el volante recto y no frenes fuerte. Prevención: menos velocidad con lluvia y buen dibujo en los neumáticos.', 'Ease off the accelerator, keep the wheel straight and do not brake hard. Prevent it: slower in rain and tyres with good tread.')]],
      draw(t) {
        let s = sky('#9aa7b8', '#d6dde6') + [...Array(40).keys()].map(i => { const x = (i * 53 + t * 120) % 420 - 10, y = (i * 37 + t * 260) % 150; return `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + 10}" stroke="#eef3fa" stroke-width="1.5" opacity=".7"/>`; }).join('') + `<rect y="150" width="400" height="70" fill="#3f4652"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        s += `<rect x="150" y="176" width="200" height="8" rx="4" fill="#8fc3ef" opacity=".85"/>`;
        const cx = Math.min(330, 20 + t * 60), lift = cx > 150 && cx < 340 && t < 6 ? Math.min(4, (cx - 150) / 10) : 0;
        s += `<g transform="translate(0 ${-lift})">` + sideCar(cx, 178, '#e63946', .9) + `</g>`;
        if (lift > 0) s += `<path d="M${cx + 12} 182 q 10 -14 26 -6 M${cx - 22} 182 q -10 -12 -24 -4" stroke="#cfe8ff" stroke-width="3" fill="none"/>`;
        return s;
      } }
  ];

  window.KF_G = { dim, limitSign, bikeMark, parkLane, parked, route, poly, at, car, walker, bike, moto, junction, street, ring, arc, bus, signAt, zebra, zebraArm, lamp, pedLamp, sideCar, sky, lane, stopLine, rearCar, frontCar, rearBike, rearHorse, fir };
  window.KF_CROSS = CROSS;
  window.KF_CROSS_GROUPS = GROUPS;
  window.KF_crossRenderer = crossRenderer;
  window.KF_VIDEOS = VIDEOS;
})();
