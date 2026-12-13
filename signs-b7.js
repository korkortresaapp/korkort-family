// Körkort Family – 10 more Swedish road signs (own simplified drawings, not official artwork).
// Meanings checked Dec 2026 against vägmärkesförordningen (2007:90); VMF code in each comment.
// Ids are stored progress keys (s_<id>): never rename.
(function () {
  const R = '#d52b1e', Y = '#ffcd00', B = '#0a4ea2', K = '#111', W = '#fff';
  const svg = (inner) => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${inner}</svg>`;
  const tri = (s) => svg(`<polygon points="50,6 97,90 3,90" fill="${R}" stroke-linejoin="round"/><polygon points="50,22 84,82 16,82" fill="${Y}"/><g fill="${K}" stroke="${K}">${s}</g>`);
  const blueC = (s) => svg(`<circle cx="50" cy="50" r="47" fill="${B}"/><circle cx="50" cy="50" r="44" fill="none" stroke="${W}" stroke-width="2"/>${s}`);
  const person = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-16" r="4.2"/><path d="M0 -11 L-2 3 L-7 14 M-2 3 L4 14 M0 -9 L-7 -2 M0 -9 L7 -3" fill="none" stroke-width="3.4" stroke-linecap="round"/></g>`;
  const T = (sv, es, en) => ({ sv, es, en });
  const add = [
    // A25 Varning för mötande trafik
    { id: 'warnTwoWay', cat: 'warn', svg: tri(`<path d="M40 42 V70" stroke-width="6"/><polygon points="32,68 48,68 40,80" stroke="none"/><path d="M60 78 V50" stroke-width="6"/><polygon points="52,52 68,52 60,40" stroke="none"/>`),
      n: T('Varning för mötande trafik', 'Peligro: doble sentido', 'Warning: two-way traffic'),
      m: T('En körbana med enkelriktad trafik övergår i en med trafik i båda riktningarna. Räkna med mötande.', 'Una calzada de sentido único pasa a tener circulación en ambos sentidos. Cuenta con tráfico de frente.', 'A one-way carriageway becomes two-way. Expect oncoming traffic.'),
      ex: T('Där en motorväg eller en enkelriktad del tar slut.', 'Donde termina una autopista o un tramo de sentido único.', 'Where a motorway or one-way section ends.') },
    // A5 Varning för avsmalnande väg
    { id: 'warnNarrow', cat: 'warn', svg: tri(`<path d="M36 80 L36 64 L42 52 L42 40" fill="none" stroke-width="5"/><path d="M64 80 L64 64 L58 52 L58 40" fill="none" stroke-width="5"/>`),
      n: T('Varning för avsmalnande väg', 'Peligro: estrechamiento de calzada', 'Warning: road narrows'),
      m: T('Vägen blir smalare. Sänk farten och var beredd att släppa fram mötande.', 'La vía se estrecha. Reduce y prepárate para dejar pasar a los que vienen de frente.', 'The road gets narrower. Slow down and be ready to let oncoming traffic through.'),
      ex: T('Före smala broar och vägarbeten.', 'Antes de puentes estrechos y obras.', 'Before narrow bridges and roadworks.') },
    // A24 Varning för sidvind
    { id: 'warnWind', cat: 'warn', svg: tri(`<path d="M30 80 V40" stroke-width="4"/><polygon points="32,40 70,46 70,56 32,58" stroke="none"/><path d="M45 41 V57 M58 44 V56" stroke="${Y}" stroke-width="3"/>`),
      n: T('Varning för sidvind', 'Peligro: viento lateral', 'Warning: side wind'),
      m: T('Stark sidvind förekommer ofta här. Håll stadigt i ratten och sänk farten, särskilt med släp.', 'Aquí suele haber fuerte viento lateral. Sujeta bien el volante y reduce, sobre todo con remolque.', 'Strong side winds are common here. Hold the wheel firmly and slow down, especially with a trailer.'),
      ex: T('Broar och öppna slätter.', 'Puentes y llanuras abiertas.', 'Bridges and open plains.') },
    // A3 Varning för brant nedförslutning
    { id: 'warnSteep', cat: 'warn', svg: tri(`<polygon points="22,80 78,80 22,52" stroke="none"/><text x="58" y="66" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="700" stroke="none" text-anchor="middle">10%</text>`),
      n: T('Varning för brant nedförslutning', 'Peligro: bajada pronunciada', 'Warning: steep descent'),
      m: T('En brant nedförsbacke kommer. Siffran visar lutningen i procent. Använd lägre växel och motorbroms.', 'Se acerca una bajada fuerte. La cifra indica la pendiente en porcentaje. Usa una marcha corta y el freno motor.', 'A steep downhill is ahead. The number is the gradient in percent. Use a lower gear and engine braking.'),
      ex: T('Backar i bergs- och fjällområden.', 'Cuestas en zonas de montaña.', 'Hills in mountain areas.') },
    // A17 Varning för korsande skidåkare
    { id: 'warnSki', cat: 'warn', svg: tri(`${person(50, 62, 1)}<path d="M30 78 L70 72" stroke-width="3"/><path d="M38 52 L32 76 M62 54 L66 74" stroke-width="2"/>`),
      n: T('Varning för korsande skidåkare', 'Peligro: cruce de esquiadores', 'Warning: skiers crossing'),
      m: T('Skidåkare korsar ofta vägen eller rör sig på den här. Sänk farten och var beredd att stanna.', 'Aquí los esquiadores suelen cruzar o estar en la vía. Reduce y prepárate para parar.', 'Skiers often cross or are on the road here. Slow down and be ready to stop.'),
      ex: T('Nära skidspår och skidanläggningar.', 'Cerca de pistas de esquí de fondo y estaciones.', 'Near ski trails and resorts.') },
    // A12 Varning för stenras
    { id: 'warnRocks', cat: 'warn', svg: tri(`<polygon points="24,80 24,44 46,80" stroke="none"/><circle cx="52" cy="58" r="4" stroke="none"/><circle cx="60" cy="68" r="5" stroke="none"/><circle cx="70" cy="76" r="4" stroke="none"/><circle cx="48" cy="72" r="3" stroke="none"/>`),
      n: T('Varning för stenras', 'Peligro: desprendimientos', 'Warning: falling rocks'),
      m: T('Risk för stenras – stenar kan ligga på vägen. Sänk farten och spana.', 'Riesgo de desprendimientos: puede haber piedras en la vía. Reduce y vigila.', 'Risk of falling rocks – stones may lie on the road. Slow down and look out.'),
      ex: T('Vägar genom bergsskärningar.', 'Carreteras junto a taludes de roca.', 'Roads through rock cuttings.') },
    // A8 Varning för ojämn väg
    { id: 'warnUneven', cat: 'warn', svg: tri(`<path d="M22 78 Q30 66 38 78 Q46 66 54 78 Q62 66 70 78 L78 78 L78 81 L22 81 Z" stroke="none"/>`),
      n: T('Varning för ojämn väg', 'Peligro: firme irregular', 'Warning: uneven road'),
      m: T('Vägbanan har ojämnheter eller skador. Sänk farten så att du behåller kontrollen.', 'El firme tiene baches o daños. Reduce para no perder el control.', 'The surface is uneven or damaged. Slow down to keep control.'),
      ex: T('Vägar med tjälskador på våren.', 'Carreteras dañadas por el hielo en primavera.', 'Roads with frost damage in spring.') },
    // A2 Varning för flera farliga kurvor
    { id: 'warnCurves', cat: 'warn', svg: tri(`<path d="M44 82 Q44 70 54 66 Q64 62 54 54 Q44 48 52 40" fill="none" stroke-width="5"/><polygon points="46,42 58,40 52,30" stroke="none"/>`),
      n: T('Varning för flera farliga kurvor', 'Peligro: curvas peligrosas', 'Warning: series of dangerous bends'),
      m: T('Flera farliga kurvor kommer. Symbolen visar åt vilket håll den första svänger. Sänk farten före kurvorna.', 'Vienen varias curvas peligrosas. El símbolo indica hacia dónde gira la primera. Reduce antes de entrar.', 'Several dangerous bends are ahead. The symbol shows which way the first one turns. Slow down before them.'),
      ex: T('Slingriga skogsvägar.', 'Carreteras de bosque sinuosas.', 'Winding forest roads.') },
    // D1 Påbjuden körriktning
    { id: 'mandDir', cat: 'mand', svg: blueC(`<path d="M50 80 V40" stroke="${W}" stroke-width="10"/><polygon points="32,44 68,44 50,22" fill="${W}"/>`),
      n: T('Påbjuden körriktning', 'Dirección obligatoria', 'Mandatory direction'),
      m: T('Fordon får bara köras i pilens riktning, här rakt fram.', 'Los vehículos solo pueden ir en la dirección de la flecha, aquí recto.', 'Vehicles may only go in the direction of the arrow, here straight on.'),
      ex: T('I korsningar där det är förbjudet att svänga.', 'En cruces donde está prohibido girar.', 'At junctions where turning is not allowed.') },
    // D2 Påbjuden körbana
    { id: 'mandPass', cat: 'mand', svg: blueC(`<path d="M34 30 L60 62" stroke="${W}" stroke-width="10"/><polygon points="50,68 72,76 68,54" fill="${W}"/>`),
      n: T('Påbjuden körbana (passera till höger)', 'Paso obligatorio (por la derecha)', 'Pass this side (keep right)'),
      m: T('Du får bara köra förbi märket på den sida pilen visar, ofta förbi en refug.', 'Solo puedes pasar la señal por el lado que indica la flecha, a menudo junto a una isleta.', 'You may only pass the sign on the side the arrow shows, often at a traffic island.'),
      ex: T('På refuger vid övergångsställen.', 'En isletas junto a pasos de peatones.', 'On islands at pedestrian crossings.') }
  ];
  add.forEach(s => { window.KF_SIGNS.push(s); window.KF_SIGN[s.id] = s; });
})();
