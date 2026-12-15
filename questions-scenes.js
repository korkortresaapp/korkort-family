// Körkort Family – drawn junction scenes as exam-style questions ("who goes first / what applies").
// Loaded after scenes.js/scenes2.js (uses KF_G sprites) and before core.js. Each picture is static: the whole
// drawing is in scene.bg, so crossRenderer just returns it. Ids sc_.. are stored progress keys: never renumber.
// Rules checked against trafikförordningen (1998:1276) and vägmärkesförordningen (2007:90), riksdagen.se, Dec 2026.
(function () {
  const G = window.KF_G;
  const Q = (id, lv, src, ar, draw, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, ar, scene: G ? { bg: draw(), actors: [], order: [] } : null, t: { sv, es, en } });
  // Waiting positions just before the junction (same as the animated scenes).
  const P = { S: [215, 263, -90], N: [185, 137, 90], W: [137, 215, 0], E: [263, 185, 180] };
  const SP = { S: [262, 270], N: [138, 130], W: [130, 262], E: [270, 138] };
  const car = (arm, col, l, blink) => G ? G.car(P[arm][0], P[arm][1], P[arm][2], col, l, { blink, flash: true }) : '';
  const sign = (id, arm, s) => G ? G.signAt(id, SP[arm][0], SP[arm][1], s) : '';
  const J = (x) => G ? G.junction(x) : '';
  // Zebra crossing across the east arm and a cycle crossing (square markings) across the east arm.
  let zebE = ''; for (let y = 164; y < 238; y += 12) zebE += `<rect x="252" y="${y}" width="22" height="7" fill="#fff"/>`;
  let cycE = ''; for (let y = 162; y < 240; y += 10) cycE += `<rect x="252" y="${y}" width="5" height="5" fill="#fff"/><rect x="271" y="${y}" width="5" height="5" fill="#fff"/>`;
  const R = '#e63946', B = '#1d6fdc', Gn = '#2a9d4b', Pu = '#7650e8';

  Q('sc_01', 3, 'VMF', 'tr', () => J(sign('main', 'S') + sign('yield', 'E')) + car('S', R, 'A') + car('E', B, 'B'),
    'A kör rakt fram på en huvudled (gul romb). B kommer från höger och har väjningsplikt. Vem kör först?|A kör först|B kör först, B kommer från höger|Den som kom först till korsningen#B har märket väjningsplikt och ska släppa fram A. Högerregeln gäller inte när vägmärken visar något annat. Den gula romben visar att A kör på en huvudled (vägmärkesförordningen 2 kap. 6 §; trafikförordningen 3 kap. 18 §).',
    'A sigue recto por una vía prioritaria (rombo amarillo). B viene por la derecha y tiene ceda el paso. ¿Quién pasa primero?|Pasa primero A|Pasa primero B, viene por la derecha|El que llegó antes al cruce#B tiene la señal de ceda el paso y debe dejar pasar a A. La regla de la derecha no se aplica cuando las señales dicen otra cosa. El rombo amarillo indica que A va por una vía prioritaria (vägmärkesförordningen 2 kap. 6 §; trafikförordningen 3 kap. 18 §).',
    'A goes straight on along a main road (yellow diamond). B comes from the right and has a give way sign. Who goes first?|A goes first|B goes first, it comes from the right|Whoever reached the junction first#B has the give way sign and must let A pass. The right-hand rule does not apply when signs say otherwise. The yellow diamond shows that A is on a main road (Road Signs Ordinance ch. 2 § 6; Traffic Ordinance ch. 3 § 18).');

  Q('sc_02', 4, 'TF', 'tr', () => J() + car('S', R, 'A', 'L') + car('N', B, 'B') + car('E', Gn, 'C'),
    'Inga skyltar eller signaler. A ska svänga vänster, B kommer emot A och kör rakt fram, C kommer från A:s högra sida och kör rakt fram. I vilken ordning kör de?|B, sedan C, sist A|C, sedan B, sist A|A, sedan B, sist C#C har B till höger och väjer för B (högerregeln). A har C till höger och svänger dessutom vänster framför mötande B, så A väjer för båda (trafikförordningen 3 kap. 18 och 24 §§).',
    'Sin señales ni semáforos. A va a girar a la izquierda, B viene de frente y sigue recto, C viene por la derecha de A y sigue recto. ¿En qué orden pasan?|B, luego C y por último A|C, luego B y por último A|A, luego B y por último C#C tiene a B a su derecha y le cede el paso (regla de la derecha). A tiene a C a su derecha y además gira a la izquierda delante de B, que viene de frente, así que A cede a los dos (trafikförordningen 3 kap. 18 y 24 §§).',
    'No signs or signals. A is turning left, B is coming towards A and going straight on, C comes from A\'s right and goes straight on. In what order do they go?|B, then C, and A last|C, then B, and A last|A, then B, and C last#C has B on its right and gives way to B (right-hand rule). A has C on its right and also turns left in front of oncoming B, so A gives way to both (Traffic Ordinance ch. 3 §§ 18 and 24).');

  Q('sc_03', 3, 'TF', 'tr', () => J(zebE + G.signAt('crossing', 290, 250, 28)) + car('S', R, 'A', 'R') + G.walker(263, 228, 'P', 1),
    'A ska svänga höger. På gatan som A svänger in på finns ett övergångsställe utan signaler, och P har just börjat gå över. Vad gäller?|A väntar tills P har gått över|A kör först, P ska vänta på bilen|A får köra om P inte har kommit halvvägs#Vid ett obevakat övergångsställe har föraren väjningsplikt mot gående som har gått ut på eller just ska gå ut på det. Det gäller även när du svänger in mot övergångsstället (trafikförordningen 3 kap. 61 §).',
    'A va a girar a la derecha. En la calle a la que entra hay un paso de peatones sin semáforo y P acaba de empezar a cruzar. ¿Qué se aplica?|A espera a que P termine de cruzar|A pasa primero, P debe esperar al coche|A puede pasar si P no va por la mitad#En un paso de peatones sin semáforo el conductor debe ceder el paso a los peatones que ya cruzan o van a cruzar. También cuando giras hacia el paso (trafikförordningen 3 kap. 61 §).',
    'A is turning right. On the street A turns into there is a zebra crossing without signals, and P has just started to cross. What applies?|A waits until P has crossed|A goes first, P must wait for the car|A may go if P is not halfway yet#At a zebra crossing without signals the driver must give way to pedestrians on it or about to step onto it. This also applies when you turn towards the crossing (Traffic Ordinance ch. 3 § 61).');

  const drive = () => {
    if (!G) return '';
    let s = `<rect width="400" height="400" fill="#6fbf73"/><rect x="0" y="150" width="400" height="90" fill="#3d4450"/>`;
    for (let x = 0; x < 400; x += 40) s += `<rect x="${x}" y="193" width="22" height="4" fill="#f4f4f4"/>`;
    s += `<rect x="195" y="240" width="50" height="110" fill="#a99a86"/><rect x="150" y="350" width="140" height="50" rx="6" fill="#e0c9a6"/><polygon points="140,352 220,318 300,352" fill="#b5523b"/><rect x="40" y="300" width="70" height="8" fill="#8a6"/><rect x="330" y="300" width="70" height="8" fill="#8a6"/>`;
    s += `<rect x="0" y="236" width="190" height="4" fill="#ddd"/><rect x="250" y="236" width="150" height="4" fill="#ddd"/>`;
    return s + G.car(220, 262, -90, R, 'A', { blink: 'R', flash: true }) + G.car(90, 218, 0, B, 'B');
  };
  Q('sc_04', 3, 'TF', 'tr', drive,
    'A kör ut från en villatomt och ska svänga höger ut på gatan. B kommer på gatan från vänster. Vem kör först?|B kör först|A kör först, B kommer från vänster|Den som blinkar först#Den som kör ut på en väg från en fastighet, en parkeringsplats eller liknande har väjningsplikt mot alla fordon på vägen. Högerregeln gäller inte här (trafikförordningen 3 kap. 21 §).',
    'A sale de una parcela con casa y va a girar a la derecha hacia la calle. B viene por la calle desde la izquierda. ¿Quién pasa primero?|Pasa primero B|Pasa primero A, B viene por la izquierda|El que pone antes el intermitente#Quien sale a una vía desde una finca, un aparcamiento o similar debe ceder el paso a todos los vehículos de la vía. Aquí no se aplica la regla de la derecha (trafikförordningen 3 kap. 21 §).',
    'A is driving out of a house plot and will turn right onto the street. B is coming along the street from the left. Who goes first?|B goes first|A goes first, B comes from the left|Whoever signals first#A driver coming onto a road from a property, a car park or similar must give way to all vehicles on the road. The right-hand rule does not apply here (Traffic Ordinance ch. 3 § 21).');

  const round = () => {
    if (!G) return '';
    let s = `<rect width="400" height="400" fill="#6fbf73"/><rect x="160" y="0" width="80" height="400" fill="#3d4450"/><rect x="0" y="160" width="400" height="80" fill="#3d4450"/><circle cx="200" cy="200" r="95" fill="#3d4450"/><circle cx="200" cy="200" r="45" fill="#4f9d55" stroke="#ddd" stroke-width="4"/>`;
    for (let k = 0; k < 4; k++) s += `<path d="M${203 + k * 9} 300 l4 8 l4 -8 Z" fill="#fff"/>`;
    s += G.signAt('yield', 262, 318, 30) + G.signAt('round', 290, 318, 30);
    return s + G.car(215, 330, -90, R, 'A', { blink: null }) + G.car(146, 254, 45, B, 'B');
  };
  Q('sc_05', 3, 'TF', 'tr', round,
    'A ska köra in i cirkulationsplatsen. B är redan inne i cirkulationen och kommer från vänster. Vem kör först?|B kör först|A kör först, B kommer från vänster|A kör först, A är större väg#Den som kör in i en cirkulationsplats har väjningsplikt mot alla fordon som redan är i cirkulationen. Här finns dessutom märket väjningsplikt (trafikförordningen 3 kap. 22 §).',
    'A va a entrar en la glorieta. B ya está dentro y viene por la izquierda. ¿Quién pasa primero?|Pasa primero B|Pasa primero A, B viene por la izquierda|Pasa primero A, su vía es mayor#Quien entra en una glorieta debe ceder el paso a todos los vehículos que ya circulan por ella. Además hay una señal de ceda el paso (trafikförordningen 3 kap. 22 §).',
    'A is about to enter the roundabout. B is already in it, coming from the left. Who goes first?|B goes first|A goes first, B comes from the left|A goes first, its road is bigger#A driver entering a roundabout must give way to every vehicle already in it. There is also a give way sign here (Traffic Ordinance ch. 3 § 22).');

  Q('sc_06', 4, 'TF', 'tr', () => J(cycE + G.signAt('cycleCross', 292, 250, 28)) + car('S', R, 'A', 'R') + (G ? G.bike(263, 226, -90, 'K') : ''),
    'A ska svänga höger. Över gatan går en cykelöverfart med märket på bilden, och cyklisten K är på väg ut på den. Vad gäller?|A väjer och låter K cykla över|K ska vänta tills bilen har svängt|A kör först eftersom A blinkade#Vid en cykelöverfart har föraren väjningsplikt mot cyklande och förare av moped klass II som är ute på eller just ska ut på överfarten (trafikförordningen 3 kap. 61 a §).',
    'A va a girar a la derecha. La calle tiene un paso para bicis con preferencia (la señal del dibujo) y el ciclista K va a cruzar. ¿Qué se aplica?|A cede y deja cruzar a K|K debe esperar a que gire el coche|A pasa primero porque puso el intermitente#En un paso de bicis con preferencia (cykelöverfart) el conductor debe ceder el paso a ciclistas y ciclomotores clase II que están cruzando o van a cruzar (trafikförordningen 3 kap. 61 a §).',
    'A is turning right. A cycle crossing with the sign in the picture crosses the street, and cyclist K is about to ride onto it. What applies?|A gives way and lets K cross|K must wait until the car has turned|A goes first because A signalled#At a cycle crossing (cykelöverfart) the driver must give way to cyclists and class II moped riders on it or about to ride onto it (Traffic Ordinance ch. 3 § 61 a).');

  Q('sc_07', 4, 'TF', 'tr', () => J() + car('S', R, 'A', 'L') + car('N', B, 'B', 'R'),
    'Inga skyltar. A ska svänga vänster och B, som kommer emot A, ska svänga höger. Båda ska in på samma gata. Vem kör först?|B kör först|A kör först, A kom först|A kör först, B har A till vänster#Den som svänger vänster ska förvissa sig om att det kan ske utan hinder för mötande trafik. B möter A och svänger höger, så A väntar (trafikförordningen 3 kap. 24 §).',
    'Sin señales. A va a girar a la izquierda y B, que viene de frente, a la derecha. Los dos van a la misma calle. ¿Quién pasa primero?|Pasa primero B|Pasa primero A, llegó antes|Pasa primero A, B lo tiene a su izquierda#Quien gira a la izquierda debe asegurarse de no estorbar al tráfico que viene de frente. B viene de frente y gira a la derecha, así que A espera (trafikförordningen 3 kap. 24 §).',
    'No signs. A is turning left and B, coming towards A, is turning right. Both are going into the same street. Who goes first?|B goes first|A goes first, A arrived first|A goes first, B has A on its left#A driver turning left must make sure it can be done without hindering oncoming traffic. B is oncoming and turning right, so A waits (Traffic Ordinance ch. 3 § 24).');

  const cyclePath = () => {
    if (!G) return '';
    let s = J().replace(/<rect x="0" y="160" width="400" height="80"[^>]*>/, '<rect x="0" y="160" width="240" height="80" fill="#3d4450"/>');
    s += `<rect x="240" y="180" width="160" height="30" fill="#b8473f"/><rect x="240" y="160" width="160" height="20" fill="#6fbf73"/><rect x="240" y="210" width="160" height="30" fill="#6fbf73"/>`;
    s += G.signAt('cyclePath', 300, 150, 28);
    return s + car('S', R, 'A') + G.bike(258, 195, 180, 'K');
  };
  Q('sc_08', 4, 'TF', 'tr', cyclePath,
    'A kör rakt fram. Cyklisten K kommer från höger på en cykelbana och ska cykla ut på körbanan. Vem kör först?|A kör först, K kommer från cykelbana|K kör först, eftersom K kommer från höger|Den som är snabbast#Den som kommer in på en väg från en cykelbana har väjningsplikt mot fordon på vägen. Högerregeln gäller alltså inte K här (trafikförordningen 3 kap. 21 §).',
    'A sigue recto. El ciclista K viene por la derecha por un carril bici y va a salir a la calzada. ¿Quién pasa primero?|Pasa primero A, K viene de carril bici|Pasa primero K, viene por la derecha|El que vaya más rápido#Quien entra en una vía desde un carril bici debe ceder el paso a los vehículos de esa vía. Por eso aquí la regla de la derecha no favorece a K (trafikförordningen 3 kap. 21 §).',
    'A goes straight on. Cyclist K comes from the right along a cycle path and is about to ride out onto the road. Who goes first?|A goes first, K comes from a cycle path|K goes first, because K comes from the right|Whoever is fastest#A rider entering a road from a cycle path must give way to vehicles on the road. So the right-hand rule does not help K here (Traffic Ordinance ch. 3 § 21).');

  const bus = () => {
    if (!G) return '';
    let s = `<rect width="400" height="400" fill="#c9c3b8"/><rect x="120" y="0" width="160" height="400" fill="#3d4450"/>`;
    for (let y = 0; y < 400; y += 40) s += `<rect x="198" y="${y}" width="4" height="22" fill="#f4f4f4"/>`;
    s += `<rect x="280" y="0" width="120" height="400" fill="#c9c3b8"/><rect x="0" y="0" width="120" height="400" fill="#6fbf73"/>`;
    s += `<g transform="translate(250 150)"><rect x="-20" y="-60" width="40" height="120" rx="8" fill="#f2b705"/><rect x="-16" y="-56" width="32" height="14" rx="3" fill="#cfe8ff"/><circle cx="-22" cy="-48" r="4" fill="#ffb000"/><circle cx="-22" cy="52" r="4" fill="#ffb000"/></g>`;
    s += G.signAt('busStop', 310, 120, 30);
    return s + G.car(240, 320, -90, R, 'A');
  };
  Q('sc_09', 4, 'TF', 'tr', bus,
    'Det är en 40-väg i tätort. Bussen vid hållplatsen blinkar vänster för att köra ut. Du kommer bakifrån i bil A. Vad gör du?|Saktar in och släpper ut bussen|Gasar för att hinna förbi före bussen|Tutar så att bussen väntar#Där högsta tillåtna hastighet är 50 km/h eller lägre ska du sakta ner och ge en buss möjlighet att lämna hållplatsen när föraren visar att bussen ska köra ut. Stanna om det behövs (trafikförordningen 3 kap. 45 §).',
    'Es una vía urbana a 40 km/h. El autobús de la parada pone el intermitente izquierdo para salir. Tú llegas por detrás en el coche A. ¿Qué haces?|Reduzco y dejo salir al autobús|Acelero para pasar antes que el autobús|Pito para que el autobús espere#Donde el límite es de 50 km/h o menos debes reducir y dejar que el autobús salga de la parada cuando el conductor indica que va a salir. Para si hace falta (trafikförordningen 3 kap. 45 §).',
    'It is a 40 km/h road in town. The bus at the stop signals left to pull out. You are coming from behind in car A. What do you do?|Slow down and let the bus out|Speed up to get past before the bus|Honk so that the bus waits#Where the speed limit is 50 km/h or lower you must slow down and let a bus leave the stop when its driver signals it is pulling out. Stop if needed (Traffic Ordinance ch. 3 § 45).');

  const light = (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="-8" y="-22" width="16" height="44" rx="4" fill="#222"/><circle cy="-12" r="5" fill="#511"/><circle cy="0" r="5" fill="#541"/><circle cy="12" r="5" fill="#3f3"/></g>`;
  Q('sc_10', 4, 'TF', 'tr', () => J(light(262, 268, 0) + light(138, 132, 0)) + car('S', R, 'A', 'L') + car('N', B, 'B'),
    'Båda har grönt ljus. A ska svänga vänster och B kommer emot A och kör rakt fram. Vem kör först?|B kör först|A kör först, A har grönt|De kör samtidigt, båda har grönt#Grönt ljus betyder att du får köra, men den som svänger vänster ska ändå se till att det sker utan hinder för mötande trafik. A väntar på B (trafikförordningen 3 kap. 24 §).',
    'Los dos tienen el semáforo en verde. A va a girar a la izquierda y B viene de frente y sigue recto. ¿Quién pasa primero?|Pasa primero B|Pasa primero A, tiene verde|Pasan a la vez, los dos tienen verde#El verde significa que puedes avanzar, pero quien gira a la izquierda debe asegurarse de no estorbar al que viene de frente. A espera a B (trafikförordningen 3 kap. 24 §).',
    'Both have a green light. A is turning left and B is coming towards A, going straight on. Who goes first?|B goes first|A goes first, A has green|They go at the same time, both have green#Green means you may go, but a driver turning left must still make sure it does not hinder oncoming traffic. A waits for B (Traffic Ordinance ch. 3 § 24).');

  Q('sc_11', 4, 'TF', 'tr', () => J() + car('S', R, 'A') + car('W', B, 'B') + car('E', Pu, 'C'),
    'Inga skyltar eller signaler. A, B och C kör alla rakt fram. B kommer från A:s vänstra sida och C från A:s högra sida. I vilken ordning kör de?|C, sedan A, sist B|B, sedan A, sist C|A, sedan B, sist C#Högerregeln: C har ingen till höger och kör först. A har C till höger och kör sedan. B har A till höger och kör sist. B och C korsar inte varandras väg (trafikförordningen 3 kap. 18 §).',
    'Sin señales ni semáforos. A, B y C siguen todos recto. B viene por la izquierda de A y C por la derecha de A. ¿En qué orden pasan?|C, luego A y por último B|B, luego A y por último C|A, luego B y por último C#Regla de la derecha: C no tiene a nadie a su derecha y pasa primero. A tiene a C a su derecha y pasa después. B tiene a A a su derecha y pasa el último. B y C no se cruzan (trafikförordningen 3 kap. 18 §).',
    'No signs or signals. A, B and C all go straight on. B comes from A\'s left and C from A\'s right. In what order do they go?|C, then A, and B last|B, then A, and C last|A, then B, and C last#Right-hand rule: C has nobody on its right and goes first. A has C on its right and goes next. B has A on its right and goes last. B and C do not cross each other\'s path (Traffic Ordinance ch. 3 § 18).');

  Q('sc_12', 4, 'VMF', 'tr', () => J(sign('stop', 'S') + sign('stop', 'N')) + car('S', R, 'A', 'L') + car('N', B, 'B'),
    'A och B har båda stopplikt och har stannat vid stopplinjen. Ingen trafik kommer på den korsande vägen. A ska svänga vänster och B kör rakt fram. Vem kör först?|B kör först|A kör först, A stannade först|Den som startar snabbast#Båda har samma stopplikt mot den korsande vägen. Mellan dem gäller att den som svänger vänster ska låta mötande trafik passera först (trafikförordningen 3 kap. 19 och 24 §§).',
    'A y B tienen los dos un stop y se han detenido en la línea. No viene nadie por la vía transversal. A va a girar a la izquierda y B sigue recto. ¿Quién pasa primero?|Pasa primero B|Pasa primero A, paró antes|El que arranque más rápido#Los dos tienen el mismo stop frente a la vía transversal. Entre ellos, quien gira a la izquierda deja pasar primero al que viene de frente (trafikförordningen 3 kap. 19 y 24 §§).',
    'A and B both have a stop sign and have stopped at the line. Nothing is coming on the crossing road. A is turning left and B goes straight on. Who goes first?|B goes first|A goes first, A stopped first|Whoever starts off fastest#Both have the same stop duty towards the crossing road. Between them, the driver turning left lets oncoming traffic go first (Traffic Ordinance ch. 3 §§ 19 and 24).');

  window.KF_SIMPLE = Object.assign(window.KF_SIMPLE || {}, {
    sc_01: { sv: 'Skyltar går före högerregeln. Exempel: den som har väjningsplikt väntar, även om den kommer från höger.', es: 'Las señales mandan sobre la regla de la derecha. Ejemplo: quien tiene ceda el paso espera, aunque venga por la derecha.', en: 'Signs beat the right-hand rule. Example: whoever has the give way sign waits, even when coming from the right.' },
    sc_02: { sv: 'Ta en bil i taget: vem har någon till höger, och vem svänger vänster framför mötande? Exempel: A måste vänta på båda.', es: 'Ve coche por coche: ¿quién tiene a alguien a su derecha y quién gira a la izquierda delante del que viene? Ejemplo: A espera a los dos.', en: 'Take one car at a time: who has someone on the right, and who turns left in front of oncoming traffic? Example: A waits for both.' },
    sc_03: { sv: 'Gående på ett övergångsställe går först, även när du svänger. Exempel: stanna före ränderna och låt personen gå klart.', es: 'Los peatones en el paso cruzan primero, también cuando giras. Ejemplo: para antes de las rayas y deja que termine de cruzar.', en: 'Pedestrians on a zebra crossing go first, also when you turn. Example: stop before the stripes and let them finish.' },
    sc_04: { sv: 'Kör du ut från en tomt eller parkering väntar du på alla på gatan. Exempel: låt bilen passera och kör sedan ut.', es: 'Si sales de una casa o un aparcamiento, esperas a todos los de la calle. Ejemplo: deja pasar el coche y luego sal.', en: 'When you come out of a plot or car park, you wait for everyone on the street. Example: let the car pass, then pull out.' },
    sc_05: { sv: 'De som redan är i rondellen kör först. Exempel: vänta vid linjen tills det finns en lucka.', es: 'Los que ya están en la glorieta pasan primero. Ejemplo: espera en la línea hasta que haya un hueco.', en: 'Those already in the roundabout go first. Example: wait at the line until there is a gap.' },
    sc_06: { sv: 'En cykelöverfart är som ett övergångsställe för cyklar. Exempel: stanna och låt cyklisten cykla över.', es: 'Un paso de bicis con preferencia es como un paso de peatones para bicis. Ejemplo: para y deja cruzar al ciclista.', en: 'A cycle crossing is like a zebra crossing for bikes. Example: stop and let the cyclist ride across.' },
    sc_07: { sv: 'Den som svänger vänster väntar på mötande, även om båda ska till samma gata. Exempel: låt B svänga in först.', es: 'Quien gira a la izquierda espera al que viene de frente, aunque vayan a la misma calle. Ejemplo: deja que B gire primero.', en: 'The driver turning left waits for oncoming traffic, even if both go into the same street. Example: let B turn in first.' },
    sc_08: { sv: 'Den som kommer ut från en cykelbana väntar på trafiken på vägen. Exempel: K stannar och släpper förbi bilen.', es: 'Quien sale de un carril bici espera al tráfico de la vía. Ejemplo: K para y deja pasar al coche.', en: 'Whoever comes off a cycle path waits for traffic on the road. Example: K stops and lets the car pass.' },
    sc_09: { sv: 'På gator med 50 km/h eller lägre släpper du ut bussen. Exempel: sakta in när bussen blinkar ut från hållplatsen.', es: 'En calles de 50 km/h o menos dejas salir al autobús. Ejemplo: reduce cuando el bus pone el intermitente para salir.', en: 'On streets of 50 km/h or less you let the bus out. Example: slow down when the bus signals to leave the stop.' },
    sc_10: { sv: 'Grönt betyder inte att du får svänga framför mötande. Exempel: vänta mitt i korsningen tills det är fritt.', es: 'El verde no te permite girar delante del que viene de frente. Ejemplo: espera en el cruce hasta que esté libre.', en: 'Green does not let you turn in front of oncoming traffic. Example: wait in the junction until it is clear.' },
    sc_11: { sv: 'Fråga för varje bil: har den någon till höger? Den som inte har det kör först. Exempel: C, sedan A, sist B.', es: 'Pregunta para cada coche: ¿tiene a alguien a su derecha? El que no, pasa primero. Ejemplo: C, luego A y al final B.', en: 'Ask for each car: does it have someone on its right? The one that does not goes first. Example: C, then A, then B.' },
    sc_12: { sv: 'När båda har stopplikt gäller vanliga regler mellan er. Exempel: du som svänger vänster låter den mötande köra först.', es: 'Si los dos tenéis stop, entre vosotros rigen las normas normales. Ejemplo: tú, que giras a la izquierda, dejas pasar al de frente.', en: 'When you both have stop signs, the normal rules apply between you. Example: you, turning left, let the oncoming car go first.' }
  });
})();
