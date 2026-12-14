// Practice questions written for Körkort Family (not real test questions).
// Format of each language string:  "Question|RIGHT answer|wrong|wrong#Explanation"
// The first option is always the right one; the app shuffles the options.
// q(level 1-10, source key from KF_SOURCES, sign id or null, sv, es, en)
(function () {
  const Q = [];
  const q = (lv, src, sign, sv, es, en) => Q.push({ id: 'q' + (Q.length + 1), lv, src, sign, t: { sv, es, en } });

  // ---------- Level 1: licence and responsibility ----------
  q(1, 'KL', null,
    'Hur gammal måste du vara för att få B-körkort?|18 år|16 år|17 år#Du kan få B-körkort när du fyllt 18. Övningskörning får börja vid 16 år.',
    '¿Qué edad necesitas para obtener el carné B?|18 años|16 años|17 años#Puedes obtener el carné B al cumplir 18. Las prácticas pueden empezar a los 16.',
    'How old must you be to get a category B licence?|18|16|17#You can get a B licence at 18. Practice driving may start at 16.');
  q(1, 'KL', null,
    'Vilka krav gäller för en privat handledare?|Minst 24 år och körkort i minst 5 av de senaste 10 åren|Minst 21 år och körkort i minst 3 av de senaste 5 åren|Minst 18 år och körkort i minst 2 av de senaste 10 åren#Handledaren ska vara minst 24 år, ha haft körkort i minst fem av de senaste tio åren. Introduktionsutbildningen för privat övningskörning med B togs bort 1 augusti 2026.',
    '¿Qué requisitos tiene un instructor privado (handledare)?|Al menos 24 años y carné durante 5 de los últimos 10 años|Al menos 21 años y carné durante 3 de los últimos 5 años|Al menos 18 años y carné durante 2 de los últimos 10 años#El handledare debe tener 24 años o más, haber tenido carné al menos cinco de los últimos diez años. El curso introductorio para prácticas privadas con B se eliminó el 1 de agosto de 2026.',
    'What is required of a private supervisor (handledare)?|At least 24 and a licence for 5 of the last 10 years|At least 21 and a licence for 3 of the last 5 years|At least 18 and a licence for 2 of the last 10 years#The supervisor must be at least 24, have held a licence for at least five of the last ten years. The introductory course for private B practice was abolished on 1 August 2026.');
  q(1, 'KL', null,
    'Hur lång är prövotiden för ett nytt körkort?|2 år|1 år|5 år#Ett nytt körkort har två års prövotid.',
    '¿Cuánto dura el periodo de prueba de un carné nuevo?|2 años|1 año|5 años#Un carné nuevo tiene un periodo de prueba (prövotid) de dos años.',
    'How long is the probation period for a new licence?|2 years|1 year|5 years#A new licence has a two-year probation period.');
  q(1, 'KL', null,
    'Vad händer om körkortet återkallas under prövotiden?|Göra om kunskapsprov och körprov|Du betalar bara böter och fortsätter|Du behöver bara göra om körprovet#Om körkortet återkallas under prövotiden måste du ta om både teoriprovet och körprovet.',
    '¿Qué pasa si te retiran el carné durante el periodo de prueba?|Repetir el teórico y el práctico|Solo pagas una multa y sigues igual|Solo repites el examen práctico#Si te retiran el carné durante el periodo de prueba debes repetir el examen teórico y el práctico.',
    'What happens if your licence is revoked during probation?|Retake theory and driving tests|You only pay a fine and carry on|You only retake the driving test#If the licence is revoked during probation you must retake both the theory test and the driving test.');
  q(1, 'TF', null,
    'Vem ansvarar för att en passagerare under 15 år använder bälte eller bilbarnstol?|Föraren|Passageraren själv|Bara föräldrarna#Föraren ansvarar för att passagerare under 15 år använder bilbälte eller annan skyddsanordning (trafikförordningen 4 kap.).',
    '¿Quién es responsable de que un pasajero menor de 15 años use cinturón o silla infantil?|El conductor|El propio pasajero|Solo los padres#El conductor es responsable de que los pasajeros menores de 15 años usen cinturón o sistema de retención (trafikförordningen cap. 4).',
    'Who is responsible for a passenger under 15 wearing a seat belt or child seat?|The driver|The passenger|Only the parents#The driver is responsible for passengers under 15 using a belt or child restraint (Traffic Ordinance ch. 4).');
  q(1, 'TF', null,
    'Får du hålla mobiltelefonen i handen medan du kör?|Nej, det är förbjudet|Ja, om du kör långsamt|Ja, för korta samtal#Föraren får inte använda mobil eller annan kommunikationsutrustning så att den hålls i handen (trafikförordningen 4 kap. 10 e §).',
    '¿Puedes sostener el móvil en la mano mientras conduces?|No, está prohibido|Sí, si vas despacio|Sí, para llamadas cortas#El conductor no puede usar el móvil sosteniéndolo en la mano (trafikförordningen cap. 4, § 10 e).',
    'May you hold your mobile phone in your hand while driving?|No, it is forbidden|Yes, if you drive slowly|Yes, for short calls#The driver may not use a phone held in the hand (Traffic Ordinance ch. 4, s. 10 e).');
  q(1, 'TVP', null,
    'Kunskapsprovet har 70 frågor. Hur många räknas och hur många poäng krävs?|65 räknas, 52 poäng krävs|70 räknas, 60 poäng krävs|50 räknas, 40 poäng krävs#5 av de 70 frågorna är testfrågor som inte räknas. Med 52 poäng eller mer är provet godkänt. Provtiden är 50 minuter.',
    'El examen teórico tiene 70 preguntas. ¿Cuántas cuentan y cuántos puntos necesitas?|Cuentan 65, necesitas 52|Cuentan 70, necesitas 60|Cuentan 50, necesitas 40#5 de las 70 preguntas son de prueba y no cuentan. Con 52 puntos o más apruebas. Tienes 50 minutos.',
    'The knowledge test has 70 questions. How many count and how many points do you need?|65 count, 52 points needed|70 count, 60 points needed|50 count, 40 points needed#5 of the 70 questions are trial questions that do not count. 52 points or more is a pass. The time is 50 minutes.');
  q(1, 'KL', null,
    'Vilken släpvagn får du alltid dra med B-körkort?|En lätt släpvagn, totalvikt högst 750 kg|En släpvagn med totalvikt högst 1 500 kg|En obromsad släpvagn av vilken vikt som helst#Med B får du dra en släpvagn på högst 750 kg totalvikt. En tyngre släpvagn går bara om bil plus släp tillsammans väger högst 3 500 kg.',
    '¿Qué remolque puedes llevar siempre con el carné B?|Un remolque ligero de hasta 750 kg|Un remolque de hasta 1 500 kg de masa máxima|Un remolque sin frenos de cualquier peso#Con el B puedes llevar un remolque de hasta 750 kg de masa total. Uno más pesado solo si coche y remolque juntos no superan 3 500 kg.',
    'Which trailer may you always tow with a B licence?|A light trailer of at most 750 kg|A trailer of at most 1,500 kg gross weight|An unbraked trailer of any weight#With B you may tow a trailer of at most 750 kg gross weight. A heavier one only if car plus trailer weigh at most 3,500 kg together.');

  // ---------- Level 2: warning, give way, stop ----------
  q(2, 'VMF', 'yield',
    'Vad betyder märket?|Väjningsplikt mot trafiken på korsande väg|Du kör på huvudled och har företräde|Varning för korsning där högerregeln gäller#Väjningsplikt: du ska lämna företräde. Sakta in i god tid och stanna om det behövs.',
    '¿Qué significa la señal?|Ceda el paso al tráfico de la vía que cruzas|Vas por vía prioritaria y tienes preferencia|Peligro: cruce con prioridad a la derecha#Ceda el paso: debes dejar pasar. Reduce a tiempo y detente si hace falta.',
    'What does the sign mean?|Give way to traffic on the crossing road|You are on a priority road and have priority|Warning for a junction with the right-hand rule#Give way: let others pass first. Slow down in time and stop if needed.');
  q(2, 'VMF', 'stop',
    'Vad måste du göra vid det här märket?|Stanna helt, sedan lämna företräde|Sakta in men behöver inte stanna|Stanna bara om det kommer bilar#Stopplikt betyder att du alltid ska stanna helt, även om vägen ser tom ut, och sedan väja.',
    '¿Qué debes hacer ante esta señal?|Detenerte del todo y luego ceder|Reducir, sin necesidad de parar|Parar solo si vienen coches#Stop significa detenerse siempre por completo, aunque la vía parezca vacía, y luego ceder el paso.',
    'What must you do at this sign?|Stop completely, then give way|Slow down, no need to stop|Stop only if cars are coming#Stop means you must always stop completely, even if the road looks empty, and then give way.');
  q(2, 'VMF', 'main',
    'Du ser det här märket på vägen du kör på. Vad gäller i nästa korsning?|Anslutande trafik väjer för dig|Du ska väja för trafik från höger|Du måste stanna vid varje korsning#Huvudled: du har företräde mot trafik från anslutande vägar. Var ändå alltid uppmärksam.',
    'Ves esta señal en tu vía. ¿Qué se aplica en el próximo cruce?|Los que se incorporan te ceden el paso|Debes ceder a los que vienen por la derecha|Debes detenerte en cada cruce#Vía prioritaria: tienes preferencia sobre el tráfico de las vías que se incorporan. Mantente siempre atento.',
    'You see this sign on your road. What applies at the next junction?|Traffic from side roads gives way to you|You give way to traffic from the right|You must stop at every junction#Priority road: you have priority over traffic from joining roads. Stay alert anyway.');
  q(2, 'VMF', 'mainEnd',
    'Vad betyder märket?|Huvudleden upphör, vanliga regler gäller|Huvudleden fortsätter efter korsningen|Förbud mot att stanna på huvudleden#Efter märket gäller de vanliga reglerna igen, ofta högerregeln.',
    '¿Qué significa la señal?|Fin de la vía prioritaria, normas generales|La vía prioritaria continúa tras el cruce|Prohibido parar en la vía prioritaria#Tras la señal vuelven las normas generales, a menudo la regla de la derecha.',
    'What does the sign mean?|Priority road ends, normal rules apply|The priority road continues past the junction|No stopping on the priority road#After the sign normal rules apply again, often the right-hand rule.');
  q(2, 'VMF', 'moose',
    'När är risken störst att möta älg på vägen?|I gryning och skymning|Mitt på dagen när det är varmt|Bara under jaktsäsongen på hösten#Vilt rör sig mest i gryning och skymning. Sänk farten och spana längs vägkanterna.',
    '¿Cuándo es mayor el riesgo de encontrar un alce en la vía?|Al amanecer y al anochecer|A mediodía cuando hace calor|Solo en la temporada de caza en otoño#La fauna se mueve más al amanecer y al anochecer. Reduce y vigila los márgenes.',
    'When is the risk of meeting an elk on the road greatest?|At dawn and dusk|At midday when it is warm|Only during the autumn hunting season#Wildlife moves most at dawn and dusk. Slow down and scan the roadsides.');
  q(2, 'TSV', null,
    'Hur ser ett svenskt varningsmärke ut?|Gul triangel med röd kant|Blå cirkel med vit symbol|Rött åttahörnigt märke#Svenska varningsmärken är gula trianglar med röd kant och svart symbol.',
    '¿Cómo es una señal de advertencia sueca?|Triángulo amarillo con borde rojo|Círculo azul con símbolo blanco|Octógono rojo#Las señales de advertencia suecas son triángulos amarillos con borde rojo y símbolo negro.',
    'What does a Swedish warning sign look like?|Yellow triangle with red border|Blue circle with white symbol|Red octagon#Swedish warning signs are yellow triangles with a red border and a black symbol.');
  q(2, 'VMF', 'warnPed',
    'Vad varnar märket för?|Ett övergångsställe längre fram|En gågata där bilar inte får köra|En skolväg med skolpatrull#Märket varnar för ett övergångsställe. Var beredd att stanna för gående.',
    '¿De qué advierte la señal?|De un paso de peatones más adelante|Una calle peatonal sin coches|Un camino escolar con patrulla escolar#La señal advierte de un paso de peatones. Prepárate para detenerte.',
    'What does the sign warn about?|A pedestrian crossing ahead|A pedestrian street with no cars allowed|A school route with a school patrol#The sign warns of a pedestrian crossing. Be ready to stop for people crossing.');
  q(2, 'VMF', 'warnWork',
    'Du närmar dig det här märket. Vad är rätt?|Sänk farten och följ de tillfälliga skyltarna|Behåll farten, det gäller bara arbetsfordon|Kör om arbetsfordonen snabbt#Vid vägarbete gäller ofta sänkt hastighet och tillfällig skyltning. Visa hänsyn mot de som arbetar.',
    'Te acercas a esta señal. ¿Qué es correcto?|Reducir la velocidad y seguir la señalización temporal|Mantener la velocidad, solo afecta a vehículos de obra|Adelantar rápido a los vehículos de obra#En las obras suele haber límite reducido y señales temporales. Respeta a los trabajadores.',
    'You approach this sign. What is right?|Slow down and follow the temporary signs|Keep speed, it only applies to work vehicles|Quickly overtake the work vehicles#At roadworks there is often a lower limit and temporary signs. Show care for the workers.');

  // ---------- Level 3: prohibition and mandatory ----------
  q(3, 'VMF', 'noEntry',
    'Vad betyder märket?|Förbud mot infart med fordon|Enkelriktad gata, kör in här|Förbud att parkera fordon#Du får inte köra in. Märket står ofta i slutet av en enkelriktad gata.',
    '¿Qué significa la señal?|Prohibido el acceso de vehículos|Calle de sentido único, entra|Prohibido aparcar vehículos aquí#No puedes entrar. Suele estar al final de una calle de sentido único.',
    'What does the sign mean?|No entry for vehicles|One-way street, drive in|No parking for vehicles#You may not drive in. Often at the end of a one-way street.');
  q(3, 'VMF', 'speed70',
    'Vad betyder märket?|Högsta tillåtna hastighet 70 km/h|Rekommenderad hastighet 70 km/h|Lägsta tillåtna hastighet 70 km/h#Märket anger högsta tillåtna hastighet. Du ska ändå anpassa farten efter väglag och sikt.',
    '¿Qué significa la señal?|Velocidad máxima 70 km/h|Velocidad recomendada 70 km/h|Velocidad mínima 70 km/h#Indica la velocidad máxima permitida. Debes adaptarla al estado de la vía y la visibilidad.',
    'What does the sign mean?|Maximum speed 70 km/h|Recommended speed 70 km/h|Minimum speed 70 km/h#It shows the maximum allowed speed. You must still adapt to road and visibility.');
  q(3, 'VMF', 'noPark',
    'Får du stanna kort för att släppa av en passagerare här?|Ja, men inte parkera|Nej, aldrig|Ja, och parkera i högst en timme#Förbud att parkera: du får stanna för av- och påstigning eller lastning, men inte parkera.',
    '¿Puedes parar un momento para dejar a un pasajero aquí?|Sí, pero no aparcar|No, nunca|Sí, y aparcar hasta una hora#Prohibido aparcar: puedes parar para subir o bajar pasajeros o cargar, pero no aparcar.',
    'May you stop briefly here to drop off a passenger?|Yes, but not park|No, never|Yes, and park for up to one hour#No parking: you may stop to let people on or off or to load, but not park.');
  q(3, 'VMF', 'noStop',
    'Vad betyder märket?|Förbud att stanna och parkera|Förbud att parkera, men stanna är ok|Förbud mot infart#Med kryss får du varken stanna eller parkera, utom för trafikens skull.',
    '¿Qué significa la señal?|Prohibido parar y aparcar|Prohibido aparcar, parar sí|Prohibido el acceso#Con la cruz no puedes ni parar ni aparcar, salvo por el tráfico.',
    'What does the sign mean?|No stopping or parking|No parking, stopping is fine|No entry#With the cross you may neither stop nor park, except because of traffic.');
  q(3, 'VMF', 'round',
    'Du kör in i en cirkulationsplats. Hur kör du runt mitten?|Moturs, med mitten på din vänstra sida|Medurs, med mitten på din högra sida|Den kortaste vägen fram till din utfart#I Sverige kör man moturs i en cirkulationsplats (högertrafik).',
    'Entras en una glorieta. ¿Cómo la recorres?|Antihorario, con el centro a tu izquierda|En sentido horario, con el centro a tu derecha|Por el camino más corto a tu salida#En Suecia las glorietas se recorren en sentido antihorario (circulación por la derecha).',
    'You enter a roundabout. How do you drive around it?|Anticlockwise, the centre on your left|Clockwise, with the centre on your right|The shortest way to your exit#In Sweden you drive anticlockwise in a roundabout (right-hand traffic).');
  q(3, 'TSV', null,
    'Hur ser ett påbudsmärke ut?|Blå rund skylt med vit symbol|Gul triangel med röd kant|Gul rund skylt med röd kant#Påbudsmärken är blå och runda. De visar vad du måste göra.',
    '¿Cómo es una señal de obligación?|Redonda azul con símbolo blanco|Triángulo amarillo con borde rojo|Redonda amarilla con borde rojo#Las señales de obligación son azules y redondas. Indican lo que debes hacer.',
    'What does a mandatory sign look like?|Round and blue with a white symbol|Yellow triangle with red border|Round and yellow with red border#Mandatory signs are blue and round. They show what you must do.');
  q(3, 'VMF', 'noLeft',
    'Vad betyder märket?|Förbud mot sväng till vänster|Påbjuden sväng till vänster|Varning för vänsterkurva#Du får inte svänga vänster i korsningen där märket står.',
    '¿Qué significa la señal?|Prohibido girar a la izquierda|Giro obligatorio a la izquierda|Peligro: curva a la izquierda#No puedes girar a la izquierda en ese cruce.',
    'What does the sign mean?|No left turn|Left turn mandatory|Left bend ahead#You may not turn left at that junction.');
  q(3, 'VMF', 'oneway',
    'Vad betyder märket?|Enkelriktad trafik i pilens riktning|Påbjuden körriktning för cyklister|Motorväg börjar efter märket#Fordon får bara köra i pilens riktning på den vägen.',
    '¿Qué significa la señal?|Sentido único hacia la flecha|Dirección obligatoria para ciclistas|Comienza una autopista tras la señal#Los vehículos solo pueden ir en la dirección de la flecha.',
    'What does the sign mean?|One-way traffic, arrow direction|Mandatory direction for cyclists|A motorway begins after the sign#Vehicles may only travel in the arrow direction on that road.');

  // ---------- Level 4: junctions ----------
  q(4, 'TF', null,
    'I en korsning utan skyltar och signaler: vem har väjningsplikt?|Du väjer för fordon från höger|Du väjer för fordon från vänster|Den som kör fortast kör först#Högerregeln: när två fordons kurser skär varandra har föraren väjningsplikt mot fordon från höger (trafikförordningen 3 kap. 18 §).',
    'En un cruce sin señales ni semáforos, ¿quién debe ceder?|Cedes a los que vienen por la derecha|Cedes a los que vienen por la izquierda|Pasa primero el que va más rápido#Regla de la derecha: cuando las trayectorias se cruzan, cedes al vehículo que viene por la derecha (trafikförordningen cap. 3, § 18).',
    'At a junction without signs or signals, who must give way?|You give way to vehicles from the right|You give way to vehicles from the left|The fastest vehicle goes first#Right-hand rule: when paths cross you give way to the vehicle from the right (Traffic Ordinance ch. 3, s. 18).');
  q(4, 'TF', null,
    'Du ska svänga vänster i en korsning och en bil möter dig rakt fram. Vem kör först?|Den mötande bilen|Du, eftersom du kom först|Den som blinkar först#Den som svänger vänster ska lämna företräde åt mötande trafik.',
    'Vas a girar a la izquierda y un coche viene de frente recto. ¿Quién pasa primero?|El coche que viene de frente|Tú, porque llegaste antes|El que pone primero el intermitente#Quien gira a la izquierda debe ceder el paso al tráfico que viene de frente.',
    'You are turning left and a car is coming straight towards you. Who goes first?|The oncoming car|You, because you arrived first|Whoever signals first#When turning left you give way to oncoming traffic.');
  q(4, 'TF', 'crossing',
    'En gående är på väg ut på ett obevakat övergångsställe. Vad gör du?|Stannar och låter personen gå över|Saktar in, men kör om personen väntar|Kör förbi om personen inte gått ut ännu#Vid obevakat övergångsställe ska du lämna företräde åt gående som är på väg ut eller redan går över.',
    'Un peatón va a cruzar en un paso de peatones sin semáforo. ¿Qué haces?|Te detienes y le dejas cruzar|Reduces, pero pasas si la persona espera|Pasas si todavía no ha pisado la calzada#En un paso sin semáforo debes ceder el paso a los peatones que van a cruzar o están cruzando.',
    'A pedestrian is about to step onto an uncontrolled crossing. What do you do?|Stop and let them cross|Slow down, but drive on if they wait|Pass if they have not stepped out yet#At an uncontrolled crossing you must give way to pedestrians stepping out or crossing.');
  q(4, 'TF', null,
    'Ett utryckningsfordon med blåljus och siren närmar sig. Vad gör du?|Lämnar fri väg: åt sidan, sakta in|Ökar farten för att inte vara i vägen|Stannar tvärt mitt i vägen och väntar#Du ska lämna fri väg för utryckningsfordon som ger signal med blåljus och siren.',
    'Se acerca un vehículo de emergencia con luces azules y sirena. ¿Qué haces?|Le dejas paso: te apartas y reduces|Aceleras para no estorbarle el paso|Te paras de golpe en medio de la vía#Debes dejar paso a los vehículos de emergencia con luces azules y sirena.',
    'An emergency vehicle with blue lights and siren approaches. What do you do?|Make way, move aside and slow down|Speed up to get out of the way|Stop sharply in the middle of the road#You must make way for emergency vehicles using blue lights and siren.');
  q(4, 'TF', null,
    'Du kör ut från en parkeringsplats till en gata. Mot vem har du väjningsplikt?|Mot alla fordon och gående på gatan|Bara mot fordon som kommer från höger|Mot ingen, du har företräde#Den som kör ut från parkering, gård, bensinstation eller liknande ska väja för alla på vägen.',
    'Sales de un aparcamiento a una calle. ¿A quién debes ceder el paso?|A todos los vehículos y peatones|Solo a los que vienen por la derecha|A nadie, tienes preferencia#Quien sale de un aparcamiento, garaje o gasolinera debe ceder el paso a todos los que circulan.',
    'You drive out of a car park onto a street. Who must you give way to?|All vehicles and pedestrians on it|Only vehicles coming from the right|Nobody, you have priority#Leaving a car park, yard, petrol station or similar, you give way to everyone on the road.');
  q(4, 'TF', null,
    'Du svänger höger och en cyklist på cykelbanan bredvid fortsätter rakt fram. Vem kör först?|Cyklisten|Du, eftersom bilen är större|Den som är snabbast#När du svänger ska du lämna företräde åt cyklister och gående på vägen du korsar. Se upp för döda vinkeln.',
    'Giras a la derecha y un ciclista en el carril bici sigue recto. ¿Quién pasa primero?|El ciclista|Tú, porque el coche es más grande|El más rápido#Al girar debes ceder el paso a ciclistas y peatones de la vía que cruzas. Cuidado con el ángulo muerto.',
    'You turn right and a cyclist on the cycle lane goes straight on. Who goes first?|The cyclist|You, the car is bigger|The fastest#When turning you give way to cyclists and pedestrians on the path you cross. Watch your blind spot.');
  q(4, 'TF', 'round',
    'Hur visar du att du ska lämna en cirkulationsplats?|Blinka höger före utfarten|Blinka vänster hela vägen runt|Du behöver inte blinka alls här#Ge tecken med körriktningsvisaren när du ska svänga ut, alltså höger blinkers före din utfart.',
    '¿Cómo indicas que vas a salir de una glorieta?|Intermitente derecho antes de salir|Intermitente izquierdo toda la vuelta|No hace falta señalizar en absoluto#Debes señalizar con el intermitente al salir: derecho antes de tu salida.',
    'How do you show that you are leaving a roundabout?|Signal right before the exit|Signal left all the way round|There is no need to signal here#Use your indicator when leaving: signal right before your exit.');
  q(4, 'TF', null,
    'Trafiksignalen visar fast gult ljus. Vad gäller?|Stanna om det kan ske säkert|Öka farten och kör igenom korsningen|Kör vidare, gult betyder grönt snart#Gult ljus betyder stopp, utom om du är så nära att du inte kan stanna säkert.',
    'El semáforo está en ámbar fijo. ¿Qué se aplica?|Detente si puedes hacerlo con seguridad|Acelerar y cruzar|Seguir, el ámbar indica que pronto será verde#El ámbar significa detenerse, salvo que estés tan cerca que no puedas parar con seguridad.',
    'The traffic light shows steady amber. What applies?|Stop if you can do so safely|Speed up and drive through|Go on, yellow means green is coming#Amber means stop, unless you are so close that you cannot stop safely.');

  // ---------- Level 5: speed and distance ----------
  q(5, 'TF', null,
    'Vilken är bashastigheten inom tättbebyggt område om inget annat är skyltat?|50 km/h|30 km/h|70 km/h#Inom tättbebyggt område är bashastigheten 50 km/h (trafikförordningen 3 kap. 17 §). Lokala gränser skyltas.',
    '¿Cuál es la velocidad básica en zona urbana (tättbebyggt område) si no hay señal?|50 km/h|30 km/h|70 km/h#En zona urbana la velocidad básica es 50 km/h (trafikförordningen cap. 3, § 17). Otros límites se señalizan.',
    'What is the default speed limit in a built-up area if no sign says otherwise?|50 km/h|30 km/h|70 km/h#In built-up areas the default is 50 km/h (Traffic Ordinance ch. 3, s. 17). Other limits are signed.');
  q(5, 'TF', null,
    'Vilken är bashastigheten utanför tättbebyggt område?|70 km/h|90 km/h|80 km/h#Utom tättbebyggt område är bashastigheten 70 km/h (trafikförordningen 3 kap. 17 §).',
    '¿Cuál es la velocidad básica fuera de zona urbana?|70 km/h|90 km/h|80 km/h#Fuera de zona urbana la velocidad básica es 70 km/h (trafikförordningen cap. 3, § 17).',
    'What is the default speed limit outside built-up areas?|70 km/h|90 km/h|80 km/h#Outside built-up areas the default is 70 km/h (Traffic Ordinance ch. 3, s. 17).');
  q(5, 'FYS', null,
    'Om du dubblar hastigheten, hur påverkas bromssträckan?|Den blir ungefär fyra gånger längre|Den blir ungefär dubbelt så lång|Den blir ungefär tre gånger kortare#Bromssträckan växer med hastigheten i kvadrat: dubbla farten ger ungefär fyrdubbel bromssträcka.',
    'Si duplicas la velocidad, ¿cómo cambia la distancia de frenado?|Se hace unas cuatro veces mayor|Se hace aproximadamente el doble|Se hace unas tres veces más corta#La distancia de frenado crece con el cuadrado de la velocidad: el doble de velocidad, unas cuatro veces más distancia.',
    'If you double your speed, what happens to the braking distance?|It becomes about four times longer|It becomes about twice as long|It becomes about three times shorter#Braking distance grows with the square of speed: double speed gives about four times the distance.');
  q(5, 'FYS', null,
    'Vad består stoppsträckan av?|Reaktionssträcka plus bromssträcka|Bara bromssträckan, inget mer|Bromssträcka minus reaktionssträcka#Stoppsträcka = sträckan du kör innan du reagerar + sträckan bilen bromsar.',
    '¿De qué se compone la distancia de detención?|Distancia de reacción más la de frenado|Solo la distancia de frenado, nada más|La de frenado menos la de reacción#Distancia de detención = lo que recorres antes de reaccionar + lo que recorre el coche frenando.',
    'What does stopping distance consist of?|Reaction distance plus braking distance|Only the braking distance, nothing else|Braking distance minus reaction distance#Stopping distance = distance before you react + distance while braking.');
  q(5, 'TF', null,
    'Vilken är den högsta hastighet som kan skyltas på svenska vägar?|120 km/h|130 km/h|110 km/h#Hastighetsgränser i Sverige kan sättas i steg från 30 till 120 km/h. 120 är högst, på vissa motorvägar.',
    '¿Cuál es la velocidad máxima que puede señalizarse en carreteras suecas?|120 km/h|130 km/h|110 km/h#Los límites en Suecia van de 30 a 120 km/h. 120 es el máximo, en algunas autopistas.',
    'What is the highest speed limit that can be signed on Swedish roads?|120 km/h|130 km/h|110 km/h#Swedish limits go in steps from 30 to 120 km/h. 120 is the highest, on some motorways.');
  q(5, 'FYS', null,
    'Vilket tidsavstånd rekommenderas minst till bilen framför vid torrt väglag?|Cirka 3 sekunder|Cirka 1 sekund|Cirka 0,5 sekunder#Tresekundersregeln är en vanlig rekommendation. Öka avståndet i mörker, regn och halka.',
    '¿Qué distancia en tiempo se recomienda como mínimo con el coche de delante en firme seco?|Unos 3 segundos|Alrededor de 1 segundo|Medio segundo#La regla de los tres segundos es una recomendación habitual. Auméntala de noche, con lluvia o hielo.',
    'What minimum time gap to the car in front is recommended on a dry road?|About 3 seconds|About 1 second|Half a second#The three-second rule is a common recommendation. Increase it in darkness, rain or ice.');
  q(5, 'FYS', null,
    'Du kör i 90 km/h och reagerar på 1 sekund. Hur långt hinner bilen innan du börjar bromsa?|Cirka 25 meter|Cirka 9 meter|Cirka 90 meter#90 km/h är 25 meter per sekund (90 / 3,6). På en sekunds reaktionstid hinner du alltså 25 meter.',
    'Vas a 90 km/h y reaccionas en 1 segundo. ¿Cuánto recorres antes de empezar a frenar?|Unos 25 metros|Unos 9 metros|Unos 90 metros#90 km/h son 25 metros por segundo (90 / 3,6). En un segundo recorres 25 metros.',
    'You drive at 90 km/h and react in 1 second. How far does the car travel before you brake?|About 25 metres|About 9 metres|About 90 metres#90 km/h is 25 metres per second (90 / 3.6). In one second you travel 25 metres.');
  q(5, 'TF', null,
    'Skylten visar 70 km/h men det är dimma och dålig sikt. Vilken hastighet ska du hålla?|Lägre fart, anpassad efter sikten|Exakt 70 km/h, som skylten säger|Över 70 för att komma fram snabbare#Hastigheten ska alltid anpassas efter förhållandena. Du ska kunna stanna på den sträcka du ser.',
    'La señal marca 70 km/h pero hay niebla y poca visibilidad. ¿A qué velocidad vas?|Más despacio, según la visibilidad|Exactamente a 70, como dice la señal|A más de 70 para llegar antes#Siempre debes adaptar la velocidad a las condiciones. Tienes que poder parar en la distancia que ves.',
    'The sign says 70 km/h but there is fog and poor visibility. What speed do you keep?|Lower, adapted to visibility|Exactly 70, as the sign says|Above 70 to arrive sooner#Speed must always be adapted to the conditions. You must be able to stop within the distance you can see.');

  // ---------- Level 6: position and overtaking ----------
  q(6, 'TF', null,
    'Var på vägen ska du normalt köra?|Så långt till höger som är lämpligt|Nära mittlinjen för att synas bättre|I vänster del av körfältet#I Sverige är det högertrafik. Kör till höger så långt det är lämpligt med hänsyn till trafiken.',
    '¿Por dónde debes circular normalmente?|Lo más a la derecha que sea adecuado|Cerca de la línea central para que te vean|En la parte izquierda del carril#En Suecia se circula por la derecha. Ve tan a la derecha como sea adecuado.',
    'Where on the road should you normally drive?|As far right as is suitable|Close to the centre line to be seen|In the left part of the lane#Sweden drives on the right. Keep as far right as is suitable for the traffic.');
  q(6, 'TF', null,
    'På vilken sida kör du normalt om ett annat fordon?|Vänster sida|Höger sida|Valfri sida#Omkörning sker normalt till vänster. Till höger får du köra om bl.a. ett fordon som svänger vänster.',
    '¿Por qué lado adelantas normalmente?|Por la izquierda|Por la derecha|Por cualquiera#Normalmente se adelanta por la izquierda. Por la derecha, por ejemplo a un vehículo que gira a la izquierda.',
    'On which side do you normally overtake?|The left|The right|Either#You normally overtake on the left. On the right you may pass e.g. a vehicle turning left.');
  q(6, 'TF', 'crossing',
    'Får du köra om strax före ett obevakat övergångsställe?|Nej, det är förbjudet|Ja, om ingen syns till|Ja, om du tutar först#Omkörning är förbjuden strax före och på ett obevakat övergångsställe. Ett fordon kan skymma en gående.',
    '¿Puedes adelantar justo antes de un paso de peatones sin semáforo?|No, está prohibido|Sí, si no se ve a nadie|Sí, si tocas el claxon#Está prohibido adelantar justo antes y sobre un paso sin semáforo. Un vehículo puede tapar a un peatón.',
    'May you overtake just before an uncontrolled pedestrian crossing?|No, it is forbidden|Yes, if nobody is visible|Yes, if you honk first#Overtaking just before and on an uncontrolled crossing is forbidden. A vehicle may hide a pedestrian.');
  q(6, 'TF', null,
    'Två körfält blir ett. Hur ska trafiken flyta ihop?|Växelvis, en bil från varje körfält|Bilarna i det fortsatta körfältet kör först|Den som kör fortast kör alltid först#Blixtlåsprincipen: förare i det fortsatta körfältet ska underlätta så att fordonen kan byta in växelvis.',
    'Dos carriles se convierten en uno. ¿Cómo se incorporan?|Alternando, un coche de cada carril|Siempre pasan primero los del carril que sigue|Pasa siempre primero el más rápido#Principio de la cremallera: los del carril que continúa deben facilitar la incorporación alterna.',
    'Two lanes become one. How should traffic merge?|Alternately, one car from each lane|The continuing lane always goes first|The fastest car always goes first#Zip merge: drivers in the continuing lane must make it easy to merge alternately.');
  q(6, 'TF', null,
    'Vad är förbjudet på motorväg?|Att vända och backa|Att köra om andra bilar|Att köra i 110 km/h#På motorväg får du inte vända, backa eller stanna utom i nödfall.',
    '¿Qué está prohibido en la autopista?|Dar la vuelta y dar marcha atrás|Adelantar a otros vehículos|Circular a 110 km/h por la derecha#En autopista no puedes dar la vuelta, ir marcha atrás ni parar salvo emergencia.',
    'What is forbidden on a motorway?|Turning round and reversing|Overtaking other vehicles|Driving at 110 km/h in the right lane#On a motorway you may not turn around, reverse or stop except in an emergency.');
  q(6, 'TF', null,
    'Vilka fordon får köra på motorväg?|Motorfordon som får och kan köra minst 40|Alla motorfordon, även mopeder klass I|Personbilar, men inte lastbilar och bussar#Motorväg är för motorfordon som får och kan framföras i minst 40 km/h.',
    '¿Qué vehículos pueden circular por autopista?|Vehículos de motor aptos para 40 km/h o más|Todos los vehículos de motor, también ciclomotores clase I|Turismos, pero no camiones ni autobuses#La autopista es para vehículos de motor que pueden y están autorizados a ir a 40 km/h como mínimo.',
    'Which vehicles may use a motorway?|Motor vehicles able and allowed to do 40+|All motor vehicles, including class I mopeds|Cars, but not lorries and buses#Motorways are for motor vehicles that may and can travel at least 40 km/h.');
  q(6, 'TF', null,
    'Du kör om en cyklist. Vad är viktigast?|Betryggande avstånd i sidled|Att tuta först så att cyklisten hör dig|Att köra om så nära som möjligt#Håll betryggande avstånd när du kör om. En vanlig rekommendation är minst 1,5 meter vid högre farter.',
    'Adelantas a un ciclista. ¿Qué es lo más importante?|Dejar una distancia lateral segura|Tocar el claxon antes para que te oiga|Pasar lo más cerca posible#Mantén una distancia lateral segura. Una recomendación habitual es al menos 1,5 metros a más velocidad.',
    'You overtake a cyclist. What matters most?|Keeping a safe sideways distance|Honking first so the cyclist hears you|Passing as close as possible#Keep a safe distance when passing. A common recommendation is at least 1.5 metres at higher speeds.');
  q(6, 'TF', null,
    'En bil kör om dig. Vad gäller för dig?|Du får inte öka farten|Du ska öka farten|Du ska blinka vänster#Den som blir omkörd får inte öka hastigheten och ska underlätta omkörningen.',
    'Un coche te está adelantando. ¿Qué debes hacer?|No aumentar la velocidad|Acelerar|Poner el intermitente izquierdo#Quien es adelantado no debe acelerar y debe facilitar el adelantamiento.',
    'A car is overtaking you. What applies to you?|You must not speed up|You should speed up|You should signal left#When being overtaken you must not increase speed and should make it easier.');

  // ---------- Level 7: stopping and parking ----------
  q(7, 'TF', 'crossing',
    'Hur nära ett övergångsställe får du som närmast stanna eller parkera före det?|10 meter|5 meter|2 meter#Du får inte stanna eller parkera på eller inom 10 meter före ett övergångsställe (trafikförordningen 3 kap. 53 §).',
    '¿A qué distancia mínima antes de un paso de peatones puedes parar o aparcar?|10 metros|5 metros|2 metros#No puedes parar ni aparcar en ni a menos de 10 metros antes de un paso de peatones (trafikförordningen cap. 3, § 53).',
    'How close before a pedestrian crossing may you stop or park?|10 metres|5 metres|2 metres#You may not stop or park on or within 10 metres before a pedestrian crossing (Traffic Ordinance ch. 3, s. 53).');
  q(7, 'TF', null,
    'Får du parkera precis vid en vägkorsning?|Nej, inte inom 10 m från korsande körbana|Ja, om du står minst 5 meter från korsningen|Ja, om du har varningsblinkers tända#Det är förbjudet att stanna eller parkera i en korsning eller inom 10 meter från den korsande körbanan.',
    '¿Puedes aparcar justo en un cruce?|No, ni a menos de 10 m de la otra calzada|Sí, si estás al menos a 5 metros del cruce|Sí, con las luces de emergencia encendidas#Está prohibido parar o aparcar en un cruce o a menos de 10 metros de la calzada que cruza.',
    'May you park right at a junction?|No, not within 10 m of the crossing road|Yes, if you are at least 5 metres from it|Yes, with your hazard lights switched on#Stopping or parking in a junction or within 10 metres of the crossing carriageway is forbidden.');
  q(7, 'TF', null,
    'På vilken sida av en dubbelriktad väg ska du normalt parkera?|Höger sida i färdriktningen|Vänster sida i färdriktningen|Vilken sida som helst av vägen#Fordon ska normalt stannas eller parkeras på höger sida i färdriktningen.',
    '¿En qué lado de una vía de doble sentido aparcas normalmente?|En el lado derecho según tu sentido|En el lado izquierdo según tu sentido|En cualquiera de los dos lados#Normalmente se para o aparca en el lado derecho según el sentido de marcha.',
    'On which side of a two-way road should you normally park?|The right side in your direction|The left side in your direction|Either side of the road at all#Vehicles are normally stopped or parked on the right side in the direction of travel.');
  q(7, 'TF', null,
    'När räknas det som parkering?|När du stannar av annat skäl än trafik, av- och påstigning eller lastning|Så fort bilen står still, oavsett anledning, även när du står i en lång kö|Först när föraren har gått ifrån bilen och låst den#Parkering är att stanna av annat skäl än för trafikens skull, för av- och påstigning eller för lastning och lossning.',
    '¿Cuándo se considera aparcar?|Cuando paras por otro motivo que el tráfico, subir o bajar o cargar|En cuanto el coche está quieto, por cualquier motivo, incluso en una cola|Solo cuando el conductor se aleja del coche y lo cierra#Aparcar es detenerse por un motivo distinto del tráfico, subir o bajar pasajeros, o cargar y descargar.',
    'When does it count as parking?|When you stop for other reasons than traffic, passengers or loading|As soon as the car stands still, for any reason, even in a long queue|Only once the driver has left the car and locked it#Parking means stopping for any reason other than traffic, letting people on or off, or loading.');
  q(7, 'TF', null,
    'Var får du parkera i ett gångfartsområde?|Bara på markerade platser|Var som helst längs vägen|Ingenstans, inte ens på markerade platser#I gångfartsområde kör du i gångfart, gående har företräde och du får bara parkera där det är markerat.',
    '¿Dónde puedes aparcar en una zona de velocidad peatonal (gångfartsområde)?|Solo en plazas señalizadas|En cualquier sitio de la calle|En ningún sitio, ni en plazas señalizadas#En un gångfartsområde vas a paso de peatón, los peatones tienen prioridad y solo aparcas en plazas señalizadas.',
    'Where may you park in a walking-speed area (gångfartsområde)?|Only in marked spaces|Anywhere along the road|Nowhere, not even in marked spaces#In a walking-speed area you drive at walking pace, pedestrians have priority and you park only in marked spaces.');
  q(7, 'TF', null,
    'Får du stanna i en kurva där sikten är skymd?|Nej, det är förbjudet|Ja, med varningsblinkers|Ja, om det är kort#Du får inte stanna eller parkera i eller nära en kurva eller ett backkrön med skymd sikt.',
    '¿Puedes parar en una curva sin visibilidad?|No, está prohibido|Sí, con luces de emergencia|Sí, si es poco tiempo#No puedes parar ni aparcar en o cerca de una curva o cambio de rasante sin visibilidad.',
    'May you stop in a bend where the view is blocked?|No, it is forbidden|Yes, with hazard lights|Yes, if it is short#You may not stop or park in or near a bend or hilltop with blocked view.');
  q(7, 'TF', null,
    'Får du stanna på en cykelbana för att släppa av någon?|Nej|Ja, kort stund|Ja, om ingen cyklist syns#Det är förbjudet att stanna eller parkera på cykelbana och gångbana.',
    '¿Puedes parar en un carril bici para dejar a alguien?|No|Sí, un momento|Sí, si no hay ciclistas#Está prohibido parar o aparcar en carriles bici y aceras.',
    'May you stop on a cycle path to drop someone off?|No|Yes, briefly|Yes, if no cyclist is in sight#Stopping or parking on cycle paths and footways is forbidden.');
  q(7, 'VMF', 'parking',
    'Vad betyder märket?|Parkering är tillåten|Polisstation i närheten|Förbud att parkera#Blå skylt med P betyder parkering. Läs alltid tilläggstavlorna om tider och avgifter.',
    '¿Qué significa la señal?|Se permite aparcar|Comisaría cercana|Prohibido aparcar#La señal azul con P indica aparcamiento. Lee siempre las placas de horario y tarifa.',
    'What does the sign mean?|Parking is allowed|Police station nearby|No parking here#A blue sign with P means parking. Always read the extra plates on times and fees.');

  // ---------- Level 8: lights, darkness, road surface ----------
  q(8, 'TF', null,
    'Vilket ljus ska normalt vara tänt när du kör på dagen?|Halvljus, eller varselljus i dagsljus|Inget ljus alls när det är ljust ute|Helljus hela tiden så att du syns bättre#Vid färd ska föreskrivna lyktor vara tända och halvljus användas, om inte undantagen tillåter varselljus (trafikförordningen 3 kap. 68–69 §§).',
    '¿Qué luces debes llevar normalmente de día?|Luz de cruce, o luz diurna de día|Ninguna luz cuando es de día|Las largas siempre, para que te vean mejor#Al circular deben ir encendidas las luces y se usa la luz de cruce, salvo excepciones con luz diurna (trafikförordningen cap. 3, §§ 68–69).',
    'Which lights should normally be on when driving in daylight?|Dipped beam, or daytime lights by day|No lights at all when it is daylight|Full beam all the time so you are seen#When driving, the required lights must be on and dipped beam used unless the exceptions allow DRL (Traffic Ordinance ch. 3, ss. 68–69).');
  q(8, 'TF', null,
    'Du kör med helljus och möter en bil. Vad gör du?|Blänker av till halvljus i god tid|Behåller helljuset tills ni är bredvid varandra|Blinkar med helljuset som varning#Helljus bländar. Byt till halvljus i god tid vid möte och när du kör bakom någon.',
    'Llevas luz de carretera y viene un coche de frente. ¿Qué haces?|Cambias a luz de cruce a tiempo|Mantienes las largas hasta cruzaros|Haces ráfagas para avisar#Las largas deslumbran. Cambia a cruce a tiempo al cruzarte con alguien o al ir detrás.',
    'You have full beam on and meet a car. What do you do?|Dip to low beam in good time|Keep full beam until you are side by side|Flash your full beam as a warning#Full beam dazzles. Dip in good time when meeting or following someone.');
  q(8, 'TF', null,
    'När får du använda dimbakljus?|När sikten är kraftigt nedsatt, t.ex. dimma|Alltid när det är mörkt ute|I vanligt regn för att synas bättre i stan#Dimbakljus är starkt och kan blända. Använd det bara när sikten är nedsatt av dimma, snö eller liknande.',
    '¿Cuándo puedes usar la luz antiniebla trasera?|Con visibilidad muy reducida, p. ej. niebla|Siempre que sea de noche|Con lluvia normal, para que te vean en ciudad#La antiniebla trasera es muy intensa y deslumbra. Úsala solo con visibilidad muy reducida.',
    'When may you use the rear fog light?|When visibility is very poor, e.g. fog|Always when it is dark|In normal rain, to be seen better in town#The rear fog light is strong and can dazzle. Use it only when visibility is reduced by fog, snow or similar.');
  q(8, 'TSD', null,
    'När krävs vinterdäck på personbil?|1 december–31 mars när det är vinterväglag|1 november–31 mars oavsett väglag|1 oktober–30 april när det är vinterväglag#Vinterdäck krävs 1 december–31 mars vid vinterväglag (snö, is, snömodd eller frost på vägen).',
    '¿Cuándo son obligatorios los neumáticos de invierno en un turismo?|Del 1 de diciembre al 31 de marzo con condiciones invernales|Del 1 de noviembre al 31 de marzo, haga el tiempo que haga|Del 1 de octubre al 30 de abril con firme invernal#Son obligatorios del 1 de diciembre al 31 de marzo si hay condiciones invernales (nieve, hielo, aguanieve o escarcha).',
    'When are winter tyres required on a car?|1 December–31 March in winter road conditions|1 November–31 March regardless of conditions|1 October–30 April in winter road conditions#Winter tyres are required 1 December–31 March in winter conditions (snow, ice, slush or frost on the road).');
  q(8, 'TSD', null,
    'Vilket minsta mönsterdjup gäller för vinterdäck på personbil?|3 mm|1,6 mm|8 mm#Vinterdäck ska ha minst 3 mm mönsterdjup när vinterdäckskravet gäller.',
    '¿Qué profundidad mínima de dibujo deben tener los neumáticos de invierno?|3 mm|1,6 mm|8 mm#Los neumáticos de invierno deben tener al menos 3 mm de dibujo cuando son obligatorios.',
    'What minimum tread depth applies to winter tyres on a car?|3 mm|1.6 mm|8 mm#Winter tyres must have at least 3 mm tread when the winter tyre rule applies.');
  q(8, 'TSD', null,
    'Under vilken period får du normalt använda dubbdäck?|1 oktober–15 april|1 december–31 mars|Hela året#Dubbdäck är tillåtna 1 oktober–15 april, och även utanför perioden vid vinterväglag eller risk för det.',
    '¿En qué periodo puedes usar normalmente neumáticos con clavos?|Del 1 de octubre al 15 de abril|Del 1 de diciembre al 31 de marzo|Todo el año#Los clavos se permiten del 1 de octubre al 15 de abril, y también fuera si hay o puede haber condiciones invernales.',
    'During which period may you normally use studded tyres?|1 October–15 April|1 December–31 March|All year#Studded tyres are allowed 1 October–15 April, and outside it in or at risk of winter conditions.');
  q(8, 'FYS', null,
    'Bilen börjar vattenplana. Vad gör du?|Släpper gasen, håller ratten stilla|Bromsar hårt tills hjulen får grepp igen|Gasar på för att ta sig igenom vattnet#Vid vattenplaning tappar däcken greppet. Släpp gasen, håll ratten rakt och bromsa inte hårt.',
    'El coche empieza a hacer aquaplaning. ¿Qué haces?|Sueltas el gas y sujetas el volante|Frenas fuerte hasta recuperar el agarre|Aceleras para atravesar el agua#En el aquaplaning los neumáticos pierden agarre. Suelta el gas, volante recto y no frenes fuerte.',
    'The car starts aquaplaning. What do you do?|Ease off and hold the wheel steady|Brake hard until the wheels grip again|Accelerate to get through the water#When aquaplaning the tyres lose grip. Ease off, keep the wheel straight and do not brake hard.');
  q(8, 'FYS', null,
    'Du blir bländad av mötande trafik i mörker. Vad gör du?|Tittar mot högra vägkanten och sänker farten|Blinkar med helljuset så att den mötande blänker av|Tittar på den mötande bilen tills den passerat#Rikta blicken mot högra vägkanten så att du inte bländas och sänk farten tills du ser igen.',
    'Te deslumbran los coches que vienen de noche. ¿Qué haces?|Miras al borde derecho y reduces la velocidad|Haces ráfagas para que el otro baje las luces|Miras al otro coche hasta que pase#Mira hacia el borde derecho para no deslumbrarte y reduce hasta que vuelvas a ver bien.',
    'Oncoming lights dazzle you at night. What do you do?|Look at the right road edge and slow down|Flash your full beam so the other driver dips|Look at the oncoming car until it has passed#Look towards the right edge so you are not dazzled, and slow down until you can see again.');

  // ---------- Level 9: the person behind the wheel ----------
  q(9, 'TVA', null,
    'Vid vilken alkoholhalt i blodet räknas det som rattfylleri?|0,2 promille|0,5 promille|0,8 promille#Gränsvärdet för rattfylleri är 0,2 promille alkohol i blodet.',
    '¿A partir de qué tasa de alcohol en sangre es conducción bajo los efectos (rattfylleri)?|0,2 por mil|0,5 por mil|0,8 por mil#El límite para rattfylleri es 0,2 por mil de alcohol en sangre.',
    'At what blood alcohol level is it drink driving (rattfylleri)?|0.2 per mille|0.5 per mille|0.8 per mille#The limit for drink driving is 0.2 per mille alcohol in the blood.');
  q(9, 'TVA', null,
    'Vid vilken alkoholhalt räknas det alltid som grovt rattfylleri?|1,0 promille eller mer|Från 0,5 promille|Först från 2,0 promille#Minst 1,0 promille i blodet är grovt rattfylleri. Det kan också bli grovt vid lägre halt om föraren är avsevärt påverkad.',
    '¿A partir de qué tasa es siempre alcoholemia grave al volante (grovt rattfylleri)?|1,0 por mil o más|A partir de 0,5 por mil|Solo desde 2,0 por mil#Con 1,0 por mil o más es grovt rattfylleri. También puede serlo con menos si el conductor está claramente afectado.',
    'From what level is it always gross drink driving?|1.0 per mille or more|From 0.5 per mille|Only from 2.0 per mille#1.0 per mille or more is gross drink driving. It can also be gross at lower levels if the driver is clearly affected.');
  q(9, 'TVA', null,
    'Vad gäller för narkotika i blodet när du kör?|Nollgräns, utom ordinerade läkemedel|Samma gräns som för alkohol, 0,2 promille|Små mängder är tillåtna om du känner dig nykter#För narkotika gäller nollgräns. Undantag gäller läkemedel som tagits enligt läkares ordination.',
    '¿Qué se aplica a las drogas en sangre al conducir?|Tolerancia cero, salvo medicamentos recetados|El mismo límite que el alcohol, 0,2 por mil|Se permiten pequeñas cantidades si te sientes bien#Para las drogas hay tolerancia cero. Excepción: medicamentos tomados según prescripción médica.',
    'What applies to narcotics in the blood when driving?|Zero tolerance, except prescribed medicine|The same limit as alcohol, 0.2 per mille|Small amounts are allowed if you feel sober#Narcotics have a zero limit. Medicine taken as prescribed is the exception.');
  q(9, 'FYS', null,
    'Du blir trött under en lång bilresa. Vad hjälper?|Stanna och vila eller sova|Öppna fönstret en stund|Höj volymen på musiken rejält#Bara vila och sömn hjälper mot trötthet. Fönster och musik ger bara kort effekt.',
    'Te entra sueño en un viaje largo. ¿Qué ayuda?|Parar y descansar o dormir|Abrir la ventanilla un rato|Subir el volumen de la música#Solo descansar y dormir ayuda contra el cansancio. Ventanilla y música solo duran un momento.',
    'You get tired on a long drive. What helps?|Stop and rest or sleep|Open the window for a while|Turn up the music#Only rest and sleep help against tiredness. Windows and music only help briefly.');
  q(9, 'FYS', null,
    'Ett läkemedel har en röd varningstriangel på förpackningen. Vad betyder det?|Det kan påverka din förmåga att köra|Det får bara säljas på recept|Det ska förvaras utom räckhåll för barn#Röd varningstriangel betyder att läkemedlet kan försämra din förmåga att köra. Fråga läkare eller apotek.',
    'Un medicamento tiene un triángulo rojo de advertencia en el envase. ¿Qué significa?|Puede afectar tu capacidad para conducir|Que solo se vende con receta|Que debe guardarse fuera del alcance de los niños#El triángulo rojo indica que puede reducir tu capacidad para conducir. Consulta al médico o farmacia.',
    'A medicine has a red warning triangle on the pack. What does it mean?|It may affect your ability to drive|It is prescription-only|It must be kept out of reach of children#A red warning triangle means the medicine may impair your driving. Ask a doctor or pharmacy.');
  q(9, 'TF', null,
    'Vad gäller för barn som är kortare än 135 cm i bil?|Bilbarnstol eller annat särskilt skydd|Vanligt bälte i baksätet räcker alltid|De får sitta i knät på en vuxen med bälte#Barn kortare än 135 cm ska använda bilbarnstol, bälteskudde eller liknande skydd anpassat för barnet.',
    '¿Qué se aplica a niños de menos de 135 cm en el coche?|Silla infantil u otro sistema de retención|Basta el cinturón normal en el asiento trasero|Pueden ir en brazos de un adulto con cinturón#Los niños de menos de 135 cm deben usar silla infantil, elevador u otro sistema adaptado.',
    'What applies to children shorter than 135 cm in a car?|A child seat or other child restraint|The normal belt in the back is always enough|They may sit on a belted adult\'s lap#Children under 135 cm must use a child seat, booster or other restraint suited to them.');
  q(9, 'TF', null,
    'Får ett barn i bakåtvänd bilbarnstol sitta framför en aktiverad krockkudde?|Nej, aldrig|Ja, om barnet är över 1 år|Ja, på korta resor#Ett barn får inte sitta i framsätet framför en aktiverad krockkudde (airbag).',
    '¿Puede un niño en silla a contramarcha ir delante de un airbag activado?|No, nunca|Sí, si tiene más de 1 año|Sí, en trayectos cortos#Un niño no puede ir en el asiento delantero frente a un airbag activado.',
    'May a child in a rear-facing seat sit in front of an active airbag?|No, never|Yes, if over 1 year|Yes, on short trips#A child may not sit in the front seat in front of an active airbag.');
  q(9, 'FYS', 'warnKids',
    'Du kör förbi en skola när barnen går hem. Vad är rätt?|Sänk farten, barn kan springa ut|Behåll farten, barnen ska se dig och vänta|Tuta i god tid för att varna barnen#Barn är oförutsägbara och svåra att se. Sänk farten och var beredd att stanna.',
    'Pasas junto a un colegio a la hora de salida. ¿Qué es correcto?|Reducir: un niño puede salir corriendo|Mantener la velocidad, los niños deben verte y esperar|Pitar con tiempo para avisar a los niños#Los niños son imprevisibles y difíciles de ver. Reduce y prepárate para parar.',
    'You pass a school as the children go home. What is right?|Slow down, a child may run out|Keep your speed, the children should see you and wait|Honk in good time to warn the children#Children are unpredictable and hard to see. Slow down and be ready to stop.');

  // ---------- Level 10: environment, vehicle and accidents ----------
  q(10, 'FYS', null,
    'Vilket nummer ringer du vid en olycka med skadade?|112|911|118 118#112 är Sveriges larmnummer för polis, ambulans och räddningstjänst.',
    '¿A qué número llamas si hay un accidente con heridos?|112|911|118 118#112 es el número de emergencias de Suecia para policía, ambulancia y bomberos.',
    'Which number do you call for an accident with injured people?|112|911|118 118#112 is the Swedish emergency number for police, ambulance and rescue.');
  q(10, 'SMI', null,
    'Du har varit inblandad i en trafikolycka. Vad måste du göra?|Stanna kvar, hjälpa till och lämna dina uppgifter|Köra vidare om bara plåtskador uppstått|Flytta bilarna och åka hem för att ringa polisen#Den som är inblandad i en trafikolycka ska stanna, hjälpa skadade och lämna namn och adress. Att köra därifrån är smitning.',
    'Has estado implicado en un accidente de tráfico. ¿Qué debes hacer?|Quedarte, ayudar y dar tus datos|Seguir si solo hay daños en la carrocería|Mover los coches e ir a casa a llamar a la policía#Quien está implicado en un accidente debe parar, ayudar y dar nombre y dirección. Irse es un delito (smitning).',
    'You have been involved in a traffic accident. What must you do?|Stay, help and give your details|Drive on if there is only body damage|Move the cars and go home to call the police#Anyone involved in an accident must stop, help the injured and give name and address. Leaving is an offence (smitning).');
  q(10, 'JF', 'moose',
    'Du har kört på en älg. Vad måste du göra?|Märka ut platsen och ringa 112|Köra vidare om bilen fortfarande fungerar|Bara ringa försäkringsbolaget senare#Vid kollision med bl.a. älg, rådjur, vildsvin och hjort måste du märka ut platsen och anmäla till polisen.',
    'Has atropellado un alce. ¿Qué debes hacer?|Señalizar el lugar y llamar al 112|Seguir si el coche todavía funciona|Llamar solo al seguro más tarde#Si chocas con un alce, corzo, jabalí o ciervo, entre otros, debes señalizar el lugar y avisar a la policía.',
    'You have hit an elk. What must you do?|Mark the spot and call 112|Drive on if the car still works|Only call the insurer later on#After hitting e.g. elk, roe deer, wild boar or deer you must mark the spot and report to the police.');
  q(10, 'FYS', null,
    'Du kommer först till en olycksplats. Vad gör du först?|Varnar andra och skyddar platsen|Flyttar alltid de skadade direkt|Fotograferar olyckan för försäkringen#Skydda platsen först (varningsblinkers, varningstriangel, väst), larma 112 och ge sedan första hjälpen.',
    'Llegas el primero a un accidente. ¿Qué haces primero?|Avisar a los demás y proteger la zona|Mover siempre a los heridos enseguida|Hacer fotos del accidente para el seguro#Primero protege la zona (emergencias, triángulo, chaleco), llama al 112 y luego da primeros auxilios.',
    'You are first at an accident. What do you do first?|Warn other traffic and protect the scene|Always move the injured immediately|Take photos of the crash for insurance#Protect the scene first (hazard lights, warning triangle, vest), call 112, then give first aid.');
  q(10, 'FYS', null,
    'Vad är sparsam körning (eco-driving)?|Jämn fart, tidig uppväxling och planering|Att köra så fort som möjligt för att komma fram|Att alltid köra på låg växel för säkerhets skull#Jämn fart, hög växel, mjuka inbromsningar och framförhållning minskar bränsle och utsläpp.',
    '¿Qué es la conducción eficiente (eco-driving)?|Ritmo uniforme, cambiar pronto, anticipar|Ir lo más rápido posible para llegar antes|Ir siempre en marchas cortas por seguridad#Velocidad constante, marchas largas, frenadas suaves y anticipación reducen consumo y emisiones.',
    'What is eco-driving?|Steady speed, early upshifts, planning ahead|Driving as fast as possible to arrive sooner|Always using a low gear to be on the safe side#Steady speed, high gears, gentle braking and anticipation cut fuel and emissions.');
  q(10, 'FYS', null,
    'Hur påverkar för lågt lufttryck i däcken?|Ökad förbrukning, sämre väghållning|Bättre grepp och lägre förbrukning|Ingen skillnad alls i praktiken#För lågt däcktryck ökar rullmotståndet och slitaget och försämrar väghållningen.',
    '¿Qué provoca una presión de neumáticos demasiado baja?|Más consumo y peor estabilidad|Más agarre y menos consumo|Ninguna diferencia en la práctica#Una presión baja aumenta la resistencia y el desgaste y empeora la estabilidad.',
    'What does too low tyre pressure cause?|Higher fuel use and worse handling|Better grip and lower fuel use|No difference at all in practice#Low pressure increases rolling resistance and wear and worsens handling.');
  q(10, 'FYS', null,
    'Varför är motorvärmare bra en kall vinterdag?|Mindre slitage, lägre utsläpp vid kallstart|Motorn får mer effekt och bilen går fortare|Däcken blir varmare och får bättre grepp#En förvärmd motor slits mindre och släpper ut mindre vid kallstart, och kupén blir varm snabbare.',
    '¿Por qué es útil el calentador de motor en un día frío?|Menos desgaste y emisiones en frío|El motor gana potencia y el coche corre más|Los neumáticos se calientan y agarran mejor#Un motor precalentado se desgasta menos y contamina menos al arrancar en frío.',
    'Why is an engine heater useful on a cold day?|Less wear and lower emissions at cold start|The engine gets more power and the car goes faster|The tyres get warmer and grip better#A pre-heated engine wears less and emits less at cold start.');
  q(10, 'FYS', null,
    'Bilen stannar av motorstopp på motorvägen. Vad gör du?|Varningsblinkers, väst, bakom räcket|Sitter kvar i bilen med bältet på och väntar|Går längs vägrenen för att hämta hjälp#Gör dig synlig, sätt ut varningstriangel om det går säkert och vänta på en säker plats bakom räcket. Ring hjälp.',
    'El coche se avería en la autopista. ¿Qué haces?|Emergencias, chaleco, tras el guardarraíl|Te quedas en el coche con el cinturón y esperas|Caminas por el arcén para buscar ayuda#Hazte visible, coloca el triángulo si es seguro y espera tras el guardarraíl. Pide ayuda.',
    'Your car breaks down on the motorway. What do you do?|Hazard lights, vest, behind the barrier|Stay in the car with your belt on and wait|Walk along the hard shoulder to fetch help#Make yourself visible, place the triangle if safe, and wait somewhere safe behind the barrier. Call for help.');

  window.KF_QUESTIONS = Q;

  window.KF_SOURCES = {
    TVP: { n: 'Trafikverket – Kunskapsprov B', u: 'https://www.trafikverket.se/korkort/korkortsprov/personbil-och-latt-lastbil/kunskapsprov-b/' },
    TF: { n: 'Trafikförordning (1998:1276)', u: 'https://data.riksdagen.se/dokument/sfs-1998-1276.text' },
    VMF: { n: 'Vägmärkesförordning (2007:90)', u: 'https://data.riksdagen.se/dokument/sfs-2007-90.text' },
    TSV: { n: 'Transportstyrelsen – Om vägmärken', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/om-vagmarken/' },
    TSD: { n: 'Transportstyrelsen – Vinterdäck', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/fordon/fordonsregler/dack/vinterdack/' },
    TVA: { n: 'Trafikverket – Vad säger lagen om rattfylleri', u: 'https://www.trafikverket.se/resa-och-trafik/trafiksakerhet/sakerhet-pa-vag/alkohol-och-narkotika-i-vagtrafiken/vad-sager-lagen-om-rattfylleri/' },
    KL: { n: 'Körkortslag (1998:488)', u: 'https://data.riksdagen.se/dokument/sfs-1998-488.text' },
    SMI: { n: 'Lag (1951:649) om straff för vissa trafikbrott', u: 'https://data.riksdagen.se/dokument/sfs-1951-649.text' },
    JF: { n: 'Jaktförordning (1987:905)', u: 'https://data.riksdagen.se/dokument/sfs-1987-905.text' },
    TVH: { n: 'Trafikverket – Hastighetsgränser på väg', u: 'https://www.trafikverket.se/resa-och-trafik/trafiksakerhet/sakerhet-pa-vag/hastighetsgranser-pa-vag' },
    FYS: { n: 'Allmän trafikkunskap och säkerhetsråd (rekommendation)', u: 'https://www.trafikverket.se/korkort/korkortsprov/personbil-och-latt-lastbil/kunskapsprov-b/' }
  };
})();
