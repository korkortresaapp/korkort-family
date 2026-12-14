// Körkort Family – extra questions, batch 6: vehicle handling and manoeuvring, the test itself,
// personal factors and mixed traffic-safety situations. Same format and rules as questions-b1.js.
// Ids b6_.. are stored progress keys: edit in place, never renumber.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });

  // ---------- the test (lv 1) ----------
  A('b6_01', 1, 'TVP', null,
    'Vilka fem områden täcker kunskapsprovet för B?|Fordon, miljö, trafiksäkerhet, regler och du själv|Bara vägmärken, hastigheter och parkering|Motorteknik, juridik, geografi och första hjälpen#Provet täcker fem områden. Efter provet får du veta vilka områden du hade fel på, men inte vilka frågor.',
    '¿Qué cinco áreas cubre el examen teórico del B?|Vehículo, medio ambiente, seguridad, normas y tú|Solo señales, velocidades y aparcamiento|Mecánica, derecho, geografía y primeros auxilios#El examen cubre cinco áreas. Al terminar te dicen en qué áreas fallaste, pero no qué preguntas.',
    'Which five areas does the B knowledge test cover?|Vehicle, environment, safety, rules and yourself|Only signs, speeds and parking|Engine technology, law, geography and first aid#The test covers five areas. Afterwards you learn which areas you got wrong, but not which questions.');
  A('b6_02', 1, 'TVP', null,
    'Hur många kunskapsprov för B får du göra samma dag?|Ett|Två|Hur många som helst#Du får bara göra ett prov per dag för samma behörighet. Planera in tid att plugga mellan försöken.',
    '¿Cuántos exámenes teóricos del B puedes hacer el mismo día?|Uno|Dos|Los que quieras#Solo puedes hacer un examen al día para la misma categoría. Deja tiempo para estudiar entre intentos.',
    'How many B knowledge tests may you take on the same day?|One|Two|As many as you like#You may only take one test per day for the same category. Leave time to study between attempts.');
  A('b6_03', 1, 'TVP', null,
    'Kan du få hjälp med språket på kunskapsprovet?|Ja, flera språk, tolk eller ljud|Nej, provet görs bara på svenska|Bara på engelska och utan tolk#Provet finns på flera språk och du kan begära tolk. Det finns också uppläsning på svenska i hörlurar.',
    '¿Puedes recibir ayuda con el idioma en el examen teórico?|Sí: idiomas, intérprete o audio|No, solo se hace en sueco|Solo en inglés y sin intérprete#El examen existe en varios idiomas y puedes pedir intérprete. También hay lectura en sueco con auriculares.',
    'Can you get language help on the knowledge test?|Yes: languages, interpreter or audio|No, it is only in Swedish|Only in English, with no interpreter#The test is available in several languages and you can request an interpreter. Swedish audio on headphones is also available.');
  A('b6_04', 1, 'TVP', null,
    'Vad behöver du för att få boka kunskapsprovet?|Körkortstillstånd och riskutbildning|Bara ett pass eller id-kort med foto|Ett godkänt körprov måste göras först#För att boka krävs körkortstillstånd. Riskutbildningens båda delar ska vara klara innan du gör proven.',
    '¿Qué necesitas para reservar el examen teórico?|Permiso de aprendiz y curso de riesgos|Solo un pasaporte o DNI con foto|Haber aprobado antes el examen práctico#Para reservar hace falta el permiso de aprendizaje. Las dos partes de la riskutbildning deben estar hechas antes de examinarte.',
    'What do you need to book the knowledge test?|A learner\'s permit and risk education|Only a passport or photo ID card|A passed driving test must come first#Booking requires a learner\'s permit. Both parts of risk education must be done before you take the tests.');

  // ---------- vehicle knowledge and manoeuvring (lv 10, 7, 5) ----------
  A('b6_05', 10, 'FYS', null,
    'Hur ställer du in förarstolen rätt?|Lätt böjda knän och handleder på rattens topp|Så långt bak som möjligt, med raka ben|Nära ratten så att armbågarna är helt böjda#Rätt sittställning ger kontroll och gör att bälte och krockkudde skyddar som de ska.',
    '¿Cómo ajustas bien el asiento del conductor?|Rodillas algo dobladas y muñecas sobre el volante|Lo más atrás posible, con piernas rectas|Cerca del volante con los codos muy doblados#Una buena postura da control y permite que cinturón y airbag protejan como deben.',
    'How do you set the driver\'s seat correctly?|Knees slightly bent, wrists on top of the wheel|As far back as possible, legs straight|Close to the wheel with elbows fully bent#A correct position gives control and lets the belt and airbag protect you properly.');
  A('b6_06', 10, 'FYS', null,
    'Hur ska bilbältet sitta?|Lågt över höfterna, över axeln, utan slack|Under armen så att det inte skaver|Löst, så att du kan röra dig fritt#Ett rätt spänt bälte fördelar krafterna på skelettet. Undvik tjocka jackor som gör bältet löst.',
    '¿Cómo debe ir colocado el cinturón?|Bajo sobre las caderas, por el hombro, sin holgura|Por debajo del brazo para que no roce|Flojo, para moverte con libertad#Un cinturón bien ajustado reparte las fuerzas sobre el esqueleto. Evita chaquetas gruesas que lo aflojen.',
    'How should the seat belt sit?|Low over the hips, over the shoulder, no slack|Under the arm so it does not rub|Loose so you can move freely#A properly tight belt spreads the forces over the skeleton. Avoid thick jackets that make it slack.');
  A('b6_07', 10, 'FYS', null,
    'Hur startar du i en uppförsbacke utan att rulla bakåt?|Handbroms eller backstartshjälp tills bilen drar|Släpp bromsen och gasa hårt direkt|Rulla bakåt lite först för att få fart#Med handbroms eller bilens backstartshjälp hålls bilen still tills motorn drar.',
    '¿Cómo arrancas en una cuesta sin irte hacia atrás?|Freno de mano o ayuda de arranque hasta que tire|Soltar el freno y acelerar fuerte|Dejarlo rodar atrás un poco primero#Con el freno de mano o el asistente de arranque en pendiente el coche queda quieto hasta que el motor tira.',
    'How do you pull away uphill without rolling back?|Handbrake or hill-start assist until it pulls|Release the brake and rev hard at once|Roll back a little first to get going#With the handbrake or hill-start assist the car stays still until the engine pulls.');
  A('b6_08', 7, 'FYS', null,
    'Du parkerar i en nedförsbacke vid en trottoarkant. Hur vrider du hjulen?|Mot trottoarkanten|Rakt fram, med handbromsen åtdragen|Ut mot gatan, bort från kanten#Med hjulen mot kanten fastnar bilen mot trottoaren om bromsen skulle släppa. Dra åt parkeringsbromsen.',
    'Aparcas cuesta abajo junto al bordillo. ¿Hacia dónde giras las ruedas?|Hacia el bordillo|Rectas, con el freno de mano puesto|Hacia la calzada, lejos del bordillo#Con las ruedas hacia el bordillo, el coche se detiene contra él si fallara el freno. Pon el freno de estacionamiento.',
    'You park facing downhill next to a kerb. Which way do you turn the wheels?|Towards the kerb|Straight, with the handbrake on|Out towards the road, away from the kerb#With the wheels towards the kerb the car will stop against it if the brake fails. Apply the parking brake.');
  A('b6_09', 7, 'FYS', null,
    'Varför är det ofta säkrare att backa in på en parkeringsplats?|Du kör sedan ut framåt med bättre sikt|Det går snabbare att parkera så|Det är obligatoriskt på alla parkeringar#När du lämnar platsen ser du gående och fordon mycket bättre framåt än bakåt.',
    '¿Por qué suele ser más seguro aparcar marcha atrás?|Luego sales de frente viendo mejor|Así se aparca más rápido|Es obligatorio en todos los aparcamientos#Al salir ves mucho mejor a peatones y vehículos hacia delante que hacia atrás.',
    'Why is it often safer to reverse into a parking space?|You then drive out forwards with a better view|It is quicker to park that way|It is compulsory in all car parks#When leaving you see pedestrians and vehicles much better going forwards than backwards.');
  A('b6_10', 7, 'FYS', null,
    'Du backar ut från en uppfart. Vad är viktigast?|Kör mycket sakta och titta runt hela bilen|Lita helt på backkameran|Backa snabbt så du inte stör trafiken#Små barn syns inte bakom bilen. Gå gärna runt bilen innan och backa i krypfart.',
    'Sales marcha atrás de una entrada de garaje. ¿Qué es lo más importante?|Ir muy despacio mirando todo alrededor|Fiarte por completo de la cámara|Salir rápido para no molestar#Los niños pequeños no se ven detrás del coche. Rodea el coche antes y retrocede a paso de tortuga.',
    'You reverse out of a driveway. What matters most?|Go very slowly and look all around the car|Rely fully on the reversing camera|Reverse quickly so you don\'t hold up traffic#Small children are not visible behind a car. Walk round it first and reverse at crawling speed.');
  A('b6_11', 10, 'FYS', null,
    'Vad gör farthållaren (cruise control)?|Håller farten – du styr, ser och bromsar själv|Kör bilen helt själv på motorväg|Bromsar alltid automatiskt för hinder#Förarstöd hjälper, men du är alltid föraren och ansvarig. Använd inte farthållare på halt väglag.',
    '¿Qué hace el control de crucero?|Mantiene la velocidad; tú diriges y frenas|Conduce sola por completo en autopista|Siempre frena sola ante obstáculos#Las ayudas a la conducción ayudan, pero tú sigues siendo el conductor y el responsable. No lo uses con firme resbaladizo.',
    'What does cruise control do?|Holds speed – you still steer, watch and brake|Drives the car by itself on motorways|Always brakes by itself for obstacles#Driver aids help, but you are always the driver and responsible. Do not use cruise control on slippery roads.');
  A('b6_12', 10, 'FYS', null,
    'Bilen har filhållningsassistent och nödbromssystem. Vad gäller för dig?|Du har fullt ansvar – systemen kan missa|Du kan släppa ratten en stund|Du behöver inte hålla lika stort avstånd#Förarstödssystem fungerar sämre i snö, mörker och vid slitna vägmarkeringar. Du är alltid ansvarig.',
    'El coche tiene asistente de carril y frenada de emergencia. ¿Qué se aplica a ti?|Toda la responsabilidad es tuya; pueden fallar|Puedes soltar el volante un rato|No necesitas guardar tanta distancia#Los asistentes funcionan peor con nieve, de noche o con marcas viales gastadas. Tú siempre eres responsable.',
    'The car has lane-keeping assist and emergency braking. What applies to you?|You are fully responsible – systems can miss|You can let go of the wheel for a while|You need not keep as big a gap#Driver assistance works worse in snow, darkness and with worn road markings. You are always responsible.');
  A('b6_13', 10, 'FYS', null,
    'Den röda varningslampan för bromsar tänds under körning. Vad gör du?|Stannar säkert och kontrollerar felet|Kör vidare, det är bara en påminnelse|Ökar farten för att hinna hem#En röd bromslampa kan betyda låg bromsvätska eller fel i bromssystemet. Kontrollera att handbromsen inte är i, annars kontakta verkstad.',
    'Se enciende el testigo rojo de frenos mientras conduces. ¿Qué haces?|Paras con seguridad y lo compruebas|Sigues, es solo un recordatorio|Aceleras para llegar antes a casa#Un testigo rojo de frenos puede indicar poco líquido o una avería. Comprueba que no llevas el freno de mano puesto; si no, llama a un taller.',
    'The red brake warning light comes on while driving. What do you do?|Stop safely and check the fault|Drive on, it is just a reminder|Speed up to get home in time#A red brake light may mean low brake fluid or a fault in the brake system. Check the handbrake is off, otherwise contact a workshop.');
  A('b6_14', 10, 'FYS', null,
    'Varför ska varningsblinkers inte användas när du kör i vanlig trafik?|De visar hinder eller fara|De drar för mycket ström från batteriet|De får bara användas av utryckningsfordon#Varningsblinkers är till för att varna, t.ex. när du stått still på vägen eller närmar dig en kö som stannat.',
    '¿Por qué no debes usar las luces de emergencia circulando normalmente?|Indican obstáculo o peligro|Gastan demasiada batería del coche|Solo pueden usarlas los vehículos de emergencia#Las luces de emergencia sirven para avisar, p. ej. si estás parado en la vía o te acercas a una cola detenida.',
    'Why should hazard lights not be used in normal driving?|They signal an obstacle or danger|They drain too much of the battery|Only emergency vehicles may use them#Hazard lights are for warning, e.g. when stopped on the road or approaching a stopped queue.');
  A('b6_15', 5, 'FYS', null,
    'Hur kör du säkrast nedför en lång, brant backe?|Lägre växel och motorbroms|I friläge för att spara bränsle|Med foten lätt på bromsen hela vägen#Lång bromsning kan överhetta bromsarna så att de tappar effekt. Låt motorn bromsa.',
    '¿Cómo bajas con más seguridad una pendiente larga y fuerte?|Marcha corta y freno motor|En punto muerto para ahorrar|Con el pie apoyado en el freno todo el rato#Frenar mucho rato puede calentar los frenos hasta que pierdan eficacia. Deja que frene el motor.',
    'How do you drive most safely down a long, steep hill?|Lower gear and engine braking|In neutral to save fuel|Foot lightly on the brake all the way#Long braking can overheat the brakes so they lose effect. Let the engine brake.');

  // ---------- personal factors (lv 9) ----------
  A('b6_16', 9, 'FYS', null,
    'Hur påverkar stress och tidsbrist din körning?|Du tar större risker och missar saker|Du kör säkrare eftersom du fokuserar|Den påverkar bara erfarna förare#Att vara sen leder till högre fart och mindre tålamod. Åk i tid.',
    '¿Cómo afectan el estrés y las prisas a tu conducción?|Asumes más riesgos y se te escapan cosas|Conduces mejor porque te concentras|Solo afecta a conductores con experiencia#Llegar tarde lleva a ir más rápido y con menos paciencia. Sal con tiempo.',
    'How do stress and lack of time affect your driving?|You take more risks and miss things|You drive more safely because you focus|It only affects experienced drivers#Running late leads to higher speed and less patience. Leave on time.');
  A('b6_17', 9, 'FYS', null,
    'Vad menas med "självkännedom" i trafiken?|Att känna dina svagheter och när du inte ska köra|Att kunna alla trafikregler utantill|Att veta exakt hur bilens motor fungerar#Den som vet att den lätt blir arg, trött eller distraherad kan planera för det och köra säkrare.',
    '¿Qué significa «conocerse a uno mismo» en el tráfico?|Conocer tus puntos débiles y cuándo no conducir|Saberte todas las normas de memoria|Saber cómo funciona el motor del coche#Quien sabe que se enfada, se cansa o se distrae con facilidad puede planificarlo y conducir más seguro.',
    'What is meant by "self-awareness" in traffic?|Knowing your weaknesses and when not to drive|Knowing every traffic rule by heart|Knowing exactly how the engine works#If you know you easily get angry, tired or distracted, you can plan for it and drive more safely.');
  A('b6_18', 9, 'FYS', null,
    'Varför överskattar många nya förare sin egen förmåga?|De kan hantera bilen men saknar riskerfarenhet|De har bättre reaktioner än alla andra|De har nyss klarat teoriprovet#Att kunna manövrera bilen är inte samma sak som att förutse faror. Ödmjukhet och marginaler skyddar.',
    '¿Por qué muchos conductores nuevos sobrevaloran su capacidad?|Manejan el coche pero les falta ver riesgos|Tienen mejores reflejos que nadie|Acaban de aprobar el teórico#Saber maniobrar no es lo mismo que prever peligros. La humildad y los márgenes protegen.',
    'Why do many new drivers overestimate their ability?|They handle the car but lack risk experience|They have better reactions than anyone|They have just passed the theory test#Handling the car is not the same as anticipating hazards. Humility and margins protect you.');
  A('b6_19', 9, 'FYS', null,
    'Hur påverkar musik på hög volym körningen?|Du missar sirener och blir mer distraherad|Den gör dig piggare och säkrare|Den påverkar bara passagerarna#Hög musik kan dölja varningsljud och höja farten. Håll en lagom volym.',
    '¿Cómo afecta la música a todo volumen a la conducción?|No oyes sirenas y te distraes más|Te despierta y conduces más seguro|Solo afecta a los pasajeros#La música muy alta puede tapar avisos y hacer que corras más. Mantén un volumen moderado.',
    'How does loud music affect driving?|You miss sirens and get more distracted|It makes you more alert and safer|It only affects the passengers#Loud music can hide warning sounds and raise your speed. Keep a moderate volume.');
  A('b6_20', 9, 'FYS', null,
    'Du har en förkylning och tar ett receptfritt medel. Vad bör du göra?|Läsa bipacksedeln om det påverkar körningen|Inget, receptfria medel påverkar aldrig|Ta dubbel dos så att du blir piggare#Även receptfria läkemedel kan göra dig dåsig. Det är ditt ansvar att vara i skick att köra.',
    'Tienes un resfriado y tomas un medicamento sin receta. ¿Qué debes hacer?|Leer el prospecto por si afecta a la conducción|Nada, los de venta libre nunca afectan|Tomar doble dosis para estar más despierta#También los medicamentos sin receta pueden dar sueño. Es tu responsabilidad estar en condiciones de conducir.',
    'You have a cold and take an over-the-counter medicine. What should you do?|Read the leaflet in case it affects driving|Nothing, over-the-counter drugs never do|Take a double dose to feel more alert#Even non-prescription medicines can make you drowsy. It is your responsibility to be fit to drive.');
  A('b6_21', 9, 'FYS', null,
    'Hur ofta bör du vila på en lång bilresa?|Varannan timme, oftare om du är trött|En gång per dag räcker för de flesta|Bara när tanken börjar bli helt tom#Regelbundna pauser med rörelse och frisk luft minskar risken för trötthet. Vid tydlig trötthet: sov en stund.',
    '¿Cada cuánto conviene descansar en un viaje largo?|Cada dos horas, antes si hay sueño|Con una vez al día basta para casi todos|Solo cuando se acaba el depósito#Las pausas regulares con movimiento y aire fresco reducen el cansancio. Si estás muy cansado, duerme un rato.',
    'How often should you rest on a long car journey?|About every two hours, sooner if tired|Once a day is enough for most people|Only when the tank runs low#Regular breaks with movement and fresh air reduce fatigue. If you are clearly tired, sleep for a while.');
  A('b6_22', 9, 'FYS', null,
    'Varför är det farligt att köra efter att ha varit vaken i över ett dygn?|Tröttheten påverkar ungefär som alkohol|Det är bara farligt mitt i natten|Det påverkar inte unga förare#Lång vakenhet ger effekter som liknar berusning, och risken att somna vid ratten ökar kraftigt.',
    '¿Por qué es peligroso conducir tras más de un día sin dormir?|El cansancio afecta parecido al alcohol|Solo es peligroso de madrugada|No afecta a conductores jóvenes#Estar despierto mucho tiempo produce efectos parecidos a la embriaguez y aumenta mucho el riesgo de dormirse.',
    'Why is it dangerous to drive after being awake for more than a day?|Fatigue affects you much like alcohol|It is only dangerous in the middle of the night|It does not affect young drivers#Long wakefulness has effects similar to intoxication and greatly raises the risk of falling asleep at the wheel.');

  // ---------- traffic safety situations (lv 4, 5, 6, 8) ----------
  A('b6_23', 6, 'FYS', null,
    'Ett barn cyklar framför dig på en smal gata. Hur kör du förbi?|Sakta med stort avstånd, eller väntar|Tutar så att barnet flyttar sig|Kör nära för att snabbt komma förbi#Barn kan vingla eller svänga utan förvarning. Ge dem gott om plats.',
    'Un niño va en bici delante de ti por una calle estrecha. ¿Cómo lo adelantas?|Despacio y con mucho espacio, o esperas|Pitas para que el niño se aparte|Pasas cerca para adelantar rápido#Los niños pueden tambalearse o girar sin avisar. Dales mucho espacio.',
    'A child is cycling ahead of you on a narrow street. How do you pass?|Slowly with a wide gap, or wait|Honk so the child moves aside|Pass close to get by quickly#Children may wobble or turn without warning. Give them plenty of room.');
  A('b6_24', 5, 'FYS', null,
    'Du kör i 70 km/h och ser en gående längs vägkanten i mörker. Vad gör du?|Sänker farten och ger utrymme i sidled|Behåller farten och kör nära kanten|Blinkar med helljuset mot personen#Gående kan vingla eller kliva ut. Sakta in och flytta ut om mötande trafik tillåter.',
    'Vas a 70 km/h y ves de noche a un peatón por el borde de la vía. ¿Qué haces?|Reduces y dejas espacio lateral|Mantienes velocidad pegado al borde|Le haces ráfagas con las largas#Un peatón puede tambalearse o apartarse hacia la vía. Reduce y sepárate si el tráfico de frente lo permite.',
    'You are doing 70 km/h at night and see a pedestrian along the roadside. What do you do?|Slow down and give room to the side|Keep your speed close to the edge|Flash your main beam at them#Pedestrians may wobble or step out. Slow down and move out if oncoming traffic allows.');
  A('b6_25', 4, 'FYS', null,
    'En bil framför dig bromsar och blinkar höger utan att det finns någon korsning. Vad kan hända?|Den kan svänga in på en tomt – var redo|Föraren har kört fel och ska vända|Ingenting, blinkern är nog glömd på#Infarter till tomter, bensinstationer och parkeringar räknas inte som korsningar men orsakar plötsliga inbromsningar.',
    'El coche de delante frena y pone el intermitente derecho sin que haya cruce. ¿Qué puede pasar?|Puede entrar en una finca: prepárate|Se ha equivocado y va a dar la vuelta|Nada, se habrá dejado el intermitente#Las entradas a fincas, gasolineras y aparcamientos no son cruces pero provocan frenazos repentinos.',
    'A car ahead brakes and signals right where there is no junction. What may happen?|It may turn into a driveway – be ready|The driver is lost and will turn round|Nothing, the signal was probably left on#Entrances to properties, petrol stations and car parks are not junctions but cause sudden braking.');
  A('b6_26', 4, 'FYS', null,
    'Varför är det farligt att lita på att andra följer reglerna?|Alla gör misstag – du behöver marginal|Reglerna är ofta fel i praktiken|Det är inte farligt, alla följer dem#Tänk "vad kan hända?" och lämna utrymme. Förutseende körning skyddar mot andras misstag.',
    '¿Por qué es peligroso confiar en que los demás cumplan las normas?|Todos fallamos: necesitas margen|Las normas suelen estar mal|No es peligroso, todos las cumplen#Piensa «¿qué puede pasar?» y deja espacio. Anticiparte te protege de los errores de los demás.',
    'Why is it dangerous to trust that others follow the rules?|Everyone makes mistakes – you need margin|The rules are often wrong in practice|It is not dangerous, everyone follows them#Think "what could happen?" and leave room. Anticipating protects you from other people\'s mistakes.');
  A('b6_27', 6, 'FYS', null,
    'På en landsväg kommer en traktor med varningsljus långsamt framför dig. Vad gör du?|Har tålamod och kör om när du ser långt|Kör om direkt, även i en kurva|Tutar tills traktorn kör åt sidan#Långsamma fordon är vanliga på landet. Omkörning kräver lång fri sikt.',
    'En una carretera va despacio delante de ti un tractor con luz de aviso. ¿Qué haces?|Paciencia, y adelantas cuando veas lejos|Adelantas enseguida, incluso en curva|Pitas hasta que se aparte#Los vehículos lentos son habituales en el campo. Adelantar requiere mucha visibilidad.',
    'On a country road a tractor with a warning light is moving slowly ahead of you. What do you do?|Be patient, overtake when you can see far|Overtake at once, even in a bend|Honk until the tractor pulls over#Slow vehicles are common in the countryside. Overtaking needs a long clear view.');
  A('b6_28', 8, 'FYS', null,
    'Du ser en skylt med temperatur −1 °C och vägen ser blank ut. Vad bör du misstänka?|Is eller frost – kör sakta och mjukt|Bara vatten, ingen fara|Nylagd asfalt som ger bra grepp#En blank vägbana vid minusgrader kan vara is. Undvik hastiga rörelser och håll längre avstånd.',
    'Ves un cartel con −1 °C y la carretera brilla. ¿Qué debes sospechar?|Hielo o escarcha: despacio y suave|Solo agua, sin peligro|Asfalto nuevo con buen agarre#Un firme brillante con temperatura bajo cero puede ser hielo. Evita movimientos bruscos y guarda más distancia.',
    'You see a sign showing −1 °C and the road looks shiny. What should you suspect?|Ice or frost – go slowly and smoothly|Just water, no danger|New asphalt with good grip#A shiny surface below zero may be ice. Avoid sudden movements and keep more distance.');
  A('b6_29', 8, 'FYS', null,
    'Varför ska du sänka farten när en tät snöyra kommer?|Sämre sikt och grepp, andra syns sent|Snön gör vägen torrare och säkrare|För att spara bränsle i kylan#I snöyra minskar sikten snabbt. Använd halvljus (inte helljus, som reflekteras i snön) och håll avstånd.',
    '¿Por qué debes bajar la velocidad si llega una fuerte ventisca?|Peor visibilidad y agarre; ves tarde a otros|La nieve seca la carretera|Para ahorrar combustible con frío#En una ventisca la visibilidad baja rápido. Usa las cortas (las largas rebotan en la nieve) y guarda distancia.',
    'Why should you slow down when a dense snowstorm comes?|Worse view and grip, others seen late|Snow makes the road drier and safer|To save fuel in the cold#In a snowstorm visibility drops fast. Use dipped beam (main beam reflects off the snow) and keep your distance.');
  A('b6_30', 5, 'FYS', null,
    'Vad är "tvåsekundersregeln" respektive "tresekundersregeln" till för?|Att mäta tidsavståndet till fordonet framför|Att räkna hur länge du ska blinka|Att veta hur länge du får stå parkerad#Välj en fast punkt och räkna sekunderna tills du passerar den. Minst tre sekunder rekommenderas på landsväg.',
    '¿Para qué sirven las reglas de «dos segundos» y «tres segundos»?|Para medir la distancia en tiempo con el vehículo de delante|Para contar cuánto tiempo poner el intermitente|Para saber cuánto puedes estar aparcado#Elige un punto fijo y cuenta los segundos hasta pasarlo. En carretera se recomiendan al menos tres.',
    'What are the "two-second" and "three-second" rules for?|Measuring the time gap to the vehicle ahead|Counting how long to signal|Knowing how long you may park#Pick a fixed point and count the seconds until you pass it. At least three seconds is recommended on country roads.');
  A('b6_31', 6, 'FYS', null,
    'Du blir omkörd på en landsväg och det kommer mötande trafik. Vad gör du?|Saktar in och gör plats för den som kör om|Ökar farten så att den hinner förbi|Kör ut mot mitten för att hindra den#Även om den som kör om gör fel ska du hjälpa till att undvika en olycka. Du får inte öka farten när du blir omkörd.',
    'Te están adelantando en una carretera y viene tráfico de frente. ¿Qué haces?|Reduces y le haces sitio para volver|Aceleras para que pase antes|Te abres al centro para impedirlo#Aunque el que adelanta se equivoque, ayuda a evitar el accidente. No puedes acelerar mientras te adelantan.',
    'You are being overtaken on a country road and oncoming traffic appears. What do you do?|Slow down and make room for it to get in|Speed up so it gets past sooner|Move to the centre to block it#Even if the overtaker is wrong, help avoid a crash. You may not speed up while being overtaken.');
  A('b6_32', 4, 'FYS', null,
    'Du ska svänga vänster över en cykelbana in på en tomt. Vad gäller?|Du väjer för cyklister och för mötande|Cyklisterna ska väja för dig|Bara mötande bilar har företräde#Cyklister på cykelbanan har företräde mot dig som korsar den, och du ska också släppa förbi mötande trafik.',
    'Vas a girar a la izquierda cruzando un carril bici para entrar en una finca. ¿Qué se aplica?|Cedes a ciclistas y a los que vienen de frente|Los ciclistas deben cederte el paso|Solo tienen preferencia los coches de frente#Los ciclistas en el carril bici tienen preferencia sobre ti al cruzarlo, y además debes dejar pasar al tráfico de frente.',
    'You are turning left across a cycle path into a property. What applies?|Give way to cyclists and oncoming traffic|Cyclists must give way to you|Only oncoming cars have priority#Cyclists on the cycle path have priority over you crossing it, and you must also let oncoming traffic pass.');
  A('b6_33', 6, 'FYS', null,
    'Varför ska du undvika att ligga i en annan bils döda vinkel på motorvägen?|Föraren kan byta körfält utan att se dig|För att det ökar luftmotståndet för dig|Det är förbjudet att köra bredvid andra#Lägg dig hellre lite bakom eller kör förbi i lugn takt, så att du syns i speglarna.',
    '¿Por qué debes evitar ir en el ángulo muerto de otro coche en la autopista?|Porque puede cambiar de carril sin verte|Porque aumenta la resistencia del aire|Porque está prohibido ir al lado de otro#Quédate un poco detrás o adelanta a ritmo tranquilo para que te vea en los espejos.',
    'Why should you avoid sitting in another car\'s blind spot on the motorway?|The driver may change lane without seeing you|It increases the air resistance on your car|Driving alongside another car is forbidden#Stay a little behind or pass at a steady pace so you show in their mirrors.');
  A('b6_34', 5, 'FYS', null,
    'Vägarbetare finns nära körfältet och farten är sänkt till 50. Varför?|För att skydda dem som arbetar|För att asfalten är ny och mjuk|Det är bara en rekommendation#Följ den tillfälliga hastigheten. Vägarbetare har bara några decimeter till trafiken.',
    'Hay operarios cerca del carril y la velocidad baja a 50. ¿Por qué?|Para proteger a quienes trabajan|Porque el asfalto es nuevo y blando|Es solo una recomendación#Respeta la velocidad provisional. Los operarios trabajan a muy pocos centímetros del tráfico.',
    'Road workers are near the lane and the limit is cut to 50. Why?|To protect the people working|Because the asphalt is new and soft|It is only advice#Follow the temporary limit. Road workers have only a few decimetres between them and the traffic.');

  // ---------- environment (lv 10) ----------
  A('b6_35', 10, 'FYS', null,
    'Vilken körning ger mest avgaser per kilometer?|Kort körning med kall motor och tvär gas|Jämn landsvägskörning i lagom fart|Rullning med motorbroms nedför#Kallstarter, ryckig körning och hög fart ökar både förbrukning och utsläpp.',
    '¿Qué forma de conducir produce más emisiones por kilómetro?|Trayectos cortos en frío y acelerones|Carretera a ritmo constante y moderado|Rodar con freno motor cuesta abajo#Los arranques en frío, la conducción a tirones y la velocidad alta aumentan consumo y emisiones.',
    'Which kind of driving gives the most exhaust per kilometre?|Short cold-engine trips with hard acceleration|Steady country driving at moderate speed|Rolling downhill with engine braking#Cold starts, jerky driving and high speed increase both consumption and emissions.');
  A('b6_36', 10, 'FYS', null,
    'Hur bidrar vägtrafiken till klimatpåverkan?|Främst koldioxid från fossila bränslen|Främst buller från däck och motor|Den påverkar inte klimatet#Koldioxid från bensin och diesel är vägtrafikens största klimatpåverkan. Snål körning, färre resor och förnybar energi minskar den.',
    '¿Cómo contribuye el tráfico al cambio climático?|Sobre todo CO2 de combustibles fósiles|Sobre todo ruido de motor y neumáticos|No afecta al clima#El CO2 de la gasolina y el diésel es el mayor impacto climático del tráfico. Conducir eficiente, viajar menos y la energía renovable lo reducen.',
    'How does road traffic contribute to climate change?|Mainly CO2 from fossil fuels|Mainly noise from tyres and engines|It does not affect the climate#CO2 from petrol and diesel is road traffic\'s biggest climate impact. Efficient driving, fewer trips and renewable energy reduce it.');
  A('b6_37', 10, 'FYS', null,
    'Varför är det bra att planera inköp och ärenden till samma resa?|Färre kallstarter och kortare total sträcka|Bilen slits mer av långa resor|Det spelar ingen roll för utsläppen#Samordnade resor sparar bränsle, pengar och tid.',
    '¿Por qué conviene juntar compras y recados en un mismo viaje?|Menos arranques en frío y menos kilómetros|El coche se desgasta más en viajes largos|No cambia nada en las emisiones#Agrupar desplazamientos ahorra combustible, dinero y tiempo.',
    'Why is it good to combine shopping and errands into one trip?|Fewer cold starts and less total distance|Long trips wear the car more|It makes no difference to emissions#Combining trips saves fuel, money and time.');
})();
