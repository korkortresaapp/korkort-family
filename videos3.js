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
    { id: 'alcoV', title: T('Alkohol och körning', 'Alcohol y conducción', 'Alcohol and driving'), dur: 10,
      caps: [[0, T('Gränsen för rattfylleri är 0,2 promille i blodet eller 0,10 mg per liter utandningsluft (lag 1951:649, 4 §).', 'El límite de conducción bajo los efectos del alcohol es 0,2 por mil en sangre o 0,10 mg por litro de aire espirado (ley 1951:649, § 4).', 'The drink-driving limit is 0.2 per mille in the blood or 0.10 mg per litre of exhaled air (Act 1951:649, § 4).')],
             [3.5, T('Från 1,0 promille, eller om du kör klart dåligt, räknas det som grovt rattfylleri (4 a §).', 'Desde 1,0 por mil, o si conduces claramente mal, es conducción bajo los efectos del alcohol grave (§ 4 a).', 'From 1.0 per mille, or if your driving is clearly impaired, it counts as gross drink-driving (§ 4 a).')],
             [7, T('Alkohol sänker reaktionsförmågan och ökar risktagandet. Säkrast: kör aldrig efter att ha druckit.', 'El alcohol empeora los reflejos y aumenta la imprudencia. Lo más seguro: no conducir nunca después de beber.', 'Alcohol slows your reactions and increases risk-taking. Safest: never drive after drinking.')]],
      draw(t) {
        let s = `<rect width="400" height="220" fill="#f4f1ff"/>`;
        // gauge 0–1.2 per mille with the two limits
        const gx = 40, gw = 320, gy = 120, sx = (p) => gx + gw * p / 1.2;
        s += `<rect x="${gx}" y="${gy}" width="${gw}" height="26" rx="13" fill="#e6e1f5"/><rect x="${sx(0.2)}" y="${gy}" width="${sx(1.0) - sx(0.2)}" height="26" fill="#ffb3a7"/><rect x="${sx(1.0)}" y="${gy}" width="${sx(1.2) - sx(1.0)}" height="26" rx="0" fill="#e63946"/>`;
        s += `<g font-family="Nunito,Arial" font-weight="800" font-size="13"><text x="${sx(0)}" y="${gy + 46}" fill="#333">0</text><text x="${sx(0.2) - 10}" y="${gy + 46}" fill="#b3261e">0,2 ‰</text><text x="${sx(1.0) - 12}" y="${gy + 46}" fill="#8c0f17">1,0 ‰</text></g>`;
        const p = Math.min(1.15, Math.max(0, (t - 0.5) * 0.16));
        s += `<polygon points="${sx(p)},${gy - 4} ${sx(p) - 8},${gy - 18} ${sx(p) + 8},${gy - 18}" fill="#1b1f3b"/>`;
        const lbl = p < 0.2 ? T('Under gränsen – men inte "säkert"', 'Bajo el límite, pero no «seguro»', 'Below the limit, but not "safe"') : p < 1.0 ? T('Rattfylleri', 'Delito de alcoholemia', 'Drink-driving') : T('Grovt rattfylleri', 'Alcoholemia grave', 'Gross drink-driving');
        const L = (window.KF && KF.L && KF.L()) || 'es';
        s += `<text x="200" y="70" text-anchor="middle" font-family="Fredoka,Nunito,Arial" font-weight="700" font-size="22" fill="${p < 0.2 ? '#1b1f3b' : '#b3261e'}">${(lbl[L] || lbl.es)}</text>`;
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
      } }
  ];
  window.KF_VIDEOS.push(...V3);
})();
