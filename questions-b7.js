// Körkort Family – extra questions, batch 7: the signs in signs-b7.js plus mixed exam-style situations.
// Same format and rules as questions-b1.js. Ids b7_.. are stored progress keys: edit in place, never renumber.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- new signs ----------
  A('b7_01', 2, 'VMF', 'warnTwoWay',
    'Du kör på en enkelriktad väg och ser det här märket. Vad betyder det?|Dubbelriktad trafik börjar – räkna med mötande|Du måste vända, vägen tar slut|Två körfält åt ditt håll börjar#Märket varnar för att en körbana med enkelriktad trafik övergår i dubbelriktad trafik.',
    'Vas por una vía de sentido único y ves esta señal. ¿Qué significa?|Empieza doble sentido: vendrán de frente|Debes dar la vuelta, la vía acaba|Empiezan dos carriles en tu sentido#La señal avisa de que una calzada de sentido único pasa a tener tráfico en ambos sentidos.',
    'You are on a one-way road and see this sign. What does it mean?|Two-way traffic begins – expect oncoming cars|You must turn round, the road ends|Two lanes in your direction begin#The sign warns that a one-way carriageway becomes two-way.');
  A('b7_02', 2, 'VMF', 'warnNarrow',
    'Vad varnar märket för?|Vägen smalnar av|Vägen blir bredare|Ett körfält försvinner på motorväg#Avsmalnande väg: sänk farten och var beredd att släppa fram mötande.',
    '¿De qué avisa esta señal?|De que la vía se estrecha|De que la vía se ensancha|De que desaparece un carril en autopista#Estrechamiento: reduce y prepárate para dejar pasar a los de frente.',
    'What does the sign warn of?|The road narrows|The road widens|A motorway lane ends#Road narrows: slow down and be ready to let oncoming traffic through.');
  A('b7_03', 2, 'VMF', 'warnWind',
    'Du drar en husvagn och ser det här märket. Vad är klokt?|Sänka farten och hålla stadigt i ratten|Öka farten för att komma förbi snabbt|Köra nära mittlinjen#Stark sidvind kan flytta ekipaget i sidled. Höga och lätta fordon och släp påverkas mest.',
    'Llevas una caravana y ves esta señal. ¿Qué es lo sensato?|Reducir y sujetar bien el volante|Acelerar para pasar rápido|Ir pegado a la línea central#El viento lateral fuerte puede desplazar el conjunto. Los vehículos altos y ligeros y los remolques son los más afectados.',
    'You are towing a caravan and see this sign. What is wise?|Slow down and hold the wheel firmly|Speed up to get through quickly|Drive close to the centre line#Strong side wind can push the combination sideways. Tall, light vehicles and trailers are affected most.');
  A('b7_04', 2, 'VMF', 'warnSteep',
    'Vad betyder siffran på märket?|Hur många procent vägen lutar|Hur långt backen är i km|Högsta hastighet#Siffran anger lutningen i procent. 10 % betyder 10 meters höjdskillnad på 100 meter.',
    '¿Qué indica la cifra de la señal?|El porcentaje de pendiente|La longitud de la cuesta en km|La velocidad máxima#La cifra es la pendiente en porcentaje. Un 10 % son 10 metros de desnivel cada 100 metros.',
    'What does the number on the sign mean?|The gradient in percent|The hill\'s length in km|The speed limit#The number is the gradient in percent. 10 % means 10 metres of height change over 100 metres.');
  A('b7_05', 2, 'VMF', 'warnSki',
    'Vad varnar märket för?|Skidåkare som korsar eller rör sig på vägen|En skidbacke med lift nära vägen|Halka på grund av packad snö#Märket står där skidåkare ofta korsar. Skidåkare räknas som gående.',
    '¿De qué avisa esta señal?|De esquiadores que cruzan o están en la vía|Una pista de esquí con remonte junto a la vía|Firme deslizante por nieve compacta#La señal está donde los esquiadores suelen cruzar. Los esquiadores cuentan como peatones.',
    'What does the sign warn of?|Skiers crossing or on the road|A ski slope with a lift by the road|Slippery road from packed snow#The sign is placed where skiers often cross. Skiers count as pedestrians.');
  A('b7_06', 2, 'VMF', 'warnRocks',
    'Vad varnar märket för?|Stenras – stenar kan ligga på vägen|Grusväg med lösa stenar|Vägarbete med grävmaskiner#Sänk farten och var beredd på stenar på vägbanan, särskilt efter regn och tö.',
    '¿De qué avisa esta señal?|De desprendimientos: puede haber piedras en la vía|Camino de grava con piedras sueltas|Obras con excavadoras#Reduce y cuenta con piedras en la calzada, sobre todo tras lluvias y deshielos.',
    'What does the sign warn of?|Falling rocks – stones may be on the road|Gravel road with loose stones|Roadworks with diggers#Slow down and expect stones on the road, especially after rain and thaw.');
  A('b7_07', 2, 'VMF', 'warnUneven',
    'Vad varnar märket för?|Ojämnheter eller skador i vägbanan|Farthinder i ett bostadsområde|Backkrön#Ojämn väg kan få bilen att studsa och tappa grepp. Sänk farten.',
    '¿De qué avisa esta señal?|De baches o daños en el firme|De reductores en una zona residencial|De un cambio de rasante#Un firme irregular puede hacer que el coche rebote y pierda agarre. Reduce.',
    'What does the sign warn of?|Bumps or damage in the road surface|Speed humps in a housing area|A hill crest#An uneven road can make the car bounce and lose grip. Slow down.');
  A('b7_08', 2, 'VMF', 'warnCurves',
    'Vad varnar märket för?|Flera farliga kurvor, den första åt höger|En enda skarp kurva åt vänster|Slirig väg i båda riktningar#Märket visar flera farliga kurvor och åt vilket håll den första går.',
    '¿De qué avisa esta señal?|De varias curvas peligrosas, la primera a la derecha|Una sola curva cerrada a la izquierda|Calzada deslizante en ambos sentidos#La señal indica varias curvas peligrosas y hacia dónde gira la primera.',
    'What does the sign warn of?|Several dangerous bends, the first to the right|A single sharp bend to the left|Slippery road in both directions#The sign shows several dangerous bends and which way the first goes.');
  A('b7_09', 3, 'VMF', 'mandDir',
    'Du står vid en korsning med det här märket. Vad gäller?|Du får bara köra rakt fram|Du får inte köra rakt fram|Rekommenderad väg för cyklister#Påbjuden körriktning: fordon får bara köras i pilens riktning.',
    'Estás en un cruce con esta señal. ¿Qué se aplica?|Solo puedes seguir recto|No puedes seguir recto|Itinerario recomendado para ciclistas#Dirección obligatoria: los vehículos solo pueden ir hacia donde apunta la flecha.',
    'You are at a junction with this sign. What applies?|You may only go straight on|You may not go straight on|Recommended route for cyclists#Mandatory direction: vehicles may only go in the direction of the arrow.');
  A('b7_10', 3, 'VMF', 'mandPass',
    'Märket står på en refug mitt i vägen. Hur kör du?|På höger sida, som pilen visar|På vänster sida om refugen|På vilken sida som helst#Påbjuden körbana: du får bara passera märket där pilen visar.',
    'La señal está en una isleta en medio de la vía. ¿Cómo pasas?|Por la derecha, como indica la flecha|Por el lado izquierdo de la isleta|Por cualquiera de los dos lados#Paso obligatorio: solo puedes pasar la señal por donde indica la flecha.',
    'The sign stands on an island in the middle of the road. How do you drive?|On the right, as the arrow shows|On the left side of the island|On either side#Pass this side: you may only pass the sign where the arrow points.');

  // ---------- mixed exam-style situations ----------
  A('b7_11', 4, 'TF', null,
    'Du kör ut från en gårdsplan och en gående går på trottoaren som du korsar. Vem har företräde?|Den gående|Du, eftersom du ska ut på vägen|Den som kommer först#Den som kör ut från en fastighet ska väja för trafik på vägen, och korsar du en gångbana ska du släppa fram gående.',
    'Sales de un patio y un peatón va por la acera que cruzas. ¿Quién tiene preferencia?|El peatón|Tú, porque sales a la vía|El que llegue primero#Quien sale de una propiedad debe ceder al tráfico de la vía, y al cruzar una acera debe dejar pasar a los peatones.',
    'You are driving out of a yard and a pedestrian is walking along the pavement you cross. Who has priority?|The pedestrian|You, since you are going onto the road|Whoever is first#A driver leaving a property must give way to road traffic, and when crossing a footway must let pedestrians pass.');
  A('b7_12', 4, 'TF', null,
    'En spårvagn kommer från vänster i en korsning utan skyltar. Vad gäller?|Du lämnar spårvagnen fri väg|Högerregeln – spårvagnen väjer för dig|Den som kommer först kör#Du ska lämna fri väg för spårvagn, om inte spårvagnen har väjningsplikt enligt skylt (trafikförordningen 2 kap. 5 §).',
    'Un tranvía llega por la izquierda en un cruce sin señales. ¿Qué se aplica?|Le dejas vía libre al tranvía|Prioridad a la derecha: el tranvía te cede|Pasa el primero que llegue#Debes dejar vía libre al tranvía, salvo que una señal le obligue a ceder (trafikförordningen cap. 2, § 5).',
    'A tram comes from the left at an unsigned junction. What applies?|You give way to the tram|Right-hand rule – the tram gives way to you|Whoever arrives first goes#You must give way to a tram unless a sign makes the tram give way (Traffic Ordinance ch. 2 s. 5).');
  A('b7_13', 6, 'FYS', null,
    'Du vill köra om men bilen framför dig håller jämn fart nära hastighetsgränsen. Vad är klokt?|Låta bli – det kräver för hög fart|Köra om över gränsen en kort stund|Ligga tätt bakom tills den släpper förbi#Att köra om någon som kör nästan lika fort tar lång tid och kräver att du bryter mot hastighetsgränsen.',
    'Quieres adelantar, pero el coche de delante va a una velocidad estable cerca del límite. ¿Qué es sensato?|No hacerlo: exigiría ir demasiado rápido|Adelantar pasándote del límite un momento|Pegarte detrás hasta que te deje pasar#Adelantar a alguien que va casi igual de rápido lleva mucho tiempo y obliga a superar el límite.',
    'You want to overtake but the car ahead holds a steady speed close to the limit. What is wise?|Don\'t – it would need too much speed|Overtake above the limit briefly|Tailgate until it lets you by#Overtaking someone nearly as fast takes a long time and means breaking the speed limit.');
  A('b7_14', 5, 'FYS', null,
    'Hur lång är ungefär reaktionssträckan i 50 km/h om du reagerar på 1 sekund?|Cirka 14 meter|Cirka 5 meter|Cirka 50 meter#50 km/h är knappt 14 meter per sekund. Först efter den sträckan börjar bilen bromsa.',
    '¿Cuánto mide aproximadamente la distancia de reacción a 50 km/h si reaccionas en 1 segundo?|Unos 14 metros|Unos 5 metros|Unos 50 metros#50 km/h son casi 14 metros por segundo. Solo después de esa distancia empieza a frenar el coche.',
    'Roughly how long is the reaction distance at 50 km/h with a 1-second reaction?|About 14 metres|About 5 metres|About 50 metres#50 km/h is almost 14 metres per second. Only after that distance does the car start braking.');
  A('b7_15', 5, 'FYS', null,
    'Du kör i 30 km/h i stället för 50 km/h förbi en skola. Hur påverkas bromssträckan?|Den blir ungefär en tredjedel så lång|Hälften så lång|Ingen skillnad alls#Bromssträckan ökar med farten i kvadrat: (30/50)² ≈ 0,36. Det kan avgöra om du hinner stanna.',
    'Pasas junto a un colegio a 30 km/h en lugar de a 50. ¿Cómo cambia la distancia de frenado?|Pasa a ser aproximadamente un tercio|La mitad de larga|Ninguna diferencia#La frenada crece con el cuadrado de la velocidad: (30/50)² ≈ 0,36. Puede decidir si llegas a parar.',
    'You drive past a school at 30 km/h instead of 50. How does the braking distance change?|It becomes roughly a third as long|Half as long|No difference at all#Braking distance grows with the square of speed: (30/50)² ≈ 0.36. It can decide whether you stop in time.');
  A('b7_16', 7, 'TF', null,
    'Hur ska bilen stå när du parkerar längs en gata?|Parallellt och nära vägkanten|Snett ut mot gatan|En meter ut från kanten#Fordon ska stanna och parkera parallellt med vägen och så nära kanten som möjligt (trafikförordningen 3 kap. 52 §).',
    '¿Cómo debe quedar el coche al aparcar en una calle?|En paralelo y cerca del borde|En diagonal hacia la calzada|A un metro del borde#Hay que parar y aparcar en paralelo a la vía y lo más cerca posible del borde (trafikförordningen cap. 3, § 52).',
    'How should the car stand when you park along a street?|Parallel and close to the edge|At an angle into the road|A metre out from the edge#Vehicles must stop and park parallel to the road and as close to the edge as possible (Traffic Ordinance ch. 3 s. 52).');
  A('b7_17', 7, 'TF', null,
    'Får du parkera på en mötesplats på en smal väg?|Nej|Ja, om ingen möter|Ja, i högst en timme#Parkering är förbjuden på en mötesplats som är utmärkt med vägmärke (trafikförordningen 3 kap. 55 §).',
    '¿Puedes aparcar en un apartadero de una vía estrecha?|No|Sí, si no viene nadie|Sí, como máximo una hora#Está prohibido aparcar en un apartadero señalizado (trafikförordningen cap. 3, § 55).',
    'May you park at a passing place on a narrow road?|No|Yes, if nobody is coming|Yes, for up to an hour#Parking is forbidden at a signed passing place (Traffic Ordinance ch. 3 s. 55).');
  A('b7_18', 8, 'FYS', null,
    'Imman på insidan av rutorna gör det svårt att se. Vad gör du?|Fläkt och AC på rutan, kör först när du ser|Torkar ett litet hål och kör direkt|Kör med sidorutan nere en bit#AC torkar luften och tar bort imma snabbt. Du måste ha fri sikt innan du kör.',
    'El vaho por dentro de los cristales no te deja ver. ¿Qué haces?|Ventilador y aire al cristal; sales cuando veas|Limpias un hueco y arrancas|Conduces con la ventanilla bajada#El aire acondicionado seca el aire y quita el vaho rápido. Debes ver bien antes de circular.',
    'Mist on the inside of the windows makes it hard to see. What do you do?|Fan and AC on the glass, go once you can see|Wipe a small hole and drive off|Drive with the side window down a bit#AC dries the air and clears mist quickly. You must have a clear view before you drive.');
  A('b7_19', 8, 'FYS', null,
    'Varför ska strålkastarna vara rätt inställda?|Lysa upp vägen utan att blända mötande|För att spara ström från batteriet|För att bilen ska klara besiktningen bara#Fel inställda strålkastare lyser för kort eller bländar. Halvljus är ett vanligt fel vid besiktning. Ställ in nivåregleringen efter lasten.',
    '¿Por qué deben estar bien reglados los faros?|Iluminar la vía sin deslumbrar|Para ahorrar batería|Solo para pasar la ITV#Unos faros mal reglados alumbran poco o deslumbran. Las cortas son un fallo frecuente en la inspección. Ajusta la altura según la carga.',
    'Why should the headlights be correctly aimed?|Light the road without dazzling others|To save battery power|Only so the car passes inspection#Badly aimed headlights light too little or dazzle. Dipped beam is a common inspection fault. Adjust the levelling for the load.');
  A('b7_20', 9, 'FYS', null,
    'Varför är det farligt att skicka sms även när du står still i kö?|Kön rör sig och du missar gående och signaler|Det är aldrig farligt när du står still|Mobilens batteri tar slut snabbare#Din uppmärksamhet behövs även i kö. Det är också förbjudet att hålla mobilen i handen under körning.',
    '¿Por qué es peligroso escribir mensajes aunque estés parado en una cola?|La cola avanza y no ves peatones ni señales|Parado nunca es peligroso|Se gasta antes la batería del móvil#Tu atención hace falta también en la cola. Además está prohibido conducir con el móvil en la mano.',
    'Why is texting dangerous even when you are standing still in a queue?|The queue moves and you miss people and signals|It is never dangerous when stationary|The phone battery drains faster#Your attention is needed in queues too. Holding a phone while driving is also forbidden.');
  A('b7_21', 9, 'FYS', null,
    'En passagerare vill visa dig något på sin mobil medan du kör. Vad gör du?|Säger att du tittar senare|Tittar snabbt en sekund|Tar mobilen och scrollar själv#Varje blick bort från vägen är en risk. Det är du som förare som bestämmer.',
    'Un pasajero quiere enseñarte algo en su móvil mientras conduces. ¿Qué haces?|Le dices que lo miras luego|Echas un vistazo rápido|Coges el móvil y lo miras tú#Cada mirada fuera de la vía es un riesgo. Tú, como conductor, decides.',
    'A passenger wants to show you something on their phone while you drive. What do you do?|Say you will look later|Take a quick one-second look|Take the phone and scroll yourself#Every glance away from the road is a risk. You, the driver, decide.');
  A('b7_22', 10, 'FYS', null,
    'Hur mycket kan ett lufttryck som är för lågt öka risken?|Längre bromssträcka och däcket kan gå sönder|Det påverkar inte säkerheten alls|Bättre grepp i kurvor#För lågt tryck ger sämre styrning, längre bromssträcka, högre förbrukning och risk för däckhaveri.',
    '¿Cuánto riesgo añade una presión de neumáticos demasiado baja?|Frenada más larga y el neumático puede reventar|No afecta a la seguridad|Más agarre en las curvas#La presión baja empeora la dirección, alarga la frenada, sube el consumo y puede causar un reventón.',
    'How much risk does too-low tyre pressure add?|Longer braking and the tyre can fail|It does not affect safety at all|Better grip in bends#Low pressure means worse steering, longer braking, higher consumption and risk of tyre failure.');
  A('b7_23', 10, 'FYS', null,
    'Vad ska alltid finnas lätt åtkomligt i bilen?|Varningstriangel och reflexväst|En extra mobil|En brandsläckare för motorrummet#Triangeln och västen behövs om du stannar på vägen. Förbandslåda och viltolycksremsa är också bra att ha.',
    '¿Qué debe estar siempre a mano en el coche?|El triángulo de emergencia y el chaleco reflectante|Un segundo móvil|Un extintor para el motor#El triángulo y el chaleco hacen falta si te quedas parado en la vía. Un botiquín y una cinta para atropellos de fauna también son útiles.',
    'What should always be easy to reach in the car?|A warning triangle and a high-visibility vest|A spare phone|A fire extinguisher for the engine bay#The triangle and vest are needed if you stop on the road. A first-aid kit and wildlife marking strip are also good to have.');
  A('b7_24', 4, 'FYS', null,
    'Det är rött och du ser ett utryckningsfordon närma sig korsningen från vänster med sirener. Du får grönt. Vad gör du?|Väntar och låter det passera först|Kör eftersom du har grönt ljus|Tutar och kör över snabbt#Utryckningsfordon med larm ska få fri väg även om du har grönt.',
    'Estás en rojo y ves llegar por la izquierda un vehículo de emergencia con sirenas. Se te pone verde. ¿Qué haces?|Esperas y le dejas pasar primero|Arrancas porque tienes verde|Pitas y cruzas rápido#Los vehículos de emergencia con la alarma activada deben tener vía libre aunque tengas verde.',
    'You are at red and see an emergency vehicle approaching the junction from the left with sirens. Your light turns green. What do you do?|Wait and let it go first|Go, because you have a green light|Honk and cross quickly#Emergency vehicles using their alarm must have a free road even when you have green.');
  A('b7_25', 6, 'FYS', null,
    'Du kör om en cyklist på en 70-väg. Ungefär hur stort avstånd i sidled är bra?|Minst 1,5 meter, mer i högre fart|20 centimeter|Det räcker att du inte nuddar#Luftdraget från en bil i hög fart kan få cyklisten att vingla. Ju högre fart, desto större avstånd.',
    'Adelantas a un ciclista en una vía de 70. ¿Qué distancia lateral es adecuada?|Al menos 1,5 metros, más cuanto más rápido|20 centímetros|Basta con no rozarlo#El rebufo de un coche rápido puede desestabilizar al ciclista. A más velocidad, más distancia.',
    'You overtake a cyclist on a 70 road. Roughly how much side gap is good?|At least 1.5 metres, more at higher speed|20 centimetres|It is enough not to touch#The air blast from a fast car can make a cyclist wobble. The higher the speed, the bigger the gap.');
})();
