// Swedish road signs drawn as SVG (own simplified drawings, not copies of official artwork).
// Colours follow the Swedish system: warning signs yellow with red border, prohibitory signs
// yellow with red ring, mandatory signs blue, information signs blue rectangles.
(function () {
  const R = '#d52b1e', Y = '#ffcd00', B = '#0a4ea2', K = '#111', W = '#fff';
  const svg = (inner) => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${inner}</svg>`;
  const tri = (s) => svg(`<polygon points="50,6 97,90 3,90" fill="${R}" stroke-linejoin="round"/><polygon points="50,22 84,82 16,82" fill="${Y}"/><g fill="${K}" stroke="${K}">${s}</g>`);
  const ring = (s, bg = Y) => svg(`<circle cx="50" cy="50" r="47" fill="${R}"/><circle cx="50" cy="50" r="36" fill="${bg}"/>${s}`);
  const blueC = (s) => svg(`<circle cx="50" cy="50" r="47" fill="${B}"/><circle cx="50" cy="50" r="44" fill="none" stroke="${W}" stroke-width="2"/>${s}`);
  const blueS = (s) => svg(`<rect x="4" y="4" width="92" height="92" rx="8" fill="${B}"/><rect x="8" y="8" width="84" height="84" rx="6" fill="none" stroke="${W}" stroke-width="2"/>${s}`);
  const person = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-16" r="4.2"/><path d="M0 -11 L-2 3 L-7 14 M-2 3 L4 14 M0 -9 L-7 -2 M0 -9 L7 -3" fill="none" stroke-width="3.4" stroke-linecap="round"/></g>`;

  const S = [
    { id: 'yield', cat: 'yield', svg: svg(`<polygon points="3,10 97,10 50,94" fill="${R}"/><polygon points="20,20 80,20 50,74" fill="${Y}"/>`),
      n: { sv: 'Väjningsplikt', es: 'Ceda el paso', en: 'Give way' },
      m: { sv: 'Du ska lämna företräde åt fordon på den korsande vägen. Sakta ned och stanna om det behövs.', es: 'Debes ceder el paso a los vehículos de la vía que cruzas. Reduce y detente si hace falta.', en: 'Give way to vehicles on the crossing road. Slow down and stop if needed.' } },
    { id: 'stop', cat: 'yield', svg: svg(`<polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="${W}"/><polygon points="31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31" fill="${R}"/><text x="50" y="60" font-size="27" font-weight="800" text-anchor="middle" fill="${W}" font-family="Arial,sans-serif">STOP</text>`),
      n: { sv: 'Stopplikt', es: 'Stop (detención obligatoria)', en: 'Stop' },
      m: { sv: 'Stanna helt vid stopplinjen. Saknas linjen stannar du innan du kör in på den korsande vägen eller spårområdet. Lämna sedan företräde (trafikförordningen 3 kap. 19 §).', es: 'Detente por completo en la línea de detención. Si no hay línea, detente antes de entrar en la vía o zona de vías que cruzas. Después cede el paso (trafikförordningen cap. 3, § 19).', en: 'Stop completely at the stop line. If there is none, stop before entering the crossing road or track area. Then give way (Traffic Ordinance ch. 3 s. 19).' } },
    { id: 'main', cat: 'yield', svg: svg(`<polygon points="50,0.2 99.8,50 50,99.8 0.2,50" fill="${K}"/><polygon points="50,4.3 95.7,50 50,95.7 4.3,50" fill="${W}"/><polygon points="50,12.6 87.4,50 50,87.4 12.6,50" fill="${Y}"/>`),
      n: { sv: 'Huvudled', es: 'Vía prioritaria (huvudled)', en: 'Priority road' },
      m: { sv: 'Du kör på huvudled. Trafik från anslutande vägar har väjningsplikt mot dig i korsningarna.', es: 'Circulas por vía prioritaria. El tráfico de las vías que se incorporan debe cederte el paso en los cruces.', en: 'You are on a priority road. Traffic from joining roads must give way to you at junctions.' } },
    { id: 'mainEnd', cat: 'yield', svg: svg(`<polygon points="50,0.2 99.8,50 50,99.8 0.2,50" fill="${K}"/><polygon points="50,4.3 95.7,50 50,95.7 4.3,50" fill="${W}"/><polygon points="50,12.6 87.4,50 50,87.4 12.6,50" fill="${Y}"/><line x1="25.9" y1="74.1" x2="74.1" y2="25.9" stroke="${K}" stroke-width="14.1"/>`),
      n: { sv: 'Huvudled upphör', es: 'Fin de vía prioritaria', en: 'End of priority road' },
      m: { sv: 'Huvudleden slutar. Nu gäller de vanliga reglerna, ofta högerregeln.', es: 'Termina la vía prioritaria. Vuelven las normas generales, a menudo la regla de la derecha.', en: 'The priority road ends. Normal rules apply again, often the right-hand rule.' } },
    { id: 'moose', cat: 'warn', svg: tri(`<path d="M28 70 L31 58 Q30 52 36 50 L56 49 Q60 44 62 40 L66 36 L70 38 L72 44 L68 48 L66 52 L66 70 L62 70 L61 58 L52 58 L50 70 L46 70 L45 59 L38 59 L36 70 L32 70 L33 60 Z" stroke="none"/><path d="M63 37 L58 30 M63 37 L66 29 M68 36 L74 31" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
      n: { sv: 'Varning för djur (älg)', es: 'Peligro: animales (alce)', en: 'Warning: animals (elk/moose)' },
      m: { sv: 'Risk för älg på vägen, särskilt i gryning och skymning. Sänk farten och spana mot vägkanterna.', es: 'Riesgo de alces en la vía, sobre todo al amanecer y al anochecer. Reduce y vigila los márgenes.', en: 'Elk may cross, especially at dawn and dusk. Slow down and scan the roadsides.' } },
    { id: 'warnPed', cat: 'warn', svg: tri(`<rect x="30" y="71" width="6" height="5" stroke="none"/><rect x="40" y="71" width="6" height="5" stroke="none"/><rect x="50" y="71" width="6" height="5" stroke="none"/><rect x="60" y="71" width="6" height="5" stroke="none"/>${person(50, 62, 1)}`),
      n: { sv: 'Varning för övergångsställe', es: 'Peligro: paso de peatones', en: 'Warning for pedestrian crossing' },
      m: { sv: 'Ett övergångsställe kommer snart. Var beredd att stanna för gående.', es: 'Se acerca un paso de peatones. Prepárate para detenerte.', en: 'A pedestrian crossing is ahead. Be ready to stop for people crossing.' } },
    { id: 'warnKids', cat: 'warn', svg: tri(`${person(42, 66, 1)}${person(60, 68, 0.75)}`),
      n: { sv: 'Varning för barn', es: 'Peligro: niños', en: 'Warning for children' },
      m: { sv: 'Barn kan finnas vid vägen, t.ex. nära skola eller lekplats. Kör långsamt och var uppmärksam.', es: 'Puede haber niños junto a la vía, por ejemplo cerca de un colegio. Ve despacio y atento.', en: 'Children may be near the road, e.g. near a school. Drive slowly and stay alert.' } },
    { id: 'warnWork', cat: 'warn', svg: tri(`${person(44, 64, 0.95)}<path d="M50 60 L64 48" stroke-width="3" stroke-linecap="round"/><path d="M56 74 Q64 60 74 74 Z" stroke="none"/>`),
      n: { sv: 'Varning för vägarbete', es: 'Peligro: obras', en: 'Warning for roadworks' },
      m: { sv: 'Vägarbete framför dig. Sänk farten, följ tillfälliga skyltar och visa hänsyn mot de som arbetar.', es: 'Obras más adelante. Reduce la velocidad y sigue la señalización temporal.', en: 'Roadworks ahead. Slow down and follow temporary signs.' } },
    { id: 'warnSlip', cat: 'warn', svg: tri(`<rect x="38" y="44" width="24" height="14" rx="4" stroke="none"/><circle cx="42" cy="59" r="3" stroke="none"/><circle cx="58" cy="59" r="3" stroke="none"/><path d="M36 76 q4 -6 8 0 t8 0 M52 72 q4 -6 8 0 t8 0" fill="none" stroke-width="2.4"/>`),
      n: { sv: 'Varning för slirig väg', es: 'Peligro: calzada deslizante', en: 'Warning for slippery road' },
      m: { sv: 'Vägen kan vara hal. Kör mjukt, håll längre avstånd och bromsa tidigt.', es: 'La calzada puede estar resbaladiza. Conduce suave y frena antes.', en: 'The road may be slippery. Drive smoothly, keep more distance, brake early.' } },
    { id: 'warnCurve', cat: 'warn', svg: tri(`<path d="M44 78 L44 58 Q44 46 56 44" fill="none" stroke-width="6"/><polygon points="54,36 66,44 54,52" stroke="none"/>`),
      n: { sv: 'Varning för farlig kurva', es: 'Peligro: curva peligrosa', en: 'Warning for dangerous bend' },
      m: { sv: 'En skarp kurva kommer. Sänk farten innan kurvan.', es: 'Viene una curva cerrada. Frena antes de entrar.', en: 'A sharp bend is ahead. Slow down before the bend.' } },
    { id: 'noEntry', cat: 'prohib', svg: svg(`<circle cx="50" cy="50" r="47" fill="${R}"/><rect x="18" y="42" width="64" height="16" fill="${W}"/>`),
      n: { sv: 'Förbud mot infart med fordon', es: 'Prohibido el acceso de vehículos', en: 'No entry for vehicles' },
      m: { sv: 'Du får inte köra in här. Märket står ofta där en enkelriktad gata slutar.', es: 'No puedes entrar por aquí. Suele estar en la salida de calles de sentido único.', en: 'You may not drive in here. Often placed where a one-way street ends.' } },
    { id: 'noVeh', cat: 'prohib', svg: ring(''),
      n: { sv: 'Förbud mot trafik med fordon', es: 'Prohibida la circulación de vehículos', en: 'No vehicles' },
      m: { sv: 'Inga fordon får köra här, i båda riktningarna.', es: 'Ningún vehículo puede circular por aquí, en ningún sentido.', en: 'No vehicles may drive here, in either direction.' } },
    { id: 'speed30', cat: 'prohib', svg: ring(`<text x="50" y="63" font-size="36" font-weight="800" text-anchor="middle" fill="${K}" font-family="Arial,sans-serif">30</text>`),
      n: { sv: 'Hastighetsbegränsning 30', es: 'Velocidad máxima 30', en: 'Speed limit 30' },
      m: { sv: 'Högsta tillåtna hastighet är 30 km/h från märket.', es: 'Velocidad máxima de 30 km/h a partir de la señal.', en: 'The maximum speed is 30 km/h from the sign.' } },
    { id: 'speed70', cat: 'prohib', svg: ring(`<text x="50" y="63" font-size="36" font-weight="800" text-anchor="middle" fill="${K}" font-family="Arial,sans-serif">70</text>`),
      n: { sv: 'Hastighetsbegränsning 70', es: 'Velocidad máxima 70', en: 'Speed limit 70' },
      m: { sv: 'Högsta tillåtna hastighet är 70 km/h. Anpassa ändå farten efter förhållandena.', es: 'Velocidad máxima de 70 km/h. Adáptala siempre a las condiciones.', en: 'The maximum speed is 70 km/h. Always adapt to the conditions.' } },
    { id: 'noLeft', cat: 'prohib', svg: ring(`<path d="M60 76 L60 48 Q60 38 50 38 L36 38" fill="none" stroke="${K}" stroke-width="7"/><polygon points="38,28 24,38 38,48" fill="${K}"/><line x1="24" y1="76" x2="76" y2="24" stroke="${R}" stroke-width="7"/>`),
      n: { sv: 'Förbud mot sväng i korsning (vänster)', es: 'Prohibido girar a la izquierda', en: 'No left turn' },
      m: { sv: 'Du får inte svänga vänster i korsningen där märket står.', es: 'No puedes girar a la izquierda en el cruce donde está la señal.', en: 'You may not turn left at the junction with the sign.' } },
    { id: 'noPark', cat: 'prohib', svg: ring(`<line x1="25" y1="25" x2="75" y2="75" stroke="${R}" stroke-width="8"/>`, B),
      n: { sv: 'Förbud mot att parkera fordon', es: 'Prohibido aparcar', en: 'No parking' },
      m: { sv: 'Du får inte parkera, men du får stanna kort för av- och påstigning eller lastning.', es: 'No puedes aparcar, pero sí parar brevemente para subir, bajar o cargar.', en: 'No parking, but you may stop briefly to let people on or off or to load.' } },
    { id: 'noStop', cat: 'prohib', svg: ring(`<line x1="25" y1="25" x2="75" y2="75" stroke="${R}" stroke-width="8"/><line x1="75" y1="25" x2="25" y2="75" stroke="${R}" stroke-width="8"/>`, B),
      n: { sv: 'Förbud mot att stanna och parkera fordon', es: 'Prohibido parar y aparcar', en: 'No stopping or parking' },
      m: { sv: 'Du får varken stanna eller parkera här (utom för trafikens skull, t.ex. i kö).', es: 'No puedes ni parar ni aparcar (salvo por el tráfico, por ejemplo en un atasco).', en: 'You may neither stop nor park here (except because of traffic, e.g. in a queue).' } },
    { id: 'round', cat: 'mand', svg: blueC(`<g fill="none" stroke="${W}" stroke-width="7"><path d="M34 40 A20 20 0 0 1 66 40"/><path d="M70 56 A20 20 0 0 1 46 72"/><path d="M34 66 A20 20 0 0 1 30 46"/></g><g fill="${W}"><polygon points="28,33 40,34 32,46"/><polygon points="73,46 76,60 64,57"/><polygon points="47,80 40,68 52,66"/></g>`),
      n: { sv: 'Cirkulationsplats', es: 'Glorieta (rotonda)', en: 'Roundabout' },
      m: { sv: 'Påbjuden körriktning i cirkulationsplats: kör moturs runt mitten. Blinka höger innan du kör ut.', es: 'Sentido obligatorio en la glorieta: circula en sentido antihorario. Pon el intermitente derecho antes de salir.', en: 'Mandatory direction in a roundabout: drive anticlockwise. Signal right before you exit.' } },
    { id: 'keepRight', cat: 'mand', svg: blueC(`<line x1="34" y1="30" x2="62" y2="62" stroke="${W}" stroke-width="9"/><polygon points="72,72 50,70 70,50" fill="${W}"/>`),
      n: { sv: 'Påbjuden körbana', es: 'Paso obligatorio por la derecha', en: 'Pass on the side shown (keep right)' },
      m: { sv: 'Du måste passera på den sida pilen visar, t.ex. höger om en refug.', es: 'Debes pasar por el lado que indica la flecha, por ejemplo a la derecha de una isleta.', en: 'Pass on the side the arrow shows, e.g. right of a traffic island.' } },
    { id: 'parking', cat: 'info', svg: blueS(`<text x="50" y="74" font-size="62" font-weight="800" text-anchor="middle" fill="${W}" font-family="Arial,sans-serif">P</text>`),
      n: { sv: 'Parkering', es: 'Aparcamiento', en: 'Parking' },
      m: { sv: 'Här får du parkera. Tilläggstavlor kan begränsa tid, dagar eller fordonsslag.', es: 'Aquí puedes aparcar. Las placas complementarias pueden limitar horario o tipo de vehículo.', en: 'Parking is allowed. Extra plates can limit time, days or vehicle type.' } },
    { id: 'oneway', cat: 'info', svg: blueS(`<rect x="22" y="44" width="44" height="12" fill="${W}"/><polygon points="62,30 84,50 62,70" fill="${W}"/>`),
      n: { sv: 'Enkelriktad trafik', es: 'Sentido único', en: 'One-way traffic' },
      m: { sv: 'Fordonstrafik får bara köra i pilens riktning.', es: 'Los vehículos solo pueden circular en el sentido de la flecha.', en: 'Vehicles may only drive in the direction of the arrow.' } },
    { id: 'crossing', cat: 'info', svg: blueS(`<polygon points="50,14 88,84 12,84" fill="${W}"/><g fill="${K}" stroke="${K}">${person(50, 72, 1.05)}</g><g fill="${K}"><rect x="28" y="78" width="7" height="4"/><rect x="40" y="78" width="7" height="4"/><rect x="53" y="78" width="7" height="4"/><rect x="65" y="78" width="7" height="4"/></g>`),
      n: { sv: 'Övergångsställe', es: 'Paso de peatones', en: 'Pedestrian crossing' },
      m: { sv: 'Här är ett övergångsställe. Vid obevakat övergångsställe har du väjningsplikt mot gående som har gått ut på eller just ska gå ut på det (trafikförordningen 3 kap. 61 §).', es: 'Aquí hay un paso de peatones. Si no está regulado, debes ceder el paso a quien ya está cruzando o está a punto de entrar (trafikförordningen cap. 3, § 61).', en: 'A pedestrian crossing. Where it is not controlled, give way to pedestrians who are on it or about to step onto it (Traffic Ordinance ch. 3 s. 61).' } }
  ];
  window.KF_SIGNS = S;
  window.KF_SIGN = Object.fromEntries(S.map(s => [s.id, s]));
})();
