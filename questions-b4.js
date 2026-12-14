// Körkort Family – extra questions, batch 4: stopping and parking in detail, cyclists and pedestrians,
// processions and emergency vehicles, tunnels, animals, more risk situations.
// Same format and rules as questions-b1.js. Ids b4_.. are stored progress keys: edit in place, never renumber.
// Facts checked Dec 2026 against trafikförordningen (TF) 1, 2, 3 and 6 kap.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- stopping and parking (lv 7) ----------
  A('b4_01', 7, 'TF', null,
    'Får du stanna i en cirkulationsplats för att släppa av en passagerare?|Nej, det är förbjudet|Ja, en kort stund|Ja, om du har varningsblinkers#I en cirkulationsplats är det förbjudet både att stanna och parkera (trafikförordningen 3 kap. 53 §).',
    '¿Puedes parar en una glorieta para que baje un pasajero?|No, está prohibido|Sí, un momento|Sí, con luces de emergencia#En una glorieta está prohibido parar y aparcar (trafikförordningen cap. 3, § 53).',
    'May you stop in a roundabout to drop off a passenger?|No, it is forbidden|Yes, briefly|Yes, with hazard lights on#Stopping and parking in a roundabout are both forbidden (Traffic Ordinance ch. 3 s. 53).');
  A('b4_02', 7, 'TF', null,
    'Får du stanna i en tunnel?|Nej, utom vid kö eller nödläge|Ja, om du har varningsblinkers på|Ja, i högst fem minuter åt gången#Det är förbjudet att stanna och parkera i en tunnel eller vägport (trafikförordningen 3 kap. 53 §).',
    '¿Puedes parar dentro de un túnel?|No, salvo por atasco o emergencia|Sí, con las luces de emergencia|Sí, como máximo cinco minutos#Está prohibido parar y aparcar en un túnel o paso inferior (trafikförordningen cap. 3, § 53).',
    'May you stop in a tunnel?|No, except in queues or emergencies|Yes, with your hazard lights on|Yes, for up to five minutes at a time#Stopping and parking in a tunnel or underpass is forbidden (Traffic Ordinance ch. 3 s. 53).');
  A('b4_03', 7, 'TF', null,
    'Får du stanna i ett cykelfält för att lämna en kompis?|Nej|Ja, om ingen cyklist syns|Ja, i högst en minut#Det är förbjudet att stanna eller parkera i ett cykelfält (trafikförordningen 3 kap. 53 §).',
    '¿Puedes parar en un carril bici pintado en la calzada para dejar a un amigo?|No|Sí, si no se ve ningún ciclista|Sí, como máximo un minuto#Está prohibido parar o aparcar en un carril bici (trafikförordningen cap. 3, § 53).',
    'May you stop in a cycle lane to drop a friend off?|No|Yes, if no cyclist is visible|Yes, for at most a minute#Stopping or parking in a cycle lane is forbidden (Traffic Ordinance ch. 3 s. 53).');
  A('b4_04', 7, 'TF', null,
    'Får du stanna i ett körfält för linjetrafik (bussfil)?|Nej|Ja, för att lämna av någon|Ja, på kvällen#I ett körfält eller en körbana för linjetrafik är det förbjudet att stanna och parkera (trafikförordningen 3 kap. 53 §).',
    '¿Puedes parar en un carril bus?|No|Sí, para dejar a alguien|Sí, por la noche#En un carril o calzada reservada al transporte regular está prohibido parar y aparcar (trafikförordningen cap. 3, § 53).',
    'May you stop in a bus lane?|No|Yes, to drop someone off|Yes, in the evening#In a lane or carriageway for scheduled services, stopping and parking are forbidden (Traffic Ordinance ch. 3 s. 53).');
  A('b4_05', 7, 'TF', null,
    'Det finns en heldragen linje mitt på vägen. Hur nära linjen får du stanna?|Inte närmare än 3 meter|Inte närmare än 1 meter|Hur nära som helst#Du får inte stanna eller parkera så att avståndet mellan fordonet och en heldragen linje blir mindre än 3 meter, om inte en streckad linje finns emellan (trafikförordningen 3 kap. 53 §).',
    'Hay una línea continua en el centro de la vía. ¿Cerca de ella puedes parar?|No a menos de 3 metros|No a menos de 1 metro|A cualquier distancia#No puedes parar ni aparcar si entre el vehículo y una línea continua quedan menos de 3 metros, salvo que haya una discontinua entre medias (trafikförordningen cap. 3, § 53).',
    'There is a solid line in the middle of the road. How close to it may you stop?|No closer than 3 metres|No closer than 1 metre|As close as you like#You may not stop or park so the gap between the vehicle and a solid line is less than 3 metres, unless a dashed line lies between (Traffic Ordinance ch. 3 s. 53).');
  A('b4_06', 7, 'TF', null,
    'Får du parkera bredvid en annan bil som redan står parkerad vid kanten (dubbelparkera)?|Nej|Ja, om du stannar kvar i bilen|Ja, i högst tio minuter#Det är förbjudet att parkera bredvid ett annat fordon som står vid körbanans kant. Tvåhjuliga fordon utan sidvagn är undantagna (trafikförordningen 3 kap. 55 §).',
    '¿Puedes aparcar junto a otro coche ya aparcado en el borde (en doble fila)?|No|Sí, si te quedas dentro|Sí, como máximo diez minutos#Está prohibido aparcar junto a otro vehículo parado en el borde de la calzada. Los de dos ruedas sin sidecar son excepción (trafikförordningen cap. 3, § 55).',
    'May you park alongside another car already parked at the kerb (double park)?|No|Yes, if you stay in the car|Yes, for at most ten minutes#Parking alongside another vehicle at the edge of the carriageway is forbidden. Two-wheelers without a sidecar are exempt (Traffic Ordinance ch. 3 s. 55).');
  A('b4_07', 7, 'TF', null,
    'Du är i en tätort. Får du parkera bilen på trottoaren (gångbanan)?|Nej|Ja, med två hjul|Ja, om det finns plats för gående#Inom tättbebyggt område får motorfordon inte stanna eller parkera på gångbana eller cykelbana (trafikförordningen 3 kap. 48 §).',
    'Estás en zona urbana. ¿Puedes aparcar el coche en la acera?|No|Sí, con dos ruedas|Sí, si queda sitio para peatones#En zona urbana los vehículos de motor no pueden parar ni aparcar en aceras ni carriles bici (trafikförordningen cap. 3, § 48).',
    'You are in a built-up area. May you park on the pavement?|No|Yes, with two wheels|Yes, if there is room for pedestrians#In built-up areas motor vehicles may not stop or park on a footway or cycle path (Traffic Ordinance ch. 3 s. 48).');
  A('b4_08', 7, 'TF', null,
    'Du parkerar i en markerad parkeringsruta. Vad gäller?|Bilen ska stå inom rutan, inget hjul utanför|Det räcker att fronten är innanför rutan|Du får ta två rutor om det finns gott om plats#Du får inte parkera med något hjul utanför en markerad plats, och inte så att andra blockeras (trafikförordningen 3 kap. 49 §).',
    'Aparcas en una plaza marcada. ¿Qué se aplica?|Dentro de la plaza, ninguna rueda fuera|Basta con que el morro esté dentro de la plaza|Puedes ocupar dos plazas si hay sitio de sobra#No puedes aparcar con ninguna rueda fuera de una plaza marcada ni bloquear a otros (trafikförordningen cap. 3, § 49).',
    'You park in a marked bay. What applies?|Inside the bay, with no wheel outside|It is enough that the front is inside|You may take two bays if there is plenty of room#You may not park with any wheel outside a marked space, nor so that others are blocked (Traffic Ordinance ch. 3 s. 49).');
  A('b4_09', 7, 'TF', null,
    'Du har parkerat och ska gå ut. Vad måste du tänka på?|Att bilen står säkert, dörren öppnas varsamt|Bara att du låser bilen ordentligt när du går|Att motorn får gå en stund på tomgång#Föraren ska se till att fordonet inte kan komma i rörelse av sig självt och att ingen obehörig kan använda det. Dörrar får inte öppnas så att det blir fara (trafikförordningen 3 kap. 50 §).',
    'Has aparcado y vas a bajarte. ¿Qué debes tener en cuenta?|Que quede seguro y abrir con cuidado|Solo cerrar bien con llave al marcharte|Dejar el motor un rato al ralentí#El conductor debe impedir que el vehículo se mueva solo o lo use alguien sin permiso. Las puertas no se pueden abrir causando peligro (trafikförordningen cap. 3, § 50).',
    'You have parked and are getting out. What must you think of?|The car is secure, the door opened with care|Only that you lock it properly when you leave|That the engine idles for a while#The driver must make sure the vehicle cannot move by itself and cannot be used by anyone unauthorised. Doors may not be opened so as to cause danger (Traffic Ordinance ch. 3 s. 50).');
  A('b4_10', 7, 'FYS', null,
    'Hur öppnar du bildörren mot gatan på ett säkert sätt?|Med handen längst från dörren|Snabbt, så att du är ute fort|Med handen närmast dörren#Den så kallade "holländska greppet" får dig att vända dig om och se cyklister och bilar bakifrån innan dörren öppnas.',
    '¿Cómo abres la puerta del coche hacia la calle de forma segura?|Con la mano más alejada de la puerta|Rápido, para salir enseguida|Con la mano más cercana a la puerta#El llamado «gesto holandés» hace que te gires y veas ciclistas y coches que vienen por detrás antes de abrir.',
    'How do you open the car door towards the street safely?|With the hand furthest from the door|Quickly, so that you get out fast|With the hand that is nearest the door#The so-called Dutch reach makes you turn and see cyclists and cars coming from behind before the door opens.');
  A('b4_11', 7, 'TF', null,
    'Får du stanna så att ett vägmärke eller en trafiksignal skyms?|Nej|Ja, kort stund|Ja, om du är kvar i bilen#Du får inte stanna eller parkera så att vägmärken eller trafiksignaler skyms, eller där det kan uppstå fara (trafikförordningen 3 kap. 47 §).',
    '¿Puedes parar tapando una señal o un semáforo?|No|Sí, un momento|Sí, si sigues dentro del coche#No puedes parar ni aparcar tapando señales o semáforos, ni donde cause peligro (trafikförordningen cap. 3, § 47).',
    'May you stop where you hide a road sign or traffic light?|No|Yes, briefly|Yes, if you stay in the car#You may not stop or park so that signs or signals are hidden, or where it can cause danger (Traffic Ordinance ch. 3 s. 47).');
  A('b4_12', 7, 'TF', null,
    'Hur nära en korsande cykelbana får du stanna?|Inte på den eller 10 m före den|Inte på den eller 5 m före den|Hur nära som helst#Det är förbjudet att stanna och parkera på eller inom 10 meter före en korsande cykelbana eller gångbana (trafikförordningen 3 kap. 53 §).',
    '¿A qué distancia de un carril bici que cruza puedes parar?|Ni encima ni a menos de 10 m antes|Ni encima ni a menos de 5 m antes|A cualquier distancia#Está prohibido parar y aparcar sobre un carril bici o peatonal que cruza o en los 10 metros anteriores (trafikförordningen cap. 3, § 53).',
    'How close to a crossing cycle path may you stop?|Not on it or within 10 m before it|Not on it or within 5 m before it|As close as you like#Stopping and parking on or within 10 metres before a crossing cycle path or footpath is forbidden (Traffic Ordinance ch. 3 s. 53).');

  // ---------- cyclists, pedestrians and others (lv 4, 6, 9) ----------
  A('b4_13', 6, 'TF', null,
    'Får två cyklister cykla bredvid varandra?|Ja, om det inte ger fara eller hinder|Nej, aldrig när de cyklar på en väg|Ja, alltid när de är på en cykelbana#Cyklister ska normalt cykla efter varandra men får cykla i bredd när det kan ske utan fara eller hinder (trafikförordningen 6 kap. 1 §).',
    '¿Pueden dos ciclistas ir uno al lado del otro?|Sí, si no causa peligro ni estorbo|No, nunca cuando van por la vía|Sí, siempre que vayan por carril bici#Normalmente van en fila, pero pueden ir en paralelo si no causa peligro ni molestias (trafikförordningen cap. 6, § 1).',
    'May two cyclists ride side by side?|Yes, if it causes no danger|No, never when riding on a road|Yes, always when on a cycle path#Cyclists should normally ride in single file but may ride side by side when it causes no danger or obstruction (Traffic Ordinance ch. 6 s. 1).');
  A('b4_14', 9, 'TF', null,
    'Upp till vilken ålder måste den som cyklar ha hjälm?|Under 15 år|Under 12 år|Alla åldrar#Den som är under 15 år ska ha cykelhjälm eller annat lämpligt huvudskydd (trafikförordningen 6 kap. 4 a §).',
    '¿Hasta qué edad es obligatorio el casco en bicicleta?|Menores de 15 años|Menores de 12 años|A cualquier edad#Los menores de 15 años deben llevar casco u otra protección adecuada (trafikförordningen cap. 6, § 4 a).',
    'Up to what age must cyclists wear a helmet?|Under 15|Under 12|All ages#Anyone under 15 must wear a cycle helmet or other suitable head protection (Traffic Ordinance ch. 6 s. 4 a).');
  A('b4_15', 9, 'TF', null,
    'Ett litet barn cyklar på trottoaren. Är det tillåtet?|Ja, till och med året barnet fyller 8|Nej, barn ska alltid cykla på körbanan|Bara om en vuxen cyklar bredvid#Små barn får cykla på gångbana där cykelbana saknas. Räkna med cyklande barn på trottoarer och vid utfarter (trafikförordningen 3 kap. 12 a §).',
    'Un niño pequeño va en bici por la acera. ¿Está permitido?|Sí, hasta el año en que cumple 8|No, los niños deben ir por la calzada|Solo con un adulto pedaleando al lado#Los niños pequeños pueden ir en bici por la acera si no hay carril bici. Cuenta con ellos en aceras y salidas (trafikförordningen cap. 3, § 12 a).',
    'A small child is cycling on the pavement. Is that allowed?|Yes, up to the year they turn 8|No, children must always use the road|Only with an adult cycling alongside#Small children may cycle on the footway where there is no cycle path. Expect cycling children on pavements and at exits (Traffic Ordinance ch. 3 s. 12 a).');
  A('b4_16', 6, 'TF', null,
    'En vuxen cyklist cyklar på körbanan fast det finns en cykelbana bredvid. Gatan har 50 km/h. Får hen det?|Ja, från 15 år där gränsen är högst 50|Nej, cykelbanan måste alltid användas|Bara om cykelbanan är täckt av snö#Cyklister ska normalt använda cykelbanan, men den som fyllt 15 får cykla på körbanan där högsta hastighet är 50 km/h eller lägre (trafikförordningen 3 kap.).',
    'Un ciclista adulto va por la calzada aunque hay carril bici al lado. La calle es de 50 km/h. ¿Puede?|Sí, desde los 15, con límite de 50 o menos|No, siempre debe usar el carril bici|Solo si el carril bici está cubierto de nieve#Normalmente deben usar el carril bici, pero desde los 15 años pueden ir por la calzada donde el límite es de 50 km/h o menos (trafikförordningen cap. 3).',
    'An adult cyclist rides on the carriageway although there is a cycle path beside it. The street is 50 km/h. Is that allowed?|Yes, from 15 where the limit is 50 or less|No, the cycle path must always be used|Only if the cycle path is covered in snow#Cyclists should normally use the cycle path, but those aged 15+ may ride on the carriageway where the limit is 50 km/h or lower (Traffic Ordinance ch. 3).');
  A('b4_17', 4, 'TF', null,
    'En person går på skidor längs vägen. Vilka regler gäller för hen?|Samma regler som för gående|Samma regler som för cyklister|Inga särskilda regler alls#Den som åker skidor, skridskor, sparkcykel eller leder en cykel räknas som gående i trafiken (trafikförordningen 1 kap. 4 §).',
    'Una persona va con esquís por el borde de la carretera. ¿Qué normas se le aplican?|Las de los peatones|Las de los ciclistas|Ninguna norma especial#Quien va con esquís, patines, patinete de empuje o llevando una bici de la mano cuenta como peatón (trafikförordningen cap. 1, § 4).',
    'A person is skiing along the road. Which rules apply to them?|The same as for pedestrians|The same as for cyclists|No special rules at all here#People on skis, skates, kick scooters or leading a bicycle count as pedestrians in traffic (Traffic Ordinance ch. 1 s. 4).');
  A('b4_18', 4, 'TF', null,
    'Får du dra en kompis på skidor efter bilen på en allmän väg?|Nej|Ja, i låg fart|Ja, om det är snö på vägen#Den som åker skidor, kälke eller liknande får inte dras av motorfordon på väg, utom på enskild väg med lite trafik (trafikförordningen 3 kap. 4 §).',
    '¿Puedes remolcar a un amigo con esquís detrás del coche por una vía pública?|No|Sí, a poca velocidad|Sí, si hay nieve#No se puede remolcar con un vehículo de motor a nadie en esquís, trineo o similar por la vía, salvo en caminos privados con poco tráfico (trafikförordningen cap. 3, § 4).',
    'May you tow a friend on skis behind your car on a public road?|No|Yes, at low speed|Yes, if there is snow on the road#People on skis, sledges or similar may not be towed by a motor vehicle on the road, except on private roads with little traffic (Traffic Ordinance ch. 3 s. 4).');
  A('b4_19', 4, 'TF', null,
    'En begravningsprocession passerar framför dig. Får du köra in mellan bilarna i den?|Nej|Ja, om det finns en lucka|Ja, om du blinkar#Du får inte bryta eller hindra en militär kolonn, en räddningskolonn, en grupp barn under uppsikt, ett begravningståg eller annat följe (trafikförordningen 2 kap. 6 §).',
    'Pasa un cortejo fúnebre delante de ti. ¿Puedes meterte entre sus coches?|No|Sí, si hay hueco|Sí, si pones el intermitente#No puedes cortar ni estorbar una columna militar o de rescate, un grupo de niños vigilado, un cortejo fúnebre u otra comitiva (trafikförordningen cap. 2, § 6).',
    'A funeral procession is passing in front of you. May you cut in between its cars?|No|Yes, if there is a gap|Yes, if you signal#You may not break up or obstruct a military column, rescue column, supervised group of children, funeral procession or other procession (Traffic Ordinance ch. 2 s. 6).');
  A('b4_20', 4, 'TF', null,
    'En förskolegrupp med vuxna går över gatan i en lång rad. Vad gäller?|Du får inte bryta eller hindra gruppen|Du får köra mellan barnen om det finns lucka|De ska väja för dig som kör bil#En grupp barn under uppsikt får inte brytas eller hindras (trafikförordningen 2 kap. 6 §).',
    'Un grupo de preescolar con adultos cruza la calle en fila. ¿Qué se aplica?|No puedes cortar ni estorbar al grupo|Puedes pasar entre los niños si hay hueco|Ellos deben cederte el paso a ti#No se puede cortar ni estorbar a un grupo de niños vigilados (trafikförordningen cap. 2, § 6).',
    'A preschool group with adults is crossing the street in a long line. What applies?|You may not break up or block the group|You may drive between the children if there is a gap|They must give way to you#A supervised group of children may not be broken up or obstructed (Traffic Ordinance ch. 2 s. 6).');
  A('b4_21', 4, 'TF', null,
    'Vilka måste du alltid lämna fri väg för, oavsett skyltar?|Utryckningsfordon med larm och tåg|Taxi och bussar i linjetrafik|Lastbilar och traktorer på landsväg#Trafikanter ska lämna fri väg för utryckningsfordon som larmar och för tåg, och för spårvagn om inget annat är skyltat (trafikförordningen 2 kap. 5 §).',
    '¿A quién debes dejar siempre vía libre, digan lo que digan las señales?|Emergencias con alarma, y trenes|Taxis y autobuses de línea regular|Camiones y tractores en carretera#Hay que dejar vía libre a los vehículos de emergencia que usan la señal de alarma y a los trenes, y al tranvía salvo señal en contra (trafikförordningen cap. 2, § 5).',
    'Who must you always give way to, whatever the signs say?|Emergency vehicles on call, and trains|Taxis and scheduled buses|Lorries and tractors on country roads#Road users must give way to emergency vehicles using their alarm and to trains, and to trams unless signed otherwise (Traffic Ordinance ch. 2 s. 5).');
  A('b4_22', 5, 'TF', null,
    'Du närmar dig en skolbuss som har stannat för att släppa av barn. Vad kräver lagen?|Att du sänker farten|Att du tutar för att varna barnen|Att du kör om snabbt#Farten ska sänkas när du närmar dig en stillastående buss eller skolskjuts (trafikförordningen 3 kap. 15 §). Barn kan springa ut.',
    'Te acercas a un autobús escolar parado para que bajen niños. ¿Qué exige la ley?|Que reduzcas la velocidad|Que pites para avisar a los niños|Que lo adelantes rápido#Debes bajar la velocidad al acercarte a un autobús o transporte escolar parado (trafikförordningen cap. 3, § 15). Los niños pueden salir corriendo.',
    'You approach a school bus that has stopped to let children off. What does the law require?|That you slow down|That you honk to warn the children|That you overtake quickly#You must slow down when approaching a stationary bus or school transport (Traffic Ordinance ch. 3 s. 15). Children may run out.');
  A('b4_23', 5, 'TF', null,
    'Det går kor på vägen framför dig. Vad gör du?|Sänker farten och kör förbi lugnt|Tutar för att få bort dem från vägen|Kör förbi i vanlig fart som vanligt#Farten ska sänkas när du närmar dig tamdjur på vägen (trafikförordningen 3 kap. 15 §). Djur kan bli skrämda och röra sig oväntat.',
    'Hay vacas en la carretera delante de ti. ¿Qué haces?|Reduces y pasas con calma|Pitas para que se aparten de la vía|Pasas a tu velocidad normal#Debes bajar la velocidad al acercarte a animales domésticos en la vía (trafikförordningen cap. 3, § 15). Pueden asustarse y moverse de repente.',
    'There are cows on the road ahead. What do you do?|Slow down and pass calmly|Honk to get them off the road|Pass at your normal speed#You must slow down when approaching livestock on the road (Traffic Ordinance ch. 3 s. 15). Animals can get scared and move unexpectedly.');
  A('b4_24', 5, 'FYS', null,
    'Du ska köra förbi en ryttare på häst. Hur gör du?|Saktar in och håller stort avstånd|Kör nära så att det går fort förbi|Tutar så att hästen hör att du kommer#Hästar är flyktdjur och kan bli rädda för ljud och snabba rörelser. Ryttare följer fordonsreglerna och kan finnas på vägrenen.',
    'Vas a pasar a una persona a caballo. ¿Cómo lo haces?|Reduces y dejas mucha distancia|Pasas cerca para tardar poco|Pitas para que el caballo te oiga#Los caballos se asustan con ruidos y movimientos rápidos. Los jinetes siguen las normas de los vehículos y pueden ir por el arcén.',
    'You are about to pass a horse rider. How do you do it?|Slow down and leave a wide gap|Pass close so that it is quick|Honk so the horse hears you coming#Horses are flight animals and can be scared by noise and fast movement. Riders follow vehicle rules and may use the verge.');
  A('b4_25', 9, 'FYS', null,
    'En äldre person går långsamt över ett övergångsställe när det slår om till grönt för dig. Vad gör du?|Väntar tills personen gått över|Kör sakta förbi bakom personen|Tutar så att hen skyndar sig över#Gående som redan har gått ut på ett bevakat övergångsställe ska få gå klart. Äldre kan behöva mer tid.',
    'Una persona mayor cruza despacio un paso de peatones cuando se te pone verde. ¿Qué haces?|Esperas a que termine de cruzar|Pasas despacio por detrás de ella|Pitas para que se dé prisa#El peatón que ya está cruzando en un paso regulado debe poder terminar. Las personas mayores pueden necesitar más tiempo.',
    'An elderly person is slowly crossing a pedestrian crossing as your light turns green. What do you do?|Wait until they have crossed|Drive slowly past behind them|Honk so that they hurry up#Pedestrians who have already stepped onto a controlled crossing must be allowed to finish. Older people may need more time.');
  A('b4_26', 9, 'FYS', null,
    'En person med vit käpp står vid kanten av vägen. Vad betyder det?|Personen har nedsatt syn|Personen vill ha skjuts|Personen är skolpatrull#En vit käpp visar att personen ser dåligt eller inte alls. Ge tid och utrymme.',
    'Una persona con bastón blanco está en el borde de la vía. ¿Qué significa?|Que tiene visión reducida|Que quiere que la lleven|Que es de una patrulla escolar#Un bastón blanco indica que la persona ve poco o nada. Dale tiempo y espacio.',
    'A person with a white cane is standing at the roadside. What does it mean?|They have impaired sight|They want a lift|They are a school patrol#A white cane shows the person sees poorly or not at all. Give them time and space.');
  A('b4_27', 9, 'FYS', null,
    'Var finns den största risken att en cyklist blir påkörd av en bil som svänger höger?|När cyklisten kör rakt fram bredvid|När cyklisten cyklar framför bilen|När cyklisten väntar vid rött ljus#Titta i spegeln och över axeln innan du svänger. Cyklisten som fortsätter rakt fram har företräde.',
    '¿Dónde es mayor el riesgo de que un coche que gira a la derecha atropelle a un ciclista?|Cuando el ciclista sigue recto a tu lado|Cuando el ciclista va delante del coche|Cuando el ciclista espera en rojo#Mira por el espejo y por encima del hombro antes de girar. El ciclista que sigue recto tiene preferencia.',
    'Where is the greatest risk of a right-turning car hitting a cyclist?|When the cyclist goes straight on|When the cyclist is ahead of the car|When the cyclist waits at a red light#Check the mirror and over your shoulder before turning. The cyclist going straight on has priority.');

  // ---------- lights, tunnels and visibility (lv 8) ----------
  A('b4_28', 8, 'FYS', null,
    'Du kör in i en lång tunnel en solig dag. Vad är bra att tänka på?|Ögonen behöver tid att vänja sig|Släck halvljuset, tunneln är upplyst|Öka farten för att snabbt komma ut#Synen ställer om långsamt från ljus till mörker. Håll halvljuset på och följ tunnelns skyltar och signaler.',
    'Entras en un túnel largo en un día de sol. ¿Qué conviene tener en cuenta?|La vista necesita tiempo para adaptarse|Apagar las cortas, el túnel está iluminado|Acelerar para salir antes#Los ojos se adaptan despacio de la luz a la oscuridad. Lleva las cortas y sigue las señales del túnel.',
    'You drive into a long tunnel on a sunny day. What should you keep in mind?|Your eyes need time to adjust|Switch off dipped beam, the tunnel is lit|Speed up to get out quickly#Your eyes adapt slowly from light to dark. Keep dipped beam on and follow the tunnel\'s signs and signals.');
  A('b4_29', 8, 'FYS', null,
    'Det brinner i en bil framför dig i en tunnel. Vad gör du?|Lämnar bilen och går till en nödutgång|Stannar kvar i bilen med fönstren stängda|Backar ut ur tunneln samma väg#Brandrök är livsfarlig. Gå bort från röken till närmaste nödutgång. Nyckeln kvar gör att räddningstjänsten kan flytta bilen.',
    'Hay un coche ardiendo delante de ti en un túnel. ¿Qué haces?|Dejas el coche y vas a una salida|Te quedas dentro con las ventanillas cerradas|Sales del túnel marcha atrás#El humo de un incendio es mortal. Aléjate del humo hacia la salida de emergencia más cercana. Con la llave puesta los bomberos pueden mover el coche.',
    'A car is on fire ahead of you in a tunnel. What do you do?|Leave the car, go to an emergency exit|Stay in the car with the windows closed|Reverse back out of the tunnel#Fire smoke is deadly. Move away from the smoke to the nearest emergency exit. Leaving the key lets rescuers move the car.');
  A('b4_30', 8, 'TF', null,
    'Vilka lyktor ska en cykel ha när det är mörkt?|Vitt eller gult fram och rött bak|Bara reflexer på hjulen och pedalerna|Inga lyktor alls om gatan är upplyst#Ett fordon som saknar fasta lyktor ska i mörker visa vitt eller gult ljus framåt och rött ljus bakåt (trafikförordningen 3 kap.). Var beredd på cyklister som syns dåligt.',
    '¿Qué luces debe llevar una bici de noche?|Blanca o amarilla delante y roja detrás|Solo reflectantes en ruedas y pedales|Ninguna si la calle está iluminada#Un vehículo sin luces fijas debe mostrar de noche luz blanca o amarilla hacia delante y roja hacia atrás (trafikförordningen cap. 3). Prevé ciclistas poco visibles.',
    'Which lights must a bicycle have in the dark?|White or yellow front, red at the back|Only reflectors on wheels and pedals|None at all if the street is lit#A vehicle without fixed lamps must show white or yellow light forward and red light backward in the dark (Traffic Ordinance ch. 3). Expect poorly visible cyclists.');
  A('b4_31', 8, 'FYS', null,
    'Hur påverkar en smutsig vindruta körningen i mörker?|Ljuset sprids och bländar mer|Smutsen skyddar mot bländning|Ingen skillnad med halvljus#Smuts och repor sprider ljuset. Håll rutor och strålkastare rena, särskilt på vintern.',
    '¿Cómo afecta un parabrisas sucio de noche?|La luz se dispersa y deslumbra más|La suciedad protege del deslumbramiento|Ninguna diferencia con las cortas#La suciedad y los arañazos dispersan la luz. Mantén limpios cristales y faros, sobre todo en invierno.',
    'How does a dirty windscreen affect night driving?|Light scatters and dazzles more|The dirt protects against glare|No difference with dipped beam#Dirt and scratches scatter light. Keep windows and headlights clean, especially in winter.');
  A('b4_32', 8, 'FYS', null,
    'Varför ska du inte köra med bara varselljus när det skymmer?|Baklyktorna är ofta släckta|Varselljus bländar mötande|Varselljus är förbjudna efter 18#Med bara varselljus lyser många bilar inte bak. I skymning, mörker och dålig sikt ska du ha halvljus.',
    '¿Por qué no debes llevar solo las luces diurnas al anochecer?|Las luces traseras suelen ir apagadas|Las diurnas deslumbran a los demás|Las diurnas están prohibidas tras las 18#Con solo las diurnas muchos coches no llevan luz trasera. Al anochecer, de noche o con poca visibilidad usa las cortas.',
    'Why should you not drive with only daytime running lights at dusk?|The rear lights are often off|DRLs dazzle oncoming drivers|DRLs are banned after 6 pm#With only DRLs many cars show no rear lights. At dusk, in darkness or poor visibility use dipped beam.');
  A('b4_33', 8, 'FYS', null,
    'Du ser en älg i strålkastarljuset. Vad är viktigt att veta?|Det kan finnas fler djur i närheten|Älgen springer alltid bort från bilen|Om du tutar stannar älgen#Älg och rådjur går ofta flera tillsammans. Ett djur kan också vända tillbaka ut på vägen.',
    'Ves un alce con los faros. ¿Qué es importante saber?|Puede haber más animales cerca|El alce siempre huye del coche|Si pitas, el alce se para#Alces y corzos suelen ir en grupo. Un animal también puede volver a la carretera.',
    'You see an elk in your headlights. What is important to know?|There may be more animals nearby|The elk always runs away from the car|If you honk, the elk stops#Elk and deer often move in groups. An animal may also turn back onto the road.');

  // ---------- vehicle and environment (lv 10) ----------
  A('b4_34', 10, 'FYS', null,
    'Bromspedalen känns plötsligt mjuk och går långt ned. Vad betyder det?|Fel på bromssystemet|Att bromsarna är nya och ska köras in|Att det är normalt när det är kallt#En mjuk bromspedal kan bero på läckage eller luft i systemet. Det är farligt att köra vidare.',
    'El pedal de freno se nota de repente blando y baja mucho. ¿Qué significa?|Una avería en los frenos|Que los frenos son nuevos y se asientan|Que es normal cuando hace frío#Un pedal blando puede deberse a una fuga o aire en el sistema. Es peligroso seguir circulando.',
    'The brake pedal suddenly feels soft and goes down far. What does it mean?|A fault in the brake system|New brakes bedding in|That it is normal in cold weather#A soft brake pedal can be caused by a leak or air in the system. Driving on is dangerous.');
  A('b4_35', 10, 'FYS', null,
    'Bilen drar åt ena sidan när du bromsar. Vad kan det bero på?|Fel på bromsar eller lufttryck|Att vägen lutar uppåt där|Att bilen är utrustad med ABS#Om bilen drar snett vid inbromsning kan bromsarna eller däcken ha fel. Låt kontrollera det.',
    'El coche tira hacia un lado al frenar. ¿A qué puede deberse?|Fallo en frenos o en la presión|Que la carretera va cuesta arriba|Que el coche lleva ABS de serie#Si el coche se desvía al frenar, puede haber un fallo en frenos o neumáticos. Hazlo revisar.',
    'The car pulls to one side when you brake. What could be the cause?|Faulty brakes or tyre pressure|The road going uphill there|The car being fitted with ABS#If the car pulls when braking, the brakes or tyres may be faulty. Have it checked.');
  A('b4_36', 10, 'FYS', null,
    'Var ska däcken med mest mönster sitta?|Bak|Fram, där bilen styr|Det spelar ingen roll#Däcktillverkare och experter rekommenderar de bästa däcken bak. Bättre grepp bak minskar risken för sladd i kurvor och på halt väglag.',
    '¿Dónde deben ir los neumáticos con más dibujo?|Detrás|Delante, que es donde se gira|Da igual#Fabricantes y expertos recomiendan los mejores neumáticos detrás. Más agarre atrás reduce el riesgo de derrape en curvas y con hielo.',
    'Where should the tyres with the most tread go?|At the rear|At the front, where you steer|It does not matter#Tyre makers and experts recommend the best tyres at the rear. More grip at the back reduces the risk of skidding in bends and on slippery roads.');
  A('b4_37', 10, 'FYS', null,
    'Vad ska du göra med gamla däck, batterier och spillolja?|Lämna dem till återvinning|Lägga dem i hushållssoporna|Elda dem i en tunna#Däck, batterier och olja innehåller ämnen som skadar naturen och ska lämnas till rätt insamling.',
    '¿Qué haces con neumáticos viejos, baterías y aceite usado?|Llevarlos a reciclar|Echarlos a la basura doméstica|Quemarlos en un bidón#Neumáticos, baterías y aceite contienen sustancias dañinas y deben ir al punto de recogida adecuado.',
    'What should you do with old tyres, batteries and used oil?|Take them to recycling|Put them in household waste|Burn them in a barrel#Tyres, batteries and oil contain harmful substances and must go to the right collection point.');
  A('b4_38', 10, 'FYS', null,
    'Hur kör du en elbil eller laddhybrid mest energisnålt?|Jämn fart och mjuka inbromsningar|Snabba accelerationer till rätt fart|Hög fart så att resan går fort#Även elbilar drar mer vid hög fart och hårda accelerationer. Mjuk körning ger längre räckvidd.',
    '¿Cómo conduces un eléctrico o híbrido enchufable de forma más eficiente?|Velocidad constante y frenadas suaves|Acelerar rápido hasta la velocidad|Ir rápido para que el viaje dure poco#También los eléctricos gastan más a alta velocidad y con acelerones. Conducir suave da más autonomía.',
    'How do you drive an electric car or plug-in hybrid most efficiently?|Steady speed and gentle braking|Quick acceleration to cruising speed|High speed so the trip is short#Electric cars also use more at high speed and with hard acceleration. Smooth driving gives longer range.');
  A('b4_39', 10, 'FYS', null,
    'Varför är det farligt att köra med en tung last långt bak i bagageutrymmet?|Bilen kan bli instabil|Bilen blir snabbare uppför|Det sparar bränsle#Tung last ändrar bilens egenskaper. Lasta tungt lågt och nära framåt, och kontrollera däcktrycket för full last.',
    '¿Por qué es peligroso llevar una carga pesada muy atrás en el maletero?|El coche puede volverse inestable|El coche sube mejor las cuestas|Ahorra combustible#La carga pesada cambia el comportamiento del coche. Coloca lo pesado abajo y lo más adelante posible, y ajusta la presión para carga completa.',
    'Why is it dangerous to carry a heavy load far back in the boot?|The car can become unstable|The car climbs hills better|It saves fuel#A heavy load changes how the car behaves. Put heavy items low and well forward, and set tyre pressure for a full load.');
  A('b4_40', 10, 'FYS', null,
    'Hur påverkar luftkonditionering (AC) bränsleförbrukningen?|Den ökar förbrukningen något|Den minskar förbrukningen tydligt|Den påverkar inte förbrukningen#AC drar energi. Använd den med förnuft, men det är bättre än att köra med öppna fönster i hög fart.',
    '¿Cómo afecta el aire acondicionado al consumo?|Lo aumenta algo|Lo reduce claramente|No influye en el consumo#El aire acondicionado gasta energía. Úsalo con cabeza, aunque a alta velocidad es mejor que ir con las ventanillas abiertas.',
    'How does air conditioning affect fuel consumption?|It increases it somewhat|It clearly reduces it|It has no effect at all#AC uses energy. Use it sensibly, though at high speed it is better than driving with open windows.');

  // ---------- licence and responsibility (lv 1) ----------
  A('b4_41', 1, 'TST', null,
    'Ditt körkortstillstånd har gått ut. Vad gäller?|Du måste söka ett nytt|Det förlängs automatiskt|Du får ändå göra proven#Körkortstillståndet gäller i fem år och kan inte förlängas. Därefter behövs ett nytt tillstånd.',
    'Tu permiso de aprendizaje ha caducado. ¿Qué se aplica?|Debes solicitar uno nuevo|Se prorroga automáticamente|Puedes examinarte igualmente#El körkortstillstånd vale cinco años y no se prorroga. Después necesitas uno nuevo.',
    'Your learner\'s permit has expired. What applies?|You must apply for a new one|It is renewed automatically|You may still take the tests#The permit is valid for five years and cannot be extended. After that you need a new one.');
  A('b4_42', 1, 'TSO', null,
    'Får du ha passagerare med dig när du övningskör privat?|Ja, om det kan ske säkert|Nej, aldrig under övningskörning|Bara föräldrar och syskon får åka#Passagerare är tillåtna om det går att övningsköra säkert.',
    '¿Puedes llevar pasajeros cuando practicas en privado?|Sí, si puede hacerse con seguridad|No, nunca durante las prácticas|Solo pueden ir padres y hermanos#Se permiten pasajeros si la práctica se puede hacer con seguridad.',
    'May you carry passengers during private practice driving?|Yes, if it can be done safely|No, never during practice driving|Only parents and siblings may ride#Passengers are allowed if the practice can be done safely.');
})();
