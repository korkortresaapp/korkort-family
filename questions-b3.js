// Körkort Family – extra questions, batch 3: the new signs (signs-b3.js) and risk awareness / hazard situations.
// Same format and rules as questions-b1.js. Ids b3_.. are stored progress keys: edit in place, never renumber.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- new signs (lv 2 warning, lv 3 prohibition/mandatory/information) ----------
  A('b3_01', 2, 'VMF', 'kryss',
    'Du ser det här märket. Vad gäller?|En plankorsning med järnväg – tåget har företräde, stanna om ett tåg kommer|Korsning där högerregeln gäller|Förbud mot all trafik#Kryssmärket står direkt före en plankorsning. Ett tåg kan inte väja eller stanna snabbt.',
    'Ves esta señal. ¿Qué se aplica?|Paso a nivel: el tren tiene preferencia, para si viene uno|Cruce con prioridad a la derecha|Prohibido todo el tráfico#La cruz de San Andrés está justo antes de un paso a nivel. Un tren no puede esquivar ni frenar rápido.',
    'You see this sign. What applies?|A level crossing – the train has priority, stop if one is coming|A junction with the right-hand rule|No traffic at all#The St Andrew\'s cross stands right before a level crossing. A train cannot swerve or stop quickly.');
  A('b3_02', 2, 'VMF', 'warnTrain',
    'Vad varnar märket för?|En järnvägskorsning utan bommar|En järnvägsstation|En korsning med spårvagn med bommar#Utan bommar måste du själv titta och lyssna efter tåg. Sänk farten.',
    '¿De qué avisa esta señal?|De un paso a nivel sin barreras|De una estación de tren|De un cruce de tranvía con barreras#Sin barreras tienes que mirar y escuchar tú mismo si viene un tren. Reduce la velocidad.',
    'What does the sign warn of?|A level crossing without barriers|A railway station|A tram crossing with barriers#Without barriers you must look and listen for trains yourself. Slow down.');
  A('b3_03', 2, 'VMF', 'warnBump',
    'Vad varnar märket för?|Farthinder, t.ex. ett gupp|Ojämn väg på grund av tjäle|Backkrön#Farthinder byggs för att få ned farten. Sänk farten i tid.',
    '¿De qué avisa esta señal?|De un reductor de velocidad, p. ej. un badén|De firme irregular por heladas|De un cambio de rasante#Los reductores se construyen para bajar la velocidad. Frena a tiempo.',
    'What does the sign warn of?|A speed hump|An uneven road due to frost|A hill crest#Speed humps are built to bring speed down. Slow down in time.');
  A('b3_04', 2, 'VMF', 'warnCycle',
    'Vad varnar märket för?|Cyklister och mopedister som ofta korsar eller kör ut på vägen|Påbjuden cykelbana|Cykeltävling#Märket står där cyklister ofta korsar. Var beredd att sakta in.',
    '¿De qué avisa esta señal?|De ciclistas y ciclomotores que suelen cruzar o incorporarse|De un carril bici obligatorio|De una carrera ciclista#La señal está donde los ciclistas suelen cruzar. Prepárate para frenar.',
    'What does the sign warn of?|Cyclists and moped riders who often cross or join the road|A mandatory cycle path|A cycle race#The sign stands where cyclists often cross. Be ready to slow down.');
  A('b3_05', 2, 'VMF', 'warnQueue',
    'Du kör i 110 km/h och ser det här märket. Vad gör du?|Sänker farten och är beredd på stillastående trafik|Byter till vänster körfält och ökar|Ingenting, det gäller lastbilar#Varning för kö: trafiken kan stå still längre fram. Upphinnandeolyckor i kö är vanliga.',
    'Vas a 110 km/h y ves esta señal. ¿Qué haces?|Reduces y te preparas para tráfico parado|Pasas al carril izquierdo y aceleras|Nada, es para camiones#Peligro de retenciones: el tráfico puede estar parado más adelante. Los alcances en colas son frecuentes.',
    'You are doing 110 km/h and see this sign. What do you do?|Slow down and expect stationary traffic|Move to the left lane and speed up|Nothing, it is for lorries#Warning for queues: traffic may be stopped ahead. Rear-end crashes in queues are common.');
  A('b3_06', 2, 'VMF', 'warnSignals',
    'Vad varnar märket för?|Trafiksignal längre fram|Järnvägskorsning|Vägarbete med flaggvakt#Märket står där en trafiksignal kan komma överraskande, t.ex. efter en kurva.',
    '¿De qué avisa esta señal?|De un semáforo más adelante|De un paso a nivel|De obras con señalista#La señal se pone donde un semáforo puede sorprender, p. ej. tras una curva.',
    'What does the sign warn of?|Traffic signals ahead|A level crossing|Roadworks with a flagger#The sign is used where signals may come as a surprise, e.g. after a bend.');
  A('b3_07', 2, 'VMF', 'warnCross',
    'Du ser det här märket på en landsväg. Vad är troligast i korsningen?|De vanliga reglerna gäller, ofta högerregeln – väj för trafik från höger|Du kör på huvudled|Korsningen har trafiksignal#Varning för vägkorsning används där ingen har huvudled. Räkna med att du ska väja för trafik från höger.',
    'Ves esta señal en una carretera. ¿Qué es lo más probable en el cruce?|Rigen las normas generales, a menudo prioridad a la derecha: cede a quien viene por la derecha|Vas por vía prioritaria|El cruce tiene semáforo#Esta señal se usa donde nadie tiene vía prioritaria. Cuenta con ceder a quien venga por la derecha.',
    'You see this sign on a country road. What is most likely at the junction?|Normal rules apply, often the right-hand rule – give way to traffic from the right|You are on a priority road|The junction has traffic lights#Warning for crossroads is used where nobody has priority. Expect to give way to traffic from the right.');
  A('b3_08', 2, 'VMF', 'warnSide',
    'Vad betyder märket?|En korsning där trafiken från anslutande vägar har väjnings- eller stopplikt|En korsning med högerregeln|En återvändsväg#Den tjocka linjen är din väg. De som kommer från sidovägarna ska väja – men var ändå uppmärksam.',
    '¿Qué significa esta señal?|Un cruce donde los de las vías laterales deben ceder o parar|Un cruce con prioridad a la derecha|Una calle sin salida#La línea gruesa es tu vía. Los de las laterales deben ceder, pero mantente atento.',
    'What does the sign mean?|A junction where traffic from side roads must give way or stop|A junction with the right-hand rule|A dead end#The thick line is your road. Side-road traffic must give way – but stay alert.');
  A('b3_09', 3, 'VMF', 'noOvertake',
    'Vad betyder märket?|Förbud mot att köra om motorfordon (utom tvåhjuliga mopeder och motorcyklar utan sidvagn)|Förbud mot alla fordon|Varning för mötande trafik#Förbudet gäller fram till märket "slut på förbud mot omkörning", eller den sträcka som en tilläggstavla anger.',
    '¿Qué significa esta señal?|Prohibido adelantar vehículos de motor (salvo ciclomotores de dos ruedas y motos sin sidecar)|Prohibido el paso a todos los vehículos|Peligro: tráfico en sentido contrario#La prohibición dura hasta la señal de fin de prohibición de adelantar, o el tramo que indique un panel complementario.',
    'What does the sign mean?|No overtaking motor vehicles (except two-wheeled mopeds and motorcycles without sidecar)|No vehicles at all|Warning for oncoming traffic#The ban lasts until the "end of no overtaking" sign, or for the distance shown on a plate.');
  A('b3_10', 3, 'VMF', 'noOvertake',
    'Det här märket gäller. Får du köra om en cyklist?|Ja, förbudet gäller motorfordon – men med gott avstånd i sidled|Nej, ingen får köras om|Bara om cyklisten vinkar#Förbud mot omkörning gäller omkörning av motorfordon (med vissa undantag). En cyklist får du köra om om det kan ske säkert.',
    'Rige esta señal. ¿Puedes adelantar a un ciclista?|Sí, la prohibición es para vehículos de motor, pero con buena distancia lateral|No, no se puede adelantar a nadie|Solo si el ciclista te hace señas#La prohibición se refiere a adelantar vehículos de motor (con algunas excepciones). A un ciclista puedes adelantarlo si es seguro.',
    'This sign applies. May you overtake a cyclist?|Yes, the ban is for motor vehicles – but with a good side gap|No, nobody may be overtaken|Only if the cyclist waves#The no-overtaking ban covers overtaking motor vehicles (with some exceptions). You may pass a cyclist if it is safe.');
  A('b3_11', 3, 'VMF', 'noUturn',
    'Vad betyder märket?|Förbud mot U-sväng|Förbud mot vänstersväng|Påbjuden körriktning#Du får inte vända i korsningen. Kör vidare och vänd på ett lämpligt och tillåtet ställe.',
    '¿Qué significa esta señal?|Prohibido cambiar de sentido|Prohibido girar a la izquierda|Dirección obligatoria#No puedes cambiar de sentido en el cruce. Sigue y da la vuelta en un lugar adecuado y permitido.',
    'What does the sign mean?|No U-turn|No left turn|Mandatory direction#You may not turn round at the junction. Drive on and turn at a suitable, permitted place.');
  A('b3_12', 3, 'VMF', 'cyclePath',
    'Vad betyder märket?|Påbjuden cykelbana – inte för bilar|Varning för cyklister|Cykelparkering#Ett blått runt märke är ett påbudsmärke. Här är banan för cyklister och normalt moped klass II.',
    '¿Qué significa esta señal?|Carril bici obligatorio: no es para coches|Peligro: ciclistas|Aparcamiento de bicis#Una señal azul redonda es de obligación. La vía es para ciclistas y normalmente ciclomotores clase II.',
    'What does the sign mean?|Mandatory cycle path – not for cars|Warning for cyclists|Bicycle parking#A round blue sign is mandatory. The path is for cyclists and normally class II mopeds.');
  A('b3_13', 3, 'VMF', 'footPath',
    'Vad betyder märket?|Påbjuden gångbana – bara för gående|Varning för gående|Övergångsställe#Banan är bara för gående. Ett övergångsställe har en blå fyrkantig skylt.',
    '¿Qué significa esta señal?|Vía peatonal obligatoria: solo para peatones|Peligro: peatones|Paso de peatones#La vía es solo para peatones. Un paso de peatones lleva una señal azul cuadrada.',
    'What does the sign mean?|Mandatory footpath – pedestrians only|Warning for pedestrians|Pedestrian crossing#The path is for pedestrians only. A pedestrian crossing has a square blue sign.');
  A('b3_14', 3, 'TF', 'motorway',
    'Du kör förbi det här märket. Vilken hastighet gäller om inget annat skyltas?|110 km/h|90 km/h|130 km/h#På motorväg är högsta hastighet 110 km/h, om inte en annan gräns (t.ex. 120) är skyltad (trafikförordningen 9 kap. 1 §).',
    'Pasas junto a esta señal. ¿Qué velocidad rige si no se indica otra?|110 km/h|90 km/h|130 km/h#En autopista el máximo es 110 km/h salvo que se señalice otro límite, p. ej. 120 (trafikförordningen cap. 9, § 1).',
    'You pass this sign. What speed applies unless signed otherwise?|110 km/h|90 km/h|130 km/h#On a motorway the limit is 110 km/h unless another limit (e.g. 120) is signed (Traffic Ordinance ch. 9 s. 1).');
  A('b3_15', 3, 'VMF', 'motorwayEnd',
    'Vad betyder märket?|Motorvägen upphör – andra regler och hastigheter börjar gälla|Motorvägen börjar|Motorvägen är avstängd#Efter märket gäller vanliga regler. Läs nya hastighetsskyltar och räkna med korsningar och mötande trafik.',
    '¿Qué significa esta señal?|Fin de autopista: empiezan otras normas y velocidades|Comienzo de autopista|Autopista cerrada#Tras la señal rigen las normas normales. Mira los nuevos límites y cuenta con cruces y tráfico de frente.',
    'What does the sign mean?|End of motorway – other rules and speeds begin|Start of motorway|Motorway closed#After the sign normal rules apply. Read the new speed signs and expect junctions and oncoming traffic.');
  A('b3_16', 3, 'VMF', 'motortraf',
    'Vad betyder märket?|Motortrafikled – i stort sett motorvägsregler, ofta med mötande trafik|Bilparkering|Bilverkstad#På motortrafikled får du inte vända, backa eller stanna utanför markerade platser, och bara snabba motorfordon får köra där.',
    '¿Qué significa esta señal?|Motortrafikled: casi normas de autopista, a menudo con tráfico de frente|Aparcamiento de coches|Taller mecánico#En una motortrafikled no puedes dar la vuelta, ni marcha atrás, ni parar fuera de zonas señalizadas, y solo circulan vehículos de motor rápidos.',
    'What does the sign mean?|Expressway – mostly motorway rules, often with oncoming traffic|Car park|Car workshop#On an expressway you may not turn, reverse or stop outside marked places, and only fast motor vehicles may use it.');
  A('b3_17', 3, 'TF', 'gangfart',
    'Du kör in förbi det här märket. Hur fort får du köra?|Gångfart|30 km/h|20 km/h#I ett gångfartsområde får du inte köra fortare än gångfart, gående har företräde och du får bara parkera på markerade platser (trafikförordningen 8 kap.).',
    'Entras pasando esta señal. ¿A qué velocidad puedes ir?|A paso de peatón|30 km/h|20 km/h#En una zona de velocidad peatonal no puedes ir más rápido que una persona andando, los peatones tienen prioridad y solo se aparca en plazas marcadas (trafikförordningen cap. 8).',
    'You drive in past this sign. How fast may you go?|Walking pace|30 km/h|20 km/h#In a walking-speed area you may not exceed walking pace, pedestrians have priority and you may only park in marked spaces (Traffic Ordinance ch. 8).');
  A('b3_18', 3, 'VMF', 'deadEnd',
    'Vad betyder märket?|Återvändsväg – vägen leder inte vidare|Förbud mot infart|Sjukhus#Återvändsväg betyder att du måste vända och köra tillbaka.',
    '¿Qué significa esta señal?|Calle sin salida|Prohibido el paso|Hospital#Calle sin salida significa que tendrás que dar la vuelta y volver.',
    'What does the sign mean?|Dead end – the road does not lead on|No entry|Hospital#A dead end means you will have to turn and come back.');
  A('b3_19', 3, 'VMF', 'meeting',
    'Vad betyder märket?|Mötesplats – för att mötas eller släppa förbi, inte för parkering|Motorväg|Parkering i högst en timme#På smala vägar finns mötesplatser. Använd dem för att mötas eller släppa förbi snabbare trafik.',
    '¿Qué significa esta señal?|Apartadero para cruzarse o dejar pasar, no para aparcar|Autopista|Aparcamiento máximo una hora#En las vías estrechas hay apartaderos. Úsalos para cruzarte o dejar pasar a quien va más rápido.',
    'What does the sign mean?|Passing place – for meeting or letting others by, not for parking|Motorway|Parking for at most one hour#Narrow roads have passing places. Use them to meet oncoming traffic or let faster traffic past.');

  // ---------- risk awareness and hazard situations (lv 4–10) ----------
  A('b3_20', 9, 'FYS', null,
    'En boll rullar ut på gatan mellan två parkerade bilar. Vad ska du räkna med?|Att ett barn kan springa efter|Att bollen bara blåste dit|Ingenting, bollen är ofarlig#Ett barn som jagar en boll tittar inte efter bilar. Bromsa och var beredd att stanna.',
    'Una pelota sale rodando a la calle entre dos coches aparcados. ¿Con qué debes contar?|Con que un niño salga corriendo detrás|Con que solo la ha movido el viento|Con nada, la pelota es inofensiva#Un niño que persigue una pelota no mira los coches. Frena y prepárate para parar.',
    'A ball rolls into the street between two parked cars. What should you expect?|That a child may run after it|That the wind just blew it there|Nothing, the ball is harmless#A child chasing a ball does not look for cars. Brake and be ready to stop.');
  A('b3_21', 9, 'FYS', null,
    'En buss står vid en hållplats på andra sidan vägen. Vilken fara är störst?|Att någon springer ut framför bussen för att hinna över|Att bussen backar|Att bussen tutar#Folk som just gått av, särskilt barn, kan springa ut bakom eller framför bussen där du inte ser dem.',
    'Un autobús está en una parada al otro lado de la vía. ¿Cuál es el mayor peligro?|Que alguien cruce corriendo por delante del autobús|Que el autobús dé marcha atrás|Que el autobús pite#La gente que acaba de bajar, sobre todo niños, puede salir corriendo por delante o por detrás del autobús donde no la ves.',
    'A bus stands at a stop on the other side of the road. What is the biggest danger?|Someone running out in front of the bus to cross|The bus reversing|The bus honking#People who just got off, especially children, may run out in front of or behind the bus where you cannot see them.');
  A('b3_22', 9, 'FYS', null,
    'Du ska svänga höger och en lastbil står bredvid dig och ska också svänga. Vad är farligt för cyklister?|Lastbilens döda vinkel – föraren kan inte se cyklisten bredvid|Att lastbilen är hög|Ingenting#Stora fordon har stora döda vinklar. Cyklister och gående bredvid lastbilen syns inte i speglarna.',
    'Vas a girar a la derecha y un camión a tu lado también va a girar. ¿Qué es peligroso para los ciclistas?|El ángulo muerto del camión: el conductor no ve al ciclista a su lado|Que el camión sea alto|Nada#Los vehículos grandes tienen grandes ángulos muertos. Ciclistas y peatones a su lado no aparecen en los espejos.',
    'You are turning right and a lorry next to you is also turning. What is dangerous for cyclists?|The lorry\'s blind spot – the driver cannot see a cyclist alongside|That the lorry is tall|Nothing#Large vehicles have large blind spots. Cyclists and pedestrians beside a lorry do not show in its mirrors.');
  A('b3_23', 4, 'FYS', null,
    'Du ska köra ut i en korsning med dålig sikt åt höger. Hur gör du?|Kryper fram sakta tills du ser, redo att stanna|Kör ut snabbt så du hinner|Tutar och kör#Ge dig tid. Krypkör fram tills du har sikt, och var redo att stanna för trafik du inte sett.',
    'Vas a salir a un cruce con mala visibilidad a la derecha. ¿Cómo lo haces?|Avanzas despacito hasta ver, listo para parar|Sales rápido para que te dé tiempo|Pitas y sales#Tómate tu tiempo. Avanza poco a poco hasta tener visibilidad y prepárate para parar ante tráfico que no habías visto.',
    'You are pulling out at a junction with poor visibility to the right. What do you do?|Creep forward slowly until you can see, ready to stop|Pull out fast to make it|Honk and go#Take your time. Creep forward until you can see, and be ready to stop for traffic you had not seen.');
  A('b3_24', 9, 'FYS', null,
    'Varför ska du titta över axeln innan du byter körfält, trots att du har speglar?|Speglarna har döda vinklar där ett fordon kan döljas|För att träna nacken|Det behövs inte med moderna bilar#Ett fordon eller en cyklist kan finnas i den döda vinkeln. En snabb blick över axeln avslöjar det.',
    '¿Por qué debes mirar por encima del hombro antes de cambiar de carril aunque tengas espejos?|Los espejos tienen ángulos muertos donde puede esconderse un vehículo|Para ejercitar el cuello|No hace falta con coches modernos#Puede haber un vehículo o un ciclista en el ángulo muerto. Un vistazo rápido por encima del hombro lo descubre.',
    'Why should you look over your shoulder before changing lane, even though you have mirrors?|Mirrors have blind spots where a vehicle can hide|To exercise your neck|Not needed in modern cars#A vehicle or cyclist can be in the blind spot. A quick look over the shoulder reveals it.');
  A('b3_25', 9, 'FYS', null,
    'Du kör förbi parkerade bilar i stan. En bil har förardörren nära vägen och någon sitter i den. Vad gör du?|Håller extra avstånd i sidled – dörren kan öppnas|Kör nära för att visa att du kommer|Tutar länge#En dörr som öppnas plötsligt är en vanlig fara, särskilt för cyklister. Lämna utrymme och sänk farten.',
    'Pasas junto a coches aparcados en la ciudad. En uno hay alguien sentado al volante. ¿Qué haces?|Dejas más distancia lateral: puede abrir la puerta|Pasas pegado para que te vea|Pitas largo rato#Una puerta que se abre de golpe es un peligro habitual, sobre todo para ciclistas. Deja espacio y reduce.',
    'You pass parked cars in town. Someone is sitting in the driver\'s seat of one. What do you do?|Keep an extra side gap – the door may open|Drive close to show you are coming|Honk for a long time#A door opening suddenly is a common danger, especially for cyclists. Leave room and slow down.');
  A('b3_26', 9, 'FYS', null,
    'Vad menas med "att ha en säkerhetsmarginal" när du kör?|Att lämna tid och utrymme så att du hinner reagera om något oväntat händer|Att alltid köra under 30 km/h|Att ha bilbälte#Säkerhetsmarginaler (fart, avstånd, uppmärksamhet) ger dig tid att rätta till dina egna och andras misstag.',
    '¿Qué significa «tener un margen de seguridad» al conducir?|Dejar tiempo y espacio para poder reaccionar si pasa algo inesperado|Ir siempre por debajo de 30 km/h|Llevar el cinturón#Los márgenes de seguridad (velocidad, distancia, atención) te dan tiempo para corregir tus errores y los de los demás.',
    'What does "keeping a safety margin" mean when driving?|Leaving time and space to react if something unexpected happens|Always driving below 30 km/h|Wearing a seat belt#Safety margins (speed, distance, attention) give you time to correct your own and others\' mistakes.');
  A('b3_27', 9, 'FYS', null,
    'Vad är den vanligaste orsaken till att unga förare kör av vägen?|För hög fart i förhållande till förmåga och väglag|Fel på bilen|Dåliga vägskyltar#Singelolyckor beror ofta på att föraren kör för fort för situationen och tappar kontrollen, t.ex. i en kurva.',
    '¿Cuál es la causa más habitual de que los conductores jóvenes se salgan de la vía?|Velocidad demasiado alta para su habilidad y el estado del firme|Averías del coche|Señales mal puestas#Los accidentes de un solo vehículo suelen deberse a ir demasiado rápido para la situación y perder el control, p. ej. en una curva.',
    'What is the most common reason young drivers run off the road?|Too high a speed for their skill and the road conditions|A fault in the car|Poor road signs#Single-vehicle crashes are often caused by going too fast for the situation and losing control, e.g. in a bend.');
  A('b3_28', 5, 'FYS', null,
    'Hur ska du ta en skarp kurva?|Sänk farten före kurvan och kör jämnt genom den|Bromsa hårt mitt i kurvan|Öka farten in i kurvan#Bromsa medan bilen går rakt. Inbromsning mitt i kurvan kan få bilen att sladda.',
    '¿Cómo tomas una curva cerrada?|Reduces antes de la curva y la recorres de forma suave|Frenas fuerte en mitad de la curva|Aceleras al entrar#Frena mientras el coche va recto. Frenar en plena curva puede hacer que derrape.',
    'How should you take a sharp bend?|Slow down before the bend and drive smoothly through it|Brake hard in the middle of the bend|Speed up into the bend#Brake while the car is straight. Braking in the middle of the bend can make it skid.');
  A('b3_29', 5, 'FYS', null,
    'Du ser bromsljus långt fram på motorvägen. Vad gör du?|Släpper gasen direkt och ökar avståndet|Väntar tills bilen framför dig bromsar|Byter körfält och ökar farten#Titta långt fram. Ju tidigare du reagerar, desto mjukare kan du sakta in och desto mindre är risken att bli påkörd bakifrån.',
    'Ves luces de freno lejos en la autopista. ¿Qué haces?|Sueltas el acelerador enseguida y amplías la distancia|Esperas a que frene el coche de delante|Cambias de carril y aceleras#Mira lejos. Cuanto antes reacciones, más suave podrás frenar y menos riesgo hay de que te golpeen por detrás.',
    'You see brake lights far ahead on the motorway. What do you do?|Lift off at once and increase your gap|Wait until the car in front brakes|Change lane and speed up#Look far ahead. The earlier you react, the more gently you can slow down and the lower the risk of being hit from behind.');
  A('b3_30', 6, 'FYS', null,
    'En bil ligger mycket nära bakom dig. Vad är klokast?|Öka avståndet framåt och släpp förbi när det går|Bromsa till för att varna|Öka farten#Med en bil tätt bakom behöver du mer utrymme framåt, så att du kan bromsa mjukt. Låt den köra om.',
    'Un coche va muy pegado detrás de ti. ¿Qué es lo más sensato?|Aumentar la distancia con el de delante y dejarle pasar cuando se pueda|Dar un frenazo para avisarle|Acelerar#Con alguien pegado detrás necesitas más espacio delante para frenar suave. Déjale adelantar.',
    'A car is driving very close behind you. What is wisest?|Increase your gap ahead and let it pass when you can|Brake sharply to warn it|Speed up#With someone close behind you need more room ahead so you can brake gently. Let them overtake.');
  A('b3_31', 6, 'FYS', null,
    'Du tänker köra om en lastbil på en landsväg. Vad är viktigast före?|Att du ser tillräckligt långt fram och hinner tillbaka säkert|Att lastbilen kör fort|Att du tutar#En omkörning tar längre tid och sträcka än man tror. Är du osäker – avstå.',
    'Piensas adelantar a un camión en una carretera. ¿Qué es lo más importante antes?|Ver lo bastante lejos y poder volver a tu carril con seguridad|Que el camión vaya rápido|Pitar#Un adelantamiento lleva más tiempo y distancia de lo que parece. Si dudas, no lo hagas.',
    'You plan to overtake a lorry on a country road. What matters most first?|That you can see far enough and return safely|That the lorry is fast|That you honk#An overtake takes more time and distance than people think. If unsure, do not.');
  A('b3_32', 8, 'FYS', null,
    'Det börjar regna efter en lång torr period. Varför blir vägen extra hal?|Damm, gummi och olja på vägen blandas med vattnet|Regnet gör asfalten mjuk|Det blir inte halare#De första minuterna av regn efter torka gör vägen hal. Sänk farten och öka avståndet.',
    'Empieza a llover tras un largo periodo seco. ¿Por qué resbala tanto la carretera?|El polvo, la goma y el aceite se mezclan con el agua|La lluvia ablanda el asfalto|No resbala más#Los primeros minutos de lluvia tras la sequía dejan la vía resbaladiza. Reduce y aumenta la distancia.',
    'It starts raining after a long dry spell. Why is the road extra slippery?|Dust, rubber and oil on the road mix with the water|The rain softens the asphalt|It is not more slippery#The first minutes of rain after a dry spell make the road slippery. Slow down and increase your gap.');
  A('b3_33', 8, 'FYS', null,
    'Det är plusgrader på dagen men kallt på natten under våren. Var finns risken för halka på morgonen?|Där smältvatten har frusit, t.ex. i skugga och på broar|Bara på grusvägar|Ingenstans, det är vår#Smältvatten fryser på natten. På morgonen kan det vara isfläckar där solen inte når.',
    'En primavera hace temperaturas positivas de día pero frío de noche. ¿Dónde hay riesgo de hielo por la mañana?|Donde el agua de deshielo se ha congelado, p. ej. a la sombra y en puentes|Solo en caminos de grava|En ningún sitio, ya es primavera#El agua del deshielo se congela por la noche. Por la mañana puede haber placas de hielo donde no llega el sol.',
    'In spring it is above zero by day but cold at night. Where is the morning risk of ice?|Where meltwater has frozen, e.g. in shade and on bridges|Only on gravel roads|Nowhere, it is spring#Meltwater freezes at night. In the morning there can be icy patches where the sun does not reach.');
  A('b3_34', 8, 'FYS', null,
    'Du kör i mörker och ser ljus från en mötande bil bakom ett krön. Vad gör du?|Byter till halvljus i tid så du inte bländar|Behåller helljuset tills ni möts|Stänger av alla lyktor#Blända av innan den mötande kommer fram, så att ingen av er blir bländad.',
    'Conduces de noche y ves luces de un coche que viene tras un cambio de rasante. ¿Qué haces?|Pones las cortas a tiempo para no deslumbrar|Mantienes las largas hasta cruzaros|Apagas todas las luces#Cambia a cortas antes de que aparezca el otro para que nadie quede deslumbrado.',
    'You drive at night and see the glow of an oncoming car behind a crest. What do you do?|Dip to low beam in time so you do not dazzle|Keep main beam until you meet|Switch off all lights#Dip before the oncoming car appears so that neither of you is dazzled.');
  A('b3_35', 10, 'FYS', null,
    'Ett djur hoppar plötsligt ut framför bilen i hög fart. Vad är oftast säkrast?|Bromsa kraftigt och håll kursen, undvik tvära ryck i ratten|Väja kraftigt ut i mötande körfält|Gasa för att hinna förbi#Tvära undanmanövrer kan få dig att krocka med mötande eller köra av vägen. Bromsa hårt rakt fram.',
    'Un animal salta de repente delante del coche a gran velocidad. ¿Qué suele ser lo más seguro?|Frenar fuerte manteniendo la trayectoria, sin volantazos|Esquivar bruscamente hacia el carril contrario|Acelerar para pasar antes#Un volantazo puede llevarte a chocar de frente o salirte de la vía. Frena fuerte en línea recta.',
    'An animal suddenly jumps out in front of you at high speed. What is usually safest?|Brake hard and hold your course, avoid sharp steering|Swerve hard into the oncoming lane|Accelerate to get past#Sharp swerves can put you into oncoming traffic or off the road. Brake hard in a straight line.');
  A('b3_36', 10, 'FYS', null,
    'Du ser ett viltstängsel ta slut längs vägen. Vad betyder det för risken?|Vilt kan ta sig upp på vägen just där stängslet slutar|Risken försvinner|Det betyder att vägen slutar#Djur följer ofta stängslet och kommer upp på vägen vid dess ände. Var extra uppmärksam där.',
    'Ves que termina la valla para animales junto a la carretera. ¿Qué implica para el riesgo?|Los animales pueden entrar en la vía justo donde acaba la valla|El riesgo desaparece|Que la carretera termina#Los animales suelen seguir la valla y salen a la vía en su extremo. Presta especial atención ahí.',
    'You see a wildlife fence end beside the road. What does that mean for the risk?|Animals can get onto the road right where the fence ends|The risk disappears|The road ends#Animals often follow the fence and reach the road at its end. Be extra alert there.');
  A('b3_37', 4, 'FYS', null,
    'Du kör på huvudled och en bil närmar sig snabbt från en sidoväg med väjningsplikt. Vad gör du?|Är beredd att bromsa – du kan inte vara säker på att den stannar|Behåller farten, du har företräde|Tutar och accelererar#Att ha företräde skyddar dig inte. Läs av andra trafikanter och var redo om någon gör fel.',
    'Vas por vía prioritaria y un coche se acerca rápido desde una lateral con ceda el paso. ¿Qué haces?|Te preparas para frenar: no puedes estar seguro de que pare|Mantienes la velocidad, tienes preferencia|Pitas y aceleras#Tener preferencia no te protege. Observa a los demás y prepárate por si alguien se equivoca.',
    'You are on a priority road and a car is approaching fast from a side road with give way. What do you do?|Get ready to brake – you cannot be sure it will stop|Keep your speed, you have priority|Honk and accelerate#Having priority does not protect you. Read other road users and be ready if someone makes a mistake.');
  A('b3_38', 4, 'FYS', null,
    'Varför är det farligt att svänga vänster framför en mötande motorcykel?|Den är smal och svår att bedöma, och kan komma fortare än du tror|Motorcyklar får inte köra rakt fram|Det är inte farligare än med en bil#Motorcyklar syns sämre och farten är svår att bedöma. Vänta hellre en extra gång.',
    '¿Por qué es peligroso girar a la izquierda delante de una moto que viene de frente?|Es estrecha, difícil de calcular y puede venir más rápido de lo que crees|Las motos no pueden ir rectas|No es más peligroso que con un coche#Las motos se ven peor y su velocidad es difícil de juzgar. Mejor esperar un poco más.',
    'Why is it dangerous to turn left in front of an oncoming motorcycle?|It is narrow, hard to judge and may be faster than you think|Motorcycles may not go straight on|It is no more dangerous than a car#Motorcycles are harder to see and their speed is hard to judge. Better to wait once more.');
  A('b3_39', 4, 'FYS', null,
    'Vid ett obevakat övergångsställe står en bil stilla i körfältet bredvid. Vad ska du anta?|Att den har stannat för en gående du inte ser|Att den har motorstopp|Att du kan köra om den#En stillastående bil kan dölja en gående. Därför är det dessutom förbjudet att köra om strax före ett obevakat övergångsställe.',
    'En un paso de peatones sin semáforo hay un coche parado en el carril de al lado. ¿Qué debes suponer?|Que ha parado por un peatón que tú no ves|Que se le ha calado|Que puedes adelantarlo#Un coche parado puede tapar a un peatón. Por eso, además, está prohibido adelantar justo antes de un paso no regulado.',
    'At an uncontrolled pedestrian crossing a car is stopped in the next lane. What should you assume?|That it has stopped for a pedestrian you cannot see|That it has stalled|That you may overtake it#A stopped car can hide a pedestrian. That is also why overtaking just before an uncontrolled crossing is forbidden.');
  A('b3_40', 9, 'FYS', null,
    'Hur långt fram bör du ha blicken när du kör på landsväg?|Långt fram, och växla mellan när och fjärran och speglarna|Precis framför motorhuven|På hastighetsmätaren#En aktiv blick långt fram ger dig tid att upptäcka risker. Kolla också speglarna regelbundet.',
    '¿Hasta dónde debes mirar cuando conduces por carretera?|Lejos, alternando cerca, lejos y espejos|Justo delante del capó|Al velocímetro#Una mirada activa y lejana te da tiempo para detectar riesgos. Mira también los espejos con regularidad.',
    'How far ahead should you look when driving on a country road?|Far ahead, switching between near, far and the mirrors|Right in front of the bonnet|At the speedometer#An active, far-reaching gaze gives you time to spot risks. Also check the mirrors regularly.');
  A('b3_41', 9, 'FYS', null,
    'Varför har nya förare ofta svårt att upptäcka faror i tid?|De har inte hunnit lära sig vad som brukar hända i trafiken|De ser sämre än äldre|De kör alltid för långsamt#Erfarenhet lär dig känna igen tidiga tecken på faror. Därför är träning med handledare och riskutbildning viktiga.',
    '¿Por qué a los conductores nuevos les cuesta ver los peligros a tiempo?|Aún no han aprendido lo que suele pasar en el tráfico|Ven peor que los mayores|Siempre van demasiado despacio#La experiencia te enseña a reconocer señales tempranas de peligro. Por eso importan las prácticas con handledare y la riskutbildning.',
    'Why do new drivers often struggle to spot hazards in time?|They have not yet learned what usually happens in traffic|Their eyesight is worse|They always drive too slowly#Experience teaches you to recognise early signs of danger. That is why supervised practice and risk education matter.');
  A('b3_42', 10, 'FYS', null,
    'Vad gör bilbältet vid en krock?|Håller kvar dig i sätet så att krockkuddar och kaross skyddar dig|Ingenting i låg fart|Ersätter krockkudden#Utan bälte kastas du framåt med full kraft, även i stadsfart. Krockkudden är byggd för att fungera tillsammans med bältet.',
    '¿Qué hace el cinturón en un choque?|Te sujeta al asiento para que los airbags y la carrocería te protejan|Nada a baja velocidad|Sustituye al airbag#Sin cinturón sales despedido hacia delante con toda la fuerza, incluso a velocidad urbana. El airbag está diseñado para funcionar junto al cinturón.',
    'What does the seat belt do in a crash?|Keeps you in your seat so the airbags and body shell can protect you|Nothing at low speed|Replaces the airbag#Without a belt you are thrown forward with full force, even at town speeds. The airbag is designed to work together with the belt.');
  A('b3_43', 10, 'FYS', null,
    'Varför ska nackskyddet (nackstödet) vara rätt inställt?|För att minska risken för nackskada (whiplash) vid påkörning bakifrån|För att det ska vara skönt att sova|Det har ingen betydelse#Nackstödets överkant bör vara i höjd med huvudets överkant och nära bakhuvudet.',
    '¿Por qué debe estar bien ajustado el reposacabezas?|Para reducir el riesgo de latigazo cervical en un alcance por detrás|Para dormir cómodo|No importa#El borde superior del reposacabezas debe quedar a la altura de la parte alta de la cabeza y cerca de la nuca.',
    'Why should the head restraint be correctly adjusted?|To reduce the risk of whiplash in a rear-end collision|So it is comfortable to sleep|It does not matter#The top of the head restraint should be level with the top of your head and close to the back of it.');
  A('b3_44', 10, 'FYS', null,
    'Du kommer till en olycksplats där en bil står på vägen. Var parkerar du din egen bil?|En bit före olycksplatsen, så att den skyddar och syns, med varningsblinkers|Mitt i olyckan|Långt efter olyckan#Din bil kan skydda platsen mot trafiken bakifrån. Sätt på varningsblinkers, ta på väst och sätt ut varningstriangel.',
    'Llegas a un accidente con un coche parado en la vía. ¿Dónde dejas tu coche?|Un poco antes del accidente, protegiendo y visible, con las luces de emergencia|En medio del accidente|Mucho después del accidente#Tu coche puede proteger el lugar del tráfico que viene por detrás. Pon las luces de emergencia, el chaleco y el triángulo.',
    'You arrive at a crash where a car is stopped on the road. Where do you park your own car?|A little before the crash, protecting it and visible, with hazard lights on|In the middle of the crash|Far beyond the crash#Your car can shield the scene from traffic behind. Put on hazard lights and a vest and set out the warning triangle.');
  A('b3_45', 10, 'FYS', null,
    'När ringer du 112 vid en olycka?|Så snart du har skyddat platsen och sett om någon är skadad|Först efter att du gett första hjälpen i en timme|Bara om polisen redan är där#Larma tidigt. Berätta var du är, vad som hänt och hur många som är skadade. Följ larmoperatörens råd.',
    '¿Cuándo llamas al 112 en un accidente?|En cuanto hayas protegido el lugar y visto si hay heridos|Tras una hora de primeros auxilios|Solo si la policía ya está allí#Avisa pronto. Di dónde estás, qué ha pasado y cuántos heridos hay. Sigue los consejos del operador.',
    'When do you call 112 at a crash?|As soon as you have protected the scene and seen if anyone is hurt|After an hour of first aid|Only if the police are already there#Call early. Say where you are, what happened and how many are hurt. Follow the operator\'s advice.');
})();
