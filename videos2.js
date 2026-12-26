// Körkort Family – 6 more animated explainer videos (Dec 15, 2026): truck blind spot, level crossing, bus leaving
// the stop, fog, eco-driving, meeting at an obstacle. Same format as scenes.js: {id, title, dur, caps:[[s, T()]], draw(t)}
// with viewBox 0 0 400 220. Every legal statement cites the paragraph, checked against data.riksdagen.se;
// tips that are not law say so. Vehicles never touch (Valeria's rule): keep gaps when you change timings.
(() => {
  const T = (sv, es, en) => ({ sv, es, en }), G = window.KF_G;
  const { car, bike, bus, walker, sideCar, sky, signAt, poly, at } = G;
  const ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) * (1 - u);
  const lin = (u) => Math.max(0, Math.min(1, u));
  const flash = (t) => Math.floor(t * 3) % 2 === 0;
  // Top-down two-way road: our lane centre y 138 (driving right), oncoming lane y 92.
  const road2 = (extra = '') => `<rect width="400" height="220" fill="#6fbf73"/><rect y="66" width="400" height="98" fill="#4a515c"/>` +
    [...Array(11).keys()].map(i => `<rect x="${i * 40}" y="113" width="22" height="4" fill="#fff"/>`).join('') + extra;
  // Long vehicle (truck) seen from above, centre (x, y), heading ang, length 104.
  const truck = (x, y, ang, opt = {}) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})"><rect x="-50" y="-12" width="104" height="30" rx="4" fill="rgba(0,0,0,.22)"/>
    <rect x="-54" y="-15" width="80" height="30" rx="3" fill="#dfe4ea" stroke="#9aa5b1" stroke-width="2"/><rect x="28" y="-14" width="24" height="28" rx="5" fill="#2a6fb0"/><rect x="42" y="-12" width="8" height="24" rx="2" fill="#cfe8ff"/>
    ${opt.blink ? `<circle cx="48" cy="${opt.blink === 'L' ? -14 : 14}" r="4" fill="${opt.flash ? '#ffb000' : '#7a5a00'}"/><circle cx="-52" cy="${opt.blink === 'L' ? -14 : 14}" r="4" fill="${opt.flash ? '#ffb000' : '#7a5a00'}"/>` : ''}
    <g transform="rotate(${(-ang).toFixed(1)})"><circle r="10" cx="0" cy="-26" fill="#fff" stroke="#2a6fb0" stroke-width="2.5"/><text x="0" y="-22" text-anchor="middle" font-size="12" font-weight="800" fill="#111" font-family="Arial,sans-serif">L</text></g></g>`;

  const V2 = [
    { id: 'truckV', title: T('Lastbilens döda vinkel', 'El ángulo muerto del camión', 'The lorry\'s blind spot'), dur: 13,
      caps: [[0, T('Lastbilar och bussar har stora döda vinklar, störst på höger sida. Föraren kan inte se den som cyklar precis bredvid.', 'Camiones y autobuses tienen ángulos muertos enormes, sobre todo a la derecha. El conductor no ve a quien va en bici justo a su lado.', 'Lorries and buses have huge blind spots, worst on the right. The driver cannot see someone cycling right beside them.')],
             [4, T('Lastbilen ska svänga höger. Den som svänger ska lämna företräde åt cyklister på cykelbanan och får bara svänga om det kan ske utan fara (TF 3 kap. 26 och 59 §§).', 'El camión va a girar a la derecha. Quien gira debe ceder el paso a los ciclistas del carril bici y solo puede girar si no hay peligro (TF cap. 3 §§ 26 y 59).', 'The lorry is turning right. The turning driver must give way to cyclists on the cycle path and may only turn if it is safe (TF ch. 3 §§ 26 and 59).')],
             [8, T('Tips: cyklar du, stanna bakom lastbilen – aldrig bredvid den vid en korsning. Kör du bil, ge stora fordon extra plats när de svänger.', 'Consejo: si vas en bici, quédate detrás del camión, nunca a su lado en un cruce. Si conduces, deja más espacio a los vehículos grandes cuando giran.', 'Tip: if you cycle, stay behind the lorry, never beside it at a junction. If you drive, give large vehicles extra room when they turn.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="40" width="400" height="92" fill="#4a515c"/><rect x="300" y="40" width="70" height="180" fill="#4a515c"/>
          <rect y="134" width="300" height="16" fill="#b8473f"/><rect x="370" y="134" width="30" height="16" fill="#b8473f"/><rect y="150" width="300" height="3" fill="#fff"/><rect x="370" y="150" width="30" height="3" fill="#fff"/>`;
        for (let i = 0; i < 290; i += 40) s += `<rect x="${i}" y="84" width="22" height="4" fill="#fff"/>`;
        for (let y = 134; y < 150; y += 6) s += `<rect x="304" y="${y}" width="5" height="4" fill="#fff"/><rect x="360" y="${y}" width="5" height="4" fill="#fff"/>`;
        // truck: straight to x 250 (centre), then a right turn into the side road (down), along a quarter circle
        const path = poly([[-80, 108], [240, 108], ...[...Array(9).keys()].map(i => { const a = (i + 1) / 9 * Math.PI / 2; return [240 + Math.sin(a) * 95, 108 + (1 - Math.cos(a)) * 95]; }), [335, 400]]);
        const d = t < 3.5 ? 320 * ease(t / 3.5) : t < 5 ? 320 : 320 + (t - 5) * 52;
        const p = at(path, d);
        if (t > 1.2 && t < 5.2) s += `<path d="M${p.x - 50} ${p.y + 18} L${p.x + 40} ${p.y + 18} L${p.x + 40} ${p.y + 46} L${p.x - 90} ${p.y + 46} Z" fill="rgba(230,57,70,.35)"/>`;
        s += truck(p.x, p.y, p.a, { blink: t > 2.5 && t < 9 ? 'R' : null, flash: flash(t) });
        // cyclist: rides along the cycle path, stops at x 170 behind the lorry (3.2–8.4 s), then crosses after it has gone
        const cx = t < 3.2 ? -20 + t * 59 : t < 8.4 ? 170 : 170 + (t - 8.4) * 60;
        s += bike(cx, 142, 0, 'C');
        return s;
      } },
    { id: 'trainV', title: T('Järnvägskorsning med bommar', 'Paso a nivel con barreras', 'Level crossing with barriers'), dur: 12,
      caps: [[0, T('Vid en järnvägskorsning ska du vara särskilt försiktig och hålla en fart så att du kan stanna före korsningen (TF 2 kap. 7 §).', 'En un paso a nivel hay que ir con especial cuidado y a una velocidad que permita parar antes (TF cap. 2 § 7).', 'At a level crossing be especially careful and keep a speed at which you can stop before it (TF ch. 2 § 7).')],
             [2.5, T('Rött blinkande ljus, en ringklocka eller en bom som fälls betyder stopp. Du får inte köra in i korsningen (TF 2 kap. 7 §).', 'Luz roja intermitente, campana o barrera que baja significan alto. No puedes entrar en el paso (TF cap. 2 § 7).', 'Flashing red light, a bell or a lowering barrier mean stop. You may not enter the crossing (TF ch. 2 § 7).')],
             [7.6, T('Bommen lyfts, men lyktan blinkar tills den är helt uppe (VMF 6 kap. 7 §). Kör aldrig in om du kan bli stående på spåret, t.ex. i kö.', 'La barrera sube, pero la luz parpadea hasta que está arriba del todo (VMF cap. 6 § 7). Nunca entres si puedes quedarte parado en la vía, por ejemplo en una cola.', 'The barrier rises, but its lamp flashes until it is fully up (VMF ch. 6 § 7). Never enter if you might be stuck on the track, e.g. in a queue.')]],
      draw(t) {
        let s = road2(`<rect x="262" y="0" width="56" height="220" fill="#8a7f72"/>` + [...Array(12).keys()].map(i => `<rect x="266" y="${i * 20 - 4}" width="48" height="6" fill="#5c4a3a"/>`).join('') + `<rect x="276" y="0" width="4" height="220" fill="#c9ccd1"/><rect x="300" y="0" width="4" height="220" fill="#c9ccd1"/><rect x="244" y="118" width="5" height="44" fill="#fff"/>`);
        s += signAt('kryss', 236, 40, 28);
        const on = t > 2.2 && t < 9.4, down = t < 2.2 ? 0 : t < 3.4 ? (t - 2.2) / 1.2 : t < 8 ? 1 : t < 9.4 ? 1 - (t - 8) / 1.4 : 0;
        const arm = 8 + 58 * down; s += `<g transform="translate(256 172) rotate(-90)"><rect x="0" y="-3" width="${arm.toFixed(1)}" height="6" rx="3" fill="#fff" stroke="#e63946" stroke-width="2" stroke-dasharray="10 8"/><circle cx="${(arm - 6).toFixed(1)}" cy="0" r="4" fill="${on && flash(t) ? '#ff2d2d' : '#6b0000'}"/></g><rect x="250" y="166" width="12" height="12" rx="2" fill="#333"/>`;
        s += `<g transform="translate(240 180)"><rect x="-13" y="-8" width="26" height="14" rx="7" fill="#222"/><circle cx="-6" cy="-1" r="4.5" fill="${on && flash(t) ? '#ff2d2d' : '#5a0000'}"/><circle cx="6" cy="-1" r="4.5" fill="${on && !flash(t) ? '#ff2d2d' : '#5a0000'}"/></g>`;
        // train passes 4–7.4 s, top to bottom
        if (t > 3.8 && t < 7.8) { const ty = -260 + (t - 3.8) * 150; s += `<g transform="translate(290 ${ty.toFixed(1)})"><rect x="-22" y="0" width="44" height="250" rx="10" fill="#c7302b"/>${[...Array(6).keys()].map(i => `<rect x="-16" y="${14 + i * 38}" width="32" height="22" rx="4" fill="#cfe8ff"/>`).join('')}</g>`; }
        // car: approaches, stops with the front at the stop line (x 240), waits, drives on after the barrier is up
        const x = t < 3.2 ? -30 + 248 * ease(t / 3.2) : t < 9.8 ? 218 : 218 + (t - 9.8) * 120;
        s += car(x, 140, 0, '#e63946', 'A');
        return s;
      } },
    { id: 'busV', title: T('Bussen lämnar hållplatsen', 'El autobús sale de la parada', 'The bus leaves the stop'), dur: 10,
      caps: [[0, T('Bussen står vid en hållplats på en gata med högst 50 km/h.', 'El autobús está en una parada, en una calle de 50 km/h como máximo.', 'The bus is at a stop on a street with a limit of 50 km/h or less.')],
             [2.2, T('Bussföraren blinkar vänster för att köra ut. Då ska du sakta in och ge bussen möjlighet att lämna hållplatsen, och stanna om det behövs (TF 3 kap. 45 §).', 'El conductor del autobús pone el intermitente izquierdo para salir. Debes frenar y dejarle salir de la parada, y parar si hace falta (TF cap. 3 § 45).', 'The bus driver signals left to pull out. You must slow down, let the bus leave the stop and stop if needed (TF ch. 3 § 45).')],
             [6.5, T('Bussföraren ska själv vara särskilt försiktig. Räkna också med gående som korsar vid hållplatsen (TF 3 kap. 15 §).', 'El conductor del autobús también debe tener especial cuidado. Cuenta además con peatones que cruzan junto a la parada (TF cap. 3 § 15).', 'The bus driver must also take special care. Also expect pedestrians crossing near the stop (TF ch. 3 § 15).')]],
      draw(t) {
        let s = road2(`<path d="M150 159 L176 186 H300 L336 159 Z" fill="#59616e"/><path d="M150 160 H336" stroke="#fff" stroke-width="2.500" stroke-dasharray="8 6"/><path d="M176 186 H300" stroke="#e8e4de" stroke-width="3"/>`) + G.signAt('busStop', 320, 200, 24).replace(/<rect class="post"[^>]*>/, '') + G.limitSign(50, 60, 26, 34);
        // bus: waits in the bay (centre x 238, y 172), signals left, then moves sideways into the lane from 3.8 s
        const u = Math.max(0, t - 3.8), k = Math.min(1, u / 1.8), e = k * k * (3 - 2 * k), bx = 238 + u * 34 + u * u * 5, by = 172 - 32 * e;
        s += bus(bx, by, -15 * Math.sin(Math.PI * k), '#f2b705', 'B');
        if (t > 1.8 && t < 6 && flash(t)) s += `<circle cx="${(bx + 34).toFixed(1)}" cy="${(by - 13 - (k < 1 ? 7 * Math.sin(Math.PI * k) : 0)).toFixed(1)}" r="4.500" fill="#ffb000"/><circle cx="${(bx - 34).toFixed(1)}" cy="${(by - 13 + (k < 1 ? 7 * Math.sin(Math.PI * k) : 0)).toFixed(1)}" r="4.500" fill="#ffb000"/>`;
        // car A: comes up behind, slows and stops 34 px behind the bus (front at x 202), follows from 5 s
        const ax = t < 3.4 ? -30 + 160 * ease(t / 3.4) : t < 5.6 ? 130 : 130 + (t - 5.6) * (t - 5.6) * 8 + (t - 5.6) * 16;
        s += car(Math.min(ax, bx - 84), 140, 0, '#e63946', 'A');
        return s;
      } },
    { id: 'fogV', title: T('Dimma', 'Niebla', 'Fog'), dur: 11,
      caps: [[0, T('I dimma ska farten vara så låg att du kan stanna på den sträcka du ser framför dig (TF 3 kap. 14 och 15 §§).', 'Con niebla, la velocidad debe permitirte parar dentro de la distancia que ves delante (TF cap. 3 §§ 14 y 15).', 'In fog your speed must let you stop within the distance you can see ahead (TF ch. 3 §§ 14 and 15).')],
             [3.5, T('Halvljus, inte helljus: helljuset studsar i dimman och bländar dig själv. Dimbakljus får bara användas i dimma eller kraftigt regn eller snöfall (TF 3 kap. 72 §).', 'Luz de cruce, no de carretera: la larga rebota en la niebla y te deslumbra. La antiniebla trasera solo se usa con niebla o lluvia o nieve intensas (TF cap. 3 § 72).', 'Dipped beams, not main beams: main beams bounce back in fog and dazzle you. The rear fog lamp may only be used in fog or heavy rain or snow (TF ch. 3 § 72).')],
             [7.5, T('Plötsligt syns bakljus: en bil står still. Med låg fart hinner du stanna. Slå av dimbakljuset när sikten blir bra igen, annars bländar du den bakom.', 'De repente aparecen luces traseras: un coche parado. A poca velocidad te da tiempo a frenar. Apaga la antiniebla cuando la visibilidad mejore, o deslumbrarás al de atrás.', 'Suddenly tail lights appear: a car is standing still. At low speed you can stop in time. Switch the rear fog lamp off when visibility is good again, or you dazzle the driver behind.')]],
      draw(t) {
        let s = sky('#b8c0c8', '#dfe3e7') + `<rect y="150" width="400" height="70" fill="#5a616b"/><rect y="148" width="400" height="4" fill="#7d8a7a"/>`;
        for (let i = 0; i < 400; i += 40) s += `<rect x="${(i - (t < 8.6 ? t * 70 : 8.6 * 70) % 40).toFixed(1)}" y="183" width="22" height="3" fill="#fff"/>`;
        // stopped car C appears ahead (side view, facing right) at screen x 330 from 6.4 s, approached as A slows
        const cX = t < 6.4 ? 520 : 520 - Math.min(1, (t - 6.4) / 2.2) * 190;
        s += sideCar(cX, 178, '#5c6b7a', .9);
        // fog layer over the road ahead (thick far away, clears a little at the end); our car A is drawn on top of it
        const fog = t < 9.5 ? .82 : .82 - (t - 9.5) / 1.5 * .5;
        s += `<defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf0" stop-opacity="0"/><stop offset=".3" stop-color="#e9edf0" stop-opacity="${(fog * .5).toFixed(2)}"/><stop offset=".7" stop-color="#e9edf0" stop-opacity="${fog.toFixed(2)}"/><stop offset="1" stop-color="#e9edf0" stop-opacity="${Math.min(1, fog + .1).toFixed(2)}"/></linearGradient></defs><rect width="400" height="220" fill="url(#fg)"/>`;
        if (cX < 420) s += `<circle cx="${(cX - 28).toFixed(1)}" cy="170" r="9" fill="#ff2d2d" opacity=".35"/><circle cx="${(cX - 28).toFixed(1)}" cy="170" r="3.5" fill="#ff2d2d"/>`;
        // A: our car, fixed at x 110, dipped headlight cone and rear fog lamp (off at the end when it clears)
        s += `<path d="M146 170 L250 178 L250 196 L146 176 Z" fill="rgba(255,246,190,.55)"/>`;
        s += sideCar(110, 178, '#e63946', .9) + (t < 9.5 ? `<circle cx="78" cy="170" r="11" fill="#ff2d2d" opacity=".35"/><circle cx="79" cy="170" r="4.5" fill="#ff2d2d"/>` : '');
        const kmh = t < 3 ? 70 - t * 10 : t < 7 ? 40 : t < 8.6 ? 40 * (1 - (t - 7) / 1.6) : 0;
        s += `<g font-family="Nunito,Arial" font-weight="800"><rect x="10" y="10" width="120" height="34" rx="10" fill="rgba(255,255,255,.9)"/><text x="22" y="33" font-size="16" fill="#0a4ea2">${Math.max(0, Math.round(kmh))} km/h</text></g>`;
        return s;
      } },
    { id: 'ecoV', title: T('Sparsam körning', 'Conducción eficiente', 'Eco-driving'), dur: 12,
      caps: [[0, T('Mjuk start och tidig uppväxling: motorn jobbar på låga varv och drar mindre bränsle.', 'Arranque suave y cambiar pronto a una marcha larga: el motor va a pocas revoluciones y gasta menos.', 'Gentle start and early upshift: the engine runs at low revs and uses less fuel.')],
             [4, T('Rött längre fram? Släpp gasen tidigt och låt bilen rulla på motorbroms. I de flesta moderna bilar går då nästan inget bränsle.', '¿Rojo más adelante? Suelta el acelerador pronto y deja que el coche ruede con freno motor. En la mayoría de coches modernos casi no gasta combustible.', 'Red light ahead? Lift off early and let the car roll on engine braking. In most modern cars it then uses almost no fuel.')],
             [8.5, T('Håll jämn fart och rätt lufttryck i däcken. Lagen kräver också att du inte bullrar eller släpper ut avgaser i onödan (TF 4 kap. 7 §).', 'Mantén una velocidad constante y la presión correcta de los neumáticos. La ley también exige no hacer ruido ni soltar gases innecesariamente (TF cap. 4 § 7).', 'Keep a steady speed and the right tyre pressure. The law also says not to make needless noise or exhaust (TF ch. 4 § 7).')]],
      draw(t) {
        let s = sky('#9fd6ff', '#e8f6ff') + `<rect y="150" width="400" height="70" fill="#4a515c"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        const v = t < 3 ? t / 3 * 50 : t < 4 ? 50 : t < 7.6 ? 50 - (t - 4) / 3.6 * 30 : t < 8.4 ? 20 : t < 9.5 ? 20 + (t - 8.4) / 1.1 * 30 : 50;
        const off = (t * 40 + t * t * 2) % 40;
        for (let i = 0; i < 440; i += 40) s += `<rect x="${(i - off).toFixed(1)}" y="183" width="22" height="3" fill="#fff"/>`;
        // traffic light ahead turns green at 8.2 s; it slides in from the right while we roll toward it
        const lx = t < 3.8 ? 460 : t < 4.4 ? 460 - (t - 3.8) / .6 * 70 : t < 8.4 ? 390 - (t - 4.4) / 4 * 80 : 310 - (t - 8.4) * 120;
        if (lx > -20) s += `<g transform="translate(${lx.toFixed(1)} 96)"><rect x="-2" y="20" width="4" height="40" fill="#666"/><rect x="-10" y="-22" width="20" height="44" rx="5" fill="#222"/><circle cy="-12" r="5" fill="${t < 8.2 ? '#ff2d2d' : '#5a0000'}"/><circle cy="0" r="5" fill="#4a3b00"/><circle cy="12" r="5" fill="${t >= 8.2 ? '#22d36b' : '#063'}"/></g>`;
        s += sideCar(130, 178, '#2a9d4b', .9);
        // instruments: speed, gear, consumption bar (illustrative)
        const gear = v < 12 ? 1 : v < 22 ? 2 : v < 32 ? 3 : v < 42 ? 4 : 5, use = t > 4 && t < 7.6 ? 0 : t < 3 || (t > 8.4 && t < 9.5) ? .55 : .25;
        s += `<g font-family="Nunito,Arial" font-weight="800"><rect x="10" y="10" width="200" height="62" rx="10" fill="rgba(255,255,255,.92)"/><text x="22" y="32" font-size="15" fill="#0a4ea2">${Math.round(v)} km/h · ${gear}</text>
          <rect x="22" y="44" width="120" height="12" rx="6" fill="#e2e8f0"/><rect x="22" y="44" width="${(120 * use).toFixed(1)}" height="12" rx="6" fill="${use > .4 ? '#f59e0b' : '#22c55e'}"/><text x="150" y="55" font-size="12" fill="#333">⛽</text></g>`;
        return s;
      } },
    { id: 'meetV', title: T('Möte vid ett hinder', 'Cruce junto a un obstáculo', 'Meeting at an obstacle'), dur: 10,
      caps: [[0, T('En bil står parkerad på din sida av vägen, och en bil möter.', 'Hay un coche aparcado en tu lado de la vía y viene otro de frente.', 'A car is parked on your side of the road, and another car is coming towards you.')],
             [2.4, T('Hindret är på din sida. Då är det du som ska stanna om det behövs för att den mötande ska kunna passera (TF 3 kap. 30 §).', 'El obstáculo está en tu lado. Por eso eres tú quien debe parar si hace falta para que pase el que viene de frente (TF cap. 3 § 30).', 'The obstacle is on your side. So you are the one who must stop if needed to let the oncoming car pass (TF ch. 3 § 30).')],
             [6.2, T('När det är fritt: blinka vänster, titta och kör förbi med betryggande avstånd i sidled, sedan tillbaka till höger.', 'Cuando esté libre: intermitente izquierdo, mira y pasa con distancia lateral suficiente; luego vuelve a la derecha.', 'When it is clear: signal left, look, pass with a safe side gap, then move back to the right.')]],
      draw(t) {
        let s = road2();
        s += car(250, 142, 0, '#5c6b7a', 'P');
        // oncoming B passes 0–6 s in its own lane (y 92)
        const bx = 430 - t * 82; if (bx > -40) s += car(bx, 92, 180, '#1d6fdc', 'B');
        // A stops behind the parked car (front at x 192), waits for B, then swings out around P and back
        let ax, ay = 140, ang = 0;
        if (t < 3) ax = -30 + 200 * ease(t / 3); else if (t < 5.8) ax = 170;
        else { const u = t - 5.8; ax = 170 + u * 70; const dy = ax < 172 ? 0 : ax < 205 ? (ax - 172) / 33 * 46 : ax < 292 ? 46 : ax < 325 ? 46 - (ax - 292) / 33 * 46 : 0; ay = 140 - dy; ang = ax > 172 && ax < 205 ? -30 : ax > 292 && ax < 325 ? 30 : 0; }
        s += car(ax, ay, ang, '#e63946', 'A', { blink: t > 5 && t < 6.8 ? 'L' : t > 7.6 && t < 8.6 ? 'R' : null, flash: flash(t) });
        return s;
      } }
  ];
  window.KF_VIDEOS.push(...V2);
})();
