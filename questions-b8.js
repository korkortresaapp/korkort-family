// Körkort Family – extra questions, batch 8 (Dec 2026): more on the thin official areas
// environment (miljö), vehicle (fordonskännedom) and personal factors (personliga förutsättningar).
// Same format and rules as questions-b1.js. Ids b8_.. are stored progress keys: edit in place, never renumber.
// Every id must also be listed in areas.js.
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });
  Object.assign(window.KF_SOURCES, {
    TSM: { n: 'Transportstyrelsen – Miljözoner', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/miljo/miljozoner/' },
    TSFB: { n: 'Transportstyrelsen – Besiktning av fordon', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/fordon/aga-kopa-eller-salja-fordon/fordonsbesiktning/' },
    TSFS: { n: 'Transportstyrelsen – Så beräknas fordonsskatten', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/fordon/skatter-och-avgifter/fordonsskatt/sa-beraknas-fordonsskatten/' },
    TSSYN: { n: 'Transportstyrelsen – Syn (medicinska krav)', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/korkort/trafikmedicin/medicinska-tillstand-som-regleras/syn-horsel-och-balanssinne/syn/' },
    NVT: { n: 'Naturvårdsverket – Utsläpp från inrikes transporter', u: 'https://www.naturvardsverket.se/data-och-statistik/klimat/vaxthusgaser-utslapp-fran-inrikes-transporter/' },
    ENM: { n: 'Energimyndigheten – Energimärkning av däck', u: 'https://www.energimyndigheten.se/contentassets/9174f17706a9415390df8476191aafc9/fa-grepp-om-energimarkningen-av-dack.pdf' },
    MAL: { n: 'Malmö stad – Tomgångskörning (exempel på lokala föreskrifter)', u: 'https://malmo.se/Bo-och-leva/Stadsmiljo-och-trafik/Trafik/Tomgangskorning.html' }
  });

  // ---------- environment ----------
  A('b8_01', 10, 'TSM', null,
    'Vad är en miljözon?|Ett område där vissa fordon inte får köra|Ett område där högsta tillåtna fart alltid är 30 km/h|Ett område där elbilar får parkera gratis hela dagen#Kommuner kan införa miljözoner för att förbättra luftkvaliteten. Där får bara fordon som uppfyller zonens miljökrav köra.',
    '¿Qué es una zona medioambiental (miljözon)?|Una zona donde ciertos vehículos no pueden entrar|Una zona donde el límite de velocidad siempre es de 30 km/h|Una zona donde los coches eléctricos aparcan gratis todo el día#Los municipios pueden crear zonas medioambientales para mejorar la calidad del aire. Solo pueden entrar los vehículos que cumplen sus requisitos.',
    'What is an environmental zone (miljözon)?|An area some vehicles may not enter|An area where the speed limit is always 30 km/h|An area where electric cars may park free all day#Municipalities can introduce environmental zones to improve air quality. Only vehicles meeting the zone\'s requirements may drive there.');
  A('b8_02', 10, 'TSM', null,
    'Vem beslutar om en miljözon i en stad?|Kommunen|Polisen på plats|Varje bilägare själv#Det är kommunen som kan besluta om miljözoner, enligt trafikförordningen.',
    '¿Quién decide una zona medioambiental en una ciudad?|El municipio|La policía en el lugar|Cada propietario de coche#Es el municipio quien puede decidir las zonas medioambientales, según la trafikförordningen.',
    'Who decides on an environmental zone in a town?|The municipality|The police on the spot|Each car owner#It is the municipality that can decide on environmental zones, under the Traffic Ordinance.');
  A('b8_03', 10, 'TSM', null,
    'Vilka bilar får köra i en miljözon klass 3, den strängaste?|El-, bränslecells- och vissa gasbilar|Alla bilar som är yngre än fem år gamla|Alla bensinbilar som har katalysator#Klass 3 är strängast: bara el-, bränslecells- och gasfordon (gas med Euro VI) får köra där.',
    '¿Qué coches pueden entrar en una zona de clase 3, la más estricta?|Eléctricos, de pila de combustible y algunos de gas|Todos los coches con menos de cinco años de antigüedad|Todos los coches de gasolina que llevan catalizador#La clase 3 es la más estricta: solo vehículos eléctricos, de pila de combustible y de gas (gas con Euro VI).',
    'Which cars may drive in a class 3 environmental zone, the strictest?|Electric, fuel-cell, some gas cars|All cars younger than five years old|All petrol cars that have a catalyst#Class 3 is the strictest: only electric, fuel-cell and gas vehicles (gas meeting Euro VI) may enter.');
  A('b8_04', 10, 'TSM', null,
    'Vilket krav gäller för en dieselpersonbil i en miljözon klass 2?|Den måste klara Euro 6|Den måste klara Euro 4|Det finns inget krav#I klass 2 måste dieselbilar uppfylla Euro 6. Bensinbilar ska klara Euro 5 eller 6.',
    '¿Qué se exige a un turismo diésel en una zona de clase 2?|Que cumpla Euro 6|Que cumpla Euro 4|No hay ningún requisito#En la clase 2 los diésel deben cumplir Euro 6. Los de gasolina, Euro 5 o 6.',
    'What applies to a diesel car in a class 2 environmental zone?|It must meet Euro 6|It must meet Euro 4|There is no requirement#In class 2, diesel cars must meet Euro 6. Petrol cars must meet Euro 5 or 6.');
  A('b8_05', 10, 'MAL', null,
    'Många kommuner har regler om tomgång. Hur länge får motorn till exempel gå på tomgång i Malmö?|Högst en minut|Högst tio minuter|Hur länge som helst#Kommunerna bestämmer i lokala föreskrifter. I Malmö, som i många kommuner, gäller högst en minut (inte när du står i kö).',
    'Muchos municipios regulan el ralentí. ¿Cuánto puede estar el motor al ralentí, por ejemplo, en Malmö?|Como máximo un minuto|Como máximo diez minutos|Todo el tiempo que quieras#Cada municipio lo decide en normas locales. En Malmö, como en muchos otros, el máximo es un minuto (salvo en atascos).',
    'Many municipalities limit idling. How long may the engine idle, for example, in Malmö?|At most one minute|At most ten minutes|As long as you like#Municipalities decide this in local rules. In Malmö, as in many others, the limit is one minute (not in queues).');
  A('b8_06', 10, 'ENM', null,
    'Vad visar EU:s däcketikett?|Energiklass, grepp på vått och buller|Pris, märke och landet där det gjorts|Topphastighet, vikt och hur länge det håller#Etiketten visar energieffektivitet (rullmotstånd), väggrepp på vått underlag och externt däckbuller.',
    '¿Qué muestra la etiqueta europea de neumáticos?|Clase energética, agarre mojado, ruido|Precio, marca y el país de fabricación|Velocidad máxima, peso y su vida útil#La etiqueta muestra la eficiencia energética (resistencia a la rodadura), el agarre en mojado y el ruido exterior.',
    'What does the EU tyre label show?|Energy class, wet grip and noise|Price, brand and country of origin|Top speed, weight and lifespan#The label shows energy efficiency (rolling resistance), wet grip and external tyre noise.');
  A('b8_07', 10, 'ENM', null,
    'Vilken energiklass har lägst rullmotstånd enligt dagens EU-märkning av däck?|A|C|E#Sedan 1 maj 2021 är skalan A–E. Däck i energiklass A är effektivast och har lågt rullmotstånd (Energimyndigheten). Etiketten visar också väggrepp, så titta på båda.',
    '¿Qué clase energética tiene menor resistencia a la rodadura según la etiqueta actual de la UE para neumáticos?|A|C|E#Desde el 1 de mayo de 2021 la escala va de A a E. Los neumáticos de clase A son los más eficientes y tienen baja resistencia a la rodadura (Energimyndigheten). La etiqueta también muestra el agarre: mira ambos.',
    'Which energy class has the lowest rolling resistance under the current EU tyre label?|A|C|E#Since 1 May 2021 the scale is A–E. Class A tyres are the most efficient, with low rolling resistance (Swedish Energy Agency). The label also shows wet grip, so look at both.');
  A('b8_08', 10, 'NVT', null,
    'Ungefär hur stor del av Sveriges utsläpp av växthusgaser kommer från inrikes transporter?|Drygt en tredjedel|Ungefär en tiondel|Nästan allt, över 90 %#Inrikes transporter står för drygt en tredjedel av utsläppen, och största delen kommer från vägtrafiken.',
    '¿Qué parte de las emisiones de gases de efecto invernadero de Suecia viene del transporte interior?|Algo más de un tercio|Más o menos una décima parte|Casi todo, más del 90 %#El transporte interior supone algo más de un tercio, y la mayor parte viene del tráfico por carretera.',
    'Roughly what share of Sweden\'s greenhouse gas emissions comes from domestic transport?|A little over a third|About a tenth|Almost all, over 90 %#Domestic transport is a little over a third of emissions, and most of it comes from road traffic.');
  A('b8_09', 10, 'NVT', null,
    'Vilka fordon släpper ut mest växthusgaser bland inrikes transporter?|Personbilar|Tåg|Elsparkcyklar#Personbilarna dominerar utsläppen från inrikes transporter.',
    '¿Qué vehículos emiten más gases de efecto invernadero en el transporte interior?|Los turismos|Los trenes|Los patinetes eléctricos#Los turismos dominan las emisiones del transporte interior.',
    'Which vehicles emit the most greenhouse gases in domestic transport?|Cars|Trains|E-scooters#Passenger cars dominate emissions from domestic transport.');
  A('b8_10', 10, 'TSFS', null,
    'Vad bestämmer fordonsskatten för en personbil av årsmodell 2006 eller senare?|Hur mycket koldioxid den släpper ut|Vilken färg och modell bilen har|Hur många mil du har kört under året#För nyare personbilar beräknas skatten på koldioxidutsläppet vid blandad körning. Mer utsläpp ger högre skatt.',
    '¿De qué depende el impuesto de circulación de un turismo de 2006 o posterior?|De cuánto CO₂ emite|Del color del coche|De los kilómetros recorridos#En los turismos más nuevos el impuesto se calcula según el CO₂ en conducción mixta. Más emisiones, más impuesto.',
    'What decides the vehicle tax for a car of model year 2006 or later?|How much carbon dioxide it emits|What colour and model the car is|How far you have driven during the year#For newer cars the tax is based on CO2 emissions in mixed driving. More emissions mean a higher tax.');
  A('b8_11', 10, 'FYS', null,
    'Du har tunga saker i bagageutrymmet som du inte behöver. Vad händer med förbrukningen?|Den ökar|Den minskar|Den påverkas inte#Varje extra kilo kräver energi vid acceleration. Ta ur det du inte behöver.',
    'Llevas en el maletero cosas pesadas que no necesitas. ¿Qué pasa con el consumo?|Aumenta|Disminuye|No cambia#Cada kilo de más necesita energía al acelerar. Saca lo que no necesites.',
    'You carry heavy things in the boot that you do not need. What happens to fuel use?|It increases|It decreases|It is not affected#Every extra kilo takes energy to accelerate. Take out what you do not need.');
  A('b8_12', 10, 'FYS', null,
    'Du ser långt fram att ljuset slår om till rött. Vad är mest bränslesnålt?|Släppa gasen tidigt och rulla|Hålla farten och bromsa sent|Lägga i friläge och rusa motorn#Att förutse och rulla med växeln i sparar bränsle och bromsar, och ofta slår det om till grönt innan du är framme.',
    'Ves a lo lejos que el semáforo se pone en rojo. ¿Qué ahorra más combustible?|Soltar el gas pronto y dejar rodar|Mantener la velocidad y frenar tarde|Poner punto muerto y acelerar el motor#Anticiparte y rodar con la marcha puesta ahorra combustible y frenos; a menudo se pone verde antes de llegar.',
    'Far ahead you see the light turn red. What saves the most fuel?|Lift off early and roll|Keep your speed and brake late|Go into neutral and rev the engine#Looking ahead and rolling in gear saves fuel and brakes, and the light often turns green before you get there.');
  A('b8_13', 10, 'FYS', null,
    'Hur ofta är det bra att kontrollera lufttrycket i däcken?|Ungefär en gång i månaden|Bara vid besiktningen|Bara när en lampa lyser#Däck tappar luft långsamt. Rätt tryck ger lägre förbrukning, mindre slitage och bättre väghållning.',
    '¿Cada cuánto conviene revisar la presión de los neumáticos?|Más o menos una vez al mes|Solo en la inspección|Solo cuando se enciende un testigo#Los neumáticos pierden aire poco a poco. La presión correcta reduce consumo y desgaste y mejora el agarre.',
    'How often is it good to check the tyre pressure?|About once a month|Only at the inspection|Only when a warning light comes on#Tyres slowly lose air. The right pressure means lower fuel use, less wear and better road holding.');
  A('b8_14', 10, 'FYS', null,
    'Du kör i 110 km/h med fönstren nedvevade. Vad händer?|Luftmotståndet och förbrukningen ökar|Förbrukningen sjunker tydligt i hög fart|Bara ljudnivån inne i bilen ändras#Öppna fönster stör luftflödet runt bilen. I hög fart ökar det förbrukningen.',
    'Vas a 110 km/h con las ventanillas bajadas. ¿Qué pasa?|Aumentan la resistencia al aire y el consumo|El consumo baja claramente a esa velocidad|Solo cambia el nivel de ruido dentro del coche#Las ventanillas abiertas alteran el flujo de aire. A alta velocidad aumenta el consumo.',
    'You drive at 110 km/h with the windows down. What happens?|Air drag and fuel use go up|Fuel use clearly goes down|Only the noise inside changes#Open windows disturb the airflow around the car. At high speed this raises fuel use.');
  A('b8_15', 10, 'FYS', null,
    'Du ser en oljefläck under din parkerade bil. Vad gör du?|Låter laga läckan snart|Väntar till nästa besiktning|Spolar bort fläcken med vatten#Olja förorenar mark och vatten. Låt en verkstad laga läckan, och spola aldrig ned oljan i brunnen.',
    'Ves una mancha de aceite bajo tu coche aparcado. ¿Qué haces?|Haces reparar la fuga pronto|Esperas a la próxima inspección|Limpias la mancha con agua#El aceite contamina el suelo y el agua. Lleva el coche al taller y nunca tires el aceite por el desagüe.',
    'You see an oil stain under your parked car. What do you do?|Have the leak fixed soon|Wait for the next inspection|Hose the stain away with water#Oil pollutes soil and water. Have a workshop fix the leak, and never wash oil into the drain.');
  A('b8_16', 10, 'FYS', null,
    'Vilket av dessa bränslen är förnybart?|Biogas|Vanlig diesel|Gasol från olja#Biogas och HVO tillverkas av förnybara råvaror som avfall och växter. Fossil diesel och bensin gör inte det.',
    '¿Cuál de estos combustibles es renovable?|El biogás|El diésel normal|El gas licuado del petróleo#El biogás y el HVO se hacen con materias renovables como residuos y plantas. El diésel y la gasolina fósiles, no.',
    'Which of these fuels is renewable?|Biogas|Ordinary diesel|LPG from oil#Biogas and HVO are made from renewable raw materials such as waste and plants. Fossil diesel and petrol are not.');
  A('b8_17', 10, 'FYS', null,
    'Vad händer med en elbils räckvidd när det är mycket kallt?|Den blir kortare|Den blir längre|Den är alltid densamma#Kyla försämrar batteriets effekt, och värmen i kupén tar också energi.',
    '¿Qué pasa con la autonomía de un coche eléctrico cuando hace mucho frío?|Se reduce|Aumenta|Siempre es la misma#El frío reduce el rendimiento de la batería, y la calefacción también consume energía.',
    'What happens to an electric car\'s range when it is very cold?|It gets shorter|It gets longer|It is always the same#Cold reduces the battery\'s performance, and heating the cabin also uses energy.');
  A('b8_18', 10, 'FYS', null,
    'Ni är fyra som ska till samma plats. Vad är bäst för miljön?|Samåka i en bil|Ta varsin bil|Det spelar ingen roll#Ju fler som delar på en resa, desto mindre utsläpp per person. Kollektivtrafik är ofta ännu bättre.',
    'Sois cuatro y vais al mismo sitio. ¿Qué es mejor para el medio ambiente?|Compartir un solo coche|Ir cada uno en su coche|Da igual#Cuantas más personas compartan un viaje, menos emisiones por persona. El transporte público suele ser aún mejor.',
    'Four of you are going to the same place. What is best for the environment?|Share one car|Take a car each|It makes no difference#The more people who share a trip, the lower the emissions per person. Public transport is often even better.');
  A('b8_19', 10, 'FYS', null,
    'Vad ökar bullret från vägtrafiken mest?|Hög fart och dubbdäck|Låg fart på slät asfalt|Elbilar i 20 km/h#Däckbullret ökar kraftigt med farten, och dubbdäck bullrar mer än odubbade.',
    '¿Qué aumenta más el ruido del tráfico?|La velocidad alta y los clavos|Ir despacio sobre asfalto liso|Los eléctricos a 20 km/h#El ruido de los neumáticos crece mucho con la velocidad, y los de clavos hacen más ruido.',
    'What increases road traffic noise the most?|High speed and studded tyres|Low speed on smooth asphalt|Electric cars at 20 km/h#Tyre noise rises sharply with speed, and studded tyres are noisier than unstudded ones.');
  A('b8_20', 10, 'TF', null,
    'Kan en kommun förbjuda dubbdäck på en viss gata?|Ja, med en lokal trafikföreskrift|Nej, bara staten styr över däck|Nej, dubbdäck är alltid tillåtna#Kommunen kan besluta om lokala trafikföreskrifter med förbud mot dubbdäck, till exempel på gator med dålig luft. Det visas med vägmärken.',
    '¿Puede un municipio prohibir los neumáticos de clavos en una calle?|Sí, con una norma local de tráfico|No, solo el Estado decide sobre neumáticos|No, los clavos siempre están permitidos#El municipio puede prohibir los clavos con normas locales de tráfico, por ejemplo en calles con mala calidad del aire. Se indica con señales.',
    'Can a municipality ban studded tyres on a certain street?|Yes, with a local traffic regulation|No, only the state rules on tyres|No, studded tyres are always allowed#The municipality can ban studded tyres through local traffic regulations, for example on streets with poor air. Signs show it.');
  A('b8_21', 10, 'FYS', null,
    'Varför är partiklar från vägtrafiken ett problem?|De kan skada lungor och hjärta|De gör bara bilarna smutsiga|De påverkar bara växter#Partiklar från avgaser, däck och vägslitage hamnar i luften vi andas och kan ge sjukdomar.',
    '¿Por qué son un problema las partículas del tráfico?|Pueden dañar los pulmones y el corazón|Solo ensucian los coches aparcados|Solo afectan a las plantas junto a la vía#Las partículas de los gases de escape, los neumáticos y el desgaste de la calzada acaban en el aire que respiramos.',
    'Why are particles from road traffic a problem?|They can harm the lungs and heart|They only make parked cars dirty|They only affect plants by the road#Particles from exhaust, tyres and road wear end up in the air we breathe and can cause illness.');
  A('b8_22', 10, 'FYS', null,
    'Hur länge behöver motorvärmaren vara på en morgon runt 0 °C?|Ungefär en timme|Hela natten|Bara fem minuter#Enligt Energimyndigheten räcker en timme runt 0 °C (1,5 timme under −15 °C). Längre tid ger lite extra nytta men drar mer el.',
    '¿Cuánto tiempo debe estar encendido el calentador de motor una mañana a unos 0 °C?|Más o menos una hora|Toda la noche entera|Solo cinco minutos#Según Energimyndigheten basta una hora a unos 0 °C (1,5 horas por debajo de −15 °C). Más tiempo apenas ayuda y gasta más electricidad.',
    'How long should the engine heater be on on a morning around 0 °C?|About an hour|All night|Five minutes#According to Energimyndigheten one hour is enough around 0 °C (1.5 hours below −15 °C). Longer helps little and uses more electricity.');
  A('b8_23', 10, 'FYS', null,
    'Varför är det bra att hålla ett jämnt avstånd i kö i stället för att köra ryckigt?|Mindre bränsle, färre inbromsningar|Kön blir mycket kortare för alla bilar|Då hinner ingen annan byta körfält#Jämn körning med lagom avstånd sparar bränsle, bromsar och nerver – och minskar risken för upphinnandeolyckor.',
    '¿Por qué conviene mantener una distancia constante en un atasco en vez de ir a tirones?|Menos consumo y menos frenazos|El atasco se acorta para todos|Así nadie cambia de carril#Conducir de forma suave con buena distancia ahorra combustible, frenos y nervios, y reduce los alcances.',
    'Why keep an even gap in a queue rather than driving in jerks?|Less fuel and fewer hard stops|The queue gets shorter for all|Nobody can change lanes#Smooth driving with a good gap saves fuel, brakes and nerves, and lowers the risk of rear-end crashes.');

  // ---------- vehicle ----------
  A('b8_24', 10, 'TSB', null,
    'Din bil har besiktats första gången. När måste den besiktas nästa gång?|Senast 24 månader senare|Senast 12 månader senare|Senast 36 månader senare#Andra besiktningen ska göras senast 24 månader efter den första. Därefter gäller senast var 14:e månad.',
    'Tu coche ya pasó su primera inspección. ¿Cuándo debe pasar la siguiente?|Como máximo 24 meses después|Como máximo 12 meses después|Como máximo 36 meses después#La segunda inspección es como máximo 24 meses después de la primera. Luego, como máximo cada 14 meses.',
    'Your car has had its first inspection. When must it be inspected next?|Within 24 months|Within 12 months|Within 36 months#The second inspection is due within 24 months of the first. After that, within every 14 months.');
  A('b8_25', 10, 'TSB', null,
    'Hur ofta ska en personbil besiktas efter de två första besiktningarna?|Senast var 14:e månad|Senast var 24:e månad|Senast var 36:e månad#Efter första (36 mån) och andra (24 mån) besiktningen ska bilen besiktas senast 14 månader efter föregående.',
    '¿Cada cuánto debe pasar la inspección un turismo después de las dos primeras?|Como máximo cada 14 meses|Como máximo cada 24 meses|Como máximo cada 36 meses#Tras la primera (36 meses) y la segunda (24 meses), cada inspección es como máximo 14 meses después de la anterior.',
    'How often must a car be inspected after the first two inspections?|Within every 14 months|Within every 24 months|Within every 36 months#After the first (36 months) and second (24 months), each inspection is due within 14 months of the previous one.');
  A('b8_26', 10, 'TSFB', null,
    'Du missade sista dagen för besiktning, och bilen är påställd. Vad gäller?|Körförbud – bara till verkstad eller besiktning|Inget händer förrän polisen stoppar dig i en kontroll|Du får automatiskt en månads extra tid att besikta#Missad besiktning ger automatiskt körförbud. Du får köra kortaste lämpliga väg till verkstad och besiktning.',
    'Se te pasó la fecha límite de la inspección y el coche está en circulación. ¿Qué pasa?|Prohibido circular, salvo al taller o inspección|Nada, hasta que te pare la policía en un control|Tienes automáticamente un mes más de plazo#Perder la inspección supone automáticamente prohibición de circular. Solo puedes ir por el camino más corto al taller o a la inspección.',
    'You missed the inspection deadline and the car is registered for use. What applies?|Driving ban: only to a workshop or inspection|Nothing happens until the police stop you|You automatically get an extra month for it#A missed inspection automatically gives a driving ban. You may only drive the shortest suitable way to a workshop and the inspection.');
  A('b8_27', 10, 'TSFB', null,
    'Bilen blev underkänd vid besiktningen men fick inte körförbud. Vad gäller?|Laga felen och gör efterkontroll i tid|Inget, du väntar till nästa ordinarie år|Du får inte köra den alls från och med nu#Du får ett föreläggande att åtgärda felen. Görs inte efterkontrollen i tid får bilen körförbud.',
    'El coche no pasó la inspección, pero sin prohibición de circular. ¿Qué haces?|Reparar los fallos y volver a tiempo|Nada, solo esperas al año que viene|No puedes usarlo en absoluto, nunca#Recibes una orden de reparar los fallos. Si no vuelves a la inspección a tiempo, el coche queda con prohibición de circular.',
    'The car failed the inspection but got no driving ban. What applies?|Fix the faults and re-inspect in time|Nothing, you just wait until next year|You may not drive it at all, ever#You get an order to fix the faults. If the re-inspection is not done in time, the car gets a driving ban.');
  A('b8_28', 10, 'TSFB', null,
    'Bilen fick körförbud vid besiktningen eftersom den är trafikfarlig. Vad gäller?|Bilen måste bärgas från platsen|Du får köra hem och laga den själv först|Du får köra som vanligt i 30 dagar till#När besiktningen ger körförbud för att bilen är trafikfarlig (meddelat körförbud) ska den bärgas från platsen. Efter reparationen får den bara köras kortaste lämpliga väg till närmaste besiktningsstation (Transportstyrelsen).',
    'El coche recibió prohibición de circular en la inspección por ser peligroso. ¿Qué se aplica?|Hay que retirarlo con una grúa|Puedes ir a casa primero a arreglarlo|Puedes usarlo con normalidad 30 días más#Si la inspección prohíbe circular porque el coche es peligroso (meddelat körförbud), hay que retirarlo con grúa desde el lugar. Tras repararlo, solo puede ir por el camino más corto adecuado a la estación de inspección más cercana (Transportstyrelsen).',
    'The car got a driving ban at inspection because it is dangerous. What applies?|The car must be towed away|You may drive home first and fix it there|You may keep driving as normal for 30 days#When inspection bans a car because it is dangerous (meddelat körförbud), it must be towed away from the site. After repair it may only be driven the shortest suitable way to the nearest inspection station (Transportstyrelsen).');
  A('b8_29', 8, 'FYS', null,
    'Du svänger i en kurva på halt väglag och bilen fortsätter rakt fram trots att du vrider ratten. Vad kallas det?|Understyrning|Överstyrning|Vattenplaning#Vid understyrning glider framhjulen. Släpp gasen, minska rattutslaget lite så hjulen får grepp igen.',
    'Tomas una curva con firme resbaladizo y el coche sigue recto aunque giras el volante. ¿Cómo se llama?|Subviraje|Sobreviraje|Aquaplaning#En el subviraje patinan las ruedas delanteras. Suelta el gas y gira un poco menos para que recuperen agarre.',
    'You take a bend on a slippery road and the car goes straight on although you turn the wheel. What is it called?|Understeer|Oversteer|Aquaplaning#In understeer the front wheels slide. Lift off and reduce the steering a little so the tyres grip again.');
  A('b8_30', 10, 'FYS', null,
    'Laddningslampan (batterisymbolen) tänds under körning. Vad betyder det oftast?|Batteriet laddas inte, t.ex. generatorfel|Bensinen håller på att ta slut i tanken|Det är normalt när motorn har blivit varm#Batteriet laddas inte, så elen tar snart slut. Kör till en verkstad eller stanna säkert.',
    'Se enciende el testigo de carga (la batería) mientras conduces. ¿Qué suele significar?|La batería no se carga (fallo de alternador)|Se está acabando la gasolina del depósito|Es normal cuando el motor ya está caliente#La batería no se carga y la electricidad se agotará pronto. Ve a un taller o para con seguridad.',
    'The charging light (battery symbol) comes on while driving. What does it usually mean?|Battery not charging, e.g. alternator fault|You are running out of petrol in the tank|It is normal once the engine has warmed up#The battery is not being charged, so power will soon run out. Drive to a workshop or stop safely.');
  A('b8_31', 10, 'FYS', null,
    'Hur kontrollerar du oljenivån på rätt sätt?|Plant underlag, motorn avstängd en stund|Med motorn igång, gärna i en backe|Direkt efter att du har startat motorn#Mät på plan mark när motorn varit avstängd en stund, så att oljan hunnit rinna ned.',
    '¿Cómo compruebas bien el nivel de aceite?|En llano, con el motor parado un rato|Con el motor en marcha en una cuesta|Justo después de arrancar#Mide en suelo llano con el motor parado un rato, para que el aceite haya bajado.',
    'How do you check the oil level correctly?|On level ground, engine off a while|With the engine running on a slope|Right after starting the engine#Check on level ground after the engine has been off for a while, so the oil has drained down.');
  A('b8_32', 8, 'FYS', null,
    'Vad ska du ha i spolarvätskebehållaren på vintern?|Spolarvätska med frostskydd|Vanligt kallt kranvatten|Vatten blandat med diskmedel#Vanligt vatten fryser och då kan du inte rengöra rutan. Använd spolarvätska med frostskydd.',
    '¿Qué debes poner en el depósito del limpiaparabrisas en invierno?|Líquido con anticongelante|Agua normal del grifo|Agua con jabón de lavavajillas#El agua normal se congela y no podrás limpiar el parabrisas. Usa líquido con anticongelante.',
    'What should be in the washer fluid tank in winter?|Washer fluid with antifreeze|Ordinary tap water|Water with washing-up liquid#Plain water freezes and then you cannot clean the windscreen. Use washer fluid with antifreeze.');
  A('b8_33', 10, 'FYS', null,
    'Var hittar du rätt lufttryck för din bils däck?|I instruktionsboken eller på en dekal i bilen|På däckets sida, där står alltid exakt rätt|Det är alltid 2,0 bar för alla personbilar#Däcksidan visar högsta tillåtna tryck, inte rekommenderat. Rätt tryck står i instruktionsboken, ofta också i dörrkarmen eller tankluckan.',
    '¿Dónde encuentras la presión correcta de los neumáticos de tu coche?|En el manual o en una pegatina del coche|En el lateral del neumático, siempre exacto|Es 2,0 bar para todos los coches#El lateral muestra la presión máxima, no la recomendada. La correcta está en el manual y a menudo en el marco de la puerta o en la tapa del depósito.',
    'Where do you find the right tyre pressure for your car?|In the manual or on a sticker in the car|On the tyre wall, always exactly right|It is 2.0 bar for every car#The tyre wall shows the maximum pressure, not the recommended one. The right pressure is in the manual, often also in the door frame or fuel flap.');
  A('b8_34', 10, 'FYS', null,
    'Vad betyder totalvikt för en bil?|Högsta tillåtna vikt inklusive last|Bilens vikt utan förare och utan last|Hur mycket last du får ha#Totalvikten är den högsta vikt bilen får ha med förare, passagerare och last. Den står i registreringsbeviset.',
    '¿Qué significa la masa máxima autorizada (totalvikt) de un coche?|El peso máximo permitido con carga|El peso del coche sin conductor ni carga|Cuánta carga puedes llevar#La masa máxima autorizada es el máximo que puede pesar el coche con conductor, pasajeros y carga. Figura en el permiso de circulación.',
    'What does gross weight (totalvikt) mean for a car?|The highest allowed weight including load|The car\'s weight without driver or load|How much load you may carry#Gross weight is the most the car may weigh with driver, passengers and load. It is in the registration certificate.');
  A('b8_35', 10, 'FYS', null,
    'Varför ska du inte vila foten på kopplingspedalen när du kör?|Kopplingen slits i onödan|Bilen bromsar bättre då|Det sparar bränsle#Även ett lätt tryck kan få kopplingen att slira, vilket sliter den och kostar bränsle.',
    '¿Por qué no debes apoyar el pie en el embrague mientras conduces?|El embrague se gasta sin necesidad|Así el coche frena mucho mejor|Así se ahorra combustible al rodar#Incluso una presión ligera puede hacer patinar el embrague, que se desgasta y gasta más combustible.',
    'Why should you not rest your foot on the clutch pedal while driving?|The clutch wears for no reason|The car brakes better that way|It saves fuel while rolling#Even light pressure can make the clutch slip, which wears it and wastes fuel.');

  // ---------- personal factors ----------
  A('b8_36', 9, 'TSSYN', null,
    'Vilket synkrav gäller för B-körkort?|Minst 0,5 med båda ögonen, glasögon tillåtna|Minst 1,0 på varje öga, helt utan glasögon|Det finns inget synkrav alls för B-körkort#Synskärpan ska vara minst 0,5 när båda ögonen används tillsammans. Glasögon eller linser får användas.',
    '¿Qué agudeza visual se exige para el carné B?|Al menos 0,5 con los dos ojos, con gafas|Al menos 1,0 en cada ojo y sin usar gafas|No hay ningún requisito de vista para el B#La agudeza debe ser al menos 0,5 con los dos ojos juntos. Se pueden usar gafas o lentillas.',
    'What eyesight is required for a B licence?|At least 0.5 with both eyes, glasses OK|At least 1.0 in each eye without glasses|There is no eyesight requirement at all#Visual acuity must be at least 0.5 with both eyes together. Glasses or lenses may be used.');
  A('b8_37', 9, 'TSSYN', null,
    'Du behövde glasögon för att klara synkravet. Vad gäller när du kör?|Du måste ha dem, det står på körkortet|Du väljer själv om du vill använda dem|Bara när det är mörkt eller när det regnar#Körkortet kan få ett villkor om glasögon eller linser. Det står som en sifferkod på körkortet.',
    'Necesitaste gafas para el requisito de vista. ¿Qué se aplica al conducir?|Debes llevarlas; consta en el carné|Decides tú si quieres llevarlas o no|Solo cuando es de noche o cuando llueve#El carné puede llevar la condición de usar gafas o lentillas. Figura como un código numérico en el carné.',
    'You needed glasses to meet the eyesight requirement. What applies when you drive?|You must wear them, it is on the licence|You decide yourself whether to wear them|Only when it is dark or raining#The licence can carry a condition to wear glasses or lenses. It is shown as a number code on the licence.');
  A('b8_38', 9, 'FYS', null,
    'Du har druckit alkohol. Vad sänker alkoholhalten i blodet?|Bara tid|Starkt kaffe|En kall dusch#Kroppen bryter ned alkohol i sin egen takt. Kaffe, dusch eller mat gör dig inte nykter snabbare.',
    'Has bebido alcohol. ¿Qué hace bajar la tasa de alcohol en sangre?|Solo el tiempo|Un café cargado|Una ducha fría#El cuerpo elimina el alcohol a su propio ritmo. Ni el café, ni la ducha, ni la comida te despejan antes.',
    'You have been drinking. What lowers your blood alcohol level?|Only time|Strong coffee|A cold shower#The body breaks down alcohol at its own pace. Coffee, a shower or food do not sober you up faster.');
  A('b8_39', 9, 'FYS', null,
    'Du är trött och dricker en energidryck. Vad gäller?|Den hjälper bara en kort stund, du behöver sova|Den ersätter sömnen helt och hållet|Den gör att du kan köra hela natten utan paus#Koffein kan dölja tröttheten en stund, men mikrosömn kan ändå komma. Vila eller sov.',
    'Estás cansado y tomas una bebida energética. ¿Qué pasa?|Ayuda solo un rato; necesitas dormir|Sustituye totalmente a dormir bien|Te permite conducir toda la noche#La cafeína puede ocultar el cansancio un rato, pero los microsueños pueden llegar igual. Descansa o duerme.',
    'You are tired and have an energy drink. What applies?|It helps only briefly, you need sleep|It fully replaces a night of sleep|It lets you drive all night without a break#Caffeine can hide tiredness for a while, but micro-sleep can still come. Rest or sleep.');
  A('b8_40', 9, 'FYS', null,
    'Du är ny förare och har flera kompisar i bilen. Hur påverkas olycksrisken?|Den ökar ofta|Den minskar eftersom fler ser|Den påverkas inte#Kompisar kan distrahera och locka till risker. Unga förare med flera unga passagerare har högre olycksrisk.',
    'Eres conductor novel y llevas a varios amigos. ¿Cómo cambia el riesgo?|Suele aumentar|Baja porque ven más personas|No cambia#Los amigos pueden distraer y animar a arriesgar. Los jóvenes con varios pasajeros jóvenes tienen más riesgo.',
    'You are a new driver with several friends in the car. How does the crash risk change?|It often increases|It drops since more people look|It does not change#Friends can distract you and tempt you into risks. Young drivers with several young passengers have a higher crash risk.');
  A('b8_41', 9, 'FYS', null,
    'När ska du ställa in navigationen i bilen?|Innan du börjar köra|Medan du kör sakta|När du kör på motorväg#Att knappa in en adress tar blicken från vägen i flera sekunder. Gör det innan du kör, eller stanna säkert.',
    '¿Cuándo debes programar el navegador del coche?|Antes de empezar a conducir|Mientras vas conduciendo despacio|Cuando ya vas por la autopista#Introducir una dirección aparta la vista varios segundos. Hazlo antes de salir o para en un sitio seguro.',
    'When should you set the car\'s navigation?|Before you start driving|While you are driving slowly|Once you are on the motorway#Typing an address takes your eyes off the road for several seconds. Do it before you drive, or stop safely.');
  A('b8_42', 9, 'FYS', null,
    'Du märker att du ser sämre än förut, särskilt i mörker. Vad är klokt?|Gör en synundersökning snart|Vänta tills körkortet ska förnyas|Kör bara fortare hem innan det mörknar#Synen kan försämras långsamt utan att du märker hur mycket. Du ansvarar för att uppfylla synkraven när du kör.',
    'Notas que ves peor que antes, sobre todo de noche. ¿Qué es sensato?|Hacerte un examen de la vista pronto|Esperar a renovar el carné|Volver deprisa antes de que oscurezca#La vista puede empeorar poco a poco sin que te des cuenta. Eres responsable de cumplir los requisitos de vista al conducir.',
    'You notice your eyesight is worse than before, especially in the dark. What is wise?|Have an eye test soon|Wait until the licence is renewed|Drive home faster before dark#Eyesight can get worse slowly without you noticing how much. You are responsible for meeting the eyesight rules when you drive.');
})();
