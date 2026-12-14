// Körkort Family – extra questions, batch 3: the new signs (signs-b3.js) and risk awareness / hazard situations.
// Same format and rules as questions-b1.js. Ids b3_.. are stored progress keys: edit in place, never renumber.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- new signs (lv 2 warning, lv 3 prohibition/mandatory/information) ----------
  A('b3_01', 2, 'VMF', 'kryss',
    'Du ser det här märket. Vad gäller?|Plankorsning, tåget har företräde|Korsning där högerregeln gäller för alla|Förbud mot all trafik med fordon#Kryssmärket står direkt före en plankorsning. Ett tåg kan inte väja eller stanna snabbt.',
    'Ves esta señal. ¿Qué se aplica?|Paso a nivel: el tren tiene preferencia|Cruce con prioridad a la derecha para todos|Prohibido todo el tráfico de vehículos#La cruz de San Andrés está justo antes de un paso a nivel. Un tren no puede esquivar ni frenar rápido.',
    'You see this sign. What applies?|Level crossing, the train has priority|Junction where the right-hand rule applies|No vehicle traffic at all#The St Andrew\'s cross stands right before a level crossing. A train cannot swerve or stop quickly.');
  A('b3_02', 2, 'VMF', 'warnTrain',
    'Vad varnar märket för?|En järnvägskorsning utan bommar|En järnvägsstation längre fram|En korsning med spårvagn med bommar#Utan bommar måste du själv titta och lyssna efter tåg. Sänk farten.',
    '¿De qué avisa esta señal?|De un paso a nivel sin barreras|De una estación de tren cercana|De un cruce de tranvía con barreras#Sin barreras tienes que mirar y escuchar tú mismo si viene un tren. Reduce la velocidad.',
    'What does the sign warn of?|A level crossing with no barriers|A railway station further on|A tram crossing that has barriers#Without barriers you must look and listen for trains yourself. Slow down.');
  A('b3_03', 2, 'VMF', 'warnBump',
    'Vad varnar märket för?|Farthinder, t.ex. ett gupp|Ojämn väg på grund av tjäle|Ett backkrön med skymd sikt#Farthinder byggs för att få ned farten. Sänk farten i tid.',
    '¿De qué avisa esta señal?|Un reductor de velocidad, como un badén|De firme irregular por heladas|De un cambio de rasante sin visibilidad#Los reductores se construyen para bajar la velocidad. Frena a tiempo.',
    'What does the sign warn of?|A speed hump|An uneven road due to frost|A hill crest with no view#Speed humps are built to bring speed down. Slow down in time.');
  A('b3_04', 2, 'VMF', 'warnCycle',
    'Vad varnar märket för?|Cyklister och mopedister|Påbjuden cykelbana här|Cykeltävling på vägen idag#Märket står där cyklister ofta korsar. Var beredd att sakta in.',
    '¿De qué avisa esta señal?|Ciclistas y ciclomotores|Carril bici obligatorio|Carrera ciclista en la vía#La señal está donde los ciclistas suelen cruzar. Prepárate para frenar.',
    'What does the sign warn of?|Cyclists and moped riders|Mandatory cycle path here|Cycle race on the road today#The sign stands where cyclists often cross. Be ready to slow down.');
  A('b3_05', 2, 'VMF', 'warnQueue',
    'Du kör i 110 km/h och ser det här märket. Vad gör du?|Sänker farten och är beredd på kö|Byter till vänster körfält och ökar|Ingenting, det gäller bara lastbilar#Varning för kö: trafiken kan stå still längre fram. Upphinnandeolyckor i kö är vanliga.',
    'Vas a 110 km/h y ves esta señal. ¿Qué haces?|Reduces y te preparas para una cola|Pasas al carril izquierdo y aceleras|Nada, es solo para camiones#Peligro de retenciones: el tráfico puede estar parado más adelante. Los alcances en colas son frecuentes.',
    'You are doing 110 km/h and see this sign. What do you do?|Slow down and expect a queue|Move to the left lane and speed up|Nothing, it is only for lorries#Warning for queues: traffic may be stopped ahead. Rear-end crashes in queues are common.');
  A('b3_06', 2, 'VMF', 'warnSignals',
    'Vad varnar märket för?|Trafiksignal längre fram|Järnvägskorsning med bommar|Vägarbete med flaggvakt#Märket står där en trafiksignal kan komma överraskande, t.ex. efter en kurva.',
    '¿De qué avisa esta señal?|De un semáforo más adelante|De un paso a nivel con barreras|De obras con señalista#La señal se pone donde un semáforo puede sorprender, p. ej. tras una curva.',
    'What does the sign warn of?|Traffic signals ahead|A level crossing with barriers|Roadworks with a flagger#The sign is used where signals may come as a surprise, e.g. after a bend.');
  A('b3_07', 2, 'VMF', 'warnCross',
    'Du ser det här märket på en landsväg. Vad är troligast i korsningen?|Vanliga regler, ofta högerregeln|Du kör på huvudled och har företräde|Korsningen har trafiksignaler#Varning för vägkorsning används där ingen har huvudled. Räkna med att du ska väja för trafik från höger.',
    'Ves esta señal en una carretera. ¿Qué es lo más probable en el cruce?|Normas generales, a menudo la derecha|Vas por vía prioritaria y tienes preferencia|El cruce tiene semáforos#Esta señal se usa donde nadie tiene vía prioritaria. Cuenta con ceder a quien venga por la derecha.',
    'You see this sign on a country road. What is most likely at the junction?|Normal rules, often the right-hand rule|You are on a priority road with priority|The junction has traffic lights#Warning for crossroads is used where nobody has priority. Expect to give way to traffic from the right.');
  A('b3_08', 2, 'VMF', 'warnSide',
    'Vad betyder märket?|Korsning där sidovägarna väjer|Korsning där högerregeln gäller|Återvändsväg till höger och vänster#Den tjocka linjen är din väg. De som kommer från sidovägarna ska väja – men var ändå uppmärksam.',
    '¿Qué significa esta señal?|Cruce donde ceden las vías laterales|Cruce con prioridad a la derecha|Calles sin salida a ambos lados de la vía#La línea gruesa es tu vía. Los de las laterales deben ceder, pero mantente atento.',
    'What does the sign mean?|Junction where side roads give way|Junction with the right-hand rule|Dead ends to the right and the left#The thick line is your road. Side-road traffic must give way – but stay alert.');
  A('b3_09', 3, 'VMF', 'noOvertake',
    'Vad betyder märket?|Förbud mot omkörning|Förbud mot motorfordon|Varning för mötande trafik#Förbudet gäller fram till märket "slut på förbud mot omkörning", eller den sträcka som en tilläggstavla anger.',
    '¿Qué significa esta señal?|Prohibido adelantar|Prohibido el paso a vehículos de motor|Peligro: tráfico de frente#La prohibición dura hasta la señal de fin de prohibición de adelantar, o el tramo que indique un panel complementario.',
    'What does the sign mean?|No overtaking|No motor vehicles|Warning for oncoming traffic#The ban lasts until the "end of no overtaking" sign, or for the distance shown on a plate.');
  A('b3_10', 3, 'VMF', 'noOvertake',
    'Det här märket gäller. Får du köra om en cyklist?|Ja, om det kan ske säkert|Nej, ingen får köras om|Bara om cyklisten vinkar förbi dig#Förbud mot omkörning gäller omkörning av motorfordon (med vissa undantag). En cyklist får du köra om om det kan ske säkert.',
    'Rige esta señal. ¿Puedes adelantar a un ciclista?|Sí, si se puede hacer con seguridad|No, no se puede adelantar a nadie|Solo si el ciclista te hace señas#La prohibición se refiere a adelantar vehículos de motor (con algunas excepciones). A un ciclista puedes adelantarlo si es seguro.',
    'This sign applies. May you overtake a cyclist?|Yes, if it can be done safely|No, nobody may be overtaken|Only if the cyclist waves you past#The no-overtaking ban covers overtaking motor vehicles (with some exceptions). You may pass a cyclist if it is safe.');
  A('b3_11', 3, 'VMF', 'noUturn',
    'Vad betyder märket?|Förbud mot U-sväng|Förbud mot vänstersväng|Påbjuden körriktning#Du får inte vända i korsningen. Kör vidare och vänd på ett lämpligt och tillåtet ställe.',
    '¿Qué significa esta señal?|Prohibido cambiar de sentido|Prohibido girar a la izquierda|Dirección obligatoria#No puedes cambiar de sentido en el cruce. Sigue y da la vuelta en un lugar adecuado y permitido.',
    'What does the sign mean?|No U-turn|No left turn|Mandatory direction#You may not turn round at the junction. Drive on and turn at a suitable, permitted place.');
  A('b3_12', 3, 'VMF', 'cyclePath',
    'Vad betyder märket?|Påbjuden cykelbana|Varning för cyklister|Parkering för cyklar#Ett blått runt märke är ett påbudsmärke. Här är banan för cyklister och normalt moped klass II.',
    '¿Qué significa esta señal?|Carril bici obligatorio|Peligro: ciclistas|Aparcamiento de bicis#Una señal azul redonda es de obligación. La vía es para ciclistas y normalmente ciclomotores clase II.',
    'What does the sign mean?|Mandatory cycle path|Warning for cyclists|Bicycle parking#A round blue sign is mandatory. The path is for cyclists and normally class II mopeds.');
  A('b3_13', 3, 'VMF', 'footPath',
    'Vad betyder märket?|Påbjuden gångbana|Varning för gående|Övergångsställe här#Banan är bara för gående. Ett övergångsställe har en blå fyrkantig skylt.',
    '¿Qué significa esta señal?|Vía peatonal obligatoria|Peligro: peatones cerca|Paso de peatones#La vía es solo para peatones. Un paso de peatones lleva una señal azul cuadrada.',
    'What does the sign mean?|Mandatory footpath|Warning for pedestrians|Pedestrian crossing#The path is for pedestrians only. A pedestrian crossing has a square blue sign.');
  A('b3_14', 3, 'TF', 'motorway',
    'Du kör förbi det här märket. Vilken hastighet gäller om inget annat skyltas?|110 km/h|90 km/h|130 km/h#På motorväg är högsta hastighet 110 km/h, om inte en annan gräns (t.ex. 120) är skyltad (trafikförordningen 9 kap. 1 §).',
    'Pasas junto a esta señal. ¿Qué velocidad rige si no se indica otra?|110 km/h|90 km/h|130 km/h#En autopista el máximo es 110 km/h salvo que se señalice otro límite, p. ej. 120 (trafikförordningen cap. 9, § 1).',
    'You pass this sign. What speed applies unless signed otherwise?|110 km/h|90 km/h|130 km/h#On a motorway the limit is 110 km/h unless another limit (e.g. 120) is signed (Traffic Ordinance ch. 9 s. 1).');
  A('b3_15', 3, 'VMF', 'motorwayEnd',
    'Vad betyder märket?|Motorväg upphör|Motorväg börjar|Motorvägen är avstängd#Efter märket gäller vanliga regler. Läs nya hastighetsskyltar och räkna med korsningar och mötande trafik.',
    '¿Qué significa esta señal?|Fin de autopista|Comienzo de autopista|Autopista cerrada#Tras la señal rigen las normas normales. Mira los nuevos límites y cuenta con cruces y tráfico de frente.',
    'What does the sign mean?|End of motorway|Start of motorway|Motorway closed#After the sign normal rules apply. Read the new speed signs and expect junctions and oncoming traffic.');
  A('b3_16', 3, 'VMF', 'motortraf',
    'Vad betyder märket?|Motortrafikled|Parkering för bilar|Bilverkstad i närheten#På motortrafikled får du inte vända, backa eller stanna utanför markerade platser, och bara snabba motorfordon får köra där.',
    '¿Qué significa esta señal?|Motortrafikled (vía rápida)|Aparcamiento solo para coches|Taller mecánico cercano#En una motortrafikled no puedes dar la vuelta, ni marcha atrás, ni parar fuera de zonas señalizadas, y solo circulan vehículos de motor rápidos.',
    'What does the sign mean?|Expressway (motortrafikled)|Car park for cars only here|Car repair workshop nearby#On an expressway you may not turn, reverse or stop outside marked places, and only fast motor vehicles may use it.');
  A('b3_17', 3, 'TF', 'gangfart',
    'Du kör in förbi det här märket. Hur fort får du köra?|Gångfart|Högst 30 km/h|Högst 20 km/h#I ett gångfartsområde får du inte köra fortare än gångfart, gående har företräde och du får bara parkera på markerade platser (trafikförordningen 8 kap.).',
    'Entras pasando esta señal. ¿A qué velocidad puedes ir?|A paso de peatón|Como máximo 30 km/h|Como máximo 20 km/h#En una zona de velocidad peatonal no puedes ir más rápido que una persona andando, los peatones tienen prioridad y solo se aparca en plazas marcadas (trafikförordningen cap. 8).',
    'You drive in past this sign. How fast may you go?|Walking pace|At most 30 km/h|At most 20 km/h#In a walking-speed area you may not exceed walking pace, pedestrians have priority and you may only park in marked spaces (Traffic Ordinance ch. 8).');
  A('b3_18', 3, 'VMF', 'deadEnd',
    'Vad betyder märket?|Återvändsväg|Förbud mot infart|Sjukhus#Återvändsväg betyder att du måste vända och köra tillbaka.',
    '¿Qué significa esta señal?|Calle sin salida|Prohibido el paso|Hospital#Calle sin salida significa que tendrás que dar la vuelta y volver.',
    'What does the sign mean?|Dead end|No entry|Hospital#A dead end means you will have to turn and come back.');
  A('b3_19', 3, 'VMF', 'meeting',
    'Vad betyder märket?|Mötesplats|Motorväg|Parkering högst en timme#På smala vägar finns mötesplatser. Använd dem för att mötas eller släppa förbi snabbare trafik.',
    '¿Qué significa esta señal?|Apartadero|Autopista|Aparcamiento máximo una hora#En las vías estrechas hay apartaderos. Úsalos para cruzarte o dejar pasar a quien va más rápido.',
    'What does the sign mean?|Passing place|Motorway|Parking for at most one hour#Narrow roads have passing places. Use them to meet oncoming traffic or let faster traffic past.');

  // ---------- risk awareness and hazard situations (lv 4–10) ----------
  A('b3_20', 9, 'FYS', null,
    'En boll rullar ut på gatan mellan två parkerade bilar. Vad ska du räkna med?|Att ett barn kan springa efter|Att bollen bara blåste ut dit|Ingenting, bollen är ofarlig#Ett barn som jagar en boll tittar inte efter bilar. Bromsa och var beredd att stanna.',
    'Una pelota sale rodando a la calle entre dos coches aparcados. ¿Con qué debes contar?|Que un niño salga corriendo detrás|Que solo la ha movido el viento|Con nada, la pelota es inofensiva#Un niño que persigue una pelota no mira los coches. Frena y prepárate para parar.',
    'A ball rolls into the street between two parked cars. What should you expect?|That a child may run after it|That the wind just blew it there|Nothing, the ball is harmless#A child chasing a ball does not look for cars. Brake and be ready to stop.');
  A('b3_21', 9, 'FYS', null,
    'En buss står vid en hållplats på andra sidan vägen. Vilken fara är störst?|Att någon springer ut framför bussen|Att bussen backar ut från hållplatsen|Att bussen kör ut utan att blinka#Folk som just gått av, särskilt barn, kan springa ut bakom eller framför bussen där du inte ser dem.',
    'Un autobús está en una parada al otro lado de la vía. ¿Cuál es el mayor peligro?|Que alguien salga corriendo por delante|Que el autobús salga marcha atrás|Que el autobús arranque sin señalizar#La gente que acaba de bajar, sobre todo niños, puede salir corriendo por delante o por detrás del autobús donde no la ves.',
    'A bus stands at a stop on the other side of the road. What is the biggest danger?|Someone running out in front of it|The bus reversing out of the stop|The bus pulling out without signalling#People who just got off, especially children, may run out in front of or behind the bus where you cannot see them.');
  A('b3_22', 9, 'FYS', null,
    'Du ska svänga höger och en lastbil står bredvid dig och ska också svänga. Vad är farligt för cyklister?|Lastbilens döda vinkel|Att lastbilen svänger långsamt|Att lastbilen skymmer trafikljuset#Stora fordon har stora döda vinklar. Cyklister och gående bredvid lastbilen syns inte i speglarna.',
    'Vas a girar a la derecha y un camión a tu lado también va a girar. ¿Qué es peligroso para los ciclistas?|El ángulo muerto del camión|Que el camión gire despacio|Que el camión tape el semáforo#Los vehículos grandes tienen grandes ángulos muertos. Ciclistas y peatones a su lado no aparecen en los espejos.',
    'You are turning right and a lorry next to you is also turning. What is dangerous for cyclists?|The lorry\'s blind spot|The lorry turning slowly|The lorry hiding the traffic light#Large vehicles have large blind spots. Cyclists and pedestrians beside a lorry do not show in its mirrors.');
  A('b3_23', 4, 'FYS', null,
    'Du ska köra ut i en korsning med dålig sikt åt höger. Hur gör du?|Kryper fram sakta tills du ser|Kör ut snabbt innan någon hinner komma|Tutar och kör ut i normal fart#Ge dig tid. Krypkör fram tills du har sikt, och var redo att stanna för trafik du inte sett.',
    'Vas a salir a un cruce con mala visibilidad a la derecha. ¿Cómo lo haces?|Avanzas despacio hasta ver|Sales rápido antes de que llegue alguien|Pitas y sales a velocidad normal#Tómate tu tiempo. Avanza poco a poco hasta tener visibilidad y prepárate para parar ante tráfico que no habías visto.',
    'You are pulling out at a junction with poor visibility to the right. What do you do?|Creep forward until you can see|Pull out fast before anyone comes|Honk and pull out at normal speed#Take your time. Creep forward until you can see, and be ready to stop for traffic you had not seen.');
  A('b3_24', 9, 'FYS', null,
    'Varför ska du titta över axeln innan du byter körfält, trots att du har speglar?|Speglarna har döda vinklar|Speglarna visar avstånd fel i mörker|Det behövs bara om bilen saknar sidospeglar#Ett fordon eller en cyklist kan finnas i den döda vinkeln. En snabb blick över axeln avslöjar det.',
    '¿Por qué debes mirar por encima del hombro antes de cambiar de carril aunque tengas espejos?|Los espejos tienen ángulos muertos|Los espejos engañan con la distancia de noche|Solo hace falta si no hay retrovisores laterales#Puede haber un vehículo o un ciclista en el ángulo muerto. Un vistazo rápido por encima del hombro lo descubre.',
    'Why should you look over your shoulder before changing lane, even though you have mirrors?|Mirrors have blind spots|Mirrors misjudge distance at night|Only needed if the car lacks side mirrors#A vehicle or cyclist can be in the blind spot. A quick look over the shoulder reveals it.');
  A('b3_25', 9, 'FYS', null,
    'Du kör förbi parkerade bilar i stan. En bil har förardörren nära vägen och någon sitter i den. Vad gör du?|Håller extra avstånd i sidled|Kör nära för att visa att du kommer|Tutar länge för att varna personen#En dörr som öppnas plötsligt är en vanlig fara, särskilt för cyklister. Lämna utrymme och sänk farten.',
    'Pasas junto a coches aparcados en la ciudad. En uno hay alguien sentado al volante. ¿Qué haces?|Dejas más distancia lateral|Pasas pegado para que te vea|Pitas largo rato para avisarle#Una puerta que se abre de golpe es un peligro habitual, sobre todo para ciclistas. Deja espacio y reduce.',
    'You pass parked cars in town. Someone is sitting in the driver\'s seat of one. What do you do?|Keep an extra gap to the side|Drive close to show you are coming|Honk for a long time to warn them#A door opening suddenly is a common danger, especially for cyclists. Leave room and slow down.');
  A('b3_26', 9, 'FYS', null,
    'Vad menas med "att ha en säkerhetsmarginal" när du kör?|Tid och utrymme att hinna reagera|Att alltid köra under 30 km/h i stan|Att ha bilbälte och krockkuddar#Säkerhetsmarginaler (fart, avstånd, uppmärksamhet) ger dig tid att rätta till dina egna och andras misstag.',
    '¿Qué significa «tener un margen de seguridad» al conducir?|Tiempo y espacio para poder reaccionar|Ir siempre por debajo de 30 km/h en ciudad|Llevar cinturón y airbags#Los márgenes de seguridad (velocidad, distancia, atención) te dan tiempo para corregir tus errores y los de los demás.',
    'What does "keeping a safety margin" mean when driving?|Time and space to react|Always driving below 30 km/h in town|Having seat belts and airbags#Safety margins (speed, distance, attention) give you time to correct your own and others\' mistakes.');
  A('b3_27', 9, 'FYS', null,
    'Vad är den vanligaste orsaken till att unga förare kör av vägen?|För hög fart för förmåga och väglag|Tekniska fel på bilen, t.ex. bromsarna|Dåligt utmärkta kurvor på landsvägar#Singelolyckor beror ofta på att föraren kör för fort för situationen och tappar kontrollen, t.ex. i en kurva.',
    '¿Cuál es la causa más habitual de que los conductores jóvenes se salgan de la vía?|Ir demasiado rápido para su nivel y el firme|Averías técnicas del coche, como los frenos|Curvas mal señalizadas en carretera#Los accidentes de un solo vehículo suelen deberse a ir demasiado rápido para la situación y perder el control, p. ej. en una curva.',
    'What is the most common reason young drivers run off the road?|Too much speed for skill and conditions|Technical faults, for example the brakes|Poorly signed bends on country roads#Single-vehicle crashes are often caused by going too fast for the situation and losing control, e.g. in a bend.');
  A('b3_28', 5, 'FYS', null,
    'Hur ska du ta en skarp kurva?|Bromsa före kurvan, kör jämnt genom den|Bromsa hårt mitt i kurvan när du ser den|Rulla in och gasa hårt ur kurvan#Bromsa medan bilen går rakt. Inbromsning mitt i kurvan kan få bilen att sladda.',
    '¿Cómo tomas una curva cerrada?|Frenar antes y trazarla suave|Frenar fuerte en mitad de la curva|Entrar sin gas y acelerar fuerte al salir#Frena mientras el coche va recto. Frenar en plena curva puede hacer que derrape.',
    'How should you take a sharp bend?|Brake before the bend, smooth through it|Brake hard in the middle of the bend|Coast in and accelerate hard out of it#Brake while the car is straight. Braking in the middle of the bend can make it skid.');
  A('b3_29', 5, 'FYS', null,
    'Du ser bromsljus långt fram på motorvägen. Vad gör du?|Släpper gasen och ökar avståndet|Väntar tills bilen framför dig bromsar|Byter körfält och ökar farten#Titta långt fram. Ju tidigare du reagerar, desto mjukare kan du sakta in och desto mindre är risken att bli påkörd bakifrån.',
    'Ves luces de freno lejos en la autopista. ¿Qué haces?|Sueltas el gas y amplías la distancia|Esperas a que frene el coche de delante|Cambias de carril y aceleras#Mira lejos. Cuanto antes reacciones, más suave podrás frenar y menos riesgo hay de que te golpeen por detrás.',
    'You see brake lights far ahead on the motorway. What do you do?|Lift off and increase your gap|Wait until the car in front brakes|Change lane and speed up#Look far ahead. The earlier you react, the more gently you can slow down and the lower the risk of being hit from behind.');
  A('b3_30', 6, 'FYS', null,
    'En bil ligger mycket nära bakom dig. Vad är klokast?|Öka avståndet framåt och släpp förbi|Bromsa till kort för att varna föraren|Öka farten för att få mer avstånd#Med en bil tätt bakom behöver du mer utrymme framåt, så att du kan bromsa mjukt. Låt den köra om.',
    'Un coche va muy pegado detrás de ti. ¿Qué es lo más sensato?|Más distancia delante; dejarle pasar|Dar un frenazo corto para avisarle|Acelerar para separarte de él#Con alguien pegado detrás necesitas más espacio delante para frenar suave. Déjale adelantar.',
    'A car is driving very close behind you. What is wisest?|Increase your gap and let it pass|Brake briefly to warn the driver|Speed up to get more distance#With someone close behind you need more room ahead so you can brake gently. Let them overtake.');
  A('b3_31', 6, 'FYS', null,
    'Du tänker köra om en lastbil på en landsväg. Vad är viktigast före?|Lång fri sikt och plats att köra in|Att lastbilen kör så fort som möjligt|Att du tutar innan du kör ut#En omkörning tar längre tid och sträcka än man tror. Är du osäker – avstå.',
    'Piensas adelantar a un camión en una carretera. ¿Qué es lo más importante antes?|Mucha visibilidad y sitio para volver|Que el camión vaya lo más rápido posible|Pitar antes de salir a adelantar#Un adelantamiento lleva más tiempo y distancia de lo que parece. Si dudas, no lo hagas.',
    'You plan to overtake a lorry on a country road. What matters most first?|A long clear view and room to pull in|That the lorry is going as fast as it can|That you honk before pulling out#An overtake takes more time and distance than people think. If unsure, do not.');
  A('b3_32', 8, 'FYS', null,
    'Det börjar regna efter en lång torr period. Varför blir vägen extra hal?|Damm, gummi och olja blandas med vatten|Regnet kyler asfalten så att den fryser|Däcken blir mjukare av vatten#De första minuterna av regn efter torka gör vägen hal. Sänk farten och öka avståndet.',
    'Empieza a llover tras un largo periodo seco. ¿Por qué resbala tanto la carretera?|Polvo, goma y aceite se mezclan con agua|La lluvia enfría el asfalto hasta helarlo|El agua ablanda los neumáticos#Los primeros minutos de lluvia tras la sequía dejan la vía resbaladiza. Reduce y aumenta la distancia.',
    'It starts raining after a long dry spell. Why is the road extra slippery?|Dust, rubber and oil mix with the water|The rain cools the asphalt until it freezes|Water softens the tyres#The first minutes of rain after a dry spell make the road slippery. Slow down and increase your gap.');
  A('b3_33', 8, 'FYS', null,
    'Det är plusgrader på dagen men kallt på natten under våren. Var finns risken för halka på morgonen?|Där smältvatten frusit, t.ex. i skugga|Bara på grusvägar ute i skogen|Mitt på dagen när solen ligger på vägen#Smältvatten fryser på natten. På morgonen kan det vara isfläckar där solen inte når.',
    'En primavera hace temperaturas positivas de día pero frío de noche. ¿Dónde hay riesgo de hielo por la mañana?|Donde el deshielo se ha vuelto a helar|Solo en pistas de grava del bosque|A mediodía cuando da el sol de lleno#El agua del deshielo se congela por la noche. Por la mañana puede haber placas de hielo donde no llega el sol.',
    'In spring it is above zero by day but cold at night. Where is the morning risk of ice?|Where meltwater froze, e.g. in shade|Only on gravel roads in the forest|At midday when the sun is shining#Meltwater freezes at night. In the morning there can be icy patches where the sun does not reach.');
  A('b3_34', 8, 'FYS', null,
    'Du kör i mörker och ser ljus från en mötande bil bakom ett krön. Vad gör du?|Byter till halvljus i tid|Behåller helljuset tills ni möts|Stänger av alla lyktor en stund#Blända av innan den mötande kommer fram, så att ingen av er blir bländad.',
    'Conduces de noche y ves luces de un coche que viene tras un cambio de rasante. ¿Qué haces?|Pones las cortas a tiempo|Mantienes las largas hasta cruzaros|Apagas todas las luces un momento#Cambia a cortas antes de que aparezca el otro para que nadie quede deslumbrado.',
    'You drive at night and see the glow of an oncoming car behind a crest. What do you do?|Dip to low beam in time|Keep main beam until you meet|Switch off all lights for a moment#Dip before the oncoming car appears so that neither of you is dazzled.');
  A('b3_35', 10, 'FYS', null,
    'Ett djur hoppar plötsligt ut framför bilen i hög fart. Vad är oftast säkrast?|Bromsa hårt och håll kursen|Väja kraftigt ut i mötande körfält|Gasa för att hinna förbi djuret#Tvära undanmanövrer kan få dig att krocka med mötande eller köra av vägen. Bromsa hårt rakt fram.',
    'Un animal salta de repente delante del coche a gran velocidad. ¿Qué suele ser lo más seguro?|Frenar fuerte manteniendo la trayectoria|Esquivar bruscamente al carril contrario|Acelerar para pasar antes que el animal#Un volantazo puede llevarte a chocar de frente o salirte de la vía. Frena fuerte en línea recta.',
    'An animal suddenly jumps out in front of you at high speed. What is usually safest?|Brake hard and hold your course|Swerve hard into the oncoming lane|Accelerate to get past the animal#Sharp swerves can put you into oncoming traffic or off the road. Brake hard in a straight line.');
  A('b3_36', 10, 'FYS', null,
    'Du ser ett viltstängsel ta slut längs vägen. Vad betyder det för risken?|Vilt kan komma upp just där|Risken försvinner efter stängslet|Vägen är helt fri från djur där#Djur följer ofta stängslet och kommer upp på vägen vid dess ände. Var extra uppmärksam där.',
    'Ves que termina la valla para animales junto a la carretera. ¿Qué implica para el riesgo?|Los animales pueden salir justo ahí|El riesgo desaparece tras la valla|Ahí la vía está libre de animales#Los animales suelen seguir la valla y salen a la vía en su extremo. Presta especial atención ahí.',
    'You see a wildlife fence end beside the road. What does that mean for the risk?|Animals can get on the road right there|The risk disappears after the fence ends|The road is free of animals there#Animals often follow the fence and reach the road at its end. Be extra alert there.');
  A('b3_37', 4, 'FYS', null,
    'Du kör på huvudled och en bil närmar sig snabbt från en sidoväg med väjningsplikt. Vad gör du?|Är beredd att bromsa|Behåller farten, du har företräde|Tutar och accelererar förbi#Att ha företräde skyddar dig inte. Läs av andra trafikanter och var redo om någon gör fel.',
    'Vas por vía prioritaria y un coche se acerca rápido desde una lateral con ceda el paso. ¿Qué haces?|Te preparas para frenar|Mantienes la velocidad, tienes preferencia|Pitas y aceleras para pasar#Tener preferencia no te protege. Observa a los demás y prepárate por si alguien se equivoca.',
    'You are on a priority road and a car is approaching fast from a side road with give way. What do you do?|Get ready to brake|Keep your speed, you have priority|Honk and accelerate past#Having priority does not protect you. Read other road users and be ready if someone makes a mistake.');
  A('b3_38', 4, 'FYS', null,
    'Varför är det farligt att svänga vänster framför en mötande motorcykel?|Den är svår att se och bedöma|Motorcyklar har alltid företräde|Motorcyklar bromsar sämre än bilar#Motorcyklar syns sämre och farten är svår att bedöma. Vänta hellre en extra gång.',
    '¿Por qué es peligroso girar a la izquierda delante de una moto que viene de frente?|Cuesta verla y calcular su velocidad|Las motos siempre tienen preferencia|Las motos frenan peor que los coches#Las motos se ven peor y su velocidad es difícil de juzgar. Mejor esperar un poco más.',
    'Why is it dangerous to turn left in front of an oncoming motorcycle?|It is hard to see and judge its speed|Motorcycles always have priority|Motorcycles brake worse than cars do#Motorcycles are harder to see and their speed is hard to judge. Better to wait once more.');
  A('b3_39', 4, 'FYS', null,
    'Vid ett obevakat övergångsställe står en bil stilla i körfältet bredvid. Vad ska du anta?|Att den stannat för en gående|Att den har fått motorstopp|Att föraren väntar på att svänga#En stillastående bil kan dölja en gående. Därför är det dessutom förbjudet att köra om strax före ett obevakat övergångsställe.',
    'En un paso de peatones sin semáforo hay un coche parado en el carril de al lado. ¿Qué debes suponer?|Que ha parado por un peatón|Que se le ha calado el motor|Que espera para girar#Un coche parado puede tapar a un peatón. Por eso, además, está prohibido adelantar justo antes de un paso no regulado.',
    'At an uncontrolled pedestrian crossing a car is stopped in the next lane. What should you assume?|That it has stopped for a pedestrian|That it has stalled|That the driver is waiting to turn#A stopped car can hide a pedestrian. That is also why overtaking just before an uncontrolled crossing is forbidden.');
  A('b3_40', 9, 'FYS', null,
    'Hur långt fram bör du ha blicken när du kör på landsväg?|Långt fram, och växla med speglarna|Precis framför motorhuven hela tiden|Mest på vägkanten till höger#En aktiv blick långt fram ger dig tid att upptäcka risker. Kolla också speglarna regelbundet.',
    '¿Hasta dónde debes mirar cuando conduces por carretera?|Lejos, alternando con los espejos|Justo delante del capó todo el rato|Sobre todo al borde derecho#Una mirada activa y lejana te da tiempo para detectar riesgos. Mira también los espejos con regularidad.',
    'How far ahead should you look when driving on a country road?|Far ahead, switching with the mirrors|Right in front of the bonnet all the time|Mostly at the right-hand edge#An active, far-reaching gaze gives you time to spot risks. Also check the mirrors regularly.');
  A('b3_41', 9, 'FYS', null,
    'Varför har nya förare ofta svårt att upptäcka faror i tid?|De saknar erfarenhet av trafiken|De har sämre syn än äldre förare|De kör alltid för långsamt#Erfarenhet lär dig känna igen tidiga tecken på faror. Därför är träning med handledare och riskutbildning viktiga.',
    '¿Por qué a los conductores nuevos les cuesta ver los peligros a tiempo?|Les falta experiencia en el tráfico|Ven peor que los conductores mayores|Siempre van demasiado despacio#La experiencia te enseña a reconocer señales tempranas de peligro. Por eso importan las prácticas con handledare y la riskutbildning.',
    'Why do new drivers often struggle to spot hazards in time?|They lack traffic experience|Their sight is worse than older drivers\'|They always drive too slowly#Experience teaches you to recognise early signs of danger. That is why supervised practice and risk education matter.');
  A('b3_42', 10, 'FYS', null,
    'Vad gör bilbältet vid en krock?|Håller kvar dig i sätet|Gör ingen nytta under 30 km/h|Behövs inte om bilen har krockkuddar#Utan bälte kastas du framåt med full kraft, även i stadsfart. Krockkudden är byggd för att fungera tillsammans med bältet.',
    '¿Qué hace el cinturón en un choque?|Te mantiene en el asiento|No sirve por debajo de 30 km/h|No hace falta si hay airbags#Sin cinturón sales despedido hacia delante con toda la fuerza, incluso a velocidad urbana. El airbag está diseñado para funcionar junto al cinturón.',
    'What does the seat belt do in a crash?|Keeps you in your seat|Does nothing below 30 km/h|Not needed if the car has airbags#Without a belt you are thrown forward with full force, even at town speeds. The airbag is designed to work together with the belt.');
  A('b3_43', 10, 'FYS', null,
    'Varför ska nackskyddet (nackstödet) vara rätt inställt?|Det minskar risken för whiplash|Det gör det skönare att vila huvudet|Det hjälper dig att se bakåt#Nackstödets överkant bör vara i höjd med huvudets överkant och nära bakhuvudet.',
    '¿Por qué debe estar bien ajustado el reposacabezas?|Reduce el riesgo de latigazo cervical|Hace más cómodo apoyar la cabeza|Te ayuda a mirar hacia atrás al aparcar#El borde superior del reposacabezas debe quedar a la altura de la parte alta de la cabeza y cerca de la nuca.',
    'Why should the head restraint be correctly adjusted?|It reduces the risk of whiplash|It makes resting your head more comfortable|It helps you look behind#The top of the head restraint should be level with the top of your head and close to the back of it.');
  A('b3_44', 10, 'FYS', null,
    'Du kommer till en olycksplats där en bil står på vägen. Var parkerar du din egen bil?|En bit före olyckan, varningsblinkers på|Precis bredvid de skadade bilarna|En bit efter olyckan, där ingen ser den#Din bil kan skydda platsen mot trafiken bakifrån. Sätt på varningsblinkers, ta på väst och sätt ut varningstriangel.',
    'Llegas a un accidente con un coche parado en la vía. ¿Dónde dejas tu coche?|Un poco antes, con luces de emergencia|Justo al lado de los coches siniestrados|Un poco después, fuera de la vista#Tu coche puede proteger el lugar del tráfico que viene por detrás. Pon las luces de emergencia, el chaleco y el triángulo.',
    'You arrive at a crash where a car is stopped on the road. Where do you park your own car?|A little before it, hazard lights on|Right next to the crashed cars|A little after the crash, out of sight#Your car can shield the scene from traffic behind. Put on hazard lights and a vest and set out the warning triangle.');
  A('b3_45', 10, 'FYS', null,
    'När ringer du 112 vid en olycka?|När platsen är skyddad och du sett om någon är skadad|Först efter att du gett första hjälpen i en hel timme|Bara om polisen redan har kommit till platsen#Larma tidigt. Berätta var du är, vad som hänt och hur många som är skadade. Följ larmoperatörens råd.',
    '¿Cuándo llamas al 112 en un accidente?|Con el lugar protegido y sabiendo si hay heridos|Solo tras una hora entera dando primeros auxilios|Solo si la policía ya ha llegado al lugar#Avisa pronto. Di dónde estás, qué ha pasado y cuántos heridos hay. Sigue los consejos del operador.',
    'When do you call 112 at a crash?|Once the scene is safe and you know who is hurt|Only after a full hour of giving first aid|Only if the police have already arrived there#Call early. Say where you are, what happened and how many are hurt. Follow the operator\'s advice.');
})();
