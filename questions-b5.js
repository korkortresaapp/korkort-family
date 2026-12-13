// Körkort Family – extra questions, batch 5: plates and direction signs, special signals, verges and lanes,
// manoeuvres, and applied situations. Same format and rules as questions-b1.js.
// Ids b5_.. are stored progress keys: edit in place, never renumber.
// Facts checked Dec 2026 against vägmärkesförordningen (VMF) and trafikförordningen (TF).
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- plates and direction signs (lv 2, 3, 7) ----------
  A('b5_01', 2, 'VMF', 'yield',
    'Under väjningspliktsmärket står "Stopp 200 m". Vad betyder det?|Längre fram, om 200 meter, har du stopplikt|Du ska stanna om 200 sekunder|Väjningsplikten slutar efter 200 meter#Tilläggstavlan "avstånd till stopplikt" sitter under väjningspliktsmärket och förvarnar om ett stoppmärke längre fram.',
    'Bajo la señal de ceda el paso pone «Stopp 200 m». ¿Qué significa?|A 200 metros tendrás un stop|Que pares dentro de 200 segundos|Que el ceda el paso termina a los 200 metros#El panel «distancia al stop» va bajo el ceda el paso y avisa de que más adelante hay una señal de stop.',
    'Under the give-way sign it says "Stopp 200 m". What does it mean?|In 200 metres you will have to stop|Stop within 200 seconds|Give way ends after 200 metres#The "distance to stop" plate sits under the give-way sign and warns of a stop sign ahead.');
  A('b5_02', 3, 'VMF', null,
    'Under ett förbudsmärke sitter en tilläggstavla med "3,5 t". Vad betyder det?|Förbudet gäller fordon med högre totalvikt än 3,5 ton|Förbudet gäller bara fordon under 3,5 ton|Högsta hastighet 35 km/h#Tilläggstavlan totalvikt betyder att märket bara gäller fordon som är tyngre än angiven vikt.',
    'Bajo una señal de prohibición hay un panel con «3,5 t». ¿Qué significa?|La prohibición vale para vehículos de más de 3,5 toneladas de masa máxima|Solo para vehículos de menos de 3,5 toneladas|Velocidad máxima 35 km/h#El panel de masa máxima indica que la señal solo afecta a vehículos más pesados que el valor indicado.',
    'Under a prohibition sign is a plate showing "3.5 t". What does it mean?|The ban applies to vehicles with a gross weight over 3.5 tonnes|It only applies to vehicles under 3.5 tonnes|Speed limit 35 km/h#The gross weight plate means the sign only applies to vehicles heavier than the stated weight.');
  A('b5_03', 3, 'VMF', null,
    'Under ett märke sitter en tavla med en symbol för lastbil. Vad betyder det?|Märket gäller bara lastbilar|Märket gäller alla utom lastbilar|Lastbilar har företräde här#En symboltavla begränsar märket till den fordonstyp eller trafikantgrupp som symbolen visar.',
    'Bajo una señal hay un panel con el símbolo de un camión. ¿Qué significa?|La señal solo vale para camiones|Vale para todos menos los camiones|Los camiones tienen preferencia#Un panel con símbolo limita la señal al tipo de vehículo o usuario que muestra.',
    'Under a sign is a plate with a lorry symbol. What does it mean?|The sign only applies to lorries|It applies to all except lorries|Lorries have priority here#A symbol plate limits the sign to the vehicle type or road user group shown.');
  A('b5_04', 7, 'VMF', 'parking',
    'Under P-märket står "2 tim". Vad gäller?|Du får parkera högst 2 timmar|Du måste parkera minst 2 timmar|Parkering kostar 2 kr i timmen#Tilläggstavlan visar längsta tillåtna parkeringstid.',
    'Bajo la señal de P pone «2 tim». ¿Qué se aplica?|Puedes aparcar como máximo 2 horas|Debes aparcar al menos 2 horas|Aparcar cuesta 2 coronas por hora#El panel indica el tiempo máximo de estacionamiento.',
    'Under the P sign it says "2 tim". What applies?|You may park for at most 2 hours|You must park for at least 2 hours|Parking costs 2 kronor an hour#The plate shows the maximum permitted parking time.');
  A('b5_05', 7, 'VMF', 'parking',
    'Under P-märket står "Avgift". Vad gäller?|Du ska betala|Parkering är gratis|Bara boende får parkera#Tilläggstavlan avgift betyder att parkeringen kostar enligt anvisningarna på platsen.',
    'Bajo la señal de P pone «Avgift». ¿Qué se aplica?|Debes pagar|Aparcar es gratis|Solo pueden aparcar residentes#El panel «Avgift» indica que el aparcamiento es de pago según las indicaciones del lugar.',
    'Under the P sign it says "Avgift". What applies?|You must pay|Parking is free|Only residents may park#The fee plate means parking is charged according to the instructions on site.');
  A('b5_06', 7, 'VMF', 'parking',
    'Under P-märket står en tavla med en rullstolssymbol. Vem får parkera?|Den som har parkeringstillstånd för rörelsehindrade|Den som bara ska stanna en kort stund|Föräldrar med barn under tre år#Platsen är reserverad för fordon med särskilt parkeringstillstånd för rörelsehindrade.',
    'Bajo la señal de P hay un panel con una silla de ruedas. ¿Quién puede aparcar?|Quien tenga permiso de aparcamiento para personas con movilidad reducida|Quien solo va a parar un momento|Padres con niños menores de tres años#La plaza está reservada a vehículos con permiso especial de aparcamiento para personas con movilidad reducida.',
    'Under the P sign is a plate with a wheelchair symbol. Who may park?|Holders of a disabled parking permit|Anyone who is only stopping briefly|Parents with children under three#The space is reserved for vehicles with a special disabled parking permit.');
  A('b5_07', 7, 'VMF', 'parking',
    'Under P-märket står "Boende". Vad betyder det?|Boende med tillstånd får parkera|Bara besökare till de boende får parkera|Parkering är förbjuden för de som bor där#Tavlan visar att boende med tillstånd har särskilda villkor. Andra följer de vanliga reglerna på skylten.',
    'Bajo la señal de P pone «Boende». ¿Qué significa?|Pueden aparcar residentes con permiso|Solo pueden aparcar las visitas de los residentes|Prohibido aparcar a quienes viven allí#El panel indica que los residentes con permiso tienen condiciones especiales. Los demás siguen las normas generales de la señal.',
    'Under the P sign it says "Boende". What does it mean?|Residents with a permit may park|Only visitors of residents may park|Parking is forbidden for people living there#The plate shows residents with a permit have special terms. Others follow the sign\'s normal rules.');
  A('b5_08', 3, 'VMF', null,
    'Under ett varningsmärke sitter en tavla med en pil åt höger. Vad betyder det?|Det som märket varnar för finns i pilens riktning|Du måste svänga höger efter märket|Märkets varning upphör åt det hållet#Tilläggstavlan riktning visar åt vilket håll det märket avser finns.',
    'Bajo una señal de peligro hay un panel con una flecha a la derecha. ¿Qué significa?|Lo que anuncia la señal está en la dirección de la flecha|Debes girar a la derecha tras la señal|El aviso de la señal termina en esa dirección#El panel de dirección indica hacia dónde está lo que señala la señal.',
    'Under a warning sign is a plate with an arrow to the right. What does it mean?|What the sign warns of is in the arrow\'s direction|You must turn right after the sign|The warning ends in that direction#The direction plate shows which way the thing the sign refers to is.');
  A('b5_09', 2, 'VMF', null,
    'Under ett varningsmärke står "800 m". Vad betyder det?|Faran finns 800 meter längre fram|Faran gäller i 800 meter|Högsta hastighet 80 km/h#Tilläggstavlan avstånd visar avståndet till det som märket varnar för. En sträcklängd visas annorlunda, med pilar.',
    'Bajo una señal de peligro pone «800 m». ¿Qué significa?|El peligro está 800 metros más adelante|El peligro dura 800 metros|Velocidad máxima 80 km/h#El panel de distancia indica a cuánto está lo que anuncia la señal. La longitud de un tramo se indica de otra forma, con flechas.',
    'Under a warning sign it says "800 m". What does it mean?|The hazard is 800 metres ahead|The hazard lasts 800 metres|Speed limit 80 km/h#The distance plate shows how far it is to what the sign warns of. A stretch length is shown differently, with arrows.');
  A('b5_10', 2, 'VMF', null,
    'Under ett varningsmärke sitter en tavla med en symbol för nedsatt syn. Vad betyder det?|Många personer med nedsatt syn rör sig i området|Dimma förekommer ofta på sträckan|Gatubelysningen är dålig i området#Tilläggstavlan nedsatt syn (eller nedsatt hörsel) visar att sådana personer är vanliga här. Var extra uppmärksam.',
    'Bajo una señal de peligro hay un panel con el símbolo de visión reducida. ¿Qué significa?|En la zona hay muchas personas con visión reducida|Suele haber niebla en ese tramo|El alumbrado de la zona es malo#El panel de visión reducida (o de audición reducida) indica que esas personas son habituales aquí. Presta especial atención.',
    'Under a warning sign is a plate with an impaired-sight symbol. What does it mean?|Many people with impaired sight move about in the area|Fog is common on this stretch|Street lighting in the area is poor#The impaired-sight (or impaired-hearing) plate shows such people are common here. Take extra care.');
  A('b5_11', 3, 'VMF', null,
    'Vägvisarna har vit botten med svart text. Vart leder de oftast?|Till lokala mål eller anläggningar, t.ex. i en tätort|Till motorvägar och större riksvägar|Till enskilda vägar utan statligt bidrag#Vit botten med svart text används för vägvisning till inrättningar, anläggningar och lokala mål.',
    'Los carteles de dirección tienen fondo blanco y texto negro. ¿Adónde llevan normalmente?|A destinos locales o instalaciones, p. ej. dentro de un pueblo|A autopistas y carreteras nacionales|A caminos privados sin ayuda estatal#Fondo blanco con texto negro se usa para instalaciones, servicios y destinos locales.',
    'The direction signs are white with black text. Where do they usually lead?|To local destinations or facilities, e.g. in a town|To motorways and major national roads|To private roads without state funding#White with black text is used for directions to facilities, installations and local destinations.');
  A('b5_12', 3, 'VMF', null,
    'Du ser en vägvisare med brun botten och vit text. Vart leder den?|Till ett turistmål|Till sjukhus|Till en omledning#Brun botten med vit text används för turistmål, t.ex. sevärdheter och naturområden.',
    'Ves un cartel de dirección marrón con texto blanco. ¿Adónde lleva?|A un destino turístico|A un hospital|A un desvío#El marrón con texto blanco se usa para destinos turísticos, como monumentos o espacios naturales.',
    'You see a direction sign with a brown background and white text. Where does it lead?|To a tourist destination|To a hospital|To a diversion#Brown with white text is used for tourist destinations such as sights and nature areas.');
  A('b5_13', 5, 'TF', null,
    'Du passerar ett märke som visar att tättbebyggt område börjar. Vilken hastighet gäller om inget annat skyltas?|50 km/h|70 km/h|30 km/h#Inom tättbebyggt område är bashastigheten 50 km/h, om inte kommunen bestämt 30 eller 40 och skyltat det (trafikförordningen 3 kap. 17 §).',
    'Pasas una señal de inicio de zona urbana. ¿Qué velocidad rige si no se indica otra?|50 km/h|70 km/h|30 km/h#En zona urbana la velocidad base es 50 km/h, salvo que el municipio haya fijado 30 o 40 y lo señalice (trafikförordningen cap. 3, § 17).',
    'You pass a sign showing a built-up area begins. What speed applies unless signed otherwise?|50 km/h|70 km/h|30 km/h#In a built-up area the base speed is 50 km/h unless the municipality has set 30 or 40 and signed it (Traffic Ordinance ch. 3 s. 17).');

  // ---------- special signals (lv 4, 8) ----------
  A('b5_14', 4, 'VMF', null,
    'Vid en öppningsbar bro blinkar ett rött ljus. Vad gör du?|Stannar|Kör försiktigt över|Tutar och kör#Blinkande rött ljus, t.ex. vid öppningsbar bro, tunnel eller utryckningsplats, betyder stopp.',
    'En un puente levadizo parpadea una luz roja. ¿Qué haces?|Paras|Cruzas con cuidado|Pitas y sigues#Una luz roja intermitente, p. ej. en un puente móvil, túnel o salida de vehículos de emergencia, significa stop.',
    'A red light is flashing at a lifting bridge. What do you do?|Stop|Cross carefully|Honk and go#A flashing red light, e.g. at a lifting bridge, tunnel or emergency exit, means stop.');
  A('b5_15', 8, 'VMF', null,
    'Vid ett vägarbete blinkar gula lampor vid ett hinder. Vad betyder det?|Delvis avstängt – kör försiktigt förbi|Vägen är helt avstängd, vänd om|Du har företräde förbi arbetet#Gult blinkande ljus används där vägen är delvis avstängd, eller för att ett märke eller en anordning ska upptäckas lättare.',
    'En unas obras parpadean luces amarillas junto a un obstáculo. ¿Qué significa?|Paso restringido: pasa con cuidado|La vía está cerrada, da la vuelta|Tienes preferencia al pasar la obra#La luz amarilla intermitente se usa donde la vía está cortada en parte o para que una señal u obstáculo se vea mejor.',
    'Yellow lamps are flashing by an obstacle at roadworks. What does it mean?|Partly closed – pass carefully|The road is fully closed, turn back|You have priority past the works#Flashing yellow is used where the road is partly closed, or to make a sign or device easier to spot.');
  A('b5_16', 4, 'VMF', null,
    'Vid en korsning finns en signal med vita streck och bokstaven S. Vem gäller den för?|Bussar i linjetrafik och spårvagnar|Alla motorfordon i det körfältet|Cyklister som ska rakt fram#Signaler med vita symboler är kollektivtrafiksignaler. Följ din egen fordonssignal.',
    'En un cruce hay un semáforo con rayas blancas y la letra S. ¿Para quién es?|Para autobuses de línea y tranvías|Todos los vehículos de ese carril|Los ciclistas que siguen recto#Los semáforos con símbolos blancos son para el transporte público. Tú sigue tu semáforo de vehículos.',
    'At a junction there is a signal with white bars and the letter S. Who is it for?|Scheduled buses and trams|All motor vehicles in that lane|Cyclists going straight on#Signals with white symbols are public transport signals. Follow your own vehicle signal.');
  A('b5_17', 4, 'VMF', null,
    'En cykelsignal visar grönt men bilsignalen bredvid visar rött. Vad gäller för dig som kör bil?|Du följer bilsignalen och har rött|Du får köra eftersom det är grönt för cyklar|Du får svänga höger#Cykelsignalen gäller bara cyklister och mopedister klass II och går för dem före fordonssignalen.',
    'El semáforo de bicis está en verde y el de coches a su lado en rojo. ¿Qué se aplica para ti en coche?|Sigues el de coches: tienes rojo|Puedes pasar porque está en verde para bicis|Puedes girar a la derecha#El semáforo de bicis solo vale para ciclistas y ciclomotores clase II, y para ellos prevalece sobre el de vehículos.',
    'A cycle signal shows green but the car signal beside it shows red. What applies to you in a car?|You follow the car signal and have red|You may go since it is green for bikes|You may turn right#The cycle signal applies only to cyclists and class II mopeds and overrides the vehicle signal for them.');
  A('b5_18', 4, 'VMF', null,
    'Gångsignalen slår om till rött medan en person är mitt på gatan. Vad ska personen göra?|Fortsätta över gatan|Gå tillbaka|Stanna mitt på gatan#Den som redan har gått ut ska fortsätta, om det inte finns en refug att stanna på. Du som förare ska låta personen gå klart.',
    'El semáforo de peatones se pone en rojo con una persona en mitad de la calle. ¿Qué debe hacer?|Terminar de cruzar|Volver atrás|Quedarse en medio#Quien ya ha empezado a cruzar debe seguir, salvo que haya una isleta. Tú, como conductor, déjale terminar.',
    'The pedestrian signal turns red while a person is halfway across. What should they do?|Continue across|Turn back|Stop in the middle#Someone already crossing should continue unless there is a refuge. As a driver, let them finish.');
  A('b5_19', 4, 'VMF', null,
    'Du hör ett tickande ljud vid ett övergångsställe med signaler. Vad är det?|En ljudfyr för personer med nedsatt syn|Ett larm för utryckningsfordon|En varning för ett tåg i närheten#Ljudfyren visar var det är lämpligt för gående att korsa och hjälper personer med nedsatt syn.',
    'Oyes un tic-tac en un paso de peatones con semáforo. ¿Qué es?|Una baliza sonora para personas con baja visión|Una alarma de vehículos de emergencia|Un aviso de un tren cercano#La baliza sonora indica dónde cruzar y ayuda a las personas con visión reducida.',
    'You hear a ticking sound at a signal-controlled crossing. What is it?|An audible beacon for people with impaired sight|An emergency vehicle alarm|A warning of a nearby train#The beacon shows where pedestrians can cross and helps people with impaired sight.');
  A('b5_20', 4, 'VMF', null,
    'I vilken ordning växlar en vanlig trafiksignal?|Rött, rött+gult, grönt, gult, rött|Rött, grönt, gult, rött+gult|Grönt, rött, gult#Vanlig ordning: rött, rött och gult, grönt, gult, rött.',
    '¿En qué orden cambia un semáforo normal?|Rojo, rojo+ámbar, verde, ámbar, rojo|Rojo, verde, ámbar, rojo+ámbar|Verde, rojo, ámbar#El orden habitual es: rojo, rojo y ámbar, verde, ámbar, rojo.',
    'In what order does a normal traffic light change?|Red, red+yellow, green, yellow, red|Red, green, yellow, red+yellow|Green, red, yellow#The normal sequence is red, red and yellow, green, yellow, red.');

  // ---------- verge, lanes and manoeuvres (lv 6) ----------
  A('b5_21', 6, 'TF', null,
    'Vilka måste använda vägrenen om den är bred nog och cykelbana saknas?|Cyklister, mopedister och fordon max 40 km/h|Alla bilar när det är kö|Bussar och taxi i linjetrafik#Cyklister, moped klass I och II och långsamma fordon (högst 40 km/h) ska använda en tillräckligt bred och lämplig vägren (trafikförordningen 3 kap. 12 §).',
    '¿Quiénes deben usar el arcén si es suficientemente ancho y no hay carril bici?|Ciclistas, ciclomotores y vehículos de máx. 40 km/h|Todos los coches si hay atasco|Autobuses y taxis de línea#Ciclistas, ciclomotores de clase I y II y vehículos lentos (máx. 40 km/h) deben usar un arcén suficientemente ancho y adecuado (trafikförordningen cap. 3, § 12).',
    'Who must use the verge if it is wide enough and there is no cycle path?|Cyclists, mopeds and vehicles limited to 40 km/h|All cars when there is a queue|Scheduled buses and taxis#Cyclists, class I and II mopeds and slow vehicles (max 40 km/h) must use a wide enough, suitable verge (Traffic Ordinance ch. 3 s. 12).');
  A('b5_22', 6, 'TF', null,
    'Får en moped klass I köra på motorvägen?|Nej|Ja, i höger körfält|Ja, om den kör 45 km/h#Moped klass I är förbjuden på motorväg, och fordon som inte får eller kan köra minst 40 km/h får inte köra där (trafikförordningen 9 kap. 1 §).',
    '¿Puede un ciclomotor clase I circular por autopista?|No|Sí, por el carril derecho|Sí, si va a 45 km/h#Los ciclomotores clase I están prohibidos en autopista, igual que los vehículos que no pueden o no deben ir al menos a 40 km/h (trafikförordningen cap. 9, § 1).',
    'May a class I moped use the motorway?|No|Yes, in the right lane|Yes, if it does 45 km/h#Class I mopeds are banned from motorways, as are vehicles that may not or cannot do at least 40 km/h (Traffic Ordinance ch. 9 s. 1).');
  A('b5_23', 6, 'TF', null,
    'När får du vända eller backa?|När det sker utan fara eller onödigt hinder|Alltid, så länge du kör i låg fart|Bara på parkeringsplatser och tomter#Vändning och backning får bara göras om det kan ske utan fara eller onödigt hinder. På motorväg och motortrafikled är det helt förbjudet (trafikförordningen 3 kap.).',
    '¿Cuándo puedes cambiar de sentido o dar marcha atrás?|Cuando no cause peligro ni estorbo innecesario|Siempre, si vas a poca velocidad|Solo en aparcamientos y parcelas#Solo se puede dar la vuelta o ir marcha atrás si no causa peligro ni molestias. En autopista y motortrafikled está totalmente prohibido (trafikförordningen cap. 3).',
    'When may you turn round or reverse?|When it causes no danger or needless obstruction|Always, as long as you go slowly|Only in car parks and on private land#Turning and reversing are only allowed without danger or unnecessary obstruction. On motorways and expressways they are forbidden (Traffic Ordinance ch. 3).');
  A('b5_24', 6, 'TF', null,
    'Vägen har ingen accelerationsfält och du kör ut på en huvudled från en mindre väg. Vad gäller?|Du har väjningsplikt|Trafiken på huvudleden ska släppa in dig|Högerregeln gäller#Den som kör ut på huvudled, motorväg eller motortrafikled utan accelerationsfält har väjningsplikt (trafikförordningen 3 kap. 21 §).',
    'No hay carril de aceleración y sales a una vía prioritaria desde una vía menor. ¿Qué se aplica?|Debes ceder el paso|El tráfico de la vía prioritaria debe dejarte entrar|Prioridad a la derecha#Quien entra en una vía prioritaria, autopista o motortrafikled sin carril de aceleración debe ceder el paso (trafikförordningen cap. 3, § 21).',
    'There is no acceleration lane and you join a priority road from a minor road. What applies?|You must give way|Traffic on the priority road must let you in|The right-hand rule#A driver joining a priority road, motorway or expressway without an acceleration lane must give way (Traffic Ordinance ch. 3 s. 21).');
  A('b5_25', 6, 'FYS', null,
    'Du ska byta körfält. I vilken ordning gör du?|Spegel, blinka, kontrollera döda vinkeln, byt mjukt|Blinka, byt och kolla speglarna efteråt|Kolla döda vinkeln, byt och blinka sist#Kontrollera alltid speglar och död vinkel, ge tecken i god tid och byt mjukt utan att tvinga andra att bromsa.',
    'Vas a cambiar de carril. ¿En qué orden lo haces?|Espejo, intermitente, ángulo muerto y cambio suave|Intermitente, cambiar y mirar espejos después|Ángulo muerto, cambiar e intermitente al final#Mira siempre espejos y ángulo muerto, señaliza con tiempo y cambia suave sin obligar a otros a frenar.',
    'You are changing lane. In what order do you do it?|Mirror, signal, check blind spot, move smoothly|Signal, move, then check the mirrors|Blind spot, move, then signal last#Always check mirrors and blind spot, signal in good time and move smoothly without forcing others to brake.');
  A('b5_26', 6, 'FYS', null,
    'Var ska du placera dig när du kör in i en cirkulationsplats med två körfält och ska ta andra utfarten rakt fram?|Normalt höger fält, om inget annat är märkt|Alltid vänster fält i en cirkulationsplats|Det fält där det är minst trafik#Följ vägmarkeringar och skyltar. Utan annan anvisning passar höger körfält ofta för de första utfarterna.',
    '¿Dónde te colocas al entrar en una glorieta de dos carriles si vas a tomar la segunda salida, de frente?|Normalmente el derecho, salvo otra señal|Siempre el izquierdo en una rotonda|El carril con menos tráfico#Sigue las marcas y señales. Sin otra indicación, el carril derecho suele servir para las primeras salidas.',
    'Where do you position yourself entering a two-lane roundabout to take the second exit, straight ahead?|Normally the right lane, unless marked otherwise|Always the left lane in a roundabout|Whichever lane has least traffic#Follow markings and signs. Without other guidance the right lane usually suits the first exits.');
  A('b5_27', 6, 'FYS', null,
    'Du kör om en lastbil på motorväg. När kör du tillbaka till höger körfält?|När du ser hela lastbilens front i innerbackspegeln|Direkt när din bakre stötfångare passerat lastbilen|När lastbilen blinkar med ljuset#Vänta tills du har gott avstånd så att du inte tvingar lastbilen att bromsa.',
    'Adelantas a un camión en la autopista. ¿Cuándo vuelves al carril derecho?|Cuando veas todo el frontal del camión en el retrovisor interior|Nada más pasar tu parachoques trasero|Cuando el camión te haga ráfagas#Espera a tener buena distancia para no obligar al camión a frenar.',
    'You overtake a lorry on the motorway. When do you move back to the right lane?|When you can see the whole front of the lorry in your interior mirror|As soon as your rear bumper has passed it|When the lorry flashes its lights#Wait until there is a good gap so you do not force the lorry to brake.');

  // ---------- applied situations: junctions and priority (lv 4) ----------
  A('b5_28', 4, 'TF', null,
    'Du kör ut ur en cirkulationsplats och en cyklist korsar utfarten på ett övergångsställe för cyklister (cykelöverfart). Vad gör du?|Väjer för cyklisten|Kör först, du är i cirkulationen|Tutar#Vid cykelöverfart har du väjningsplikt mot cyklister som är på eller på väg ut på överfarten, även när du lämnar en cirkulationsplats.',
    'Sales de una glorieta y un ciclista cruza la salida por un paso para bicis (cykelöverfart). ¿Qué haces?|Le cedes el paso|Pasas primero porque vienes de la glorieta|Pitas#En un cykelöverfart debes ceder a los ciclistas que están en él o a punto de entrar, también al salir de una glorieta.',
    'You are leaving a roundabout and a cyclist is crossing the exit on a cycle crossing. What do you do?|Give way to the cyclist|Go first, you are in the roundabout|Honk#At a cycle crossing you must give way to cyclists on or about to enter it, also when leaving a roundabout.');
  A('b5_30', 4, 'TF', null,
    'Du kör på en väg med huvudledsmärke och ska svänga vänster in på en sidoväg. En bil möter rakt fram. Vem kör först?|Den mötande bilen|Du, eftersom du kör på huvudled|Den som kommer först#Huvudled ger dig företräde mot trafik från sidovägarna, men när du svänger vänster ska du väja för mötande.',
    'Vas por una vía prioritaria y vas a girar a la izquierda a una lateral. Viene un coche de frente recto. ¿Quién pasa primero?|El que viene de frente|Tú, porque vas por la prioritaria|El que llegue antes#La vía prioritaria te da preferencia sobre las laterales, pero al girar a la izquierda cedes al que viene de frente.',
    'You are on a priority road and turning left into a side road. A car is coming straight towards you. Who goes first?|The oncoming car|You, because you are on the priority road|Whoever arrives first#The priority road gives you priority over side roads, but when turning left you give way to oncoming traffic.');
  A('b5_31', 4, 'TF', null,
    'Trafiksignalen är släckt och det finns inga skyltar. Vad gäller?|De vanliga reglerna, t.ex. högerregeln|Den som har störst bil kör först|Du har alltid företräde#Utan fungerande signal och utan märken gäller trafikförordningens regler, som högerregeln.',
    'El semáforo está apagado y no hay señales. ¿Qué se aplica?|Las normas generales, como la prioridad a la derecha|Pasa el coche más grande|Siempre tienes preferencia#Sin semáforo ni señales rigen las normas de la trafikförordningen, como la prioridad a la derecha.',
    'The traffic light is off and there are no signs. What applies?|The normal rules, e.g. the right-hand rule|The biggest car goes first|You always have priority#Without a working signal or signs, the Traffic Ordinance rules apply, such as the right-hand rule.');
  A('b5_32', 4, 'TF', null,
    'Du har grönt men korsningen framför är full av bilar. Vad gör du?|Väntar tills du kan köra över utan att stanna|Kör in och väntar mitt i korsningen|Tutar så att bilarna framför flyttar sig#Kör inte in i en korsning om du riskerar att bli stående där och blockera korsande trafik.',
    'Tienes verde pero el cruce está lleno de coches. ¿Qué haces?|Esperas hasta poder cruzar sin parar dentro|Entras y esperas en medio del cruce|Pitas para que se muevan los de delante#No entres en un cruce si puedes quedarte parado dentro bloqueando al tráfico transversal.',
    'You have green but the junction ahead is full of cars. What do you do?|Wait until you can cross without stopping in it|Drive in and wait in the middle|Honk so the cars ahead move#Do not enter a junction if you risk being stuck there and blocking crossing traffic.');
  A('b5_33', 4, 'TF', null,
    'Ett utryckningsfordon med blåljus kommer bakifrån när du står för rött. Vad gör du?|Försöker försiktigt ge plats, utan att skapa fara|Står kvar helt stilla vad som än händer|Kör snabbt mot rött över korsningen#Du ska lämna fri väg. Flytta dig försiktigt så att utryckningsfordonet kan passera, men orsaka ingen olycka.',
    'Un vehículo de emergencia con luces azules llega por detrás cuando estás en rojo. ¿Qué haces?|Intentas con cuidado dejarle sitio sin crear peligro|Te quedas totalmente quieto pase lo que pase|Cruzas rápido en rojo#Debes dejar vía libre. Muévete con cuidado para que pueda pasar, pero sin provocar un accidente.',
    'An emergency vehicle with blue lights comes from behind while you are waiting at red. What do you do?|Carefully try to make room, without creating danger|Stay completely still whatever happens|Drive quickly through the red#You must give way. Move carefully so it can pass, but do not cause a crash.');

  // ---------- applied situations: speed, distance, motorway (lv 5) ----------
  A('b5_34', 5, 'FYS', null,
    'Vad är "körfältsbyte i sista stund" vid en avfart och varför är det farligt?|Tvärt byte över fält precis vid avfarten|Att ligga i rätt fält i god tid|Att sakta in först på retardationsfältet#Planera i tid. Missar du avfarten, kör vidare till nästa.',
    '¿Qué es cambiar de carril «en el último momento» en una salida y por qué es peligroso?|Cruzar carriles de golpe justo en la salida|Ponerse en el carril correcto con tiempo|Frenar ya en el carril de deceleración#Planifica con tiempo. Si te pasas la salida, sigue hasta la siguiente.',
    'What is a last-moment lane change at an exit and why is it dangerous?|Cutting across lanes right at the exit|Being in the right lane in good time|Slowing down only in the exit lane#Plan ahead. If you miss the exit, carry on to the next one.');
  A('b5_35', 5, 'FYS', null,
    'Var sänker du farten när du lämnar motorvägen?|I avfartens retardationsfält, inte på motorvägen|I vänster körfält|Före du blinkar, mitt på motorvägen#Behåll farten tills du är i retardationsfältet, så att trafiken bakom inte behöver bromsa.',
    '¿Dónde reduces la velocidad al salir de la autopista?|En el carril de deceleración de la salida, no en la autopista|En el carril izquierdo|Antes de señalizar, en plena autopista#Mantén la velocidad hasta estar en el carril de deceleración para que los de detrás no tengan que frenar.',
    'Where do you slow down when leaving the motorway?|In the exit\'s deceleration lane, not on the motorway|In the left lane|Before signalling, on the motorway#Keep your speed until you are in the deceleration lane so traffic behind does not have to brake.');
  A('b5_36', 5, 'FYS', null,
    'Efter en lång stund på motorväg i 110 km/h kör du av till en 50-väg. Vad är vanligt?|50 känns långsamt, så du kör för fort|Du kör för sakta eftersom du är trött|Farten känns som vanligt direkt#Hjärnan vänjer sig vid hög fart. Titta på hastighetsmätaren efter en lång motorvägskörning.',
    'Tras un buen rato a 110 km/h en autopista sales a una vía de 50. ¿Qué suele pasar?|50 parece lento y acabas yendo rápido|Vas demasiado lento por el cansancio|La velocidad se siente normal enseguida#El cerebro se acostumbra a la velocidad alta. Mira el velocímetro tras un tramo largo de autopista.',
    'After a long time at 110 km/h on the motorway you leave for a 50 road. What is common?|50 feels slow, so you drive too fast|You drive too slowly from tiredness|The speed feels normal straight away#Your brain gets used to high speed. Check the speedometer after a long motorway stretch.');
  A('b5_37', 5, 'FYS', null,
    'Hur påverkar en uppförsbacke och en nedförsbacke bromssträckan?|Längre i nedförsbacke, kortare i uppförsbacke|Lika lång i båda backarna|Längre i uppförsbacke, kortare nedför#I nedförsbacke hjälper tyngdkraften bilen framåt, så den behöver längre sträcka för att stanna.',
    '¿Cómo afectan una subida y una bajada a la distancia de frenado?|Mayor en bajada, menor en subida|Igual en las dos pendientes|Más larga cuesta arriba, más corta abajo#En bajada la gravedad empuja el coche, así que necesita más distancia para parar.',
    'How do uphill and downhill affect braking distance?|Longer downhill, shorter uphill|The same on both slopes|Longer uphill, shorter downhill#Downhill, gravity pushes the car forward, so it needs a longer distance to stop.');
  A('b5_38', 5, 'FYS', null,
    'Vad påverkar din reaktionstid?|Trötthet, alkohol och distraktion|Bara hur bra bilens bromsar är|Mest vädret och väglaget#Reaktionstiden blir längre om du är trött, påverkad eller distraherad, och om händelsen är oväntad.',
    '¿Qué afecta a tu tiempo de reacción?|Cansancio, alcohol y distracciones|Solo lo buenos que sean los frenos|Sobre todo el tiempo y el firme#El tiempo de reacción aumenta si estás cansado, bajo efectos o distraído, y si lo que pasa es inesperado.',
    'What affects your reaction time?|Fatigue, alcohol and distraction|Only how good the brakes are|Mostly the weather and road surface#Reaction time gets longer if you are tired, impaired or distracted, and when the event is unexpected.');
  A('b5_39', 5, 'TF', null,
    'Vägen är smal och det är svårt att se mötande trafik. Hur ska du anpassa farten?|Så du kan stanna inom sträckan du ser, med marginal|Bara efter den skyltade hastigheten|Lite fortare, för att snabbt komma förbi#Farten får aldrig vara högre än att du kan stanna inom den sträcka du ser. På smala vägar kan den mötande behöva samma utrymme.',
    'La carretera es estrecha y cuesta ver el tráfico de frente. ¿Cómo adaptas la velocidad?|Poder parar dentro de lo que ves, con margen|Solo según el límite señalizado|Algo más rápido para pasar pronto#Nunca puedes ir tan rápido que no puedas parar en la distancia que ves. En vías estrechas el que viene de frente puede necesitar el mismo espacio.',
    'The road is narrow and oncoming traffic is hard to see. How should you adapt your speed?|So you can stop within what you see, with margin|Only by the posted limit|A bit faster to get past quickly#Your speed must never prevent you stopping within the distance you can see. On narrow roads the oncoming driver may need the same space.');

  // ---------- applied situations: winter and environment (lv 8, 10) ----------
  A('b5_40', 8, 'FYS', null,
    'Vad är ett bra sätt att känna efter hur halt det är?|Provbromsa försiktigt på en säker raksträcka|Bromsa hårt i en kurva för att känna|Titta bara på bilens termometer#En försiktig provbromsning visar greppet. Kom ihåg att det kan vara halare på andra ställen.',
    '¿Qué es una buena forma de comprobar cuánto resbala la carretera?|Frenar suave de prueba en una recta segura|Frenar fuerte en una curva para notarlo|Mirar solo el termómetro del coche#Una frenada de prueba suave te muestra el agarre. Recuerda que en otros puntos puede resbalar más.',
    'What is a good way to feel how slippery it is?|Test-brake gently on a safe straight|Brake hard in a bend to feel it|Only check the car\'s thermometer#A gentle test brake shows the grip. Remember it may be more slippery elsewhere.');
  A('b5_41', 8, 'FYS', null,
    'Varför är det farligt att köra nära bakom en plogbil eller sandbil?|Sand och is slungas bakåt och sikten blir dålig|Plogbilar bromsar alltid tvärt|De kör alltid fortare än du#Håll stort avstånd. Kör inte om en plogbil om du inte har gott om sikt och plats.',
    '¿Por qué es peligroso ir pegado a una quitanieves o esparcidora de arena?|Lanzan arena y hielo y se ve mal|Las quitanieves siempre frenan de golpe|Siempre van más rápido que tú#Mantén mucha distancia. No adelantes a una quitanieves sin buena visibilidad y espacio.',
    'Why is it dangerous to drive close behind a snowplough or gritter?|Grit and ice are thrown back and you see poorly|Snowploughs always brake suddenly|They always go faster than you#Keep a big gap. Do not overtake a snowplough unless you have plenty of view and space.');
  A('b5_42', 8, 'FYS', null,
    'Hur startar du bäst på is med en manuell bil?|Mjukt med lite gas, gärna på tvåans växel|Med mycket gas så hjulen spinner|Med handbromsen i#Hjul som spinner tappar grepp. Mjuk start ger bäst fäste.',
    '¿Cómo arrancas mejor sobre hielo con un coche manual?|Suave, con poco gas, mejor en segunda|Con mucho gas aunque patinen las ruedas|Con el freno de mano puesto#Las ruedas que patinan pierden agarre. Un arranque suave da la mejor tracción.',
    'How do you best pull away on ice in a manual car?|Gently with little throttle, preferably in second gear|With lots of throttle so the wheels spin|With the handbrake on#Spinning wheels lose grip. A gentle start gives the best traction.');
  A('b5_43', 8, 'FYS', null,
    'Hur påverkar snömodd (slask) på vägen bilen?|Den drar i ratten och ger vattenplaning|Den ger bättre grepp än torr asfalt|Den påverkar bara bromsarna#Modd i hjulspåren eller mellan dem kan få bilen att dra åt sidan. Sänk farten och håll ratten stadigt.',
    '¿Cómo afecta la nieve fangosa (aguanieve) en la vía al coche?|Tira del volante y causa aquaplaning|Da más agarre que el asfalto seco|Solo afecta a los frenos#El fango en las rodadas o entre ellas puede desviar el coche. Reduce y sujeta bien el volante.',
    'How does slush on the road affect the car?|It pulls the steering and causes aquaplaning|It gives more grip than dry asphalt|It only affects the brakes#Slush in or between the wheel tracks can pull the car sideways. Slow down and hold the wheel firmly.');
  A('b5_44', 10, 'FYS', null,
    'Hur påverkar ett jämnt och förutseende körsätt säkerheten?|Lägre förbrukning och större marginaler|Det gör körningen farligare|Bara miljön påverkas, inte säkerheten#Den som planerar, håller avstånd och rullar i tid kör både säkrare och snålare.',
    '¿Cómo influye una conducción suave y anticipada en la seguridad?|Menos consumo y más margen de seguridad|Hace la conducción más peligrosa|Solo afecta al medio ambiente#Quien anticipa, guarda distancia y deja rodar a tiempo conduce más seguro y gasta menos.',
    'How does a smooth, anticipating driving style affect safety?|Lower consumption and larger safety margins|It makes driving more dangerous|Only the environment is affected#Planning ahead, keeping your distance and rolling early is both safer and more economical.');
  A('b5_45', 10, 'FYS', null,
    'Vad ingår i en snabb koll av bilen innan en lång resa?|Däck, lampor, spolarvätska och varningsljus|Bara att tanken är full|Att bilen är tvättad och dammsugen#En enkel kontroll av däck, ljus, vätskor och varningslampor förebygger problem på vägen.',
    '¿Qué incluye un repaso rápido del coche antes de un viaje largo?|Neumáticos, luces, limpiaparabrisas y testigos|Solo que el depósito esté lleno|Que el coche esté lavado y aspirado#Revisar neumáticos, luces, líquidos y testigos evita problemas en carretera.',
    'What is in a quick check of the car before a long trip?|Tyres, lights, washer fluid and warning lights|Only that the tank is full|That the car is washed and vacuumed#A quick check of tyres, lights, fluids and warning lights prevents problems on the road.');
  A('b5_46', 10, 'FYS', null,
    'Du kommer till en olycka och en motorcyklist ligger medvetslös men andas. Ska du ta av hjälmen?|Nej, inte om personen andas och inte behöver HLR|Ja, alltid direkt för att se skadorna|Ja, så att personen får mer luft#Hjälmen tas bara av om det behövs för att kunna rädda livet, t.ex. för HLR. Larma 112 och håll huvudet stilla.',
    'Llegas a un accidente y un motorista está inconsciente pero respira. ¿Le quitas el casco?|No, si respira y no necesita RCP|Sí, siempre enseguida para ver las heridas|Sí, para que respire mejor#El casco solo se quita si es necesario para salvarle la vida, p. ej. para la RCP. Llama al 112 y mantén la cabeza quieta.',
    'At a crash a motorcyclist lies unconscious but breathing. Should you remove the helmet?|No, not if they are breathing and do not need CPR|Yes, always at once to see the injuries|Yes, so they get more air#Only remove the helmet if needed to save their life, e.g. for CPR. Call 112 and keep the head still.');

  // ---------- licence (lv 1) ----------
  A('b5_47', 1, 'KL', null,
    'Du har fått körkort och åker fast för en allvarlig trafikförseelse under prövotiden. Vad är risken?|Återkallat körkort och båda proven igen|Bara en varning första gången|Att prövotiden blir kortare#Under prövotiden leder en återkallelse till att du måste ta om både kunskapsprov och körprov.',
    'Ya tienes el carné y te pillan con una infracción grave durante el periodo de prueba. ¿Qué riesgo hay?|Retirada del carné y repetir ambos exámenes|Solo un aviso la primera vez|Que el periodo de prueba se acorta#En el periodo de prueba, una retirada obliga a repetir el examen teórico y el práctico.',
    'You have your licence and are caught for a serious offence during probation. What is the risk?|Revocation and retaking both tests|Only a warning the first time|The probation period gets shorter#During probation a revocation means you must retake both the theory and driving tests.');
  A('b5_48', 1, 'TVP', null,
    'Hur lång tid har du på dig för kunskapsprovet för B?|50 minuter|30 minuter|2 timmar#Provet har 70 frågor och du har 50 minuter. Läs varje fråga noga – det finns tid att gå tillbaka till svåra frågor.',
    '¿Cuánto tiempo tienes para el examen teórico del B?|50 minutos|30 minutos|2 horas#El examen tiene 70 preguntas y dispones de 50 minutos. Lee cada pregunta con calma: hay tiempo para volver a las difíciles.',
    'How long do you have for the B knowledge test?|50 minutes|30 minutes|2 hours#The test has 70 questions and you have 50 minutes. Read each question carefully – there is time to go back to hard ones.');
})();
