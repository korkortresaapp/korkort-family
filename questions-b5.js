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
    'Under ett märke sitter en tavla med en symbol för lastbil. Vad betyder det?|Märket gäller bara den fordonstyp som symbolen visar|Märket gäller alla utom lastbilar|Lastbilar har företräde#En symboltavla begränsar märket till den fordonstyp eller trafikantgrupp som symbolen visar.',
    'Bajo una señal hay un panel con el símbolo de un camión. ¿Qué significa?|La señal solo vale para ese tipo de vehículo|Vale para todos menos los camiones|Los camiones tienen preferencia#Un panel con símbolo limita la señal al tipo de vehículo o usuario que muestra.',
    'Under a sign is a plate with a lorry symbol. What does it mean?|The sign only applies to the vehicle type shown|It applies to everyone except lorries|Lorries have priority#A symbol plate limits the sign to the vehicle type or road user group shown.');
  A('b5_04', 7, 'VMF', 'parking',
    'Under P-märket står "2 tim". Vad gäller?|Du får parkera högst 2 timmar|Du måste parkera minst 2 timmar|Parkering kostar 2 kr i timmen#Tilläggstavlan visar längsta tillåtna parkeringstid.',
    'Bajo la señal de P pone «2 tim». ¿Qué se aplica?|Puedes aparcar como máximo 2 horas|Debes aparcar al menos 2 horas|Aparcar cuesta 2 coronas por hora#El panel indica el tiempo máximo de estacionamiento.',
    'Under the P sign it says "2 tim". What applies?|You may park for at most 2 hours|You must park for at least 2 hours|Parking costs 2 kronor an hour#The plate shows the maximum permitted parking time.');
  A('b5_05', 7, 'VMF', 'parking',
    'Under P-märket står "Avgift". Vad gäller?|Du ska betala enligt automat eller app|Parkering är gratis|Bara boende får parkera#Tilläggstavlan avgift betyder att parkeringen kostar enligt anvisningarna på platsen.',
    'Bajo la señal de P pone «Avgift». ¿Qué se aplica?|Debes pagar según el parquímetro o la app|Aparcar es gratis|Solo pueden aparcar residentes#El panel «Avgift» indica que el aparcamiento es de pago según las indicaciones del lugar.',
    'Under the P sign it says "Avgift". What applies?|You must pay as shown on the machine or app|Parking is free|Only residents may park#The fee plate means parking is charged according to the instructions on site.');
  A('b5_06', 7, 'VMF', 'parking',
    'Under P-märket står en tavla med en rullstolssymbol. Vem får parkera?|Den som har parkeringstillstånd för rörelsehindrade|Alla som stannar kort|Föräldrar med barnvagn#Platsen är reserverad för fordon med särskilt parkeringstillstånd för rörelsehindrade.',
    'Bajo la señal de P hay un panel con una silla de ruedas. ¿Quién puede aparcar?|Quien tenga permiso de aparcamiento para personas con movilidad reducida|Cualquiera que pare un momento|Padres con cochecito#La plaza está reservada a vehículos con permiso especial de aparcamiento para personas con movilidad reducida.',
    'Under the P sign is a plate with a wheelchair symbol. Who may park?|Holders of a disabled parking permit|Anyone stopping briefly|Parents with a pram#The space is reserved for vehicles with a special disabled parking permit.');
  A('b5_07', 7, 'VMF', 'parking',
    'Under P-märket står "Boende". Vad betyder det?|Boende med särskilt tillstånd får parkera enligt särskilda villkor|Bara besökare får parkera|Parkering förbjuden för boende#Tavlan visar att boende med tillstånd har särskilda villkor. Andra följer de vanliga reglerna på skylten.',
    'Bajo la señal de P pone «Boende». ¿Qué significa?|Los residentes con permiso especial pueden aparcar con condiciones especiales|Solo pueden aparcar visitantes|Prohibido aparcar a residentes#El panel indica que los residentes con permiso tienen condiciones especiales. Los demás siguen las normas generales de la señal.',
    'Under the P sign it says "Boende". What does it mean?|Residents with a special permit may park on special terms|Only visitors may park|Parking forbidden for residents#The plate shows residents with a permit have special terms. Others follow the sign\'s normal rules.');
  A('b5_08', 3, 'VMF', null,
    'Under ett varningsmärke sitter en tavla med en pil åt höger. Vad betyder det?|Det som märket varnar för finns i pilens riktning|Du ska svänga höger|Märket upphör#Tilläggstavlan riktning visar åt vilket håll det märket avser finns.',
    'Bajo una señal de peligro hay un panel con una flecha a la derecha. ¿Qué significa?|Lo que anuncia la señal está en la dirección de la flecha|Debes girar a la derecha|La señal termina#El panel de dirección indica hacia dónde está lo que señala la señal.',
    'Under a warning sign is a plate with an arrow to the right. What does it mean?|What the sign warns of is in the arrow\'s direction|You must turn right|The sign ends#The direction plate shows which way the thing the sign refers to is.');
  A('b5_09', 2, 'VMF', null,
    'Under ett varningsmärke står "800 m". Vad betyder det?|Faran finns 800 meter längre fram|Faran gäller i 800 meter|Högsta hastighet 80 km/h#Tilläggstavlan avstånd visar avståndet till det som märket varnar för. En sträcklängd visas annorlunda, med pilar.',
    'Bajo una señal de peligro pone «800 m». ¿Qué significa?|El peligro está 800 metros más adelante|El peligro dura 800 metros|Velocidad máxima 80 km/h#El panel de distancia indica a cuánto está lo que anuncia la señal. La longitud de un tramo se indica de otra forma, con flechas.',
    'Under a warning sign it says "800 m". What does it mean?|The hazard is 800 metres ahead|The hazard lasts 800 metres|Speed limit 80 km/h#The distance plate shows how far it is to what the sign warns of. A stretch length is shown differently, with arrows.');
  A('b5_10', 2, 'VMF', null,
    'Under ett varningsmärke sitter en tavla med en symbol för nedsatt syn. Vad betyder det?|Många personer med nedsatt syn rör sig i området|Dimma förekommer ofta|Dålig gatubelysning#Tilläggstavlan nedsatt syn (eller nedsatt hörsel) visar att sådana personer är vanliga här. Var extra uppmärksam.',
    'Bajo una señal de peligro hay un panel con el símbolo de visión reducida. ¿Qué significa?|En la zona hay muchas personas con visión reducida|Suele haber niebla|Mala iluminación#El panel de visión reducida (o de audición reducida) indica que esas personas son habituales aquí. Presta especial atención.',
    'Under a warning sign is a plate with an impaired-sight symbol. What does it mean?|Many people with impaired sight move about in the area|Fog is common|Poor street lighting#The impaired-sight (or impaired-hearing) plate shows such people are common here. Take extra care.');
  A('b5_11', 3, 'VMF', null,
    'Vägvisarna har vit botten med svart text. Vart leder de oftast?|Till lokala mål eller anläggningar, t.ex. i en tätort|Till motorvägen|Till enskild väg#Vit botten med svart text används för vägvisning till inrättningar, anläggningar och lokala mål.',
    'Los carteles de dirección tienen fondo blanco y texto negro. ¿Adónde llevan normalmente?|A destinos locales o instalaciones, p. ej. dentro de un pueblo|A la autopista|A un camino privado#Fondo blanco con texto negro se usa para instalaciones, servicios y destinos locales.',
    'The direction signs are white with black text. Where do they usually lead?|To local destinations or facilities, e.g. in a town|To the motorway|To a private road#White with black text is used for directions to facilities, installations and local destinations.');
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
    'Vid ett vägarbete blinkar gula lampor vid ett hinder. Vad betyder det?|Vägen är delvis avstängd eller hindret ska synas – kör försiktigt förbi|Vägen är helt avstängd|Du har företräde#Gult blinkande ljus används där vägen är delvis avstängd, eller för att ett märke eller en anordning ska upptäckas lättare.',
    'En unas obras parpadean luces amarillas junto a un obstáculo. ¿Qué significa?|La vía está cortada en parte o el obstáculo debe verse: pasa con cuidado|La vía está cortada del todo|Tienes preferencia#La luz amarilla intermitente se usa donde la vía está cortada en parte o para que una señal u obstáculo se vea mejor.',
    'Yellow lamps are flashing by an obstacle at roadworks. What does it mean?|The road is partly closed or the obstacle must be seen – pass carefully|The road is fully closed|You have priority#Flashing yellow is used where the road is partly closed, or to make a sign or device easier to spot.');
  A('b5_16', 4, 'VMF', null,
    'Vid en korsning finns en signal med vita streck och bokstaven S. Vem gäller den för?|Bussar i linjetrafik och spårvagnar|Alla bilar|Cyklister#Signaler med vita symboler är kollektivtrafiksignaler. Följ din egen fordonssignal.',
    'En un cruce hay un semáforo con rayas blancas y la letra S. ¿Para quién es?|Para autobuses de línea y tranvías|Para todos los coches|Para ciclistas#Los semáforos con símbolos blancos son para el transporte público. Tú sigue tu semáforo de vehículos.',
    'At a junction there is a signal with white bars and the letter S. Who is it for?|Scheduled buses and trams|All cars|Cyclists#Signals with white symbols are public transport signals. Follow your own vehicle signal.');
  A('b5_17', 4, 'VMF', null,
    'En cykelsignal visar grönt men bilsignalen bredvid visar rött. Vad gäller för dig som kör bil?|Du följer bilsignalen och har rött|Du får köra eftersom det är grönt för cyklar|Du får svänga höger#Cykelsignalen gäller bara cyklister och mopedister klass II och går för dem före fordonssignalen.',
    'El semáforo de bicis está en verde y el de coches a su lado en rojo. ¿Qué se aplica para ti en coche?|Sigues el de coches: tienes rojo|Puedes pasar porque está en verde para bicis|Puedes girar a la derecha#El semáforo de bicis solo vale para ciclistas y ciclomotores clase II, y para ellos prevalece sobre el de vehículos.',
    'A cycle signal shows green but the car signal beside it shows red. What applies to you in a car?|You follow the car signal and have red|You may go since it is green for bikes|You may turn right#The cycle signal applies only to cyclists and class II mopeds and overrides the vehicle signal for them.');
  A('b5_18', 4, 'VMF', null,
    'Gångsignalen slår om till rött medan en person är mitt på gatan. Vad ska personen göra?|Fortsätta över gatan|Gå tillbaka|Stanna mitt på gatan#Den som redan har gått ut ska fortsätta, om det inte finns en refug att stanna på. Du som förare ska låta personen gå klart.',
    'El semáforo de peatones se pone en rojo con una persona en mitad de la calle. ¿Qué debe hacer?|Terminar de cruzar|Volver atrás|Quedarse en medio#Quien ya ha empezado a cruzar debe seguir, salvo que haya una isleta. Tú, como conductor, déjale terminar.',
    'The pedestrian signal turns red while a person is halfway across. What should they do?|Continue across|Turn back|Stop in the middle#Someone already crossing should continue unless there is a refuge. As a driver, let them finish.');
  A('b5_19', 4, 'VMF', null,
    'Du hör ett tickande ljud vid ett övergångsställe med signaler. Vad är det?|En ljudfyr som hjälper personer med nedsatt syn att hitta och korsa|Ett larm för utryckningsfordon|En varning för tåg#Ljudfyren visar var det är lämpligt för gående att korsa och hjälper personer med nedsatt syn.',
    'Oyes un tic-tac en un paso de peatones con semáforo. ¿Qué es?|Una baliza sonora que ayuda a personas con visión reducida a encontrar el paso|Una alarma de emergencias|Un aviso de tren#La baliza sonora indica dónde cruzar y ayuda a las personas con visión reducida.',
    'You hear a ticking sound at a signal-controlled crossing. What is it?|An audible beacon helping people with impaired sight find and cross|An emergency vehicle alarm|A train warning#The beacon shows where pedestrians can cross and helps people with impaired sight.');
  A('b5_20', 4, 'VMF', null,
    'I vilken ordning växlar en vanlig trafiksignal?|Rött, rött+gult, grönt, gult, rött|Rött, grönt, gult, rött+gult|Grönt, rött, gult#Vanlig ordning: rött, rött och gult, grönt, gult, rött.',
    '¿En qué orden cambia un semáforo normal?|Rojo, rojo+ámbar, verde, ámbar, rojo|Rojo, verde, ámbar, rojo+ámbar|Verde, rojo, ámbar#El orden habitual es: rojo, rojo y ámbar, verde, ámbar, rojo.',
    'In what order does a normal traffic light change?|Red, red+yellow, green, yellow, red|Red, green, yellow, red+yellow|Green, red, yellow#The normal sequence is red, red and yellow, green, yellow, red.');

  // ---------- verge, lanes and manoeuvres (lv 6) ----------
  A('b5_21', 6, 'TF', null,
    'Vilka måste använda vägrenen om den är bred nog och cykelbana saknas?|Cyklister, mopedister och fordon som inte kan köra fortare än 40 km/h|Alla bilar|Bara bussar#Cyklister, moped klass I och II och långsamma fordon (högst 40 km/h) ska använda en tillräckligt bred och lämplig vägren (trafikförordningen 3 kap. 12 §).',
    '¿Quiénes deben usar el arcén si es suficientemente ancho y no hay carril bici?|Ciclistas, ciclomotores y vehículos que no pasan de 40 km/h|Todos los coches|Solo los autobuses#Ciclistas, ciclomotores de clase I y II y vehículos lentos (máx. 40 km/h) deben usar un arcén suficientemente ancho y adecuado (trafikförordningen cap. 3, § 12).',
    'Who must use the verge if it is wide enough and there is no cycle path?|Cyclists, moped riders and vehicles that cannot exceed 40 km/h|All cars|Only buses#Cyclists, class I and II mopeds and slow vehicles (max 40 km/h) must use a wide enough, suitable verge (Traffic Ordinance ch. 3 s. 12).');
  A('b5_22', 6, 'TF', null,
    'Får en moped klass I köra på motorvägen?|Nej|Ja, i höger körfält|Ja, om den kör 45 km/h#Moped klass I är förbjuden på motorväg, och fordon som inte får eller kan köra minst 40 km/h får inte köra där (trafikförordningen 9 kap. 1 §).',
    '¿Puede un ciclomotor clase I circular por autopista?|No|Sí, por el carril derecho|Sí, si va a 45 km/h#Los ciclomotores clase I están prohibidos en autopista, igual que los vehículos que no pueden o no deben ir al menos a 40 km/h (trafikförordningen cap. 9, § 1).',
    'May a class I moped use the motorway?|No|Yes, in the right lane|Yes, if it does 45 km/h#Class I mopeds are banned from motorways, as are vehicles that may not or cannot do at least 40 km/h (Traffic Ordinance ch. 9 s. 1).');
  A('b5_23', 6, 'TF', null,
    'När får du vända eller backa?|När det kan ske utan fara eller onödigt hinder för andra|Alltid i låg fart|Bara på parkeringsplatser#Vändning och backning får bara göras om det kan ske utan fara eller onödigt hinder. På motorväg och motortrafikled är det helt förbjudet (trafikförordningen 3 kap.).',
    '¿Cuándo puedes cambiar de sentido o dar marcha atrás?|Cuando no cause peligro ni estorbo innecesario a otros|Siempre a poca velocidad|Solo en aparcamientos#Solo se puede dar la vuelta o ir marcha atrás si no causa peligro ni molestias. En autopista y motortrafikled está totalmente prohibido (trafikförordningen cap. 3).',
    'When may you turn round or reverse?|When it can be done without danger or unnecessary obstruction|Always at low speed|Only in car parks#Turning and reversing are only allowed without danger or unnecessary obstruction. On motorways and expressways they are forbidden (Traffic Ordinance ch. 3).');
  A('b5_24', 6, 'TF', null,
    'Vägen har ingen accelerationsfält och du kör ut på en huvudled från en mindre väg. Vad gäller?|Du har väjningsplikt|Trafiken på huvudleden ska släppa in dig|Högerregeln gäller#Den som kör ut på huvudled, motorväg eller motortrafikled utan accelerationsfält har väjningsplikt (trafikförordningen 3 kap. 21 §).',
    'No hay carril de aceleración y sales a una vía prioritaria desde una vía menor. ¿Qué se aplica?|Debes ceder el paso|El tráfico de la vía prioritaria debe dejarte entrar|Prioridad a la derecha#Quien entra en una vía prioritaria, autopista o motortrafikled sin carril de aceleración debe ceder el paso (trafikförordningen cap. 3, § 21).',
    'There is no acceleration lane and you join a priority road from a minor road. What applies?|You must give way|Traffic on the priority road must let you in|The right-hand rule#A driver joining a priority road, motorway or expressway without an acceleration lane must give way (Traffic Ordinance ch. 3 s. 21).');
  A('b5_25', 6, 'FYS', null,
    'Du ska byta körfält. I vilken ordning gör du?|Spegel, blinka, kontrollera döda vinkeln, byt mjukt|Blinka och byt direkt|Byt först, blinka sedan#Kontrollera alltid speglar och död vinkel, ge tecken i god tid och byt mjukt utan att tvinga andra att bromsa.',
    'Vas a cambiar de carril. ¿En qué orden lo haces?|Espejo, intermitente, ángulo muerto y cambio suave|Intermitente y cambio inmediato|Cambias primero y luego señalizas#Mira siempre espejos y ángulo muerto, señaliza con tiempo y cambia suave sin obligar a otros a frenar.',
    'You are changing lane. In what order do you do it?|Mirror, signal, check blind spot, move smoothly|Signal and move at once|Move first, signal after#Always check mirrors and blind spot, signal in good time and move smoothly without forcing others to brake.');
  A('b5_26', 6, 'FYS', null,
    'Var ska du placera dig när du kör in i en cirkulationsplats med två körfält och ska ta andra utfarten rakt fram?|Normalt i höger körfält, om inget annat är skyltat eller målat|Alltid vänster körfält|Mitt emellan körfälten#Följ vägmarkeringar och skyltar. Utan annan anvisning passar höger körfält ofta för de första utfarterna.',
    '¿Dónde te colocas al entrar en una glorieta de dos carriles si vas a tomar la segunda salida, de frente?|Normalmente en el carril derecho, si no se indica otra cosa|Siempre en el izquierdo|Entre los dos carriles#Sigue las marcas y señales. Sin otra indicación, el carril derecho suele servir para las primeras salidas.',
    'Where do you position yourself entering a two-lane roundabout to take the second exit, straight ahead?|Normally the right lane, unless signs or markings say otherwise|Always the left lane|Between the lanes#Follow markings and signs. Without other guidance the right lane usually suits the first exits.');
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
    'Du har grönt men korsningen framför är full av bilar. Vad gör du?|Väntar före korsningen tills du kan köra över utan att stanna i den|Kör in och står kvar i korsningen|Tutar på bilarna framför#Kör inte in i en korsning om du riskerar att bli stående där och blockera korsande trafik.',
    'Tienes verde pero el cruce está lleno de coches. ¿Qué haces?|Esperas antes del cruce hasta poder pasar sin quedarte dentro|Entras y te quedas en medio|Pitas a los de delante#No entres en un cruce si puedes quedarte parado dentro bloqueando al tráfico transversal.',
    'You have green but the junction ahead is full of cars. What do you do?|Wait before the junction until you can cross without stopping in it|Drive in and stay in the junction|Honk at the cars ahead#Do not enter a junction if you risk being stuck there and blocking crossing traffic.');
  A('b5_33', 4, 'TF', null,
    'Ett utryckningsfordon med blåljus kommer bakifrån när du står för rött. Vad gör du?|Försöker försiktigt ge plats, utan att skapa fara|Står kvar helt stilla vad som än händer|Kör snabbt mot rött över korsningen#Du ska lämna fri väg. Flytta dig försiktigt så att utryckningsfordonet kan passera, men orsaka ingen olycka.',
    'Un vehículo de emergencia con luces azules llega por detrás cuando estás en rojo. ¿Qué haces?|Intentas con cuidado dejarle sitio sin crear peligro|Te quedas totalmente quieto pase lo que pase|Cruzas rápido en rojo#Debes dejar vía libre. Muévete con cuidado para que pueda pasar, pero sin provocar un accidente.',
    'An emergency vehicle with blue lights comes from behind while you are waiting at red. What do you do?|Carefully try to make room, without creating danger|Stay completely still whatever happens|Drive quickly through the red#You must give way. Move carefully so it can pass, but do not cause a crash.');

  // ---------- applied situations: speed, distance, motorway (lv 5) ----------
  A('b5_34', 5, 'FYS', null,
    'Vad är "körfältsbyte i sista stund" vid en avfart och varför är det farligt?|Att svänga tvärt över körfält precis vid avfarten, vilket överraskar andra|Att köra i rätt fil i god tid|Att använda retardationsfältet#Planera i tid. Missar du avfarten, kör vidare till nästa.',
    '¿Qué es cambiar de carril «en el último momento» en una salida y por qué es peligroso?|Cruzar carriles de golpe justo en la salida, sorprendiendo a los demás|Ir por el carril correcto con tiempo|Usar el carril de deceleración#Planifica con tiempo. Si te pasas la salida, sigue hasta la siguiente.',
    'What is a last-moment lane change at an exit and why is it dangerous?|Cutting across lanes right at the exit, surprising others|Being in the right lane in good time|Using the deceleration lane#Plan ahead. If you miss the exit, carry on to the next one.');
  A('b5_35', 5, 'FYS', null,
    'Var sänker du farten när du lämnar motorvägen?|I avfartens retardationsfält, inte på motorvägen|I vänster körfält|Före du blinkar, mitt på motorvägen#Behåll farten tills du är i retardationsfältet, så att trafiken bakom inte behöver bromsa.',
    '¿Dónde reduces la velocidad al salir de la autopista?|En el carril de deceleración de la salida, no en la autopista|En el carril izquierdo|Antes de señalizar, en plena autopista#Mantén la velocidad hasta estar en el carril de deceleración para que los de detrás no tengan que frenar.',
    'Where do you slow down when leaving the motorway?|In the exit\'s deceleration lane, not on the motorway|In the left lane|Before signalling, on the motorway#Keep your speed until you are in the deceleration lane so traffic behind does not have to brake.');
  A('b5_36', 5, 'FYS', null,
    'Efter en lång stund på motorväg i 110 km/h kör du av till en 50-väg. Vad är vanligt?|Att 50 km/h känns långsammare än det är, så du kör för fort|Att du kör för sakta|Ingenting#Hjärnan vänjer sig vid hög fart. Titta på hastighetsmätaren efter en lång motorvägskörning.',
    'Tras un buen rato a 110 km/h en autopista sales a una vía de 50. ¿Qué suele pasar?|Que 50 km/h parece más lento de lo que es y vas demasiado rápido|Que vas demasiado despacio|Nada#El cerebro se acostumbra a la velocidad alta. Mira el velocímetro tras un tramo largo de autopista.',
    'After a long time at 110 km/h on the motorway you leave for a 50 road. What is common?|50 km/h feels slower than it is, so you drive too fast|You drive too slowly|Nothing#Your brain gets used to high speed. Check the speedometer after a long motorway stretch.');
  A('b5_37', 5, 'FYS', null,
    'Hur påverkar en uppförsbacke och en nedförsbacke bromssträckan?|Längre i nedförsbacke, kortare i uppförsbacke|Lika lång i båda|Längre i uppförsbacke#I nedförsbacke hjälper tyngdkraften bilen framåt, så den behöver längre sträcka för att stanna.',
    '¿Cómo afectan una subida y una bajada a la distancia de frenado?|Mayor en bajada, menor en subida|Igual en ambas|Mayor en subida#En bajada la gravedad empuja el coche, así que necesita más distancia para parar.',
    'How do uphill and downhill affect braking distance?|Longer downhill, shorter uphill|The same on both|Longer uphill#Downhill, gravity pushes the car forward, so it needs a longer distance to stop.');
  A('b5_38', 5, 'FYS', null,
    'Vad påverkar din reaktionstid?|Trötthet, alkohol, distraktion och oväntade händelser|Bara bilens bromsar|Bara vädret#Reaktionstiden blir längre om du är trött, påverkad eller distraherad, och om händelsen är oväntad.',
    '¿Qué afecta a tu tiempo de reacción?|El cansancio, el alcohol, las distracciones y los sucesos inesperados|Solo los frenos del coche|Solo el tiempo atmosférico#El tiempo de reacción aumenta si estás cansado, bajo efectos o distraído, y si lo que pasa es inesperado.',
    'What affects your reaction time?|Fatigue, alcohol, distraction and unexpected events|Only the car\'s brakes|Only the weather#Reaction time gets longer if you are tired, impaired or distracted, and when the event is unexpected.');
  A('b5_39', 5, 'TF', null,
    'Vägen är smal och det är svårt att se mötande trafik. Hur ska du anpassa farten?|Så att du kan stanna inom den sträcka du ser, med marginal för att den mötande behöver samma plats|Efter skylten bara|Fortare för att hinna förbi#Farten får aldrig vara högre än att du kan stanna inom den sträcka du ser. På smala vägar kan den mötande behöva samma utrymme.',
    'La carretera es estrecha y cuesta ver el tráfico de frente. ¿Cómo adaptas la velocidad?|Para poder parar dentro de la distancia que ves, con margen por si el otro necesita el mismo espacio|Solo según la señal|Más rápido para pasar antes#Nunca puedes ir tan rápido que no puedas parar en la distancia que ves. En vías estrechas el que viene de frente puede necesitar el mismo espacio.',
    'The road is narrow and oncoming traffic is hard to see. How should you adapt your speed?|So you can stop within the distance you can see, with a margin since the oncoming driver needs the same space|Only by the sign|Faster to get past#Your speed must never prevent you stopping within the distance you can see. On narrow roads the oncoming driver may need the same space.');

  // ---------- applied situations: winter and environment (lv 8, 10) ----------
  A('b5_40', 8, 'FYS', null,
    'Vad är ett bra sätt att känna efter hur halt det är?|Provbromsa försiktigt när ingen är bakom dig, på en rak och säker sträcka|Bromsa hårt i en kurva|Titta bara på termometern#En försiktig provbromsning visar greppet. Kom ihåg att det kan vara halare på andra ställen.',
    '¿Qué es una buena forma de comprobar cuánto resbala la carretera?|Frenar suavemente de prueba sin nadie detrás, en una recta segura|Frenar fuerte en una curva|Mirar solo el termómetro#Una frenada de prueba suave te muestra el agarre. Recuerda que en otros puntos puede resbalar más.',
    'What is a good way to feel how slippery it is?|Test the brakes gently when nobody is behind you, on a straight, safe stretch|Brake hard in a bend|Only check the thermometer#A gentle test brake shows the grip. Remember it may be more slippery elsewhere.');
  A('b5_41', 8, 'FYS', null,
    'Varför är det farligt att köra nära bakom en plogbil eller sandbil?|Sand, snö och is kan slungas bakåt och sikten blir dålig|Plogbilar kör alltid fort|Det är inte farligt#Håll stort avstånd. Kör inte om en plogbil om du inte har gott om sikt och plats.',
    '¿Por qué es peligroso ir pegado a una quitanieves o esparcidora de arena?|Puede lanzar arena, nieve o hielo y la visibilidad es mala|Siempre van rápido|No es peligroso#Mantén mucha distancia. No adelantes a una quitanieves sin buena visibilidad y espacio.',
    'Why is it dangerous to drive close behind a snowplough or gritter?|Grit, snow and ice can be thrown back and visibility is poor|Snowploughs always drive fast|It is not dangerous#Keep a big gap. Do not overtake a snowplough unless you have plenty of view and space.');
  A('b5_42', 8, 'FYS', null,
    'Hur startar du bäst på is med en manuell bil?|Mjukt med lite gas, gärna på tvåans växel|Med mycket gas så hjulen spinner|Med handbromsen i#Hjul som spinner tappar grepp. Mjuk start ger bäst fäste.',
    '¿Cómo arrancas mejor sobre hielo con un coche manual?|Suave, con poco gas, mejor en segunda|Con mucho gas aunque patinen las ruedas|Con el freno de mano puesto#Las ruedas que patinan pierden agarre. Un arranque suave da la mejor tracción.',
    'How do you best pull away on ice in a manual car?|Gently with little throttle, preferably in second gear|With lots of throttle so the wheels spin|With the handbrake on#Spinning wheels lose grip. A gentle start gives the best traction.');
  A('b5_43', 8, 'FYS', null,
    'Hur påverkar snömodd (slask) på vägen bilen?|Den kan dra i ratten och ge vattenplaning, särskilt i hög fart|Den ger bättre grepp|Ingen påverkan#Modd i hjulspåren eller mellan dem kan få bilen att dra åt sidan. Sänk farten och håll ratten stadigt.',
    '¿Cómo afecta la nieve fangosa (aguanieve) en la vía al coche?|Puede tirar del volante y causar aquaplaning, sobre todo a alta velocidad|Da más agarre|No afecta#El fango en las rodadas o entre ellas puede desviar el coche. Reduce y sujeta bien el volante.',
    'How does slush on the road affect the car?|It can pull the steering and cause aquaplaning, especially at speed|It gives better grip|No effect#Slush in or between the wheel tracks can pull the car sideways. Slow down and hold the wheel firmly.');
  A('b5_44', 10, 'FYS', null,
    'Hur påverkar ett jämnt och förutseende körsätt säkerheten?|Det ger lägre förbrukning och samtidigt större säkerhetsmarginaler|Det gör körningen farligare|Bara miljön påverkas#Den som planerar, håller avstånd och rullar i tid kör både säkrare och snålare.',
    '¿Cómo influye una conducción suave y anticipada en la seguridad?|Da menos consumo y a la vez más margen de seguridad|Hace la conducción más peligrosa|Solo afecta al medio ambiente#Quien anticipa, guarda distancia y deja rodar a tiempo conduce más seguro y gasta menos.',
    'How does a smooth, anticipating driving style affect safety?|It gives lower consumption and larger safety margins at the same time|It makes driving more dangerous|Only the environment is affected#Planning ahead, keeping your distance and rolling early is both safer and more economical.');
  A('b5_45', 10, 'FYS', null,
    'Vad ingår i en snabb koll av bilen innan en lång resa?|Däck och lufttryck, lampor, spolarvätska och att inget varningsljus lyser|Bara att tanken är full|Att bilen är tvättad#En enkel kontroll av däck, ljus, vätskor och varningslampor förebygger problem på vägen.',
    '¿Qué incluye un repaso rápido del coche antes de un viaje largo?|Neumáticos y presión, luces, líquido limpiaparabrisas y que no haya testigos encendidos|Solo llenar el depósito|Que esté limpio#Revisar neumáticos, luces, líquidos y testigos evita problemas en carretera.',
    'What is in a quick check of the car before a long trip?|Tyres and pressure, lights, washer fluid and no warning lights on|Only a full tank|That the car is clean#A quick check of tyres, lights, fluids and warning lights prevents problems on the road.');
  A('b5_46', 10, 'FYS', null,
    'Du kommer till en olycka och en motorcyklist ligger medvetslös men andas. Ska du ta av hjälmen?|Nej, inte om personen andas och inte behöver HLR|Ja, alltid direkt|Ja, för att ge vatten#Hjälmen tas bara av om det behövs för att kunna rädda livet, t.ex. för HLR. Larma 112 och håll huvudet stilla.',
    'Llegas a un accidente y un motorista está inconsciente pero respira. ¿Le quitas el casco?|No, si respira y no necesita RCP|Sí, siempre enseguida|Sí, para darle agua#El casco solo se quita si es necesario para salvarle la vida, p. ej. para la RCP. Llama al 112 y mantén la cabeza quieta.',
    'At a crash a motorcyclist lies unconscious but breathing. Should you remove the helmet?|No, not if they are breathing and do not need CPR|Yes, always at once|Yes, to give water#Only remove the helmet if needed to save their life, e.g. for CPR. Call 112 and keep the head still.');

  // ---------- licence (lv 1) ----------
  A('b5_47', 1, 'KL', null,
    'Du har fått körkort och åker fast för en allvarlig trafikförseelse under prövotiden. Vad är risken?|Att körkortet återkallas och du måste göra om båda proven|Bara en varning|Att prövotiden förkortas#Under prövotiden leder en återkallelse till att du måste ta om både kunskapsprov och körprov.',
    'Ya tienes el carné y te pillan con una infracción grave durante el periodo de prueba. ¿Qué riesgo hay?|Que te retiren el carné y tengas que repetir ambos exámenes|Solo una advertencia|Que el periodo de prueba se acorte#En el periodo de prueba, una retirada obliga a repetir el examen teórico y el práctico.',
    'You have your licence and are caught for a serious offence during probation. What is the risk?|Revocation, and you must retake both tests|Only a warning|The probation period is shortened#During probation a revocation means you must retake both the theory and driving tests.');
  A('b5_48', 1, 'TVP', null,
    'Hur lång tid har du på dig för kunskapsprovet för B?|50 minuter|30 minuter|2 timmar#Provet har 70 frågor och du har 50 minuter. Läs varje fråga noga – det finns tid att gå tillbaka till svåra frågor.',
    '¿Cuánto tiempo tienes para el examen teórico del B?|50 minutos|30 minutos|2 horas#El examen tiene 70 preguntas y dispones de 50 minutos. Lee cada pregunta con calma: hay tiempo para volver a las difíciles.',
    'How long do you have for the B knowledge test?|50 minutes|30 minutes|2 hours#The test has 70 questions and you have 50 minutes. Read each question carefully – there is time to go back to hard ones.');
})();
