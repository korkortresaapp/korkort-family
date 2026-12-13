// Körkort Family – extra questions, batch 2: junctions and signals, road markings, sign colours and plates,
// special streets, lane choice, overtaking, speed, learner rules. Same format and rules as questions-b1.js.
// Ids b2_.. are stored progress keys: edit text in place, never reuse or renumber.
// Facts checked Dec 2026 against trafikförordningen (TF), vägmärkesförordningen (VMF) and Transportstyrelsen.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });
  Object.assign(window.KF_SOURCES, {
    TSO: { n: 'Transportstyrelsen – Övningsköra', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/korkort/ta-korkort/handledarskap-och-ovningskorning/ovningskora/' },
    TST: { n: 'Transportstyrelsen – Körkortstillstånd', u: 'https://transportstyrelsen.se/sv/vagtrafik/korkort/ta-korkort/korkortstillstand/' }
  });

  // ---------- junctions, signals, police (lv 4) ----------
  A('b2_01', 4, 'TF', null,
    'Du har grönt ljus och ska svänga vänster. En bil möter dig rakt fram. Vem kör först?|Den mötande bilen|Du, eftersom du har grönt|Den som blinkar först#Grönt ljus betyder inte fri väg. Den som svänger ska se till att det sker utan hinder för mötande trafik (trafikförordningen 3 kap.).',
    'Tienes verde y vas a girar a la izquierda. Un coche viene de frente recto. ¿Quién pasa primero?|El coche que viene de frente|Tú, porque tienes verde|El que ponga antes el intermitente#El verde no significa vía libre. Quien gira debe hacerlo sin estorbar al tráfico que viene de frente (trafikförordningen cap. 3).',
    'You have a green light and are turning left. A car is coming straight towards you. Who goes first?|The oncoming car|You, because you have green|Whoever signals first#Green does not mean a free road. The driver turning must do so without obstructing oncoming traffic (Traffic Ordinance ch. 3).');
  A('b2_02', 4, 'TF', null,
    'Du svänger höger vid grönt ljus. Gående har börjat gå över gatan du svänger in på. Vad gör du?|Lämnar företräde åt de gående|Kör först, du har grönt|Tutar så att de skyndar sig#Vid ett bevakat övergångsställe ska du ge företräde åt gående som har gått ut på rätt sätt, också när du svänger (trafikförordningen 3 kap. 60 §).',
    'Giras a la derecha con el semáforo en verde. Hay peatones cruzando la calle a la que entras. ¿Qué haces?|Les cedes el paso|Pasas primero porque tienes verde|Pitas para que se den prisa#En un paso regulado debes ceder el paso a los peatones que han empezado a cruzar correctamente, también al girar (trafikförordningen cap. 3, § 60).',
    'You turn right on green. Pedestrians have started crossing the street you are turning into. What do you do?|Give way to the pedestrians|Go first, you have green|Honk so they hurry#At a controlled crossing you must give way to pedestrians who have properly started to cross, also when turning (Traffic Ordinance ch. 3 s. 60).');
  A('b2_03', 4, 'TF', null,
    'Trafiksignalen visar grönt, men det sitter också ett väjningspliktsmärke. Vad gäller?|Signalen gäller före märket|Märket gäller före signalen|Högerregeln gäller#Fast grönt ljus i en trafiksignal gäller före väjningsplikt eller stopplikt enligt vägmärke (trafikförordningen 2 kap.). Märket gäller när signalen är släckt eller blinkar gult.',
    'El semáforo está en verde, pero también hay una señal de ceda el paso. ¿Qué vale?|El semáforo prevalece sobre la señal|La señal prevalece sobre el semáforo|La prioridad a la derecha#La luz verde fija del semáforo prevalece sobre el ceda el paso o el stop de una señal (trafikförordningen cap. 2). La señal vale cuando el semáforo está apagado o en ámbar intermitente.',
    'The traffic light shows green, but there is also a give-way sign. What applies?|The signal applies before the sign|The sign applies before the signal|The right-hand rule#A steady green light overrides give way or stop from a road sign (Traffic Ordinance ch. 2). The sign applies when the signal is off or flashing yellow.');
  A('b2_04', 4, 'TF', null,
    'En polis dirigerar trafiken i en korsning med trafiksignaler. Vad gäller?|Polisens tecken gäller före signalerna|Signalerna gäller före polisen|Du väljer själv#Trafikanter ska lyda en polismans anvisningar. De gäller före trafiksignaler, vägmärken och trafikregler (trafikförordningen 2 kap.).',
    'Un policía dirige el tráfico en un cruce con semáforos. ¿Qué vale?|Las señales del policía prevalecen sobre los semáforos|Los semáforos prevalecen sobre el policía|Eliges tú#Hay que obedecer las indicaciones de un policía. Prevalecen sobre semáforos, señales y normas (trafikförordningen cap. 2).',
    'A police officer is directing traffic at a junction with traffic lights. What applies?|The officer\'s signals override the lights|The lights override the officer|You choose#Road users must obey a police officer\'s directions. They override traffic lights, signs and traffic rules (Traffic Ordinance ch. 2).');
  A('b2_05', 4, 'VMF', null,
    'Signalen visar rött och gult samtidigt. Vad betyder det?|Grönt kommer strax, men du får inte köra än|Kör, det är grönt snart|Stanna om du hinner#Rött och gult betyder att grönt ljus är nära förestående. Det gäller fortfarande som rött ljus.',
    'El semáforo muestra rojo y ámbar a la vez. ¿Qué significa?|Pronto se pondrá verde, pero aún no puedes pasar|Arranca, ya casi está en verde|Para si te da tiempo#Rojo y ámbar juntos anuncian que el verde está a punto de encenderse. Mientras tanto vale como rojo.',
    'The signal shows red and yellow together. What does it mean?|Green is coming, but you may not go yet|Go, it is nearly green|Stop if you have time#Red and yellow together means green is about to come. Until then it counts as red.');
  A('b2_06', 4, 'VMF', null,
    'Signalen visar rött, men en grön pil åt höger lyser också. Vad gäller?|Du får köra i pilens riktning|Du måste vänta på helt grönt|Du får köra åt alla håll#En grön pil betyder att du får köra i pilens riktning, även om en annan signal visas samtidigt.',
    'El semáforo está en rojo, pero también hay una flecha verde a la derecha. ¿Qué se aplica?|Puedes ir en la dirección de la flecha|Debes esperar al verde completo|Puedes ir en cualquier dirección#Una flecha verde permite circular en su dirección aunque otra luz esté encendida al mismo tiempo.',
    'The signal shows red, but a green arrow to the right is also lit. What applies?|You may go in the direction of the arrow|You must wait for full green|You may go any direction#A green arrow means you may go in its direction even if another light shows at the same time.');
  A('b2_07', 4, 'VMF', null,
    'Trafiksignalen blinkar gult. Vad gäller?|Kör med särskild försiktighet och följ vägmärken och vanliga väjningsregler|Du har alltid företräde|Stanna och vänta tills den blir grön#Blinkande gult betyder särskild försiktighet och används vid driftstörning. Då gäller skyltar och de vanliga reglerna, t.ex. högerregeln.',
    'El semáforo parpadea en ámbar. ¿Qué se aplica?|Pasas con especial precaución siguiendo las señales y las normas de prioridad|Siempre tienes preferencia|Paras y esperas al verde#El ámbar intermitente pide especial precaución y se usa en caso de avería. Rigen las señales y las normas habituales, como la prioridad a la derecha.',
    'The traffic light is flashing yellow. What applies?|Drive with special care and follow signs and normal priority rules|You always have priority|Stop and wait for green#Flashing yellow means special care and is used when the signal is out of order. Signs and normal rules, such as the right-hand rule, apply.');
  A('b2_08', 4, 'VMF', null,
    'Över ditt körfält lyser ett rött kryss. Vad betyder det?|Körfältet får inte användas|Körfältet är bara för bussar|Sänk farten till 30 km/h#Körfältssignaler: rött kryss = körfältet får inte användas, gul pil = byt körfält åt pilens håll, grön pil = körfältet får användas.',
    'Sobre tu carril se enciende una X roja. ¿Qué significa?|No se puede usar ese carril|Es solo para autobuses|Reduce a 30 km/h#Señales de carril: X roja = carril cerrado, flecha amarilla = cámbiate en esa dirección, flecha verde = carril abierto.',
    'A red cross lights up above your lane. What does it mean?|The lane may not be used|The lane is for buses only|Slow down to 30 km/h#Lane signals: red cross = lane closed, yellow arrow = change lane in the arrow\'s direction, green arrow = lane open.');
  A('b2_09', 4, 'VMF', null,
    'Över ditt körfält lyser en gul snedställd pil. Vad gör du?|Byter körfält åt det håll pilen visar|Stannar|Fortsätter som vanligt#En gul pil i en körfältssignal betyder att du ska byta körfält i pilens riktning, ofta för att körfältet längre fram är avstängt.',
    'Sobre tu carril se enciende una flecha amarilla inclinada. ¿Qué haces?|Te cambias de carril hacia donde indica la flecha|Paras|Sigues igual#Una flecha amarilla en una señal de carril indica que te cambies en su dirección, normalmente porque el carril se cierra más adelante.',
    'A yellow diagonal arrow lights up above your lane. What do you do?|Change lane in the direction of the arrow|Stop|Carry on as usual#A yellow arrow in a lane signal means change lane in its direction, usually because the lane is closed ahead.');
  A('b2_10', 4, 'TF', null,
    'Vid en järnvägskorsning börjar bommarna fällas ned. Vad gör du?|Stannar före korsningen|Skyndar dig över innan bommen är nere|Kör sicksack runt bommarna#Du får inte köra in i korsningen när rött ljus visas, ljudsignal hörs eller bommarna fälls eller reses (trafikförordningen 2 kap.).',
    'En un paso a nivel empiezan a bajar las barreras. ¿Qué haces?|Paras antes del paso|Te das prisa para cruzar antes de que bajen|Esquivas las barreras en zigzag#No puedes entrar si hay luz roja, suena la señal acústica o las barreras bajan o suben (trafikförordningen cap. 2).',
    'At a level crossing the barriers start coming down. What do you do?|Stop before the crossing|Hurry across before they are down|Zigzag around the barriers#You may not enter the crossing when a red light shows, a bell sounds or the barriers are lowering or rising (Traffic Ordinance ch. 2).');
  A('b2_11', 4, 'TF', null,
    'Det står kö direkt efter en järnvägskorsning. Får du köra in i korsningen?|Nej, inte om du riskerar att bli stående i den|Ja, tåget stannar ändå|Ja, om bommarna är uppe#Du får inte köra in i en järnvägskorsning om det finns risk att du måste stanna i den (trafikförordningen 2 kap.).',
    'Hay cola justo después de un paso a nivel. ¿Puedes entrar en él?|No, si corres el riesgo de quedarte parado dentro|Sí, el tren parará igualmente|Sí, si las barreras están subidas#No puedes entrar en un paso a nivel si hay riesgo de tener que pararte dentro (trafikförordningen cap. 2).',
    'There is a queue right after a level crossing. May you drive onto the crossing?|No, not if you risk being stuck on it|Yes, the train will stop anyway|Yes, if the barriers are up#You may not drive onto a level crossing if there is a risk you will have to stop on it (Traffic Ordinance ch. 2).');
  A('b2_12', 4, 'TF', null,
    'Du kör ut från en bensinstation. Mot vem har du väjningsplikt?|Mot alla fordon på vägen du kör ut på|Bara mot fordon från höger|Ingen, om du blinkar#Den som kör ut på en väg från parkeringsplats, bensinstation, gård eller liknande har väjningsplikt (trafikförordningen 3 kap. 21 §).',
    'Sales de una gasolinera. ¿A quién debes ceder el paso?|A todos los vehículos de la vía a la que sales|Solo a los de la derecha|A nadie si pones el intermitente#Quien sale a una vía desde un aparcamiento, gasolinera, patio o similar debe ceder el paso (trafikförordningen cap. 3, § 21).',
    'You drive out of a petrol station. Who must you give way to?|All vehicles on the road you enter|Only vehicles from the right|Nobody, if you signal#A driver entering a road from a car park, petrol station, yard or similar must give way (Traffic Ordinance ch. 3 s. 21).');
  A('b2_13', 4, 'TF', null,
    'Du kör ut på en vanlig gata från ett gångfartsområde. Vad gäller?|Du har väjningsplikt mot trafiken på gatan|Trafiken på gatan ska väja för dig|Högerregeln gäller#Den som kör ut från gågata, gångfartsområde, cykelgata eller cykelbana har väjningsplikt (trafikförordningen 3 kap. 21 §).',
    'Sales a una calle normal desde una zona de velocidad peatonal (gångfartsområde). ¿Qué se aplica?|Debes ceder el paso al tráfico de la calle|El tráfico de la calle te cede a ti|Prioridad a la derecha#Quien sale de una calle peatonal, zona peatonal, calle ciclista o carril bici debe ceder el paso (trafikförordningen cap. 3, § 21).',
    'You drive out onto a normal street from a walking-speed area (gångfartsområde). What applies?|You must give way to traffic on the street|Traffic on the street gives way to you|The right-hand rule#A driver leaving a pedestrian street, walking-speed area, cycle street or cycle path must give way (Traffic Ordinance ch. 3 s. 21).');
  A('b2_14', 4, 'TF', null,
    'En cyklist är på väg ut på en cykelöverfart framför dig. Vad gör du?|Lämnar företräde åt cyklisten|Kör först, bilen har företräde|Tutar för att varna#Vid en cykelöverfart ska förare väja för cyklister och mopedister som är på eller på väg ut på överfarten (trafikförordningen 3 kap.).',
    'Un ciclista va a entrar en un paso para bicicletas (cykelöverfart) delante de ti. ¿Qué haces?|Le cedes el paso|Pasas primero, el coche tiene preferencia|Pitas para avisar#En un cykelöverfart debes ceder el paso a ciclistas y ciclomotores que están en él o a punto de entrar (trafikförordningen cap. 3).',
    'A cyclist is about to ride onto a cycle crossing (cykelöverfart) ahead of you. What do you do?|Give way to the cyclist|Go first, cars have priority|Honk to warn#At a cycle crossing drivers must give way to cyclists and moped riders on it or about to enter it (Traffic Ordinance ch. 3).');
  A('b2_15', 4, 'TF', null,
    'Två bilar möts i en korsning mellan lika stora vägar utan skyltar. Den andra bilen kommer från din vänstra sida. Vem väjer?|Den andra bilen väjer för dig|Du väjer|Den som kör fortast kör först#Högerregeln: du väjer för fordon från höger. Bilen från vänster har dig på sin högra sida och ska väja (trafikförordningen 3 kap. 18 §).',
    'Dos coches coinciden en un cruce de vías iguales sin señales. El otro viene por tu izquierda. ¿Quién cede?|El otro coche te cede a ti|Cedes tú|Pasa el que vaya más rápido#Prioridad a la derecha: cedes a quien viene por tu derecha. El coche de la izquierda te tiene a su derecha y debe ceder (trafikförordningen cap. 3, § 18).',
    'Two cars meet at an unsigned junction of equal roads. The other car comes from your left. Who gives way?|The other car gives way to you|You give way|The faster one goes first#Right-hand rule: give way to vehicles from the right. The car from the left has you on its right and must give way (Traffic Ordinance ch. 3 s. 18).');
  A('b2_16', 4, 'VMF', null,
    'Under stoppskylten sitter en tavla om flervägsstopp. Vad betyder det?|Alla tillfarter till korsningen har stopplikt|Bara du måste stanna|Korsningen saknar regler#Flervägsstopp betyder stopplikt i alla tillfarter. Efter att alla stannat avgörs turordningen av de vanliga reglerna, t.ex. högerregeln.',
    'Bajo la señal de stop hay un panel de stop en todas las direcciones. ¿Qué significa?|Todos los accesos al cruce tienen stop|Solo tú debes parar|El cruce no tiene reglas#Stop múltiple significa stop en todos los accesos. Tras parar, el orden lo deciden las normas habituales, como la prioridad a la derecha.',
    'Under the stop sign is an all-way stop plate. What does it mean?|Every approach to the junction must stop|Only you must stop|The junction has no rules#All-way stop means every approach must stop. After stopping, the order follows the normal rules, such as the right-hand rule.');
  A('b2_17', 4, 'VMF', null,
    'Gångsignalen blinkar grönt. Vad betyder det för de gående?|Rött ljus kommer snart|De får börja gå ut|Bilarna har rött#Blinkande grönt i en gångsignal betyder att rött är nära förestående. Var beredd på gående som skyndar över.',
    'El semáforo de peatones parpadea en verde. ¿Qué significa para los peatones?|Pronto se pondrá en rojo|Pueden empezar a cruzar|Los coches tienen rojo#El verde intermitente para peatones indica que el rojo está a punto de llegar. Prevé peatones que cruzan con prisa.',
    'The pedestrian signal is flashing green. What does it mean for pedestrians?|Red is coming soon|They may start crossing|Cars have red#Flashing green in a pedestrian signal means red is about to come. Expect pedestrians hurrying across.');
  A('b2_18', 4, 'TF', null,
    'En spårvagn står vid en hållplats utan refug och folk går av och på. Du kör förbi på höger sida. Vad gäller?|Du ska stanna och låta passagerarna passera|Kör förbi försiktigt|Tuta och kör#Passerar du en stillastående spårvagn eller buss vid hållplats utan refug ska du stanna och låta av- och påstigande gå (trafikförordningen 3 kap. 58 §).',
    'Un tranvía está parado en una parada sin isleta y la gente sube y baja. Lo pasas por la derecha. ¿Qué se aplica?|Debes parar y dejar pasar a los pasajeros|Pasas con cuidado|Pitas y sigues#Al pasar un tranvía o autobús parado en una parada sin isleta debes parar y dejar pasar a quienes suben y bajan (trafikförordningen cap. 3, § 58).',
    'A tram stands at a stop without a refuge and people are getting on and off. You pass on the right. What applies?|You must stop and let the passengers cross|Pass carefully|Honk and drive on#When passing a stationary tram or bus at a stop without a refuge you must stop and let boarding and alighting passengers cross (Traffic Ordinance ch. 3 s. 58).');
  A('b2_19', 4, 'TF', null,
    'På vilken sida kör du normalt om en spårvagn?|Höger sida|Vänster sida|Vilken som helst#Spårvagnar körs normalt om på höger sida (trafikförordningen 3 kap. 35 §).',
    '¿Por qué lado adelantas normalmente a un tranvía?|Por la derecha|Por la izquierda|Por cualquiera#Los tranvías se adelantan normalmente por la derecha (trafikförordningen cap. 3, § 35).',
    'On which side do you normally overtake a tram?|The right side|The left side|Either#Trams are normally overtaken on the right (Traffic Ordinance ch. 3 s. 35).');

  // ---------- road markings, signs, plates (lv 2, 3) ----------
  A('b2_20', 3, 'TF', null,
    'Får du köra över en heldragen linje?|Nej, utom i vissa undantag, t.ex. för att köra till eller från en fastighet|Ja, om ingen möter|Ja, vid omkörning#Du får inte köra över eller på en heldragen linje. Undantag finns, t.ex. till eller från en fastighet eller för att passera ett hinder, med särskild försiktighet (trafikförordningen 3 kap. 11 §).',
    '¿Puedes cruzar una línea continua?|No, salvo excepciones, p. ej. para entrar o salir de una propiedad|Sí, si no viene nadie|Sí, para adelantar#No puedes pisar ni cruzar una línea continua. Hay excepciones, como entrar o salir de una propiedad o sortear un obstáculo, con especial cuidado (trafikförordningen cap. 3, § 11).',
    'May you cross a solid line?|No, except in some cases, e.g. to enter or leave a property|Yes, if nobody is coming|Yes, when overtaking#You may not drive over or on a solid line. Exceptions include entering or leaving a property or passing an obstacle, with special care (Traffic Ordinance ch. 3 s. 11).');
  A('b2_21', 3, 'TF', null,
    'Ett område på vägen är målat med sneda streck (spärrområde). Får du köra där?|Nej, inte med något hjul|Ja, om du kör långsamt|Ja, för att parkera#Ett spärrområde får inte köras på med något hjul (trafikförordningen 3 kap. 11 §).',
    'Una zona de la vía está pintada con rayas oblicuas (spärrområde). ¿Puedes circular por ella?|No, con ninguna rueda|Sí, si vas despacio|Sí, para aparcar#Por una zona de rayas oblicuas no puede pasar ninguna rueda (trafikförordningen cap. 3, § 11).',
    'An area of the road is painted with diagonal stripes (hatched area). May you drive on it?|No, not with any wheel|Yes, if you drive slowly|Yes, to park#A hatched area may not be driven on with any wheel (Traffic Ordinance ch. 3 s. 11).');
  A('b2_22', 3, 'VMF', null,
    'Mittlinjen har långa streck och korta mellanrum (varningslinje). Vad betyder det?|Det är olämpligt att korsa linjen, ofta kommer en heldragen linje|Fri omkörning|Vägen slutar#En varningslinje visar att det är olämpligt att korsa linjen på grund av trafiken, och kan förvarna om en heldragen linje.',
    'La línea central tiene trazos largos y huecos cortos (línea de aviso). ¿Qué significa?|No conviene cruzarla, a menudo viene una línea continua|Adelantamiento libre|Fin de la vía#Una línea de aviso indica que no conviene cruzarla por el tráfico y puede anunciar una línea continua.',
    'The centre line has long dashes and short gaps (warning line). What does it mean?|It is unsuitable to cross the line, often a solid line follows|Free overtaking|The road ends#A warning line shows it is unsuitable to cross because of traffic and can warn of a coming solid line.');
  A('b2_23', 2, 'VMF', null,
    'Vad betyder en rad målade trianglar tvärs över ditt körfält (hajtänder)?|Väjningslinje – där du ska stanna om du behöver väja|Farthinder|Övergångsställe#Väjningslinjen visar var du inte bör passera om du har väjningsplikt.',
    '¿Qué significa una fila de triángulos pintados en tu carril («dientes de tiburón»)?|Línea de ceda el paso: ahí paras si tienes que ceder|Reductor de velocidad|Paso de peatones#La línea de ceda el paso marca hasta dónde llegar si debes ceder el paso.',
    'What does a row of painted triangles across your lane (shark\'s teeth) mean?|Give-way line – where you stop if you must give way|Speed bump|Pedestrian crossing#The give-way line shows the point not to pass when you must give way.');
  A('b2_24', 2, 'VMF', null,
    'Var ska du stanna vid stopplikt?|Vid stopplinjen|Mitt i korsningen|Där sikten är bäst, var som helst#Stopplinjen visar var fordon ska stanna vid stoppmärke eller trafiksignal. Finns ingen linje stannar du där du har bra sikt, före korsningen.',
    '¿Dónde debes parar en un stop?|En la línea de detención|En medio del cruce|Donde mejor se vea, en cualquier sitio#La línea de detención marca dónde parar ante un stop o un semáforo. Si no hay línea, para antes del cruce donde veas bien.',
    'Where must you stop at a stop sign?|At the stop line|In the middle of the junction|Wherever the view is best#The stop line shows where to stop at a stop sign or signal. Without a line, stop before the junction where you can see well.');
  A('b2_25', 3, 'VMF', null,
    'Vägmarkeringarna är gula i stället för vita. Vad betyder det oftast?|Tillfälliga markeringar, t.ex. vid vägarbete – följ dem|De gäller bara bussar|De är gamla och ska ignoreras#Gula vägmarkeringar används vid tillfälliga arbeten och visar hur du ska köra just nu.',
    'Las marcas viales son amarillas en lugar de blancas. ¿Qué suele significar?|Son provisionales, p. ej. por obras: síguelas|Solo valen para autobuses|Son viejas y se ignoran#Las marcas amarillas se usan en obras temporales e indican cómo circular en ese momento.',
    'The road markings are yellow instead of white. What does that usually mean?|Temporary markings, e.g. at roadworks – follow them|They are for buses only|They are old and can be ignored#Yellow markings are used for temporary works and show how to drive right now.');
  A('b2_26', 3, 'VMF', null,
    'Vägvisningsskyltarna har grön botten. Vart leder de?|Till motorväg eller motortrafikled|Till en turistattraktion|Till en enskild väg#Grön botten med vit text = motorväg och motortrafikled. Blå = allmän väg. Brun = turistmål.',
    'Los carteles de dirección tienen fondo verde. ¿Adónde llevan?|A una autopista o motortrafikled|A un lugar turístico|A un camino privado#Fondo verde con texto blanco = autopista y motortrafikled. Azul = carretera pública. Marrón = destino turístico.',
    'The direction signs have a green background. Where do they lead?|To a motorway or expressway|To a tourist attraction|To a private road#Green with white text = motorway and expressway. Blue = public road. Brown = tourist destination.');
  A('b2_27', 3, 'VMF', null,
    'En vägvisare har gul botten och röd kant. Vad visar den?|Vägen till eller längs en enskild väg|Vägen till motorvägen|En tillfällig omledning#Gul botten med röd kant och svart text används för enskild väg.',
    'Un cartel de dirección tiene fondo amarillo y borde rojo. ¿Qué indica?|El camino hacia o por una vía privada|El camino a la autopista|Un desvío provisional#Fondo amarillo con borde rojo y texto negro se usa para vías privadas (enskild väg).',
    'A direction sign has a yellow background and red border. What does it show?|The way to or along a private road|The way to the motorway|A temporary diversion#Yellow with a red border and black text is used for private roads (enskild väg).');
  A('b2_28', 3, 'VMF', null,
    'Vägvisarna är orange med svart text. Vad betyder det?|Tillfällig omledning av trafiken|Turistmål|Motorväg#Orange botten med svart text används för vägvisning vid tillfällig omledning.',
    'Los carteles de dirección son naranjas con texto negro. ¿Qué significa?|Desvío provisional del tráfico|Destino turístico|Autopista#El fondo naranja con texto negro se usa en desvíos provisionales.',
    'The direction signs are orange with black text. What does it mean?|Temporary traffic diversion|Tourist destination|Motorway#Orange with black text is used for signposting a temporary diversion.');
  A('b2_29', 3, 'VMF', null,
    'Under ett P-märke står "8–18" i svart utan parentes. När gäller tiden?|Vardagar utom dag före sön- eller helgdag|Varje dag|Bara lördagar#Svarta siffror utan parentes = vardagar utom dag före sön- och helgdag. Inom parentes = dag före sön- och helgdag (oftast lördag). Röda siffror = sön- och helgdagar.',
    'Bajo una señal de P pone «8–18» en negro sin paréntesis. ¿Cuándo vale ese horario?|Laborables, salvo víspera de domingo o festivo|Todos los días|Solo los sábados#Cifras negras sin paréntesis = laborables salvo vísperas de domingo y festivo. Entre paréntesis = víspera de domingo o festivo (normalmente sábado). Rojas = domingos y festivos.',
    'Under a P sign it says "8–18" in black without brackets. When do the times apply?|Weekdays except the day before a Sunday or holiday|Every day|Saturdays only#Black numbers without brackets = weekdays except the day before a Sunday or holiday. In brackets = the day before a Sunday or holiday (usually Saturday). Red = Sundays and holidays.');
  A('b2_30', 3, 'VMF', null,
    'På en tilläggstavla står tiden "(8–14)" inom parentes. När gäller den?|Dag före sön- och helgdag, oftast lördag|Sön- och helgdagar|Alla vardagar#Tid inom parentes gäller dag före sön- eller helgdag.',
    'En un panel complementario pone «(8–14)» entre paréntesis. ¿Cuándo vale?|Víspera de domingo o festivo, normalmente sábado|Domingos y festivos|Todos los laborables#El horario entre paréntesis vale la víspera de domingo o festivo.',
    'A plate shows "(8–14)" in brackets. When does it apply?|The day before a Sunday or holiday, usually Saturday|Sundays and holidays|All weekdays#Times in brackets apply on the day before a Sunday or holiday.');
  A('b2_31', 3, 'VMF', null,
    'Tiden på en tilläggstavla är skriven med röda siffror. När gäller den?|Sön- och helgdagar|Vardagar|Bara på natten#Röda siffror på en tilläggstavla betyder sön- och helgdagar.',
    'El horario de un panel complementario está en cifras rojas. ¿Cuándo vale?|Domingos y festivos|Laborables|Solo de noche#Las cifras rojas en un panel complementario significan domingos y festivos.',
    'The times on a plate are in red figures. When do they apply?|Sundays and holidays|Weekdays|Only at night#Red figures on a plate mean Sundays and public holidays.');
  A('b2_32', 7, 'VMF', null,
    'Under P-märket står en tavla med en parkeringsskiva. Vad gäller?|Du ska ställa in ankomsttiden på en parkeringsskiva|Parkering är förbjuden|Du ska betala i automat#Tavlan betyder att parkeringsskiva ska användas. Ofta anges också hur länge du får stå.',
    'Bajo la señal de P hay un panel con un disco horario. ¿Qué se aplica?|Debes poner tu hora de llegada en un disco de aparcamiento|Está prohibido aparcar|Debes pagar en el parquímetro#El panel indica que hay que usar disco horario. A menudo también pone cuánto tiempo puedes estar.',
    'Under the P sign is a plate showing a parking disc. What applies?|You must set your arrival time on a parking disc|Parking is forbidden|You must pay at a machine#The plate means a parking disc must be used. It often also shows how long you may stay.');
  A('b2_33', 7, 'VMF', null,
    'Under P-märket står en tilläggstavla för laddplats. Vem får parkera där?|Bara fordon som kan laddas externt|Alla bilar|Bara taxi#Tilläggstavlan laddplats betyder att endast fordon som kan laddas externt får parkera på platsen.',
    'Bajo la señal de P hay un panel de punto de carga. ¿Quién puede aparcar?|Solo vehículos que se cargan con enchufe|Cualquier coche|Solo taxis#El panel de punto de carga significa que solo pueden aparcar vehículos recargables externamente.',
    'Under the P sign is a charging point plate. Who may park there?|Only vehicles that can be charged externally|Any car|Only taxis#The charging plate means only externally chargeable vehicles may park there.');
  A('b2_34', 7, 'VMF', null,
    'Vilken färg har tilläggstavlor under märkena förbud att parkera och förbud att stanna och parkera?|Gul med svart text|Blå med vit text|Vit med röd text#Tilläggstavlor under parkeringsförbud är gula med svart text, inte i samma färg som märket.',
    '¿De qué color son los paneles bajo las señales de prohibido aparcar y prohibido parar y aparcar?|Amarillos con texto negro|Azules con texto blanco|Blancos con texto rojo#Los paneles bajo las prohibiciones de aparcar son amarillos con texto negro.',
    'What colour are the plates under no-parking and no-stopping signs?|Yellow with black text|Blue with white text|White with red text#Plates under parking bans are yellow with black text.');
  A('b2_35', 4, 'VMF', null,
    'Under väjningspliktsmärket står en tavla om flervägsväjning. Vad betyder det?|Alla tillfarter till korsningen har väjningsplikt|Bara du har väjningsplikt|Korsningen har trafiksignaler#Flervägsväjning betyder väjningsplikt i alla tillfarter. Mellan er gäller då de vanliga reglerna, som högerregeln.',
    'Bajo la señal de ceda el paso hay un panel de ceda el paso en todas direcciones. ¿Qué significa?|Todos los accesos al cruce tienen ceda el paso|Solo tú cedes|El cruce tiene semáforos#Ceda el paso múltiple: todos los accesos deben ceder. Entre vosotros rigen las normas habituales, como la prioridad a la derecha.',
    'Under the give-way sign is a multi-way give-way plate. What does it mean?|Every approach to the junction must give way|Only you must give way|The junction has traffic lights#Multi-way give way means every approach has to give way. Between you, the normal rules such as the right-hand rule apply.');

  // ---------- special streets and lanes (lv 6, 7) ----------
  A('b2_36', 6, 'TF', null,
    'Vilken högsta hastighet gäller på en cykelgata?|30 km/h|50 km/h|Gångfart#På cykelgata får du köra högst 30 km/h och ska anpassa farten till cyklisterna. Parkering bara på markerade platser (trafikförordningen 8 kap.).',
    '¿Cuál es la velocidad máxima en una calle ciclista (cykelgata)?|30 km/h|50 km/h|Velocidad peatonal#En una calle ciclista puedes ir como máximo a 30 km/h y debes adaptarte a los ciclistas. Solo se aparca en plazas marcadas (trafikförordningen cap. 8).',
    'What is the speed limit on a cycle street (cykelgata)?|30 km/h|50 km/h|Walking pace#On a cycle street you may drive at most 30 km/h and must adapt to cyclists. Parking only in marked spaces (Traffic Ordinance ch. 8).');
  A('b2_37', 6, 'TF', null,
    'Hur fort får du köra på en gågata (om du har rätt att köra där)?|Gångfart|30 km/h|20 km/h#På gågata och i gångfartsområde får fordon inte köras fortare än gångfart, och gående har företräde (trafikförordningen 8 kap.).',
    '¿A qué velocidad puedes ir por una calle peatonal (si tienes permiso para circular)?|A paso de peatón|30 km/h|20 km/h#En calle peatonal y zona de velocidad peatonal no se puede superar el paso de una persona y los peatones tienen prioridad (trafikförordningen cap. 8).',
    'How fast may you drive on a pedestrian street (if you are allowed there)?|Walking pace|30 km/h|20 km/h#On a pedestrian street and in a walking-speed area vehicles may not exceed walking pace and pedestrians have priority (Traffic Ordinance ch. 8).');
  A('b2_38', 6, 'TF', null,
    'Varför får du köra in på en gågata med bil?|Till exempel för att lämna varor eller köra en rörelsehindrad person|För att det är en genväg|För att parkera gratis#På gågata får motorfordon i princip bara korsa gatan, eller köra där för t.ex. varutransporter, boende och transport av sjuka eller rörelsehindrade (trafikförordningen 8 kap.).',
    '¿Por qué motivo puedes entrar con coche en una calle peatonal?|Por ejemplo para entregar mercancía o llevar a una persona con movilidad reducida|Porque es un atajo|Para aparcar gratis#En una calle peatonal los vehículos solo pueden cruzarla o entrar para, p. ej., reparto, residentes o llevar a personas enfermas o con movilidad reducida (trafikförordningen cap. 8).',
    'For what reason may you drive into a pedestrian street?|For example to deliver goods or drive a person with reduced mobility|Because it is a shortcut|To park for free#On a pedestrian street motor vehicles may basically only cross it, or drive there for deliveries, residents or transporting sick or disabled people (Traffic Ordinance ch. 8).');
  A('b2_39', 6, 'TF', null,
    'Får du köra i ett körfält för linjetrafik (bussfil) med personbil?|Nej, inte om inte skyltningen tillåter det|Ja, i rusningstid|Ja, om du kör om#Körfält för linjetrafik får normalt bara användas av fordon i linjetrafik. På ett högerkörfält får även cyklister och moped klass II köra (trafikförordningen 8 kap.).',
    '¿Puedes circular con un turismo por un carril bus (linjetrafik)?|No, salvo que la señalización lo permita|Sí, en hora punta|Sí, para adelantar#El carril de transporte regular solo lo usan los vehículos de línea. En el carril derecho también ciclistas y ciclomotores clase II (trafikförordningen cap. 8).',
    'May you drive a car in a bus lane (for scheduled services)?|No, unless signs allow it|Yes, at rush hour|Yes, to overtake#A lane for scheduled services may normally only be used by those vehicles. On a right-hand bus lane cyclists and class II mopeds may also ride (Traffic Ordinance ch. 8).');
  A('b2_40', 6, 'TF', null,
    'Du kör på en 50-väg med två körfält åt ditt håll. Vilket körfält får du använda?|Det som passar bäst för din fortsatta färd|Alltid det högra|Alltid det vänstra#Där hastighetsgränsen är högst 70 km/h och det finns minst två körfält åt samma håll får du välja det lämpligaste körfältet (trafikförordningen 3 kap. 7 §).',
    'Circulas por una vía de 50 con dos carriles en tu sentido. ¿Qué carril puedes usar?|El que mejor te convenga para tu trayecto|Siempre el derecho|Siempre el izquierdo#Donde el límite es de 70 km/h o menos y hay al menos dos carriles en el mismo sentido puedes elegir el más adecuado (trafikförordningen cap. 3, § 7).',
    'You drive on a 50 road with two lanes in your direction. Which lane may you use?|The one that best suits your onward route|Always the right one|Always the left one#Where the limit is 70 km/h or lower and there are at least two lanes in the same direction you may choose the most suitable lane (Traffic Ordinance ch. 3 s. 7).');
  A('b2_41', 6, 'TF', null,
    'Du kör på en 110-väg med två körfält åt ditt håll. Vilket körfält ska du normalt använda?|Det högra, vänster bara vid omkörning|Det vänstra|Vilket som helst#Utanför de lägre hastigheterna ska du köra i det högra körfältet och använda det vänstra för omkörning (trafikförordningen 3 kap. 7 §).',
    'Circulas por una vía de 110 con dos carriles en tu sentido. ¿Qué carril usas normalmente?|El derecho; el izquierdo solo para adelantar|El izquierdo|Cualquiera#Por encima de 70 km/h debes ir por el carril derecho y usar el izquierdo para adelantar (trafikförordningen cap. 3, § 7).',
    'You drive on a 110 road with two lanes in your direction. Which lane should you normally use?|The right lane, the left only for overtaking|The left lane|Either#Above the lower limits you keep to the right lane and use the left for overtaking (Traffic Ordinance ch. 3 s. 7).');
  A('b2_42', 6, 'TF', null,
    'Du ska svänga höger i en korsning. Hur placerar du bilen?|Nära högra kanten i god tid före korsningen|Mitt på vägen|Nära mittlinjen#Vid högersväng ska du hålla nära högra kanten. Vid vänstersväng håller du nära mitten, eller nära vänstra kanten på enkelriktad väg (trafikförordningen 3 kap.).',
    'Vas a girar a la derecha en un cruce. ¿Cómo te colocas?|Pegado al borde derecho con antelación|En medio de la calzada|Junto a la línea central#Para girar a la derecha te pegas al borde derecho. Para girar a la izquierda, cerca del centro, o del borde izquierdo en calles de sentido único (trafikförordningen cap. 3).',
    'You are turning right at a junction. How do you position the car?|Close to the right edge in good time|In the middle of the road|Near the centre line#When turning right keep close to the right edge. When turning left keep near the centre, or near the left edge on a one-way road (Traffic Ordinance ch. 3).');
  A('b2_43', 6, 'TF', null,
    'Du ska svänga vänster från en enkelriktad gata. Hur placerar du dig?|Nära vänstra kanten|Nära högra kanten|Mitt på gatan#På en enkelriktad väg placerar du dig nära vänstra kanten före en vänstersväng (trafikförordningen 3 kap.).',
    'Vas a girar a la izquierda desde una calle de sentido único. ¿Dónde te colocas?|Pegado al borde izquierdo|Pegado al borde derecho|En el centro#En una calle de sentido único te pegas al borde izquierdo antes de girar a la izquierda (trafikförordningen cap. 3).',
    'You are turning left from a one-way street. Where do you position yourself?|Close to the left edge|Close to the right edge|In the middle#On a one-way road you keep close to the left edge before turning left (Traffic Ordinance ch. 3).');
  A('b2_44', 6, 'TF', null,
    'En cyklist ska svänga vänster i en stor korsning. Vad får cyklisten göra?|Hålla till höger, korsa och sedan svänga (i två steg)|Bara köra i mitten som en bil|Cykla på trottoaren#Cyklister får hålla till höger före korsningen, fortsätta över och svänga efter korsningen. Räkna med det (trafikförordningen 3 kap. 28 §).',
    'Un ciclista va a girar a la izquierda en un cruce grande. ¿Qué puede hacer?|Ir por la derecha, cruzar y luego girar (en dos pasos)|Solo colocarse en el centro como un coche|Ir por la acera#Los ciclistas pueden ir por la derecha, cruzar y girar después del cruce. Cuenta con ello (trafikförordningen cap. 3, § 28).',
    'A cyclist is turning left at a large junction. What may the cyclist do?|Keep right, cross, then turn (in two steps)|Only position in the middle like a car|Ride on the pavement#Cyclists may keep right before the junction, cross it and turn afterwards. Expect it (Traffic Ordinance ch. 3 s. 28).');

  // ---------- meeting and overtaking (lv 6) ----------
  A('b2_45', 6, 'TF', null,
    'Ett hinder står på din sida av vägen och en bil möter. Vem ska vänta?|Du, eftersom hindret är på din sida|Den mötande bilen|Den som är störst#Finns ett hinder på din sida ska du vid behov stanna och låta den mötande passera (trafikförordningen 3 kap. 30 §).',
    'Hay un obstáculo en tu lado de la vía y viene un coche de frente. ¿Quién espera?|Tú, porque el obstáculo está en tu lado|El que viene de frente|El vehículo más grande#Si el obstáculo está en tu lado debes parar si hace falta y dejar pasar al otro (trafikförordningen cap. 3, § 30).',
    'An obstacle is on your side of the road and a car is coming. Who waits?|You, because the obstacle is on your side|The oncoming car|The larger vehicle#If the obstacle is on your side you must stop if needed and let the oncoming car pass (Traffic Ordinance ch. 3 s. 30).');
  A('b2_46', 6, 'TF', null,
    'Får du köra om strax före ett backkrön på en väg med ett körfält åt varje håll?|Nej|Ja, om du accelererar snabbt|Ja, om du blinkar#Nära backkrön eller kurva med skymd sikt får du bara köra om där du inte behöver det mötande körfältet (trafikförordningen 3 kap.).',
    '¿Puedes adelantar justo antes de un cambio de rasante en una vía de un carril por sentido?|No|Sí, si aceleras rápido|Sí, si pones el intermitente#Cerca de un cambio de rasante o curva sin visibilidad solo puedes adelantar si no necesitas el carril contrario (trafikförordningen cap. 3).',
    'May you overtake just before a hill crest on a road with one lane each way?|No|Yes, if you accelerate fast|Yes, if you signal#Near a crest or blind bend you may only overtake where you do not need the oncoming lane (Traffic Ordinance ch. 3).');
  A('b2_47', 6, 'TF', null,
    'Får du köra om på vänster sida strax före en vanlig korsning utan signaler?|Nej, inte om korsande väg saknar väjningsplikt eller stopplikt|Ja, alltid|Ja, om du kör fort#Omkörning strax före och i korsning är förbjuden, utom bl.a. när korsningen har trafiksignaler eller korsande trafik har väjnings- eller stopplikt (trafikförordningen 3 kap.).',
    '¿Puedes adelantar por la izquierda justo antes de un cruce normal sin semáforos?|No, si la vía que cruza no tiene ceda el paso ni stop|Sí, siempre|Sí, si vas rápido#Adelantar justo antes de un cruce o en él está prohibido, salvo, p. ej., con semáforo o si el tráfico transversal debe ceder o parar (trafikförordningen cap. 3).',
    'May you overtake on the left just before an ordinary junction without signals?|No, not if the crossing road lacks give way or stop|Yes, always|Yes, if you drive fast#Overtaking just before or in a junction is forbidden, except e.g. with traffic lights or when crossing traffic must give way or stop (Traffic Ordinance ch. 3).');
  A('b2_48', 6, 'TF', null,
    'Får du köra om strax före en järnvägskorsning utan bommar eller ljussignaler?|Nej|Ja, om inget tåg syns|Ja, på dagen#Omkörning strax före och i en järnvägskorsning är förbjuden om den saknar bommar eller ljussignaler (trafikförordningen 3 kap.).',
    '¿Puedes adelantar justo antes de un paso a nivel sin barreras ni semáforo?|No|Sí, si no se ve ningún tren|Sí, de día#Está prohibido adelantar justo antes y dentro de un paso a nivel sin barreras ni señales luminosas (trafikförordningen cap. 3).',
    'May you overtake just before a level crossing without barriers or lights?|No|Yes, if no train is visible|Yes, in daylight#Overtaking just before and on a level crossing without barriers or light signals is forbidden (Traffic Ordinance ch. 3).');
  A('b2_49', 6, 'TF', null,
    'Får du köra om strax före en cykelöverfart?|Nej|Ja, om ingen cyklist syns|Ja, om du tutar#Omkörning är förbjuden strax före och på ett obevakat övergångsställe, en obevakad cykelpassage och en cykelöverfart (trafikförordningen 3 kap.).',
    '¿Puedes adelantar justo antes de un paso para bicicletas (cykelöverfart)?|No|Sí, si no se ve ningún ciclista|Sí, si pitas#Está prohibido adelantar justo antes y sobre un paso de peatones no regulado, un paso ciclista no regulado y un cykelöverfart (trafikförordningen cap. 3).',
    'May you overtake just before a cycle crossing (cykelöverfart)?|No|Yes, if no cyclist is visible|Yes, if you honk#Overtaking is forbidden just before and on an uncontrolled pedestrian crossing, an uncontrolled cycle passage and a cycle crossing (Traffic Ordinance ch. 3).');
  A('b2_50', 6, 'TF', null,
    'Du har blinkat innan du byter körfält. Räcker det?|Nej, du måste också försäkra dig om att det kan ske utan fara|Ja, blinkern ger dig rätt att byta|Ja, om du blinkar länge#Du ska ge tecken i god tid, men tecknet fritar dig inte från att kontrollera att det är säkert (trafikförordningen 3 kap.).',
    'Has puesto el intermitente antes de cambiar de carril. ¿Es suficiente?|No, además debes asegurarte de que puedes hacerlo sin peligro|Sí, el intermitente te da derecho|Sí, si lo pones mucho rato#Debes señalizar con tiempo, pero eso no te exime de comprobar que es seguro (trafikförordningen cap. 3).',
    'You have signalled before changing lane. Is that enough?|No, you must also make sure it can be done safely|Yes, signalling gives you the right|Yes, if you signal for long#You must signal in good time, but the signal does not free you from checking it is safe (Traffic Ordinance ch. 3).');
  A('b2_51', 6, 'TF', null,
    'När får du använda signalhornet?|När det behövs för att förebygga eller avvärja fara|För att hälsa på någon|När någon kör långsamt framför dig#Ljudsignal får bara användas för att förebygga eller avvärja fara, och inte längre än nödvändigt (trafikförordningen).',
    '¿Cuándo puedes usar el claxon?|Cuando haga falta para prevenir o evitar un peligro|Para saludar|Cuando alguien va lento delante#El claxon solo se usa para prevenir o evitar un peligro, y no más de lo necesario (trafikförordningen).',
    'When may you use the horn?|When needed to prevent or avert danger|To greet someone|When someone drives slowly in front#The horn may only be used to prevent or avert danger, and not longer than necessary (Traffic Ordinance).');
  A('b2_52', 6, 'FYS', null,
    'På en 2+1-väg med mitträcke: var kör du om?|Bara på de sträckor där du har två körfält|Var som helst om ingen möter|På vägrenen#På mötesfri väg med mitträcke växlar antalet körfält. Planera omkörningen till sträckan med två körfält och var lugn när det blir ett.',
    'En una vía 2+1 con barrera central: ¿dónde adelantas?|Solo en los tramos con dos carriles en tu sentido|En cualquier sitio si no viene nadie|Por el arcén#En las vías 2+1 con barrera central el número de carriles va alternando. Planifica el adelantamiento para el tramo de dos carriles y mantén la calma cuando quede uno.',
    'On a 2+1 road with a central barrier: where do you overtake?|Only on stretches where you have two lanes|Anywhere if nobody is coming|On the verge#On a 2+1 road with a central barrier the number of lanes alternates. Plan to overtake on the two-lane stretch and stay calm when it becomes one.');

  // ---------- speed (lv 5) ----------
  A('b2_53', 5, 'TF', null,
    'Vilka lägre bashastigheter får en kommun besluta om inom tättbebyggt område?|30 eller 40 km/h|20 eller 60 km/h|10 eller 25 km/h#Bashastigheten inom tättbebyggt område är 50 km/h, men kommunen kan besluta om 30 eller 40 km/h (trafikförordningen 3 kap. 17 §).',
    '¿Qué velocidades base más bajas puede fijar un municipio en zona urbana?|30 o 40 km/h|20 o 60 km/h|10 o 25 km/h#La velocidad base urbana es 50 km/h, pero el municipio puede fijar 30 o 40 km/h (trafikförordningen cap. 3, § 17).',
    'What lower base speeds may a municipality set in built-up areas?|30 or 40 km/h|20 or 60 km/h|10 or 25 km/h#The urban base speed is 50 km/h, but the municipality can decide on 30 or 40 km/h (Traffic Ordinance ch. 3 s. 17).');
  A('b2_54', 5, 'TF', null,
    'Barn leker vid vägkanten. Vad kräver lagen av dig?|Att du sänker farten|Att du tutar|Att du behåller farten men är beredd#Farten ska sänkas när barn finns på eller vid vägen, och t.ex. när du närmar dig ett övergångsställe (trafikförordningen 3 kap. 15 §).',
    'Hay niños jugando junto a la carretera. ¿Qué te exige la ley?|Que reduzcas la velocidad|Que pites|Que mantengas la velocidad pero estés atento#Debes bajar la velocidad cuando hay niños en la vía o junto a ella y, p. ej., al acercarte a un paso de peatones (trafikförordningen cap. 3, § 15).',
    'Children are playing by the roadside. What does the law require of you?|That you slow down|That you honk|That you keep your speed but stay alert#You must slow down when children are on or near the road and, for example, when approaching a pedestrian crossing (Traffic Ordinance ch. 3 s. 15).');
  A('b2_55', 5, 'FYS', null,
    'En gående blir påkörd. Hur påverkar farten risken att hen dör?|Risken ökar kraftigt redan mellan 30 och 50 km/h|Farten spelar liten roll|Risken minskar vid högre fart#Några km/h gör stor skillnad. Därför är det ofta 30 eller 40 km/h där många går och cyklar.',
    'Atropellan a un peatón. ¿Cómo influye la velocidad en su riesgo de morir?|El riesgo aumenta mucho ya entre 30 y 50 km/h|La velocidad importa poco|El riesgo baja con más velocidad#Unos pocos km/h marcan una gran diferencia. Por eso suele haber 30 o 40 km/h donde hay muchos peatones y ciclistas.',
    'A pedestrian is hit. How does speed affect their risk of dying?|The risk rises sharply already between 30 and 50 km/h|Speed matters little|The risk falls at higher speed#A few km/h make a big difference. That is why limits are often 30 or 40 km/h where many people walk and cycle.');
  A('b2_56', 5, 'FYS', null,
    'Du dubblar farten. Hur mycket rörelseenergi har bilen då?|Ungefär fyra gånger så mycket|Dubbelt så mycket|Lika mycket#Rörelseenergin växer med farten i kvadrat. Det är därför bromssträckan och krockvåldet ökar så mycket.',
    'Duplicas la velocidad. ¿Cuánta energía cinética tiene entonces el coche?|Unas cuatro veces más|El doble|La misma#La energía crece con el cuadrado de la velocidad. Por eso la frenada y la violencia del choque aumentan tanto.',
    'You double your speed. How much kinetic energy does the car have?|About four times as much|Twice as much|The same#Kinetic energy grows with the square of speed. That is why braking distance and crash forces rise so much.');
  A('b2_57', 5, 'FYS', null,
    'Hur påverkas bromssträckan på blank is jämfört med torr asfalt?|Den kan bli många gånger längre|Den blir kortare|Ingen skillnad#Friktionen på is är mycket lägre. Bromssträckan kan bli flera gånger längre – sänk farten och öka avståndet.',
    '¿Cómo cambia la distancia de frenado sobre hielo liso frente a asfalto seco?|Puede ser muchas veces mayor|Es menor|No cambia#En hielo hay muy poca adherencia. La frenada puede multiplicarse: reduce la velocidad y aumenta la distancia.',
    'How does braking distance on smooth ice compare with dry asphalt?|It can be many times longer|It is shorter|No difference#Ice has very low friction. Braking distance can be several times longer – slow down and increase your gap.');
  A('b2_58', 5, 'FYS', null,
    'Det är vått och mörkt. Vilket tidsavstånd till bilen framför är klokt?|Längre än 3 sekunder|1 sekund|Samma som vanligt#Tresekundersregeln gäller vid bra förhållanden. Vid regn, mörker eller halka behöver du mer.',
    'Está mojado y oscuro. ¿Qué distancia en tiempo con el coche de delante es sensata?|Más de 3 segundos|1 segundo|La de siempre#La regla de los tres segundos vale en buenas condiciones. Con lluvia, oscuridad o hielo necesitas más.',
    'It is wet and dark. What time gap to the car ahead is wise?|More than 3 seconds|1 second|The usual#The three-second rule is for good conditions. In rain, darkness or ice you need more.');

  // ---------- licence and learning (lv 1) ----------
  A('b2_59', 1, 'TST', null,
    'Hur länge gäller ett körkortstillstånd?|5 år|1 år|10 år#Körkortstillståndet gäller i fem år och kan inte förlängas. Det behövs för att övningsköra och göra proven.',
    '¿Cuánto tiempo vale el permiso de aprendizaje (körkortstillstånd)?|5 años|1 año|10 años#El körkortstillstånd vale cinco años y no se puede prorrogar. Lo necesitas para practicar y para los exámenes.',
    'How long is a learner\'s permit (körkortstillstånd) valid?|5 years|1 year|10 years#The permit is valid for five years and cannot be extended. You need it to practise and to take the tests.');
  A('b2_60', 1, 'TST', null,
    'Vad behöver du lämna in för ett körkortstillstånd för B?|En hälsodeklaration och ett synintyg|Ett läkarintyg och betyg från skolan|Ingenting#För grupp 1 (bl.a. B) krävs en hälsodeklaration och ett grundläggande synintyg som inte är äldre än två månader.',
    '¿Qué debes presentar para el permiso de aprendizaje del B?|Una declaración de salud y un certificado de vista|Un certificado médico y notas escolares|Nada#Para el grupo 1 (entre otros el B) hace falta una declaración de salud y un certificado básico de vista de menos de dos meses.',
    'What must you submit for a B learner\'s permit?|A health declaration and an eyesight certificate|A doctor\'s certificate and school grades|Nothing#For group 1 (including B) you need a health declaration and a basic eyesight certificate no older than two months.');
  A('b2_61', 1, 'TSO', null,
    'Hur många elever får en handledare ha samtidigt?|Högst 5|Högst 1|Hur många som helst#En handledare får ha högst fem elever samtidigt. En elev får ha hur många handledare som helst.',
    '¿Cuántos alumnos puede tener a la vez un instructor privado (handledare)?|Como máximo 5|Como máximo 1|Los que quiera#Un handledare puede tener como máximo cinco alumnos a la vez. Un alumno puede tener tantos handledare como quiera.',
    'How many learners may a supervisor have at the same time?|At most 5|At most 1|Any number#A supervisor may have at most five learners at the same time. A learner may have any number of supervisors.');
  A('b2_62', 1, 'TSO', null,
    'Var ska skylten ÖVNINGSKÖR sitta vid privat övningskörning?|Väl synlig bakifrån, utan att skymma sikten|På instrumentbrädan|Den behövs inte#Skylten ska sitta så att den syns tydligt bakifrån och inte skymmer förarens sikt.',
    '¿Dónde va el cartel ÖVNINGSKÖR en las prácticas privadas?|Bien visible desde atrás, sin tapar la visión|En el salpicadero|No hace falta#El cartel debe verse bien desde atrás y no tapar la visión del conductor.',
    'Where must the ÖVNINGSKÖR (learner) sign be during private practice?|Clearly visible from behind, without blocking the view|On the dashboard|It is not needed#The sign must be clearly visible from behind and must not block the driver\'s view.');
  A('b2_63', 1, 'TSO', null,
    'Från vilken ålder får du övningsköra personbil med en lätt släpvagn?|17 år och 6 månader|16 år|18 år#Personbil utan släp får du övningsköra från 16 år. Med lätt släp, lätt lastbil eller B96 gäller 17 år och 6 månader.',
    '¿Desde qué edad puedes practicar con un turismo con remolque ligero?|17 años y 6 meses|16 años|18 años#Con turismo sin remolque puedes practicar desde los 16. Con remolque ligero, camión ligero o B96, desde los 17 años y 6 meses.',
    'From what age may you practise driving a car with a light trailer?|17 years 6 months|16|18#Without a trailer you may practise from 16. With a light trailer, light truck or B96 the age is 17 years 6 months.');
  A('b2_64', 1, 'TSO', null,
    'Du övningskör bara med trafikskola. Vad behöver du?|Ett giltigt körkortstillstånd|Ett handledarintyg|Ingenting#Vill du bara övningsköra med trafikskola räcker det med ett körkortstillstånd. För privat övningskörning krävs också en godkänd handledare.',
    'Solo practicas con autoescuela. ¿Qué necesitas?|Un körkortstillstånd válido|Una aprobación de handledare|Nada#Si solo practicas con autoescuela basta con el körkortstillstånd. Para practicar en privado también hace falta un handledare aprobado.',
    'You only practise with a driving school. What do you need?|A valid learner\'s permit|A supervisor approval|Nothing#If you only practise with a driving school a learner\'s permit is enough. Private practice also needs an approved supervisor.');
  A('b2_65', 1, 'TF', null,
    'En person i väst vinkar in dig till en kontroll av fordon och förare. Vad gör du?|Stannar|Kör vidare om du inte gjort fel|Saktar bara in#Föraren ska stanna när en polis eller annan behörig kontrollant ger tecken om det (trafikförordningen 4 kap.).',
    'Una persona con chaleco te indica que pares para un control de vehículo y conductor. ¿Qué haces?|Paras|Sigues si no has hecho nada|Solo reduces#El conductor debe parar cuando un policía u otro controlador autorizado se lo indica (trafikförordningen cap. 4).',
    'A person in a vest waves you in to a vehicle and driver check. What do you do?|Stop|Drive on if you did nothing wrong|Just slow down#The driver must stop when a police officer or other authorised inspector signals to (Traffic Ordinance ch. 4).');
})();
