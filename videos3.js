// Körkort Family – 4 more animated explainer videos (Dec 15, 2026): emergency vehicle behind you, phone in the hand,
// alcohol limits, children near a school. Same format as scenes.js/videos2.js: {id, title, dur, caps, draw(t)}, viewBox 0 0 400 220.
// Legal statements cite the paragraph, checked against data.riksdagen.se (TF 1998:1276, lag 1951:649). Vehicles never touch.
(() => {
  const T = (sv, es, en) => ({ sv, es, en }), G = window.KF_G;
  const { car, walker, sideCar, sky, signAt } = G;
  const ease = (u) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - (1 - u) * (1 - u);
  const flash = (t) => Math.floor(t * 3) % 2 === 0;
  const road2 = () => { let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="66" width="400" height="98" fill="#4a515c"/>`; for (let x = 0; x < 400; x += 36) s += `<rect x="${x}" y="113" width="20" height="4" fill="#fff"/>`; return s; };
  const V3 = [
    { id: 'sirenV', title: T('Utryckningsfordon bakom dig', 'Vehículo de emergencia detrás', 'Emergency vehicle behind you'), dur: 10,
      caps: [[0, T('Blåljus och siren bakom dig? Du ska lämna fri väg för utryckningsfordon (TF 2 kap. 5 §).', '¿Luces azules y sirena detrás? Debes dejar paso libre al vehículo de emergencia (TF cap. 2 § 5).', 'Blue lights and siren behind you? You must make way for the emergency vehicle (TF ch. 2 § 5).')],
             [3.5, T('Blinka, sakta ner och håll till höger. Tvärbromsa inte och kör inte mot rött.', 'Pon el intermitente, frena suavemente y échate a la derecha. Sin frenazos y sin saltarte un rojo.', 'Signal, slow down and keep right. No sudden braking and do not drive through a red light.')],
             [7, T('Stanna om det behövs. Kör vidare först när utryckningsfordonet har passerat.', 'Para si hace falta. Sigue solo cuando el vehículo de emergencia haya pasado.', 'Stop if needed. Drive on only once the emergency vehicle has passed.')]],
      draw(t) {
        let s = road2();
        const ax = 120 + Math.min(t, 3.5) * 40 + Math.max(0, Math.min(t, 9) - 3.5) * (t < 7 ? 12 : 30), ay = 138 + 14 * ease((t - 3.5) / 1.5);
        s += car(ax, Math.min(152, ay), 0, '#e63946', 'A', { blink: t > 3 && t < 6.5 ? 'R' : null, flash: flash(t) });
        const ex = -60 + Math.max(0, t - 1) * 75, ey = t < 4.5 ? 138 : 138 - 32 * ease((t - 4.5) / 1.2);
        s += car(ex, ey, 0, '#f4f4f4', 'U', { siren: true, flash: flash(t) });
        return s;
      } },
    { id: 'phoneV', title: T('Mobilen i handen', 'El móvil en la mano', 'Phone in your hand'), dur: 9, controls: 'speed',
      caps: [[0, T('Du får inte hålla mobilen i handen när du kör (TF 4 kap. 10 e §).', 'No puedes llevar el móvil en la mano mientras conduces (TF cap. 4 § 10 e).', 'You may not hold your phone in your hand while driving (TF ch. 4 § 10 e).')],
             [3, T('Tittar du ner 2 sekunder kör du "blint" hela den röda sträckan. Testa olika hastigheter.', 'Si miras abajo 2 segundos, recorres "a ciegas" todo el tramo rojo. Prueba varias velocidades.', 'Look down for 2 seconds and you drive "blind" the whole red stretch. Try different speeds.')],
             [6.5, T('Även med handsfree får mobilen bara användas om det inte försämrar körningen (samma paragraf).', 'Incluso con manos libres, el móvil solo se puede usar si no empeora tu conducción (mismo artículo).', 'Even hands-free, a phone may only be used if it does not impair your driving (same section).')]],
      draw(t, o) {
        const kmh = (o && o.kmh) || 50, v = kmh / 3.6, blind = v * 2, pxm = 3.6, x0 = 40;
        let s = sky('#9fd6ff', '#e8f6ff') + `<rect y="150" width="400" height="70" fill="#4a515c"/><rect y="148" width="400" height="4" fill="#2f7d3a"/>`;
        for (let i = 0; i < 400; i += 40) s += `<rect x="${i}" y="183" width="22" height="3" fill="#fff"/>`;
        const u = Math.min(1, Math.max(0, (t - 1.5) / 2)), d = blind * u;
        s += `<rect x="${x0}" y="196" width="${(d * pxm).toFixed(1)}" height="10" fill="#e63946"/>`;
        s += sideCar(x0 + d * pxm, 178, '#e63946', .85);
        if (t > 1.5 && t < 3.6) s += `<g transform="translate(${(x0 + d * pxm + 6).toFixed(1)} 136)"><rect x="-8" y="-14" width="16" height="26" rx="3" fill="#222"/><rect x="-6" y="-11" width="12" height="18" fill="#7fd0ff"/></g>`;
        s += `<g font-family="Nunito,Arial" font-weight="800"><rect x="10" y="10" width="200" height="46" rx="10" fill="rgba(255,255,255,.9)"/><text x="20" y="31" font-size="15" fill="#0a4ea2">${kmh} km/h · 2 s</text><text x="20" y="49" font-size="14" fill="#e63946">${Math.round(blind)} m</text></g>`;
        return s;
      } },
    { id: 'alcoV', title: T('Alkohol och körning', 'Alcohol y conducción', 'Alcohol and driving'), dur: 13,
      caps: [[0, T('Gränsen för rattfylleri är 0,2 promille i blodet eller 0,10 mg per liter utandningsluft (lag 1951:649, 4 §).', 'El límite de conducción bajo los efectos del alcohol es 0,2 por mil en sangre o 0,10 mg por litro de aire espirado (ley 1951:649, § 4).', 'The drink-driving limit is 0.2 per mille in the blood or 0.10 mg per litre of exhaled air (Act 1951:649, § 4).')],
             [3.5, T('När domstolen bedömer om brottet är grovt väger tre saker särskilt: minst 1,0 promille, att föraren var avsevärt påverkad eller att körningen var en påtaglig fara (4 a §).', 'Para decidir si el delito es grave, el juez mira sobre todo tres cosas: 1,0 por mil o más, un conductor muy afectado o una conducción claramente peligrosa (§ 4 a).', 'To decide whether the offence is gross, the court looks especially at three things: 1.0 per mille or more, a driver who was considerably affected, or driving that was a clear danger (§ 4 a).')],
             [8, T('Även under 0,2 kan det vara rattfylleri, om du är så påverkad att du inte kan köra på ett betryggande sätt (4 §). Säkrast: kör aldrig efter att ha druckit.', 'También por debajo de 0,2 puede ser delito, si estás tan afectado que no puedes conducir de forma segura (§ 4). Lo más seguro: no conducir nunca después de beber.', 'Even below 0.2 it can be drink-driving, if you are so affected that you cannot drive safely (§ 4). Safest: never drive after drinking.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#f4f1ff"/>`;
        // gauge 0–1.2 per mille with the two limits
        const gx = 40, gw = 320, gy = 120, sx = (p) => gx + gw * p / 1.2;
        s += `<rect x="${gx}" y="${gy}" width="${gw}" height="26" rx="13" fill="#ffe2a8"/><rect x="${sx(0.2)}" y="${gy}" width="${sx(1.0) - sx(0.2)}" height="26" fill="#ffb3a7"/><rect x="${sx(1.0)}" y="${gy}" width="${sx(1.2) - sx(1.0)}" height="26" rx="0" fill="#e63946"/>`;
        s += `<g font-family="Nunito,Arial" font-weight="800" font-size="13"><text x="${sx(0)}" y="${gy + 46}" fill="#333">0</text><text x="${sx(0.2) - 10}" y="${gy + 46}" fill="#b3261e">0,2 ‰</text><text x="${sx(1.0) - 12}" y="${gy + 46}" fill="#8c0f17">1,0 ‰</text></g>`;
        const p = t < 8 ? Math.min(1.1, Math.max(0, (t - 1) * 0.22)) : Math.max(0.1, 1.1 - (t - 8) * 0.7); // last caption: back below 0.2, still not safe
        s += `<polygon points="${sx(p)},${gy - 4} ${sx(p) - 8},${gy - 18} ${sx(p) + 8},${gy - 18}" fill="#1b1f3b"/>`;
        const lbl = p === 0 ? T('Noll är säkrast', 'Cero es lo más seguro', 'Zero is safest') : p < 0.2 ? T('Kan ändå vara rattfylleri', 'Aún puede ser delito', 'Can still be an offence') : p < 1.0 ? T('Rattfylleri', 'Delito de alcoholemia', 'Drink-driving') : T('Kan bedömas som grovt', 'Puede juzgarse como grave', 'May be judged as gross');
        const L = (window.KF && KF.L && KF.L()) || 'es';
        s += `<text x="200" y="70" text-anchor="middle" font-family="Fredoka,Nunito,Arial" font-weight="700" font-size="22" fill="${p < 0.2 ? '#8a5a00' : '#b3261e'}">${(lbl[L] || lbl.es)}</text>`;
        return s;
      } },
    { id: 'kidsV', title: T('Barn nära skolan', 'Niños cerca del colegio', 'Children near a school'), dur: 10,
      caps: [[0, T('Varningsmärket för barn: här kan barn plötsligt springa ut. Sänk farten i god tid.', 'La señal de peligro por niños: aquí pueden salir corriendo de repente. Reduce con tiempo.', 'Children warning sign: children may suddenly run out here. Slow down in good time.')],
             [3.5, T('Bakom parkerade bilar syns barnen inte. Farten ska vara så låg att du kan stanna för hinder du kan förutse (TF 3 kap. 14 §).', 'Detrás de los coches aparcados no se ve a los niños. La velocidad debe permitirte parar ante obstáculos previsibles (TF cap. 3 § 14).', 'Children cannot be seen behind parked cars. Your speed must let you stop for obstacles you can foresee (TF ch. 3 § 14).')],
             [7, T('Lägre fart ger kortare stoppsträcka – och mycket lindrigare skador om något ändå händer.', 'A menos velocidad, menos distancia de frenado y lesiones mucho más leves si algo pasa.', 'Lower speed means a shorter stopping distance, and far milder injuries if something happens anyway.')]],
      draw(t) {
        let s = road2() + `<rect y="164" width="400" height="26" fill="#7d838d"/><rect y="190" width="400" height="30" fill="#b9b2a7"/>` + signAt('warnKids', 40, 28, 28);
        // parked cars in the parking strip on our right (facing right, like us)
        [150, 205, 290].forEach(x => { s += car(x, 177, 0, '#5c6b7a', '', {}).replace(/<g transform="rotate[^]*?<\/g><\/g>$/, '</g>'); });
        const ax = t < 4 ? -30 + t * 55 : 190 + 10 * ease((t - 4) / 1.5);
        s += car(Math.min(ax, 200), 138, 0, '#e63946', 'A', {});
        // child steps out between two parked cars at 4 s and crosses to the far side
        const ky = t < 4 ? 196 : Math.max(52, 196 - (t - 4) * 30);
        if (t > 3.2) s += walker(248, ky, 'B', t * 7);
        return s;
      } },
    { id: 'tiredV', title: T('Trött bakom ratten', 'Cansancio al volante', 'Tired at the wheel'), dur: 10,
      caps: [[0, T('Du får inte köra om du är så trött att du inte kan köra på ett betryggande sätt (TF 3 kap. 1 §).', 'No puedes conducir si estás tan cansado que no puedes hacerlo con seguridad (TF cap. 3 § 1).', 'You may not drive if you are so tired that you cannot drive safely (TF ch. 3 § 1).')],
             [3.5, T('En mikrosömn på 2 sekunder: bilen driver iväg utan att du märker det.', 'Un microsueño de 2 segundos: el coche se desvía sin que te des cuenta.', 'A 2-second micro-sleep: the car drifts without you noticing.')],
             [7, T('Gäspar du och blinkar tungt? Stanna på en säker plats och vila. Kaffe och öppet fönster räcker inte.', '¿Bostezas y te pesan los ojos? Para en un lugar seguro y descansa. El café y la ventanilla abierta no bastan.', 'Yawning and heavy eyelids? Stop somewhere safe and rest. Coffee and an open window are not enough.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="66" width="400" height="98" fill="#4a515c"/><rect y="70" width="400" height="3" fill="#fff"/><rect y="157" width="400" height="3" fill="#fff"/>`;
        for (let x = 0; x < 400; x += 36) s += `<rect x="${(x - (t * 60) % 36).toFixed(1)}" y="113" width="20" height="4" fill="#fff"/>`;
        const drift = t < 3.5 ? 0 : t < 5.5 ? (t - 3.5) * 9 : Math.max(0, 18 - (t - 5.5) * 12);
        s += car(200, 138 + drift, drift > 0 && t < 5.5 ? 8 : 0, '#e63946', 'A', {});
        const eyes = t > 3.5 && t < 5.5;
        s += `<g transform="translate(330 30)"><circle r="20" fill="#ffd8b0" stroke="#222" stroke-width="2"/>${eyes ? '<path d="M-10 -3 h7 M3 -3 h7" stroke="#222" stroke-width="2.5"/>' : '<circle cx="-6" cy="-3" r="2.5" fill="#222"/><circle cx="6" cy="-3" r="2.5" fill="#222"/>'}<path d="M-6 8 q6 ${eyes ? 0 : 4} 12 0" stroke="#222" stroke-width="2" fill="none"/>${eyes ? '<text x="16" y="-12" font-size="14" font-family="Arial" font-weight="800" fill="#1b1f3b">z</text>' : ''}</g>`;
        if (eyes) s += `<rect x="0" y="0" width="400" height="220" fill="#000" opacity="${(0.25 + 0.2 * Math.sin(t * 6)).toFixed(2)}"/>`;
        return s;
      } },
    { id: 'winterV', title: T('Vinterdäck', 'Neumáticos de invierno', 'Winter tyres'), dur: 10,
      caps: [[0, T('1 december–31 mars ska personbil ha vinterdäck när det är vinterväglag (TF 4 kap. 18 a §).', 'Del 1 de diciembre al 31 de marzo los turismos deben llevar neumáticos de invierno si hay condiciones invernales (TF cap. 4 § 18 a).', 'From 1 December to 31 March cars must have winter tyres when there are winter road conditions (TF ch. 4 § 18 a).')],
             [3.5, T('På is blir bromssträckan flera gånger längre än på torr asfalt. Vinterdäck greppar bättre än sommardäck.', 'Sobre hielo la distancia de frenado es varias veces mayor que en asfalto seco. Los de invierno agarran mejor que los de verano.', 'On ice the braking distance is several times longer than on dry asphalt. Winter tyres grip better than summer tyres.')],
             [7, T('Kör mjukt, håll längre avstånd och sänk farten – även med bra däck.', 'Conduce con suavidad, deja más distancia y reduce la velocidad, incluso con buenos neumáticos.', 'Drive smoothly, keep a longer gap and slow down, even with good tyres.')]],
      draw(t) {
        let s = sky('#cfe3f5', '#eef6ff') + `<rect y="150" width="400" height="70" fill="#c9d6e3"/><rect y="148" width="400" height="4" fill="#f4f8fc"/>` + [...Array(30).keys()].map(i => `<circle cx="${(i * 47 + t * 20) % 400}" cy="${(i * 29 + t * 40) % 140}" r="2" fill="#fff"/>`).join('');
        s += `<g transform="translate(330 70)"><rect x="-38" y="-26" width="76" height="52" rx="10" fill="#fff"/><text y="-6" text-anchor="middle" font-family="Nunito,Arial" font-weight="800" font-size="13" fill="#0a4ea2">1/12 – 31/3</text><text y="14" text-anchor="middle" font-size="18">❄️🛞</text></g>`;
        // two cars brake from the same speed at the same line: winter tyres stop sooner
        const stopAt = (k, tb) => { const u = Math.min(1, Math.max(0, (t - 2) / tb)); return 30 + k * (1 - (1 - u) * (1 - u)); };
        s += `<line x1="60" y1="150" x2="60" y2="218" stroke="#e63946" stroke-dasharray="4 4"/>`;
        s += sideCar(Math.min(t, 2) * 15 + stopAt(110, 2.5), 175, '#2a9d4b', .7) + `<text x="250" y="168" font-family="Nunito,Arial" font-weight="800" font-size="11" fill="#2a9d4b">${KF.L ? ({ sv: 'vinterdäck', es: 'invierno', en: 'winter' })[KF.L()] || 'winter' : ''}</text>`;
        s += sideCar(Math.min(t, 2) * 15 + stopAt(260, 4), 205, '#e63946', .7) + `<text x="250" y="198" font-family="Nunito,Arial" font-weight="800" font-size="11" fill="#e63946">${KF.L ? ({ sv: 'sommardäck', es: 'verano', en: 'summer' })[KF.L()] || 'summer' : ''}</text>`;
        return s;
      } },
    { id: 'beamV', title: T('Helljus och halvljus', 'Luces largas y cortas', 'Main and dipped beam'), dur: 12,
      caps: [[0, T('Halvljus är grundregeln när du kör (TF 3 kap. 69 §). I bra dagsljus får bilar använda varselljus i stället (71 §).', 'La regla básica es conducir con luces de cruce (TF cap. 3 § 69). Con buena luz de día, los coches pueden usar las luces diurnas (§ 71).', 'Dipped beam is the basic rule when you drive (TF ch. 3 § 69). In good daylight cars may use daytime running lights instead (§ 71).')],
             [3, T('I mörker på oupplyst väg: helljus när det behövs för att se tillräckligt långt (3 kap. 70 §).', 'De noche en vía sin iluminar: luces largas cuando las necesites para ver lo suficiente (cap. 3 § 70).', 'In the dark on an unlit road: main beam when you need it to see far enough (ch. 3 § 70).')],
             [5.5, T('Möte: byt till halvljus i god tid, så att du inte bländar, och vänta med helljuset tills bilen har passerat. Halvljus gäller också nära bakom en annan bil (3 kap. 70 §).', 'Viene alguien: cambia a cortas con tiempo para no deslumbrar y no vuelvas a las largas hasta que haya pasado. También cortas cuando vas cerca detrás de otro coche (cap. 3 § 70).', 'Someone is coming: switch to dipped beam in good time so you do not dazzle them, and wait with the main beam until the car has passed. Also dip when close behind another car (ch. 3 § 70).')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#0b1430"/><circle cx="360" cy="30" r="12" fill="#f2f2d0"/><rect y="150" width="400" height="70" fill="#1d2230"/>`;
        for (let i = 0; i < 400; i += 40) s += `<rect x="${(i - (t * 50) % 40).toFixed(1)}" y="183" width="22" height="3" fill="#888"/>`;
        const mx = 480 - (t - 5.8) * 105, meet = t > 5.5 && mx > 20, high = t > 3 && !meet; // dipped before the other car appears, main beam only once it is behind A
        s += `<path d="M86 199 L${high ? 400 : 230} ${high ? 140 : 184} L${high ? 400 : 230} 220 Z" fill="rgba(255,240,170,${high ? .28 : .2})"/>`;
        s += sideCar(55, 206, '#e63946', .85);
        if (t > 5.5 && mx > -60) s += `<g transform="translate(${mx.toFixed(1)} 0) scale(-1 1)">` + sideCar(0, 166, '#1d6fdc', .78) + `</g><path d="M${(mx - 28).toFixed(1)} 160 L${(mx - 140).toFixed(1)} 144 L${(mx - 140).toFixed(1)} 178 Z" fill="rgba(255,240,170,.18)"/>`;
        s += `<g font-family="Nunito,Arial" font-weight="800"><rect x="12" y="12" width="96" height="30" rx="10" fill="rgba(255,255,255,.9)"/><text x="60" y="32" text-anchor="middle" font-size="14" fill="${high ? '#0a4ea2' : '#333'}">${(high ? { sv: 'Helljus', es: 'Largas', en: 'Main beam' } : { sv: 'Halvljus', es: 'Cortas', en: 'Dipped' })[(KF.L && KF.L()) || 'es']}</text></g>`;
        return s;
      } },
    { id: 'motorwayV', title: T('På motorvägen', 'En la autopista', 'On the motorway'), dur: 11,
      caps: [[0, T('Du kör in på motorvägen bara via en påfart eller vid vägens början. Anpassa farten på accelerationsfältet (TF 9 kap. 1 §).', 'Solo entras en la autopista por un acceso o por su inicio. Ajusta la velocidad en el carril de aceleración (TF cap. 9 § 1).', 'You enter the motorway only via an on-ramp or at its start. Match your speed on the acceleration lane (TF ch. 9 § 1).')],
             [4, T('Missade du avfarten? Kör vidare till nästa. Du får aldrig vända eller backa på motorväg.', '¿Te pasaste la salida? Sigue hasta la siguiente. En autopista nunca puedes dar la vuelta ni ir marcha atrás.', 'Missed your exit? Drive on to the next one. You may never turn around or reverse on a motorway.')],
             [7.5, T('Stanna bara på skyltad rast- eller parkeringsplats. Högst 110 km/h, eller 120 där det är skyltat.', 'Solo puedes parar en un área de descanso o aparcamiento señalizado. Máximo 110 km/h, o 120 donde esté señalizado.', 'Stop only at a signed rest or parking area. Max 110 km/h, or 120 where signed.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="40" width="400" height="104" fill="#4a515c"/><rect y="88" width="400" height="8" fill="#2f7d3a"/>`;
        s += `<path d="M0 196 L150 156 L260 156 L260 144 L150 144 L0 180 Z" fill="#4a515c"/>`;
        for (let x = 0; x < 400; x += 36) s += `<rect x="${x}" y="117" width="20" height="3" fill="#fff"/><rect x="${x}" y="63" width="20" height="3" fill="#fff"/>`;
        s += `<line x1="150" y1="144" x2="260" y2="144" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>`;
        s += signAt('motorway', 30, 24, 30);
        // B on the main lane, A joins from the ramp behind it with a clear gap
        const bx = 120 + t * 32; if (bx < 460) s += car(bx, 131, 0, '#1d6fdc', 'B');
        const u = Math.min(1, t / 4), ax = 10 + t * 30;
        let ay = t < 2.5 ? 188 - (t / 2.5) * 38 : 150 - 18 * ease((t - 2.5) / 1.3);
        const ang = t < 2.5 ? -15 : -15 * (1 - ease((t - 2.5) / 1.3));
        s += car(ax, Math.max(132, ay), ang, '#e63946', 'A', { blink: t > 1.5 && t < 3.6 ? 'L' : null, flash: flash(t) });
        if (t > 4 && t < 7.5) s += `<g transform="translate(330 24)"><circle r="16" fill="#fff" stroke="#e63946" stroke-width="4"/><path d="M6 -6 A7 7 0 1 0 6 6" fill="none" stroke="#222" stroke-width="3"/><path d="M6 -10 L10 -4 L2 -4 Z" fill="#222"/><line x1="-11" y1="-11" x2="11" y2="11" stroke="#e63946" stroke-width="4"/></g>`;
        if (t > 7.5) s += `<g transform="translate(330 24)"><rect x="-20" y="-16" width="40" height="32" rx="6" fill="#fff" stroke="#222" stroke-width="2"/><text y="7" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="18" fill="#222">110</text></g>`;
        return s;
      } },
    { id: 'breakdownV', title: T('Stopp på vägen och olycka', 'Avería o accidente en la vía', 'Breakdown or crash on the road'), dur: 11,
      caps: [[0, T('Motorstopp på körbanan eller vägrenen, över 50 km/h, där man inte får stanna: sätt ut varningstriangeln (TF 3 kap. 57 §). Ställ den så långt bakom bilen att andra hinner reagera.', 'Avería en la calzada o el arcén, con límite de más de 50 km/h y donde no se puede parar: coloca el triángulo (TF cap. 3 § 57). Ponlo tan lejos por detrás que los demás tengan tiempo de reaccionar.', 'Breakdown on the carriageway or verge, limit over 50 km/h, where stopping is not allowed: put out the warning triangle (TF ch. 3 § 57). Place it far enough behind the car for others to react in time.')],
             [4, T('Varna också andra på annat sätt som behövs (57 §). Gott råd: ta på varningsväst och ställ dig i säkerhet bakom räcket.', 'Avisa también a los demás de otras formas si hace falta (§ 57). Consejo: ponte el chaleco y colócate a salvo detrás del guardarraíl.', 'Also warn others in any other way needed (§ 57). Good advice: put on a hi-vis vest and stand safely behind the barrier.')],
             [7.5, T('Har du varit inblandad i en olycka får du inte bara åka därifrån. Hjälp till, ring 112 vid behov och uppge namn (lag 1951:649, 5 §).', 'Si has participado en un accidente no puedes irte sin más. Ayuda, llama al 112 si hace falta y da tu nombre (ley 1951:649, § 5).', 'If you were involved in a crash you may not just leave. Help, call 112 if needed and give your name (Act 1951:649, § 5).')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#6fbf73"/><rect y="70" width="400" height="90" fill="#4a515c"/><rect y="160" width="400" height="16" fill="#8a9099"/><rect y="186" width="400" height="5" fill="#b9c0c8"/>`;
        for (let x = 0; x < 400; x += 36) s += `<rect x="${x}" y="113" width="20" height="3" fill="#fff"/>`;
        s += `<line x1="0" y1="160" x2="400" y2="160" stroke="#fff" stroke-width="3"/>`;
        s += G.limitSign(70, 24, 34, 34) + car(360, 158, 0, '#e63946', 'A', { blink: 'B', flash: flash(t) });
        // driver walks back with the triangle, then goes behind the barrier
        const wx = t < 0.6 ? 326 : t < 4.4 ? 326 - (t - 0.6) * 65 : t < 5 ? 79 : 79 + Math.min(1, (t - 5) / 2) * 150, wy = t < 5 ? 172 : 172 + Math.min(1, t - 5) * 22;
        s += walker(wx, wy, 'F', t * 6);
        const tx = t < 4.4 ? wx - 14 : 64;
        s += `<path d="M${tx} 148 l12 21 h-24 Z" fill="#fff" stroke="#e63946" stroke-width="5" stroke-linejoin="round"/>`;
        if (t > 4.6) s += `<path d="M66 140 H334 M75 134 l-9 6 l9 6 M325 134 l9 6 l-9 6" stroke="#ffcd00" stroke-width="3" fill="none"/>`;
        // passing traffic keeps to the left lane
        const bx = -60 + ((t * 70) % 520); s += car(bx, 94, 0, '#1d6fdc', 'B');
        if (t > 7.5) s += `<g transform="translate(200 36)"><rect x="-38" y="-20" width="76" height="40" rx="10" fill="#fff"/><text y="9" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="22" fill="#e63946">112</text></g>`;
        return s;
      } }
  ];
  window.KF_VIDEOS.push(...V3);
})();
