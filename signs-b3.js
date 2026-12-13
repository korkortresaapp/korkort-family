// Körkort Family – 18 more Swedish road signs (own simplified drawings, not official artwork).
// Meanings checked Dec 2026 against vägmärkesförordningen (2007:90); VMF code in each comment.
// Ids are stored progress keys (s_<id>): never rename.
(function () {
  const R = '#d52b1e', Y = '#ffcd00', B = '#0a4ea2', K = '#111', W = '#fff';
  const svg = (inner) => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${inner}</svg>`;
  const tri = (s) => svg(`<polygon points="50,6 97,90 3,90" fill="${R}" stroke-linejoin="round"/><polygon points="50,22 84,82 16,82" fill="${Y}"/><g fill="${K}" stroke="${K}">${s}</g>`);
  const ring = (s, bg = Y) => svg(`<circle cx="50" cy="50" r="47" fill="${R}"/><circle cx="50" cy="50" r="36" fill="${bg}"/>${s}`);
  const blueC = (s) => svg(`<circle cx="50" cy="50" r="47" fill="${B}"/><circle cx="50" cy="50" r="44" fill="none" stroke="${W}" stroke-width="2"/>${s}`);
  const blueS = (s) => svg(`<rect x="4" y="4" width="92" height="92" rx="8" fill="${B}"/><rect x="8" y="8" width="84" height="84" rx="6" fill="none" stroke="${W}" stroke-width="2"/>${s}`);
  const person = (x, y, s = 1, c = K) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${c}"><circle cx="0" cy="-16" r="4.2"/><path d="M0 -11 L-2 3 L-7 14 M-2 3 L4 14 M0 -9 L-7 -2 M0 -9 L7 -3" fill="none" stroke-width="3.4" stroke-linecap="round"/></g>`;
  const bike = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"><circle cx="-12" cy="6" r="8"/><circle cx="12" cy="6" r="8"/><path d="M-12 6 L-3 -8 L8 -8 L12 6 M-3 -8 L0 6 L8 -8 M-6 -12 L0 -12 M8 -8 L6 -14 L11 -14"/></g>`;
  const carTop = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-7" y="-15" width="14" height="30" rx="5" fill="${c}"/><rect x="-5" y="-9" width="10" height="7" rx="2" fill="${W}" opacity=".85"/></g>`;
  const T = (sv, es, en) => ({ sv, es, en });
  const add = [
    // A39 Kryssmärke
    { id: 'kryss', cat: 'warn', svg: svg(`<g transform="rotate(45 50 50)"><rect x="4" y="40" width="92" height="20" fill="${R}"/><rect x="7" y="43" width="86" height="14" fill="${W}"/></g><g transform="rotate(-45 50 50)"><rect x="4" y="40" width="92" height="20" fill="${R}"/><rect x="7" y="43" width="86" height="14" fill="${W}"/></g>`),
      n: T('Kryssmärke', 'Cruz de San Andrés (paso a nivel)', 'Railway crossing (St Andrew\'s cross)'),
      m: T('Står direkt före en plankorsning med järnväg eller spårväg. Tåget har alltid företräde – stanna om ett tåg närmar sig.', 'Está justo antes de un paso a nivel con tren o tranvía. El tren siempre tiene preferencia: para si se acerca uno.', 'Placed right before a level crossing with a railway or tramway. Trains always have priority – stop if one is coming.'),
      ex: T('Plankorsning på landet, ofta utan bommar.', 'Paso a nivel en el campo, a menudo sin barreras.', 'A rural level crossing, often without barriers.') },
    // A36 Varning för järnvägskorsning utan bommar
    { id: 'warnTrain', cat: 'warn', svg: tri(`<rect x="28" y="56" width="30" height="16" stroke="none"/><rect x="58" y="46" width="14" height="26" stroke="none"/><rect x="34" y="48" width="6" height="8" stroke="none"/><circle cx="36" cy="75" r="4" stroke="none"/><circle cx="50" cy="75" r="4" stroke="none"/><circle cx="66" cy="75" r="4" stroke="none"/>`),
      n: T('Varning för järnvägskorsning utan bommar', 'Peligro: paso a nivel sin barreras', 'Warning: level crossing without barriers'),
      m: T('En plankorsning utan bommar kommer. Sänk farten, titta och lyssna efter tåg åt båda hållen.', 'Se acerca un paso a nivel sin barreras. Reduce, mira y escucha si viene un tren por ambos lados.', 'A level crossing without barriers is ahead. Slow down, look and listen for trains both ways.'),
      ex: T('Mindre vägar som korsar en järnväg.', 'Carreteras secundarias que cruzan una vía de tren.', 'Minor roads crossing a railway.') },
    // A9 Varning för farthinder
    { id: 'warnBump', cat: 'warn', svg: tri(`<path d="M20 78 L32 78 Q50 52 68 78 L80 78 L80 81 L20 81 Z" stroke="none"/>`),
      n: T('Varning för farthinder', 'Peligro: reductor de velocidad', 'Warning: speed bump'),
      m: T('Ett gupp eller en upphöjning som ska få dig att sänka farten kommer snart.', 'Se acerca un badén o resalto para que reduzcas la velocidad.', 'A hump or raised section to make you slow down is ahead.'),
      ex: T('Bostadsområden och nära skolor.', 'Zonas residenciales y cerca de colegios.', 'Residential areas and near schools.') },
    // A16 Varning för cyklande och mopedförare
    { id: 'warnCycle', cat: 'warn', svg: tri(bike(50, 64, 0.95, K)),
      n: T('Varning för cyklande och mopedförare', 'Peligro: ciclistas y ciclomotores', 'Warning: cyclists and mopeds'),
      m: T('Här korsar eller kör cyklister och mopedister ofta ut på vägen. Var beredd.', 'Aquí suelen cruzar o incorporarse ciclistas y ciclomotores. Prevé.', 'Cyclists and moped riders often cross or join the road here. Be ready.'),
      ex: T('Där en cykelbana korsar vägen.', 'Donde un carril bici cruza la carretera.', 'Where a cycle path crosses the road.') },
    // A34 Varning för kö
    { id: 'warnQueue', cat: 'warn', svg: tri(`${carTop(42, 66, K)}${carTop(58, 52, K)}`),
      n: T('Varning för kö', 'Peligro: retenciones', 'Warning: queues'),
      m: T('Det kan bildas kö här. Sänk farten och håll avstånd så du inte kör in i kön.', 'Aquí puede haber cola. Reduce y guarda distancia para no chocar con ella.', 'Queues may form here. Slow down and keep your distance so you do not run into one.'),
      ex: T('Före avfarter och vägarbeten på motorvägar.', 'Antes de salidas y obras en autopistas.', 'Before exits and roadworks on motorways.') },
    // A22 Varning för flerfärgssignal
    { id: 'warnSignals', cat: 'warn', svg: tri(`<rect x="41" y="38" width="18" height="42" rx="4" stroke="none"/><circle cx="50" cy="46" r="5" fill="${R}" stroke="none"/><circle cx="50" cy="59" r="5" fill="${Y}" stroke="none"/><circle cx="50" cy="72" r="5" fill="#1f9d55" stroke="none"/>`),
      n: T('Varning för flerfärgssignal', 'Peligro: semáforo', 'Warning: traffic signals'),
      m: T('Trafiken längre fram regleras med trafiksignal. Var beredd att stanna.', 'Más adelante el tráfico está regulado por semáforo. Prepárate para parar.', 'Traffic ahead is controlled by signals. Be ready to stop.'),
      ex: T('Före en signal som är svår att se i tid, t.ex. efter en kurva.', 'Antes de un semáforo que se ve tarde, p. ej. tras una curva.', 'Before a signal that is hard to see in time, e.g. after a bend.') },
    // A28 Varning för vägkorsning
    { id: 'warnCross', cat: 'warn', svg: tri(`<rect x="45" y="36" width="10" height="44" stroke="none"/><rect x="28" y="54" width="44" height="10" stroke="none"/>`),
      n: T('Varning för vägkorsning', 'Peligro: intersección', 'Warning: crossroads'),
      m: T('En korsning där de vanliga reglerna gäller kommer, ofta högerregeln. Var beredd att väja för trafik från höger.', 'Se acerca un cruce con las normas generales, a menudo la prioridad a la derecha. Prepárate para ceder a quien viene por la derecha.', 'A junction with the normal rules is ahead, often the right-hand rule. Be ready to give way to traffic from the right.'),
      ex: T('Korsningar på landsbygden utan huvudled.', 'Cruces rurales sin vía prioritaria.', 'Rural junctions without a priority road.') },
    // A29 Varning för vägkorsning där trafikanter på anslutande väg har väjningsplikt eller stopplikt
    { id: 'warnSide', cat: 'warn', svg: tri(`<rect x="45" y="36" width="10" height="44" stroke="none"/><rect x="28" y="56" width="44" height="5" stroke="none"/>`),
      n: T('Varning för vägkorsning där anslutande väg har väjnings- eller stopplikt', 'Peligro: cruce donde ceden los de la vía lateral', 'Warning: junction where side roads give way'),
      m: T('En korsning kommer där trafiken från de anslutande vägarna har väjnings- eller stopplikt. Håll ändå koll – alla väjer inte.', 'Se acerca un cruce donde los de las vías laterales deben ceder o parar. Aun así, vigila: no todos lo hacen.', 'A junction is ahead where traffic from the side roads must give way or stop. Still watch out – not everyone does.'),
      ex: T('Korsningar längs en större väg.', 'Cruces a lo largo de una carretera principal.', 'Junctions along a larger road.') },
    // C27 Förbud mot omkörning
    { id: 'noOvertake', cat: 'prohib', svg: ring(`${carTop(38, 52, R)}${carTop(62, 52, K)}`),
      n: T('Förbud mot omkörning', 'Prohibido adelantar', 'No overtaking'),
      m: T('Du får inte köra om andra motorfordon än tvåhjuliga mopeder och motorcyklar utan sidvagn.', 'No puedes adelantar a vehículos de motor, salvo ciclomotores de dos ruedas y motos sin sidecar.', 'You may not overtake motor vehicles other than two-wheeled mopeds and motorcycles without a sidecar.'),
      ex: T('Före backkrön, kurvor och smala partier.', 'Antes de cambios de rasante, curvas y estrechamientos.', 'Before crests, bends and narrow stretches.') },
    // C26 Förbud mot U-sväng
    { id: 'noUturn', cat: 'prohib', svg: ring(`<path d="M60 74 V46 Q60 32 48 32 Q36 32 36 46 V58" fill="none" stroke="${K}" stroke-width="7"/><polygon points="26,56 46,56 36,70" fill="${K}"/><line x1="22" y1="22" x2="78" y2="78" stroke="${R}" stroke-width="8"/>`),
      n: T('Förbud mot U-sväng', 'Prohibido cambiar de sentido', 'No U-turn'),
      m: T('Du får inte göra en U-sväng i korsningen där märket står (eller nästa korsning om märket står före).', 'No puedes cambiar de sentido en el cruce donde está la señal (o en el siguiente si está antes).', 'You may not make a U-turn at the junction where the sign is (or the next one if placed before it).'),
      ex: T('Större korsningar i stadstrafik.', 'Cruces grandes en ciudad.', 'Large junctions in town.') },
    // D4 Påbjuden cykelbana
    { id: 'cyclePath', cat: 'mand', svg: blueC(bike(50, 52, 1.2, W)),
      n: T('Påbjuden cykelbana', 'Carril bici obligatorio', 'Mandatory cycle path'),
      m: T('Banan är till för cyklister och moped klass II. Är mopeden inte tillåten anges det på en tilläggstavla. Bilar får inte köra här.', 'La vía es para ciclistas y ciclomotores clase II. Si el ciclomotor no está permitido, lo indica una placa complementaria. Los coches no pueden circular.', 'The path is for cyclists and class II mopeds. If mopeds are not allowed, an extra plate says so. Cars may not drive here.'),
      ex: T('Separata cykelbanor bredvid gatan.', 'Carriles bici separados junto a la calle.', 'Separate cycle paths beside the street.') },
    // D5 Påbjuden gångbana
    { id: 'footPath', cat: 'mand', svg: blueC(person(50, 56, 1.6, W)),
      n: T('Påbjuden gångbana', 'Vía peatonal obligatoria', 'Mandatory footpath'),
      m: T('Banan är till för gående. Saknas cykelbana får barn cykla här till och med det år de fyller åtta (trafikförordningen 3 kap. 12 a §).', 'La vía es para peatones. Si no hay carril bici, los niños pueden ir en bici por ella hasta el año en que cumplen ocho (trafikförordningen cap. 3, § 12 a).', 'The path is for pedestrians. If there is no cycle path, children may cycle here up to the year they turn eight (Traffic Ordinance ch. 3 s. 12 a).'),
      ex: T('Gångvägar i parker och bostadsområden.', 'Caminos peatonales en parques y barrios.', 'Footpaths in parks and housing areas.') },
    // E1 Motorväg
    { id: 'motorway', cat: 'info', svg: blueS(`<g fill="${W}"><polygon points="20,86 36,40 42,40 32,86"/><polygon points="80,86 64,40 58,40 68,86"/><rect x="47" y="58" width="6" height="12"/><rect x="47" y="76" width="6" height="10"/><rect x="22" y="22" width="56" height="8" rx="2"/><rect x="30" y="30" width="6" height="12"/><rect x="64" y="30" width="6" height="12"/></g>`),
      n: T('Motorväg', 'Autopista', 'Motorway'),
      m: T('Motorvägens regler börjar: inte vända, backa eller stanna utom på markerade platser. Bara motorfordon som är byggda för och får köras i minst 40 km/h; moped klass I är förbjuden (trafikförordningen 9 kap. 1 §).', 'Empiezan las normas de autopista: no dar la vuelta, ni marcha atrás, ni parar salvo en zonas señalizadas. Solo vehículos de motor fabricados y autorizados para ir al menos a 40 km/h; los ciclomotores de clase I están prohibidos (trafikförordningen cap. 9, § 1).', 'Motorway rules begin: no turning, reversing or stopping except at marked places. Only motor vehicles built and allowed to do at least 40 km/h; class I mopeds are banned (Traffic Ordinance ch. 9 s. 1).'),
      ex: T('Vid påfarten till motorvägen.', 'En la entrada de la autopista.', 'At the motorway slip road.') },
    // E2 Motorväg upphör
    { id: 'motorwayEnd', cat: 'info', svg: blueS(`<g fill="${W}"><polygon points="20,86 36,40 42,40 32,86"/><polygon points="80,86 64,40 58,40 68,86"/><rect x="47" y="58" width="6" height="12"/><rect x="47" y="76" width="6" height="10"/><rect x="22" y="22" width="56" height="8" rx="2"/><rect x="30" y="30" width="6" height="12"/><rect x="64" y="30" width="6" height="12"/></g><line x1="12" y1="88" x2="88" y2="12" stroke="${R}" stroke-width="8"/>`),
      n: T('Motorväg upphör', 'Fin de autopista', 'End of motorway'),
      m: T('Motorvägens regler slutar. Nu gäller andra hastigheter och regler – läs nya skyltar.', 'Terminan las normas de autopista. Ahora rigen otras velocidades y normas: mira las nuevas señales.', 'Motorway rules end. Other speeds and rules now apply – read the new signs.'),
      ex: T('Där motorvägen övergår i en vanlig väg.', 'Donde la autopista pasa a ser una carretera normal.', 'Where the motorway turns into an ordinary road.') },
    // E3 Motortrafikled
    { id: 'motortraf', cat: 'info', svg: blueS(`<g fill="${W}"><path d="M18 62 Q20 50 32 48 L40 38 Q44 34 52 34 L66 34 Q72 34 76 42 L80 48 Q84 50 84 62 Z"/><circle cx="32" cy="64" r="8"/><circle cx="70" cy="64" r="8"/></g><circle cx="32" cy="64" r="4" fill="${B}"/><circle cx="70" cy="64" r="4" fill="${B}"/>`),
      n: T('Motortrafikled', 'Motortrafikled (vía para automóviles)', 'Expressway (motortrafikled)'),
      m: T('I stort sett motorvägens regler gäller, även vilka fordon som får köra här (inte moped klass I), men vägen kan ha mötande trafik utan mittremsa (trafikförordningen 9 kap. 2 §).', 'Rigen casi las mismas normas que en autopista, también qué vehículos pueden circular (no los ciclomotores de clase I), pero puede haber tráfico de frente sin mediana (trafikförordningen cap. 9, § 2).', 'Mostly motorway rules apply, including which vehicles may use it (no class I mopeds), but there may be oncoming traffic without a central reserve (Traffic Ordinance ch. 9 s. 2).'),
      ex: T('Större vägar utanför städer.', 'Carreteras importantes fuera de las ciudades.', 'Major roads outside towns.') },
    // E9 Gångfartsområde
    { id: 'gangfart', cat: 'info', svg: blueS(`<g fill="${W}"><polygon points="58,40 74,28 90,40 90,58 58,58"/><rect x="64" y="46" width="8" height="12" fill="${B}"/><rect x="12" y="78" width="78" height="4"/></g>${person(30, 62, 1.4, W)}${person(48, 68, 0.9, W)}<circle cx="60" cy="72" r="4" fill="${W}"/>`),
      n: T('Gångfartsområde', 'Zona de velocidad peatonal', 'Walking-speed area'),
      m: T('Kör inte fortare än gångfart och lämna företräde åt gående. Parkera bara på markerade platser.', 'No vayas más rápido que una persona andando y cede el paso a los peatones. Aparca solo en plazas marcadas.', 'Drive no faster than walking pace and give way to pedestrians. Park only in marked spaces.'),
      ex: T('Bostadsgårdar och torg där barn leker.', 'Patios de viviendas y plazas donde juegan niños.', 'Residential yards and squares where children play.') },
    // E17 Återvändsväg
    { id: 'deadEnd', cat: 'info', svg: blueS(`<rect x="43" y="34" width="14" height="52" fill="${W}"/><rect x="24" y="18" width="52" height="14" fill="${R}"/>`),
      n: T('Återvändsväg', 'Calle sin salida', 'Dead end'),
      m: T('Genomfart är inte möjlig: med bil måste du vända och köra tillbaka. En symbol på märket kan visa att cykel och moped klass II kan komma vidare.', 'No hay salida: en coche tendrás que dar la vuelta y volver. Un símbolo en la señal puede indicar que las bicis y ciclomotores clase II sí pueden pasar.', 'No through route: by car you must turn and come back. A symbol on the sign can show that cycles and class II mopeds can get through.'),
      ex: T('Infarter till bostadsområden.', 'Entradas a urbanizaciones.', 'Entrances to housing areas.') },
    // E18 Mötesplats
    { id: 'meeting', cat: 'info', svg: blueS(`<text x="50" y="72" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="58" fill="${W}">M</text>`),
      n: T('Mötesplats', 'Apartadero para cruzarse', 'Passing place'),
      m: T('En utökad plats på en smal väg där fordon kan mötas eller släppa förbi. Du får inte parkera här.', 'Un ensanche en una vía estrecha para cruzarse o dejar pasar. No se puede aparcar.', 'A widened spot on a narrow road for meeting or letting others pass. You may not park here.'),
      ex: T('Smala skogsvägar och fjällvägar.', 'Caminos forestales y de montaña estrechos.', 'Narrow forest and mountain roads.') }
  ];
  add.forEach(s => { window.KF_SIGNS.push(s); window.KF_SIGN[s.id] = s; });
})();
