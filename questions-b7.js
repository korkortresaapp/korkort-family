// Körkort Family – extra questions, batch 7: the signs in signs-b7.js plus mixed exam-style situations.
// Same format and rules as questions-b1.js. Ids b7_.. are stored progress keys: edit in place, never renumber.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });
  Object.assign(window.KF_SOURCES, { TSUT: { n: 'Transportstyrelsen – TSFS 2013:63, fordonsutrustning (varningstriangel)', u: 'https://transportstyrelsen.se/TSFS/TSFS%202013_63k.pdf' } });

  // ---------- new signs ----------
  A('b7_01', 2, 'VMF', 'warnTwoWay',
    'Du kör på en enkelriktad väg och ser det här märket. Vad betyder det?|Mötande trafik längre fram|Du måste vända, för vägen tar slut|Två körfält åt ditt håll börjar här#Märket A25 varnar för att en körbana med enkelriktad trafik längre fram övergår i en körbana med trafik i båda riktningarna. Räkna med mötande fordon (vägmärkesförordningen 2 kap. 5 §).',
    'Vas por una vía de sentido único y ves esta señal. ¿Qué significa?|Doble sentido más adelante|Debes dar la vuelta, la vía acaba|Empiezan dos carriles en tu sentido#La señal A25 avisa de que más adelante una calzada de sentido único pasa a tener tráfico en ambos sentidos. Cuenta con vehículos de frente (vägmärkesförordningen 2 kap. 5 §).',
    'You are on a one-way road and see this sign. What does it mean?|Two-way traffic ahead|You must turn round, the road ends here|Two lanes in your direction begin#Sign A25 warns that a one-way carriageway ahead becomes two-way. Expect oncoming vehicles (Road Signs Ordinance ch. 2 § 5).');
  A('b7_02', 2, 'VMF', 'warnNarrow',
    'Vad varnar märket för?|Vägen smalnar av|Vägen blir bredare|Ett körfält försvinner på motorväg#Avsmalnande väg: sänk farten och var beredd att släppa fram mötande.',
    '¿De qué avisa esta señal?|De que la vía se estrecha|De que la vía se ensancha|De que desaparece un carril en autopista#Estrechamiento: reduce y prepárate para dejar pasar a los vehículos que vienen de frente.',
    'What does the sign warn of?|The road narrows|The road widens|A motorway lane ends#Road narrows: slow down and be ready to let oncoming traffic through.');
  A('b7_03', 2, 'VMF', 'warnWind',
    'Du drar en husvagn och ser det här märket. Vad är klokt?|Sänka farten och hålla stadigt i ratten|Öka farten för att komma förbi snabbt|Köra nära mittlinjen hela vägen#Stark sidvind kan flytta ekipaget i sidled. Höga och lätta fordon och släp påverkas ofta mer.',
    'Llevas una caravana y ves esta señal. ¿Qué es lo sensato?|Reducir y sujetar firme el volante|Acelerar para pasar cuanto antes|Ir pegado a la línea central#El viento lateral fuerte puede desplazar el conjunto. Los vehículos altos y ligeros y los remolques suelen notarlo más.',
    'You are towing a caravan and see this sign. What is wise?|Slow down and hold the wheel firmly|Speed up to get through it quickly|Drive close to the centre line#Strong side wind can push the combination sideways. Tall, light vehicles and trailers are often affected more.');
  A('b7_04', 2, 'VMF', 'warnSteep',
    'Vad betyder siffran på märket?|Vägens lutning i procent|Hur långt backen är i km|Högsta tillåtna hastighet#Siffran anger lutningen i procent. 10 % betyder 10 meters höjdskillnad på 100 meter vågrätt.',
    '¿Qué indica la cifra de la señal?|El porcentaje de pendiente|La longitud de la cuesta en km|La velocidad máxima#La cifra es la pendiente en porcentaje. Un 10 % son 10 metros de desnivel cada 100 metros en horizontal.',
    'What does the number on the sign mean?|The gradient in percent|The hill\'s length in km|The speed limit#The number is the gradient in percent. 10 % means 10 metres of height change over 100 metres horizontally.');
  A('b7_05', 2, 'VMF', 'warnSki',
    'Vad varnar märket för?|Skidåkare som korsar eller är på vägen|En skidbacke med lift nära vägen|Halka på grund av hårt packad snö på vägen#Märket A17 anger en plats där skidåkare ofta korsar eller uppehåller sig på vägen (vägmärkesförordningen 2 kap. 5 §).',
    '¿De qué avisa esta señal?|De esquiadores que cruzan o están en la vía|Una pista de esquí con remonte junto a la vía|Firme deslizante por nieve compacta#La señal A17 indica un lugar donde los esquiadores suelen cruzar o estar en la vía (vägmärkesförordningen 2 kap. 5 §).',
    'What does the sign warn of?|Skiers crossing or on the road|A ski slope with a lift by the road|Slippery road from packed snow#Sign A17 marks a place where skiers often cross or are on the road (Road Signs Ordinance ch. 2 § 5).');
  A('b7_06', 2, 'VMF', 'warnRocks',
    'Vad varnar märket för?|Stenras, stenar kan ligga på vägen|Grusväg med många lösa stenar|Vägarbete med stora grävmaskiner#Sänk farten och var beredd på stenar på vägbanan, särskilt efter regn och tö.',
    '¿De qué avisa esta señal?|Desprendimientos: puede haber piedras|Camino de grava con piedras sueltas|Obras con excavadoras en la vía#Reduce y cuenta con piedras en la calzada, sobre todo tras lluvias y deshielos.',
    'What does the sign warn of?|Falling rocks, stones may lie there|Gravel road with lots of loose stones|Roadworks with large diggers#Slow down and expect stones on the road, especially after rain and thaw.');
  A('b7_07', 2, 'VMF', 'warnUneven',
    'Vad varnar märket för?|Ojämnheter eller skador i vägbanan|Farthinder i ett bostadsområde här|Backkrön med dålig sikt framåt#Ojämn väg kan få bilen att studsa och tappa grepp. Sänk farten.',
    '¿De qué avisa esta señal?|De baches o daños en el firme|De reductores en una zona residencial|De un cambio de rasante#Un firme irregular puede hacer que el coche rebote y pierda agarre. Reduce.',
    'What does the sign warn of?|Bumps or damage in the surface|Speed humps in a housing area|A hill crest with limited visibility#An uneven road can make the car bounce and lose grip. Slow down.');
  A('b7_08', 2, 'VMF', 'warnCurves',
    'Vad varnar märket för?|Flera farliga kurvor, först åt höger|En enda skarp kurva åt vänster|Slirig vägbana i båda riktningarna#Märket visar flera farliga kurvor och åt vilket håll den första går.',
    '¿De qué avisa esta señal?|Varias curvas peligrosas, la primera a la derecha|Una sola curva muy cerrada hacia la izquierda|Calzada deslizante en los dos sentidos de la vía#La señal indica varias curvas peligrosas y hacia dónde gira la primera.',
    'What does the sign warn of?|Dangerous bends, the first to the right|Just one sharp bend to the left ahead|Slippery road surface in both directions#The sign shows several dangerous bends and which way the first goes.');
  A('b7_09', 3, 'VMF', 'mandDir',
    'Du står vid en korsning med det här märket. Vad gäller?|Du får bara köra rakt fram|Du får inte köra rakt fram|Rekommenderad väg för cyklister#Påbjuden körriktning: fordon får bara köras i pilens riktning.',
    'Estás en un cruce con esta señal. ¿Qué se aplica?|Solo puedes seguir recto|No puedes seguir recto|Itinerario recomendado para ciclistas#Dirección obligatoria: los vehículos solo pueden ir hacia donde apunta la flecha.',
    'You are at a junction with this sign. What applies?|You may only go straight on|You may not go straight on|Recommended route for cyclists#Mandatory direction: vehicles may only go in the direction of the arrow.');
  A('b7_10', 3, 'VMF', 'mandPass',
    'Märket står på en refug mitt i vägen. Hur kör du?|Till höger, som pilen visar|På vänster sida om refugen|På vilken sida som helst#Påbjuden körbana: du får bara passera märket där pilen visar.',
    'La señal está en una isleta en medio de la vía. ¿Cómo pasas?|Por la derecha, como la flecha|Por el lado izquierdo de la isleta|Por cualquiera de los dos lados#Paso obligatorio: solo puedes pasar la señal por donde indica la flecha.',
    'The sign stands on an island in the middle of the road. How do you drive?|On the right, as the arrow shows|On the left side of the island|On either side of it#Pass this side: you may only pass the sign where the arrow points.');

  // ---------- mixed exam-style situations ----------
  A('b7_11', 4, 'TF', null,
    'Du kör ut från en gårdsplan och en gående går på trottoaren som du korsar. Vem har företräde?|Den gående|Du, eftersom du ska ut på vägen|Den som kommer först#Den som kör ut från en fastighet ska väja för trafik på vägen, och korsar du en gångbana ska du släppa fram gående.',
    'Sales de una propiedad y cruzas una acera por la que camina un peatón. ¿Quién tiene preferencia?|El peatón|Tú, porque sales a la vía|El que llegue primero#Quien sale de una propiedad debe ceder al tráfico de la vía, y al cruzar una acera debe dejar pasar a los peatones.',
    'You are driving out of a yard and a pedestrian is walking along the pavement you cross. Who has priority?|The pedestrian|You, since you are going onto the road|Whoever is first#A driver leaving a property must give way to road traffic, and when crossing a footway must let pedestrians pass.');
  A('b7_12', 4, 'TF', null,
    'En spårvagn kommer från vänster i en korsning utan skyltar. Vad gäller?|Du lämnar spårvagnen fri väg|Högerregeln – spårvagnen väjer för dig|Den som kommer först kör#Du ska lämna fri väg för spårvagn, om inte spårvagnen har väjningsplikt enligt skylt (trafikförordningen 2 kap. 5 §).',
    'Un tranvía llega por la izquierda en un cruce sin señales. ¿Qué se aplica?|Le dejas vía libre al tranvía|Prioridad a la derecha: el tranvía te cede|Pasa el primero que llegue#Debes dejar vía libre al tranvía, salvo que una señal le obligue a ceder (trafikförordningen cap. 2, § 5).',
    'A tram comes from the left at an unsigned junction. What applies?|You give way to the tram|Right-hand rule – the tram gives way to you|Whoever arrives first goes#You must give way to a tram unless a sign makes the tram give way (Traffic Ordinance ch. 2 s. 5).');
  A('b7_13', 6, 'FYS', null,
    'Du vill köra om men bilen framför dig håller jämn fart nära hastighetsgränsen. Vad är klokt?|Avstå om det inte går inom gränsen|Köra om över gränsen en kort stund|Ligga tätt bakom tills den släpper förbi#Att köra om någon som kör nästan lika fort tar lång tid. Kör bara om när du kan göra det säkert utan att överskrida hastighetsgränsen.',
    'Quieres adelantar, pero el coche de delante va a una velocidad estable cerca del límite. ¿Qué es sensato?|No adelantar si exige superar el límite|Adelantar pasándote del límite un momento|Pegarte detrás hasta que te deje pasar#Adelantar a alguien que va casi igual de rápido lleva mucho tiempo. Adelanta solo si puedes hacerlo con seguridad sin superar el límite.',
    'You want to overtake but the car ahead holds a steady speed close to the limit. What is wise?|Wait unless it is safe within the limit|Overtake above the limit for a moment|Tailgate it until it lets you go past#Overtaking someone nearly as fast takes a long time. Only overtake when you can do it safely without breaking the speed limit.');
  A('b7_14', 5, 'FYS', null,
    'Hur lång är ungefär reaktionssträckan i 50 km/h om du reagerar på 1 sekund?|Cirka 14 meter|Cirka 5 meter|Cirka 50 meter#50 km/h är knappt 14 meter per sekund. Först efter den sträckan börjar bilen bromsa.',
    '¿Cuánto mide aproximadamente la distancia de reacción a 50 km/h si reaccionas en 1 segundo?|Unos 14 metros|Unos 5 metros|Unos 50 metros#50 km/h son casi 14 metros por segundo. Solo después de esa distancia empieza a frenar el coche.',
    'Roughly how long is the reaction distance at 50 km/h with a 1-second reaction?|About 14 metres|About 5 metres|About 50 metres#50 km/h is almost 14 metres per second. Only after that distance does the car start braking.');
  A('b7_15', 5, 'FYS', null,
    'Du kör i 30 km/h i stället för 50 km/h förbi en skola. Hur lång blir bromssträckan jämfört med i 50 km/h, med samma bromsförmåga?|Cirka 36 %|Cirka 60 %|Cirka 100 %#Bromssträckan ökar med farten i kvadrat: (30/50)² ≈ 0,36. Det kan avgöra om du hinner stanna.',
    'Pasas junto a un colegio a 30 km/h en lugar de a 50. ¿Qué parte de la distancia de frenado a 50 km/h necesitas, con la misma capacidad de frenado?|Un 36 %|Un 60 %|Un 100 %#La distancia de frenado aumenta con el cuadrado de la velocidad: (30/50)² ≈ 0,36. Puede decidir si llegas a parar.',
    'You drive past a school at 30 km/h instead of 50. How long is the braking distance compared with 50 km/h, with the same braking ability?|About 36 %|About 60 %|About 100 %#Braking distance grows with the square of speed: (30/50)² ≈ 0.36. It can decide whether you stop in time.');
  A('b7_16', 7, 'TF', null,
    'Hur ska bilen stå när du parkerar längs en gata? Det finns inga skyltar eller markeringar om parkeringen.|Parallellt och nära kanten|Snett ut mot gatan i vinkel|En meter ut från kanten#Ett fordon ska stannas eller parkeras så långt från körbanans mitt som möjligt och i vägens längdriktning (trafikförordningen 3 kap. 52 §). Lokala trafikföreskrifter kan ange något annat för en viss plats.',
    '¿Cómo debe quedar el coche al aparcar en una calle? No hay señales ni marcas sobre el aparcamiento.|En paralelo y cerca del borde|En diagonal hacia la calzada|A un metro del borde#El vehículo debe pararse o aparcarse lo más lejos posible del centro de la calzada y en el sentido longitudinal de la vía (trafikförordningen cap. 3, § 52). Una norma de tráfico local puede indicar otra cosa en un lugar concreto.',
    'How should the car stand when you park along a street? There are no signs or markings about parking.|Parallel, close to the edge|At an angle into the road|A metre out from the edge#A vehicle must be stopped or parked as far from the centre of the carriageway as possible and lengthwise along the road (Traffic Ordinance ch. 3 s. 52). A local traffic regulation can say otherwise for a specific place.');
  A('b7_17', 7, 'TF', null,
    'Får du parkera på en mötesplats som är utmärkt med vägmärke?|Nej|Ja, om ingen möter|Ja, i högst en timme#Parkering är förbjuden på en mötesplats som är utmärkt med vägmärke (trafikförordningen 3 kap. 55 §).',
    '¿Puedes aparcar en un apartadero señalizado?|No|Sí, si no viene nadie|Sí, como máximo una hora#Está prohibido aparcar en un apartadero señalizado (trafikförordningen cap. 3, § 55).',
    'May you park at a signed passing place?|No|Yes, if nobody is coming|Yes, for up to an hour#Parking is forbidden at a signed passing place (Traffic Ordinance ch. 3 s. 55).');
  A('b7_18', 8, 'FYS', null,
    'Imman på insidan av rutorna gör det svårt att se. Vad gör du?|Fläkt och AC på rutan, kör när du ser|Torkar ett litet hål och kör direkt|Kör direkt med sidorutan nere en bit#AC torkar luften och tar bort imma snabbt. Du måste ha fri sikt innan du kör.',
    'El vaho por dentro de los cristales no te deja ver. ¿Qué haces?|Desempañador y aire; sales al ver bien|Limpias un hueco y arrancas enseguida|Bajas la ventanilla y arrancas ya#El aire acondicionado seca el aire y quita el vaho rápido. Debes ver bien antes de circular.',
    'Mist on the inside of the windows makes it hard to see. What do you do?|Fan and AC on the glass, go when clear|Wipe a small hole and drive off|Open a window a bit and drive off now#AC dries the air and clears mist quickly. You must have a clear view before you drive.');
  A('b7_19', 8, 'FYS', null,
    'Varför ska strålkastarna vara rätt inställda?|Lysa upp vägen utan att blända mötande|För att spara ström från batteriet|För att bilen ska klara besiktningen bara#Fel inställda strålkastare lyser för kort eller bländar. Har bilen manuell nivåreglering, ställ in den efter lasten.',
    '¿Por qué deben estar bien reglados los faros?|Iluminar la vía sin deslumbrar|Para ahorrar batería|Solo para pasar la inspección#Unos faros mal reglados alumbran poco o deslumbran. Si el coche tiene regulación manual de altura, ajústala según la carga.',
    'Why should the headlights be correctly aimed?|Light the road, not dazzle others|To save battery power|Only so the car passes inspection#Badly aimed headlights light too little or dazzle. If the car has manual levelling, set it for the load.');
  A('b7_20', 9, 'FYS', null,
    'Varför är det farligt att skicka sms även när du står still i kö?|Du kan missa gående, signaler och kön|Det är aldrig farligt när du står still|Det spelar bara roll när bilen rullar#Din uppmärksamhet behövs även i kö. Det är också förbjudet att hålla mobilen i handen under körning.',
    '¿Por qué es peligroso escribir mensajes aunque estés parado en una cola?|Puedes no ver peatones ni señales|Parado nunca es peligroso para nadie|Solo importa con el coche en marcha#Tu atención hace falta también en la cola. Además está prohibido conducir con el móvil en la mano.',
    'Why is texting dangerous even when you are standing still in a queue?|You may miss people and signals|It is never dangerous when stationary|It only matters once the car moves#Your attention is needed in queues too. Holding a phone while driving is also forbidden.');
  A('b7_21', 9, 'FYS', null,
    'En passagerare vill visa dig något på sin mobil medan du kör. Vad gör du?|Säger att du tittar senare|Tittar snabbt en sekund|Tar mobilen och scrollar själv#Varje blick bort från vägen är en risk. Det är du som förare som bestämmer.',
    'Un pasajero quiere enseñarte algo en su móvil mientras conduces. ¿Qué haces?|Le dices que lo miras luego|Echas un vistazo rápido|Coges el móvil y lo miras tú#Cada mirada fuera de la vía es un riesgo. Tú, como conductor, decides.',
    'A passenger wants to show you something on their phone while you drive. What do you do?|Say you will look later|Take a quick one-second look|Take the phone and scroll yourself#Every glance away from the road is a risk. You, the driver, decide.');
  A('b7_22', 10, 'FYS', null,
    'Vilka risker medför för lågt däcktryck?|Sämre väggrepp och däckskador|Det påverkar inte säkerheten alls|Bättre grepp i alla kurvor#För lågt tryck kan ge sämre styrning, längre bromssträcka, högre förbrukning och risk för däckhaveri.',
    '¿Qué riesgos implica una presión de neumáticos demasiado baja?|Peor agarre y daños al neumático|No afecta a la seguridad en nada|Más agarre en todas las curvas#La presión baja puede empeorar la dirección, alargar la frenada, sube el consumo y puede causar un reventón.',
    'What risks arise from underinflated tyres?|Reduced grip and tyre damage|It does not affect safety at all|Better grip in all the bends#Low pressure can mean worse steering, longer braking, higher consumption and risk of tyre failure.');
  A('b7_23', 10, 'TSUT', null,
    'Vilken utrustning ska en svensk personbil ha enligt reglerna?|En varningstriangel|En reflexväst per person|En brandsläckare#Personbilen ska ha en varningstriangel. Reflexväst, förbandslåda och brandsläckare är inget krav men är bra att ha lätt åtkomligt.',
    '¿Qué equipo es obligatorio en un turismo sueco?|Un triángulo de emergencia|Un chaleco por persona|Un extintor de incendios#El turismo debe llevar un triángulo de emergencia. El chaleco reflectante, el botiquín y el extintor no son obligatorios, pero conviene llevarlos a mano.',
    'What equipment must a Swedish car carry by law?|A warning triangle|A hi-vis vest per person|A fire extinguisher#A car must carry a warning triangle. A hi-vis vest, first-aid kit and fire extinguisher are not required but are good to keep within reach.');
  A('b7_24', 4, 'TF', null,
    'Det är rött och du ser ett utryckningsfordon närma sig korsningen från vänster med sirener. Du får grönt. Vad gör du?|Väntar och låter det passera först|Kör, eftersom du har grönt ljus nu|Tutar och kör över snabbt#En trafikant ska lämna fri väg för utryckningsfordon som ger signal med föreskriven larmanordning, även om du har grönt (trafikförordningen 2 kap. 5 §).',
    'Estás en rojo y ves llegar por la izquierda un vehículo de emergencia con sirenas. Se te pone verde. ¿Qué haces?|Esperas y le dejas pasar primero|Arrancas, porque tienes el verde|Pitas y cruzas rápido#Hay que dejar vía libre a los vehículos de emergencia que avisan con sirena reglamentaria, aunque tengas verde (trafikförordningen 2 kap. 5 §).',
    'You are at red and see an emergency vehicle approaching the junction from the left with sirens. Your light turns green. What do you do?|Wait and let it go first|Go, because you have a green light|Honk and cross quickly#You must give a clear passage to emergency vehicles sounding their prescribed alarm, even when your light is green (Traffic Ordinance ch. 2 § 5).');
  A('b7_25', 6, 'TF', null,
    'Du kör om en cyklist på en väg med hastighetsgränsen 70 km/h. Hur gör du?|Stort sidavstånd, annars väntar du|Kör om tätt intill, det går fort|Tutar så att cyklisten flyttar sig#Luftdraget från en bil i hög fart kan få cyklisten att vingla. Ju högre fart, desto större avstånd. Går det inte att köra om säkert väntar du. Den som kör om ska lämna betryggande avstånd i sidled (trafikförordningen 3 kap. 32 och 33 §§).',
    'Adelantas a un ciclista en una vía con límite de 70 km/h. ¿Qué haces?|Mucho espacio lateral, o esperas|Pasas pegado, que es más rápido|Pitas para que el ciclista se aparte#El rebufo de un coche rápido puede desestabilizar al ciclista. A más velocidad, más distancia. Si no puedes adelantar con seguridad, esperas. Quien adelanta debe dejar una distancia lateral segura (trafikförordningen 3 kap. 32 y 33 §§).',
    'You overtake a cyclist on a road with a 70 km/h limit. What do you do?|Leave a wide side gap, or wait|Pass close, it is quicker|Honk so the cyclist moves over#The air blast from a fast car can make a cyclist wobble. The higher the speed, the bigger the gap. If you cannot overtake safely, wait. The overtaking driver must leave a safe side gap (Traffic Ordinance ch. 3 §§ 32 and 33).');
})();
