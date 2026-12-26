// Körkort Family – generated junctions, "spot the error" animations and "find the danger" scenes.
(function () {
  const G = window.KF_G;
  const T = (sv, es, en) => ({ sv, es, en });
  const COLS = ['#7650e8', '#ff8a3d', '#1d9bd6', '#e63946', '#2a9d4b', '#d63384', '#f2b705', '#5c6b7a'];
  const RIGHT = { S: 'E', E: 'N', N: 'W', W: 'S' };
  const OPP = { S: 'N', N: 'S', E: 'W', W: 'E' };
  const LEFT = { S: 'W', W: 'N', N: 'E', E: 'S' }; // destination when turning left from an arm
  const SIGNPOS = { S: [262, 270], N: [138, 130], W: [130, 262], E: [270, 138] };
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];

  // Minimum distance between two routes inside the junction box: do their paths meet?
  function conflict(r1, r2) {
    let min = 1e9;
    for (let d1 = r1.stop - 20; d1 < r1.L - 150; d1 += 6) {
      const p = G.at(r1, d1);
      for (let d2 = r2.stop - 20; d2 < r2.L - 150; d2 += 6) { const q = G.at(r2, d2); min = Math.min(min, Math.hypot(p.x - q.x, p.y - q.y)); }
    }
    return min < 24;
  }
  const turnOf = (from, to) => to === OPP[from] ? 'straight' : to === LEFT[from] ? 'left' : 'right';
  const TURN = { straight: T('kör rakt fram', 'sigue recto', 'goes straight on'), left: T('svänger vänster', 'gira a la izquierda', 'turns left'), right: T('svänger höger', 'gira a la derecha', 'turns right') };
  const SIGNN = { yield: T('väjningsplikt', 'ceda el paso', 'a give way sign'), stop: T('stopplikt', 'stop', 'a stop sign') };

  // Generate a random two-vehicle junction with one correct answer.
  function genJunction() {
    for (let tries = 0; tries < 200; tries++) {
      const arms = ['S', 'N', 'E', 'W'];
      const fa = rnd(arms), fb = rnd(arms.filter(a => a !== fa));
      const ta = rnd(arms.filter(a => a !== fa)), tb = rnd(arms.filter(a => a !== fb));
      const ra = G.route(fa, ta), rb = G.route(fb, tb);
      if (!conflict(ra, rb)) continue;
      const opp = OPP[fa] === fb, tA = turnOf(fa, ta), tB = turnOf(fb, tb);
      const r = Math.random(); const sign = r < 0.55 ? null : r < 0.85 ? 'yield' : 'stop';
      const signed = sign ? rnd(['A', 'B']) : null;
      let first, rule;
      if (signed) {
        if (opp) continue; // keep sign cases to crossing roads
        first = signed === 'A' ? 'B' : 'A'; rule = 'sign';
      } else if (opp) {
        if (tA === 'left' && tB !== 'left') { first = 'B'; rule = 'left'; }
        else if (tB === 'left' && tA !== 'left') { first = 'A'; rule = 'left'; }
        else continue;
      } else { first = RIGHT[fa] === fb ? 'B' : 'A'; rule = 'right'; }
      const cA = rnd(COLS), cB = rnd(COLS.filter(c => c !== cA));
      const blink = (t) => t === 'left' ? 'L' : t === 'right' ? 'R' : null;
      const actors = [{ id: 'A', from: fa, to: ta, col: cA, blink: blink(tA) }, { id: 'B', from: fb, to: tb, col: cB, blink: blink(tB) }];
      let extra = '';
      if (signed) extra = G.signAt(sign, ...SIGNPOS[signed === 'A' ? fa : fb]);
      const loser = first === 'A' ? 'B' : 'A';
      const ex = {};
      ['sv', 'es', 'en'].forEach(l => {
        const w = { sv: 'Bil ', es: 'El coche ', en: 'Car ' }[l];
        const desc = `${w}A ${TURN[tA][l]}, ${w.toLowerCase()}B ${TURN[tB][l]}. `;
        if (rule === 'sign') ex[l] = desc + { sv: `${loser} har ${SIGNN[sign].sv}, så ${loser} väjer för ${first}.`, es: `${loser} tiene ${SIGNN[sign].es}, así que ${loser} cede el paso a ${first}.`, en: `${loser} has ${SIGNN[sign].en}, so ${loser} gives way to ${first}.` }[l];
        else if (rule === 'left') ex[l] = desc + { sv: `${loser} svänger vänster och väjer för mötande ${first}.`, es: `${loser} gira a la izquierda y cede al que viene de frente, ${first}.`, en: `${loser} turns left and gives way to oncoming ${first}.` }[l];
        else ex[l] = desc + { sv: `Inga skyltar: högerregeln. ${first} kommer från ${loser}:s högra sida.`, es: `Sin señales: regla de la derecha. ${first} viene por la derecha de ${loser}.`, en: `No signs: right-hand rule. ${first} comes from ${loser}'s right.` }[l];
      });
      return { id: 'gen', title: T('Korsning', 'Cruce', 'Junction'), bg: G.junction(extra), actors, order: [[first], [loser]], ex, src: rule === 'sign' ? 'VMF' : 'TF', rule };
    }
    return window.KF_CROSS[0];
  }

  // ---- scripted scenes: each actor moves along its path by keyframes [[time s, distance px]] ----
  function keyD(keys, t) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, d0] = keys[i - 1], [t1, d1] = keys[i]; return d0 + (d1 - d0) * (t - t0) / (t1 - t0); }
    return keys[keys.length - 1][1];
  }
  function scripted(bg, actors) {
    const R = actors.map(a => a.pts ? G.poly(a.pts) : G.route(a.from, a.to));
    return (t) => {
      let s = bg;
      actors.forEach((a, i) => {
        const dd = keyD(a.keys, t); if (a.kind !== 'ped' && dd >= R[i].L - 1) return;
        const p = G.at(R[i], dd), fl = Math.floor(t * 3) % 2 === 0;
        if (a.kind === 'ped') s += G.walker(p.x, p.y, a.id, t * 5);
        else s += G.car(p.x, p.y, p.a, a.col, a.id, { blink: a.blink && t > (a.blinkFrom || 0) ? a.blink : null, flash: fl, siren: a.siren });
      });
      return s;
    };
  }
  const zebraS = G.zebra('S') + G.signAt('crossing', 140, 262, 30);
  const ERR = [
    { id: 'stop', dur: 5, draw: scripted(G.junction(G.signAt('stop', 262, 270)), [{ id: 'A', from: 'S', to: 'N', col: '#e63946', keys: [[0, 30], [4.5, 470]] }, { id: 'B', from: 'W', to: 'E', col: '#1d9bd6', keys: [[0, 0], [2, 0], [5, 300]] }]),
      q: T('Vad gör bil A fel?', '¿Qué hace mal el coche A?', 'What does car A do wrong?'),
      opts: [T('Stannar inte helt vid stopplikten', 'No se detiene por completo en el stop', 'It does not stop completely at the stop sign'), T('Kör för långsamt', 'Va demasiado despacio', 'It drives too slowly'), T('Blinkar inte', 'No pone el intermitente', 'It does not signal')],
      ex: T('Vid stopplikt ska du alltid stanna helt, även om vägen verkar tom.', 'En un stop siempre hay que detenerse por completo, aunque la vía parezca vacía.', 'At a stop sign you must always stop completely, even if the road looks empty.'), src: 'VMF' },
    { id: 'left', dur: 5, draw: scripted(G.junction(), [{ id: 'A', from: 'S', to: 'W', col: '#7650e8', blink: 'L', keys: [[0, 100], [1.2, 175], [3, 430]] }, { id: 'B', from: 'N', to: 'S', col: '#ff8a3d', keys: [[0, 40], [1.3, 140], [2.0, 160], [3.2, 160], [5, 470]] }]),
      q: T('Vem gjorde fel?', '¿Quién se equivocó?', 'Who made a mistake?'),
      opts: [T('A svängde vänster utan att väja för mötande B', 'A giró a la izquierda sin ceder a B, que venía de frente', 'A turned left without giving way to oncoming B'), T('B skulle ha väjt för A', 'B debía ceder a A', 'B should have given way to A'), T('Ingen gjorde fel', 'Nadie se equivocó', 'Nobody did anything wrong')],
      ex: T('Den som svänger vänster ska väja för mötande trafik. B fick tvärbromsa.', 'Quien gira a la izquierda cede al tráfico de frente. B tuvo que frenar de golpe.', 'When turning left you give way to oncoming traffic. B had to brake hard.'), src: 'TF' },
    { id: 'ped', dur: 5, draw: scripted(G.junction(zebraS), [{ id: 'P', kind: 'ped', pts: [[140, 262], [262, 262]], keys: [[0, 0], [5, 122]] }, { id: 'A', from: 'S', to: 'N', col: '#2a9d4b', keys: [[0, 0], [4.2, 470]] }]),
      q: T('Vad gör bil A fel?', '¿Qué hace mal el coche A?', 'What does car A do wrong?'),
      opts: [T('Väjer inte för den gående på övergångsstället', 'No cede el paso al peatón en el paso de peatones', 'It does not give way to the pedestrian on the crossing'), T('Kör i fel körfält', 'Va por el carril equivocado', 'It is in the wrong lane'), T('Har inte halvljus på', 'No lleva la luz de cruce', 'Its dipped beam is off')],
      ex: T('Vid obevakat övergångsställe ska föraren väja för gående som går över eller ska gå ut.', 'En un paso sin semáforo hay que ceder a los peatones que cruzan o van a cruzar.', 'At an uncontrolled crossing you give way to pedestrians crossing or about to cross.'), src: 'TF' },
    { id: 'park', dur: 4, draw: scripted(G.junction(zebraS), [{ id: 'A', from: 'S', to: 'N', col: '#d63384', blink: 'R', blinkFrom: 1.6, keys: [[0, 0], [1.6, 140], [4, 140]] }]),
      q: T('Bil A parkerar här. Vad är fel?', 'El coche A aparca aquí. ¿Qué está mal?', 'Car A parks here. What is wrong?'),
      opts: [T('Den står närmare än 10 meter före övergångsstället', 'Está a menos de 10 metros antes del paso de peatones', 'It is less than 10 metres before the crossing'), T('Den står på höger sida', 'Está en el lado derecho', 'It is on the right side'), T('Den har blinkers på', 'Tiene el intermitente puesto', 'Its indicator is on')],
      ex: T('Du får inte stanna eller parkera på eller inom 10 meter före ett övergångsställe. Bilen skymmer gående.', 'No se puede parar ni aparcar a menos de 10 m antes de un paso de peatones: tapa a los peatones.', 'No stopping or parking on or within 10 m before a crossing: the car hides pedestrians.'), src: 'TF' },
    { id: 'round', dur: 9, draw: (t) => window.KF_VIDEOS.find(v => v.id === 'round').draw(t, { noBlink: true }), video: true,
      q: T('Vad glömmer bil A?', '¿Qué olvida el coche A?', 'What does car A forget?'),
      opts: [T('Att blinka höger innan utfarten', 'Poner el intermitente derecho antes de salir', 'To signal right before the exit'), T('Att köra medurs', 'Circular en sentido horario', 'To drive clockwise'), T('Att stanna mitt i cirkulationen', 'Pararse dentro de la glorieta', 'To stop inside the roundabout')],
      ex: T('Visa med blinkers åt höger när du ska lämna cirkulationsplatsen.', 'Indica con el intermitente derecho cuando vas a salir de la glorieta.', 'Signal right when you are about to leave the roundabout.'), src: 'TF' },
    { id: 'overtake', dur: 5, draw: scripted(G.junction(zebraS), [{ id: 'P', kind: 'ped', pts: [[140, 262], [141, 262]], keys: [[0, 0]] }, { id: 'B', from: 'S', to: 'N', col: '#1d9bd6', keys: [[0, 118], [5, 168]] }, { id: 'A', pts: [[215, 440], [215, 380], [185, 330], [185, 220], [215, 170], [215, -40]], col: '#e63946', blink: 'L', keys: [[0, 0], [4, 520]] }]),
      q: T('Vad gör bil A fel?', '¿Qué hace mal el coche A?', 'What does car A do wrong?'),
      opts: [T('Kör om strax före ett övergångsställe', 'Adelanta justo antes de un paso de peatones', 'It overtakes just before a pedestrian crossing'), T('Kör för långsamt', 'Va demasiado despacio', 'It drives too slowly'), T('Blinkar vänster', 'Pone el intermitente izquierdo', 'It signals left')],
      ex: T('B saktar in, kanske för en gående. Omkörning strax före och på obevakat övergångsställe är förbjuden.', 'B frena, quizá por un peatón. Está prohibido adelantar justo antes o sobre un paso sin semáforo.', 'B slows down, maybe for a pedestrian. Overtaking just before or on an uncontrolled crossing is forbidden.'), src: 'TF' }
  ];

  // ---- find the danger: top view street 400x260, tap the hotspot ----
  const street = (extra = '') => `<rect width="400" height="260" fill="#cfe6c4"/><rect y="40" width="400" height="16" fill="#c9c3b8"/><rect y="204" width="400" height="16" fill="#c9c3b8"/><rect y="56" width="400" height="148" fill="#4f5663"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 44}" y="128" width="24" height="4" fill="#eee"/>`).join('')}${extra}`;
  const parked = (x, y, col, ang = 0) => G.car(x, y, ang, col, '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>');
  const kid = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffd8b0" stroke="#222" stroke-width="1.5"/><rect x="${x - 5}" y="${y + 5}" width="10" height="12" rx="3" fill="#ff5d8f"/>`;
  const person = (x, y) => kid(x, y).replace('#ff5d8f', '#2b3a67');
  // Cyclist seen from above, riding up towards the road.
  const cyclistTop = (x, y) => `<g transform="translate(${x} ${y}) scale(1 -1)"><rect x="-1.800" y="-20" width="3.600" height="40" rx="1.800" fill="#111"/><path d="M-9 9 H9" stroke="#1d6fdc" stroke-width="3" stroke-linecap="round"/><path d="M-7 -1 L-8 8 M7 -1 L8 8" stroke="#ffd8b0" stroke-width="3" stroke-linecap="round"/><ellipse cy="-4" rx="9" ry="5.500" fill="#ff7a00"/><circle cy="0" r="5" fill="#fff" stroke="#222" stroke-width="1.500"/></g>`;
  // Leafy hedge seen from above, x0 to x1 along the pavement on the right-hand side.
  const hedge = (x0, x1) => { let sh = '', lo = '', hi = ''; const n = Math.round((x1 - x0) / 15), d = (x1 - x0) / n;
    for (let k = 0; k <= n; k++) { const x = x0 + k * d; sh += `<circle cx="${x + 3}" cy="${231}" r="10" fill="rgba(0,0,0,.25)"/>`; lo += `<circle cx="${x}" cy="${230 + (k % 2) * 2}" r="10" fill="#2f7a3a"/><circle cx="${x}" cy="${243 - (k % 2) * 2}" r="10" fill="#2a6d34"/>`; hi += `<circle cx="${x - 3}" cy="${227 + (k % 3) * 2}" r="4.500" fill="#57a85c"/><circle cx="${x + 4}" cy="${240 - (k % 2) * 3}" r="4" fill="#469650"/>`; }
    return sh + lo + hi; };
  const HAZ = [
    { id: 'ball', bg: street(parked(220, 188, '#5c6b7a') + parked(330, 188, '#1d9bd6') + `<circle cx="276" cy="160" r="7" fill="#ff3d6e"/>` + kid(276, 214)), hot: [276, 185, 48],
      q: T('Tryck där faran finns.', 'Toca donde está el peligro.', 'Tap where the danger is.'),
      ex: T('En boll rullar ut mellan parkerade bilar. Ett barn kan springa efter. Sakta in och var redo att stanna.', 'Una pelota sale entre coches aparcados: un niño puede ir detrás. Reduce y prepárate para parar.', 'A ball rolls out between parked cars: a child may run after it. Slow down and be ready to stop.') },
    // The bus faces right, like the player's car: windscreen, headlights and door at the right end, and the person steps out there.
    { id: 'bus', bg: street(`<rect x="184" y="170" width="118" height="35" rx="7" fill="rgba(0,0,0,.22)"/><rect x="182" y="166" width="118" height="34" rx="6" fill="#f2b705"/><rect x="192" y="172" width="84" height="22" rx="4" fill="rgba(255,255,255,.35)"/><rect x="285" y="169" width="10" height="28" rx="2.5" fill="#cfe8ff"/><rect x="297" y="168" width="4.5" height="7" rx="1.5" fill="#fff6b0" stroke="rgba(0,0,0,.35)" stroke-width=".6"/><rect x="297" y="191" width="4.5" height="7" rx="1.5" fill="#fff6b0" stroke="rgba(0,0,0,.35)" stroke-width=".6"/><rect x="181" y="168" width="3.500" height="7" rx="1" fill="#d0021b"/><rect x="181" y="191" width="3.500" height="7" rx="1" fill="#d0021b"/><rect x="266" y="198" width="16" height="4" rx="1" fill="#333"/>` + person(318, 172)), hot: [318, 178, 40], see: [58, 150, 205, 166],
      q: T('Bussen står vid hållplatsen. Var är faran?', 'El autobús está en la parada. ¿Dónde está el peligro?', 'The bus is at the stop. Where is the danger?'),
      ex: T('En gående kan kliva ut framför bussen, där du inte ser hen. Passera långsamt.', 'Un peatón puede salir por delante del autobús, donde no lo ves. Pasa despacio.', 'A pedestrian may step out in front of the bus where you cannot see them. Pass slowly.') },
    { id: 'door', bg: street(parked(150, 188, '#2a9d4b') + parked(260, 188, '#e63946') + `<rect x="243" y="175.500" width="22" height="4" rx="1.5" fill="#e63946" stroke="#8d1c26" stroke-width=".8" transform="rotate(50 265 177.500)"/><circle cx="256" cy="184" r="5" fill="#ffd8b0" stroke="#222"/>`), hot: [256, 176, 40],
      q: T('Var kan något hända?', '¿Dónde puede pasar algo?', 'Where might something happen?'),
      ex: T('Någon sitter i den parkerade bilen och kan öppna dörren. Håll avstånd i sidled.', 'Alguien está en el coche aparcado y puede abrir la puerta. Deja distancia lateral.', 'Someone is in the parked car and may open the door. Keep a sideways distance.') },
    // The hedge stands on the driver's own side, so it really is between the car and the cyclist.
    { id: 'hedge', bg: street(`<rect x="230" y="204" width="40" height="56" fill="#b8b0a2"/>` + cyclistTop(250, 238) + hedge(64, 226) + hedge(274, 400)), hot: [250, 230, 42], see: [58, 150, 214, 222],
      q: T('Var är risken?', '¿Dónde está el riesgo?', 'Where is the risk?'),
      ex: T('En cyklist är på väg ut genom öppningen i häcken, de höga buskarna. Från bilen ser du inte cyklisten. Sänk farten vid skymda utfarter.', 'Un ciclista va a salir por el hueco del seto, los arbustos altos. Desde el coche no lo ves. Reduce en salidas sin visibilidad.', 'A cyclist is about to come out through the gap in the hedge, the tall bushes. You cannot see them from the car. Slow down near hidden exits.') }
  ];

  window.KF_genJunction = genJunction;
  window.KF_ERR = ERR;
  window.KF_HAZ = HAZ;
})();
