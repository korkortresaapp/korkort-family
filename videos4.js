// Körkort Family – 3 more animated explainer videos (Dec 15, 2026): multi-lane roundabout with signalling,
// four cars at an unmarked junction, police car signalling you to stop. Same format as videos3.js:
// {id, title, dur, caps, draw(t)}, viewBox 0 0 400 220. Rules cited from data.riksdagen.se (TF 1998:1276, VMF 2007:90).
(() => {
  const T = (sv, es, en) => ({ sv, es, en }), G = window.KF_G;
  const { car, poly, at } = G;
  const flash = (t) => Math.floor(t * 3) % 2 === 0;
  const L = () => (window.KF && KF.L && KF.L()) || 'es';
  // small car without the letter badge, for busy drawings
  const mini = (x, y, ang, col, opt = {}, k = 0.62) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})">${car(0, 0, ang, col, '', opt).replace(/<g transform="rotate[^]*?<\/g>/, '')}</g>`;
  const tag = (x, y, txt, col) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="8" fill="#fff" stroke="${col}" stroke-width="2"/><text y="4" text-anchor="middle" font-family="Arial" font-weight="800" font-size="10" fill="#111">${txt}</text></g>`;

  // ---- 1. Roundabout with three lanes ----
  const cx = 200, cy = 112, pol = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const arcP = (r, a0, a1, n = 30) => [...Array(n + 1).keys()].map(i => pol(r, a0 + (a1 - a0) * i / n));
  const R1 = 36, R2 = 54, R3 = 72; // lane centres: inner, middle, outer
  const rbPaths = [
    { col: '#2a9d4b', lab: '1', r: poly([[-30, 122], [118, 122], ...arcP(R3, 172, 100), [186, 200], [186, 240]]), blink: (d, r) => d > r.L * 0.35 && d < r.L * 0.8 ? 'R' : null },
    { col: '#1d6fdc', lab: '2', r: poly([[-60, 122], [130, 122], ...arcP(R2, 172, 40), ...arcP(R3, 30, 8, 6), [290, 122], [440, 122]]), blink: (d, r) => d > r.L * 0.45 && d < r.L * 0.75 ? 'R' : null },
    { col: '#e63946', lab: '3', r: poly([[-90, 122], [148, 122], ...arcP(R1, 172, -110), ...arcP(R2, -120, -150, 6), ...arcP(R3, -158, -172, 4), [110, 100], [-40, 100]]), blink: (d, r) => d > r.L * 0.55 && d < r.L * 0.85 ? 'R' : null }
  ];
  const rbBg = () => {
    let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="88" width="400" height="46" fill="#4a515c"/><rect x="176" width="48" height="220" fill="#4a515c"/><circle cx="${cx}" cy="${cy}" r="82" fill="#4a515c"/>`;
    for (const r of [45, 63]) for (let i = 0; i < 40; i++) { const [x, y] = pol(r, i * 9); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.4" fill="#f4f4f4"/>`; }
    s += `<circle cx="${cx}" cy="${cy}" r="27" fill="#5fae63" stroke="#e8e8e8" stroke-width="3"/>`;
    return s;
  };

  // ---- 2. Four cars at an unmarked junction ----
  const J = { x: 200, y: 110 };
  const fourCars = [ // stop point, heading, colour, label, start time of the drive
    { id: 'A', col: '#e63946', s: [218, 240], st: [218, 168], e: [218, -40], go: 9.0 },
    { id: 'B', col: '#1d6fdc', s: [-40, 128], st: [140, 128], e: [440, 128], go: 6.0 },
    { id: 'C', col: '#2a9d4b', s: [182, -40], st: [182, 52], e: [182, 260], go: 7.0 },
    { id: 'D', col: '#f2b705', s: [440, 92], st: [260, 92], e: [-40, 92], go: 8.0 }
  ];

  const V4 = [
    { id: 'rbLanesV', title: T('Cirkulationsplats med flera körfält', 'Rotonda de varios carriles', 'Roundabout with several lanes'), dur: 13,
      caps: [[0, T('Du som kör in väjer för alla som redan är i cirkulationsplatsen (TF 3 kap. 22 §). Sedan kör du moturs runt (3 kap. 13 §).', 'Al entrar cedes el paso a todos los que ya están en la rotonda (TF cap. 3 § 22). Luego circulas en sentido antihorario (cap. 3 § 13).', 'When entering you give way to everyone already in the roundabout (TF ch. 3 § 22). Then you drive anticlockwise (ch. 3 § 13).')],
             [3.5, T('Med flera körfält (högst 70 km/h) får du välja det körfält som passar bäst för din fortsatta färd (3 kap. 7 §). Tips: yttre för första avfarten, inre om du ska längre runt.', 'Con varios carriles (máximo 70 km/h) puedes elegir el carril que mejor te venga para seguir tu camino (cap. 3 § 7). Consejo: exterior para la primera salida, interior si vas a dar más vuelta.', 'With several lanes (limit 70 km/h or lower) you may use the lane that suits your onward route best (ch. 3 § 7). Tip: outer lane for the first exit, inner if you are going further round.')],
             [7.5, T('Byt körfält utåt bara när det kan ske utan fara (3 kap. 43 §). Blinka höger i god tid innan du kör ut, och blinka när du byter körfält (3 kap. 65 §).', 'Cambia de carril hacia fuera solo cuando no haya peligro (cap. 3 § 43). Pon el intermitente derecho con tiempo antes de salir, y también al cambiar de carril (cap. 3 § 65).', 'Move outwards only when it can be done without danger (ch. 3 § 43). Signal right in good time before you exit, and signal when changing lanes (ch. 3 § 65).')]],
      draw(t) {
        let s = rbBg();
        rbPaths.forEach((c, i) => {
          const d = Math.max(0, t - 0.5) * 46 + 60 - i * 30;
          if (d < 0 || d > c.r.L - 2) return;
          const p = at(c.r, d);
          s += mini(p.x, p.y, p.a, c.col, { blink: c.blink(d, c.r), flash: flash(t) }) + tag(p.x, p.y - 15, c.lab, c.col);
        });
        const lab = { sv: ['1: första avfarten', '2: rakt fram', '3: vänster / vända'], es: ['1: primera salida', '2: recto', '3: izquierda / volver'], en: ['1: first exit', '2: straight on', '3: left / U-turn'] }[L()];
        s += `<g font-family="Nunito,Arial" font-weight="800" font-size="11"><rect x="6" y="6" width="128" height="52" rx="8" fill="rgba(255,255,255,.92)"/>` + lab.map((x, i) => `<text x="14" y="${22 + i * 15}" fill="${rbPaths[i].col}">${x}</text>`).join('') + `</g>`;
        return s;
      } },
    { id: 'fourV', title: T('Fyra bilar i en korsning', 'Cuatro coches en un cruce', 'Four cars at a junction'), dur: 13,
      caps: [[0, T('Fyra bilar kommer samtidigt till en korsning utan skyltar. Högerregeln säger: väj för den som kommer från höger (TF 3 kap. 18 §).', 'Cuatro coches llegan a la vez a un cruce sin señales. La regla de la derecha dice: cede el paso a quien viene por tu derecha (TF cap. 3 § 18).', 'Four cars reach a junction with no signs at the same time. The right-hand rule says: give way to traffic from your right (TF ch. 3 § 18).')],
             [3, T('Men här har alla någon till höger, så regeln räcker inte. Ingen får tvinga sig fram: visa omsorg och varsamhet (2 kap. 1 §).', 'Pero aquí todos tienen a alguien a su derecha, así que la regla no basta. Nadie puede pasar a la fuerza: hay que tener cuidado y prudencia (cap. 2 § 1).', 'But here everyone has someone on their right, so the rule is not enough. Nobody may force their way: show care and caution (ch. 2 § 1).')],
             [5.5, T('En förare (A) avstår tydligt och visar att de andra får köra. Sedan gäller högerregeln igen: B, C, D och sist A.', 'Un conductor (A) cede claramente y deja pasar a los demás. Después vuelve la regla de la derecha: B, C, D y por último A.', 'One driver (A) clearly gives up and lets the others go. Then the right-hand rule works again: B, C, D and finally A.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="74" width="400" height="72" fill="#4a515c"/><rect x="164" width="72" height="220" fill="#4a515c"/>`;
        for (let x = 0; x < 400; x += 26) if (x < 152 || x > 238) s += `<rect x="${x}" y="109" width="13" height="2" fill="#f4f4f4"/>`;
        for (let y = 0; y < 220; y += 20) if (y < 64 || y > 146) s += `<rect x="199" y="${y}" width="2" height="10" fill="#f4f4f4"/>`;
        for (const c of [...fourCars].sort((u, v) => (t >= u.go) - (t >= v.go))) {
          const r1 = poly([c.s, c.st]), r2 = poly([c.st, c.e]);
          let p;
          if (t < c.go) p = at(r1, Math.min(r1.L, t * 90));
          else { const d = (t - c.go) * 110; if (d > r2.L - 2) continue; p = at(r2, d); }
          s += car(p.x, p.y, p.a, c.col, c.id);
        }
        if (t > 5.5 && t < 9) s += `<g transform="translate(256 186)"><circle r="16" fill="#fff" stroke="#e63946" stroke-width="2.5"/><text y="6" text-anchor="middle" font-size="17">👋</text></g>`;
        return s;
      } },
    { id: 'busLaneV', title: T('Bussfält: vem får köra där?', 'Carril bus: ¿quién puede usarlo?', 'Bus lane: who may use it?'), dur: 12,
      caps: [[0, T('I bussfältet (märke D10) får fordon i linjetrafik köra. Ligger fältet till höger får även cykel och moped klass II köra där (TF 8 kap. 2 §).', 'Por el carril bus (señal D10) circulan los vehículos de línea. Si el carril está a la derecha, también bicicletas y ciclomotores clase II (TF cap. 8 § 2).', 'Scheduled-service vehicles may use the bus lane (sign D10). When it is on the right, bicycles and class II mopeds may too (TF ch. 8 § 2).')],
             [4, T('Vanliga bilar får bara korsa bussfältet, till exempel för att svänga (3 kap. 10 §). Du får inte stanna eller parkera i det (3 kap. 53 §).', 'Los coches normales solo pueden cruzar el carril bus, por ejemplo para girar (cap. 3 § 10). No puedes parar ni aparcar en él (cap. 3 § 53).', 'Ordinary cars may only cross the bus lane, for example to turn (ch. 3 § 10). You may not stop or park in it (ch. 3 § 53).')],
             [8, T('Taxi och andra fordon bara om en tilläggstavla tillåter det. Polis, ambulans och räddningstjänst i arbete får köra där (11 kap. 1 §).', 'Taxis y otros vehículos, solo si una placa complementaria lo permite. Policía, ambulancia y bomberos de servicio sí pueden (cap. 11 § 1).', 'Taxis and other vehicles only if a supplementary plate allows it. Police, ambulance and rescue services on duty may use it (ch. 11 § 1).')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="56" width="400" height="112" fill="#4a515c"/><rect x="292" y="168" width="52" height="52" fill="#4a515c"/>`;
        for (let x = 0; x < 400; x += 20) if (x < 284 || x > 344) s += `<rect x="${x}" y="110" width="10" height="4" fill="#f4f4f4"/>`;
        for (const x of [60, 200]) s += `<text x="${x}" y="146" font-family="Arial" font-weight="900" font-size="16" fill="#f4f4f4" letter-spacing="2">BUSS</text>`;
        s += G.signAt('busLane', 30, 196, 26);
        const ok = (x, y, good) => `<g transform="translate(${x.toFixed(1)} ${y})"><circle r="9" fill="${good ? '#14783b' : '#c62828'}"/><text y="4.5" text-anchor="middle" font-family="Arial" font-weight="900" font-size="12" fill="#fff">${good ? '✓' : '✕'}</text></g>`;
        if (t < 4.2) {
          const bx = -40 + t * 95; s += G.bus(bx, 138, 0, '#f2b705', 'B') + ok(bx + 46, 128, 1);
          const kx = -20 + Math.max(0, t - 1) * 60; s += G.bike(kx, 156, 0, 'K') + ok(kx + 18, 150, 1);
          s += car(-20 + t * 70, 84, 0, '#1d6fdc', 'A');
        } else if (t < 8.2) {
          const u = t - 4.2, p = at(poly([[80, 84], [250, 84], [292, 110], [312, 140], [318, 170], [318, 240]]), u * 70);
          s += car(p.x, p.y, p.a, '#e63946', 'A', { blink: u < 2.4 ? 'R' : null, flash: flash(t) }) + ok(p.x + 22, p.y - 18, 1);
          const cx2 = -40 + u * 60; s += car(cx2, 138, 0, '#9aa3ad', 'C') + ok(cx2 + 30, 128, 0);
        } else {
          const u = t - 8.2, ux = -40 + u * 120; s += car(ux, 138, 0, '#ffd60a', 'U', { siren: 'amb', flash: flash(t) }) + ok(ux + 30, 128, 1);
        }
        return s;
      } },
    { id: 'policeV', title: T('Polisen vill att du stannar', 'La policía te pide que pares', 'The police want you to stop'), dur: 15,
      caps: [[0, T('En polisbil bakom dig blinkar växelvis blått och rött: kör in till vägkanten och stanna framför polisbilen (tecken P11, VMF 7 kap. 2 §).', 'Un coche de policía detrás de ti alterna luz azul y roja: arrímate al borde de la vía y para delante del coche de policía (señal P11, VMF cap. 7 § 2).', 'A police car behind you flashes blue and red alternately: pull in to the edge of the road and stop in front of the police car (sign P11, VMF ch. 7 § 2).')],
             [4.5, T('Blinka, sakta ner och stanna där det är säkert. Polisens anvisningar gäller före andra regler (TF 2 kap. 3 §).', 'Pon el intermitente, frena suavemente y para donde sea seguro. Las indicaciones de la policía van por delante de las demás normas (TF cap. 2 § 3).', 'Signal, slow down and stop where it is safe. Police directions come before other rules (TF ch. 2 § 3).')],
             [8.5, T('Ett annat fall, tecken P10: nu kör polisbilen framför dig. Följ efter och stanna bakom den när den stannar. Tecknet kan ges med en stoppspade.', 'Otro caso, señal P10: ahora el coche de policía va delante. Síguelo y para detrás de él cuando pare. Pueden mostrarla con una paleta de stop.', 'Another case, sign P10: now the police car is in front of you. Follow it and stop behind it when it stops. The sign may be given with a stop paddle.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="66" width="400" height="98" fill="#4a515c"/><rect y="164" width="400" height="12" fill="#8a9099"/>`;
        for (let x = 0; x < 400; x += 36) s += `<rect x="${(x - (t < 7 ? t * 30 : t < 8.5 ? 210 : 210 + Math.min(t - 8.5, 4) * 30) % 36).toFixed(1)}" y="113" width="20" height="4" fill="#fff"/>`;
        const police = (x, y, ang, lights) => car(x, y, ang, '#f4f4f4', 'B', { siren: true, flash: lights && flash(t) }) + (lights ? `<rect x="${(x - 3).toFixed(1)}" y="${(y - 9).toFixed(1)}" width="6" height="7" rx="2" fill="${flash(t) ? '#6b0000' : '#ff2a2a'}"/>` : '') +
          `<g transform="translate(${(x - 4).toFixed(1)} ${(y + 3).toFixed(1)})"><rect x="-13" y="-4" width="26" height="8" rx="2" fill="#1d3f8f"/><text y="3" text-anchor="middle" font-family="Arial" font-weight="800" font-size="6.5" fill="#fff">POLIS</text></g>`;
        if (t > 8.5) { // P10: the police car is in front with a stop paddle; both pull in, A stops behind it
          const k = Math.min(1, Math.max(0, (t - 10) / 3)), e = 1 - (1 - k) * (1 - k), k2 = Math.min(1, Math.max(0, (t - 10.5) / 3)), e2 = 1 - (1 - k2) * (1 - k2), px = 215 + e * 60, py = 138 + e * 18;
          s += police(px, py, 0, false) + car(110 + e2 * 75, 138 + e2 * 18, 0, '#e63946', 'A', { blink: t > 9.6 && k2 < 1 ? 'R' : null, flash: flash(t) });
          return s + `<g transform="translate(${(px - 2).toFixed(1)} ${(py + 26).toFixed(1)})"><path d="M0 -14 V4" stroke="#222" stroke-width="3"/><circle cy="12" r="11" fill="#fff" stroke="#e63946" stroke-width="4"/><text y="15" text-anchor="middle" font-family="Arial" font-weight="800" font-size="7" fill="#111">STOP</text></g>`;
        }
        // A slows and pulls in to the edge; police B follows and stops behind
        const k = Math.min(1, Math.max(0, (t - 3) / 3.5)), e = 1 - (1 - k) * (1 - k);
        const ax = 250 + e * 40, ay = 138 + e * 18;
        s += car(ax, ay, e > 0 && e < 1 ? 10 * Math.sin(Math.PI * e) : 0, '#e63946', 'A', { blink: t > 2.5 && t < 7 ? 'R' : null, flash: flash(t) });
        const bx = 120 + e * 105, by = 138 + e * 18;
        s += police(bx, by, 0, true);
        return s;
      } }
  ];
  window.KF_VIDEOS.push(...V4);
})();
