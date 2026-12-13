// Körkort Family – extra questions, batch 10 (Dec 2026): speed cameras, wildlife, mobile phones,
// seat belts on buses, licence validity and foreign licences.
// Same format and rules as questions-b1.js. Ids b10_.. are stored progress keys: edit in place, never renumber.
// Every id must also be listed in areas.js. Each fact was read on the page in its src key (Dec 2026).
(function () {
  const A = (id, lv, src, sign, sv, es, en) => window.KF_QUESTIONS.push({ id, lv, src, sign, t: { sv, es, en } });
  Object.assign(window.KF_SOURCES, {
    TVATK: { n: 'Trafikverket – Trafiksäkerhetskameror', u: 'https://www.trafikverket.se/resa-och-trafik/trafiksakerhet/sakerhet-pa-vag/trafiksakerhetskameror/' },
    TVVILT: { n: 'Trafikverket – Se upp för vilt på vägarna', u: 'https://www.trafikverket.se/resa-och-trafik/trafiksakerhet/sakerhet-pa-vag/se-upp-for-vilt-pa-vagarna/' },
    TSMOB: { n: 'Transportstyrelsen – Förbjudet att rattsurfa: vad säger regeln?', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/i-fordonet/regler-for-mobilanvandning-och-kommunikationsutrustning/sluta-rattsurfa/vad-sager-regeln/' },
    TSBALT: { n: 'Transportstyrelsen – Bältesregler', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/trafikregler/i-fordonet/baltesregler/' },
    TSFK: { n: 'Transportstyrelsen – Förnya körkortet', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/korkort/har-korkort/fornya-korkortet/' },
    TSUK: { n: 'Transportstyrelsen – Ha utländskt körkort i Sverige', u: 'https://www.transportstyrelsen.se/sv/vagtrafik/korkort/har-korkort/utlandska-korkort/' }
  });

  // ---------- speed cameras ----------
  A('b10_01', 5, 'TVATK', null,
    'Vilka bilar fotograferas av en trafiksäkerhetskamera?|Bara de som kör för fort|Alla bilar som passerar den|Bara lastbilar och bussar#Kameran mäter farten med radar och tar bara bild när hastighetsgränsen överskrids. Bilden visar fordonet, registreringsskylten och föraren.',
    '¿Qué coches fotografía un radar fijo de tráfico?|Solo los que van demasiado rápido|Todos los coches que pasan por ahí|Solo camiones y autobuses#La cámara mide la velocidad con radar y solo hace la foto si se supera el límite. La foto muestra el vehículo, la matrícula y al conductor.',
    'Which cars does a traffic safety camera photograph?|Only those driving too fast|Every single car that passes it|Only lorries and buses#The camera measures speed by radar and only takes a picture when the limit is exceeded. The picture shows the vehicle, its number plate and the driver.');
  A('b10_02', 5, 'TVATK', null,
    'Hur vet du att det finns en trafiksäkerhetskamera längre fram?|En skylt med kamerasymbol står före|Kamerorna är alltid väl dolda|Ett blått ljus blinkar en km före#Alla sträckor med kameror är skyltade. Före varje kamera står en skylt med kamerasymbol, ofta tillsammans med hastighetsgränsen.',
    '¿Cómo sabes que hay un radar fijo más adelante?|Antes hay una señal con una cámara|Los radares siempre están ocultos|Parpadea una luz azul 1 km antes#Todos los tramos con radar están señalizados. Antes de cada cámara hay una señal con el símbolo de una cámara, a menudo junto al límite de velocidad.',
    'How do you know there is a traffic safety camera ahead?|A camera-symbol sign comes first|The cameras are always well hidden|A blue light flashes one km before#All stretches with cameras are signposted. Before each camera there is a sign with a camera symbol, often together with the speed limit.');
  A('b10_03', 5, 'TVATK', null,
    'En kamera fotograferar en bil som kör för fort. Vem kan få böter?|Bara föraren|Alltid bilens ägare|Den som senast besiktade bilen#Bilderna skickas till polisen, som utreder och bötfäller föraren. Det är bara föraren som kan få böter, inte fordonets ägare.',
    'Un radar fotografía un coche que va demasiado rápido. ¿Quién puede recibir la multa?|Solo el conductor|Siempre el propietario del coche|Quien pasó la última inspección#Las fotos van a la policía, que investiga y multa al conductor. Solo el conductor puede ser multado, no el propietario del vehículo.',
    'A camera photographs a car that is speeding. Who can be fined?|Only the driver|Always the car\'s owner|Whoever last inspected the car#The pictures go to the police, who investigate and fine the driver. Only the driver can be fined, not the vehicle owner.');
  A('b10_04', 5, 'TVATK', null,
    'Hur mycket färre dödsolyckor blir det på vägsträckor med trafiksäkerhetskameror, enligt VTI?|20–30 % färre|1–2 % färre|Ingen skillnad alls#Statens väg- och transportforskningsinstitut (VTI) har mätt 20–30 % färre dödsolyckor på sträckor med kameror. Kamerorna räddar omkring 20 liv per år.',
    '¿Cuántos accidentes mortales menos hay en tramos con radar, según el instituto VTI?|Entre un 20 y un 30 % menos|Entre un 1 y un 2 % menos|Ninguna diferencia#El instituto sueco de investigación vial (VTI) midió entre un 20 y un 30 % menos accidentes mortales en tramos con radar. Las cámaras salvan unas 20 vidas al año.',
    'How many fewer fatal crashes are there on stretches with safety cameras, according to VTI?|20–30 % fewer|1–2 % fewer|No difference at all#The Swedish road and transport research institute (VTI) measured 20–30 % fewer fatal crashes on stretches with cameras. The cameras save about 20 lives a year.');

  // ---------- wildlife ----------
  A('b10_05', 10, 'TVVILT', null,
    'Ungefär hur många vilt- och renolyckor rapporteras till polisen varje dag i Sverige?|Cirka 175|Cirka 5|Cirka 2 000#Enligt Trafikverket sker cirka 175 vilt- och renolyckor varje dag som rapporteras till polisen. Var särskilt uppmärksam i gryning och skymning.',
    '¿Cuántos accidentes con fauna y renos se comunican a la policía cada día en Suecia, aproximadamente?|Unos 175|Unos 5|Unos 2 000#Según Trafikverket, cada día hay unos 175 accidentes con fauna y renos que se comunican a la policía. Atención especial al amanecer y al anochecer.',
    'Roughly how many wildlife and reindeer accidents are reported to the police each day in Sweden?|About 175|About 5|About 2,000#According to Trafikverket, about 175 wildlife and reindeer accidents reported to the police happen every day. Be especially alert at dawn and dusk.');
  A('b10_06', 10, 'TVVILT', null,
    'När på året är risken för älg på vägen extra stor?|På våren och hösten|Bara mitt i sommaren|Bara i januari#Risken finns hela året, men är större på våren, när fjolårets kalvar stöts bort, och på hösten, när älgar och annat vilt rör sig mer.',
    '¿En qué época del año es mayor el riesgo de encontrar alces en la carretera?|En primavera y en otoño|Solo en pleno verano|Solo en el mes de enero#Hay riesgo todo el año, pero es mayor en primavera, cuando las crías del año anterior son apartadas, y en otoño, cuando los alces y otra fauna se mueven más.',
    'When in the year is the risk of moose on the road especially high?|In spring and autumn|Only in midsummer|Only in the month of January#The risk is there all year, but it is higher in spring, when last year\'s calves are driven off, and in autumn, when moose and other game move more.');
  A('b10_07', 10, 'TVVILT', null,
    'Du har kört på ett vildsvin. Vad säger Trafikverket att du ska göra?|Köra 200 m, stanna, märka ut och ringa|Gå fram till djuret och se om det lever|Köra vidare om bilen ser hel ut#Vid kollision med vildsvin, björn, lo eller varg: kör 200 meter till, stanna, märk ut platsen och ring polisen direkt. Gå inte fram till djuret.',
    'Has atropellado un jabalí. ¿Qué dice Trafikverket que hagas?|Seguir 200 m, parar, marcar y llamar|Acercarte a ver si el animal sigue vivo|Seguir si el coche está bien#Si chocas con un jabalí, oso, lince o lobo: sigue 200 metros, para, marca el lugar y llama enseguida a la policía. No te acerques al animal.',
    'You have hit a wild boar. What does Trafikverket say you should do?|Drive 200 m on, stop, mark it, call|Walk up to it and see if it is alive|Drive on if the car seems fine#After hitting a wild boar, bear, lynx or wolf: drive 200 metres further, stop, mark the spot and call the police at once. Do not go up to the animal.');
  A('b10_08', 10, 'TVVILT', null,
    'Du ser en älg på fel sida av viltstängslet, nära vägen. Vem kan du kontakta?|Trafikverket, 0771-921 921|Ingen, det är helt normalt|Bara kommunens växel#Ser du större vilt på eller vid vägen, eller på fel sida av stängslet, kan du ringa Trafikverkets kundtjänst 0771-921 921. Försök inte själv jaga eller skrämma djuret.',
    'Ves un alce en el lado equivocado de la valla para fauna, cerca de la carretera. ¿A quién puedes avisar?|A Trafikverket, 0771-921 921|A nadie, es totalmente normal|Solo a la centralita municipal#Si ves fauna grande en la vía o junto a ella, o al otro lado de la valla, puedes llamar a atención al cliente de Trafikverket, 0771-921 921. No intentes perseguirlo ni asustarlo.',
    'You see a moose on the wrong side of the wildlife fence, close to the road. Whom can you contact?|Trafikverket, 0771-921 921|Nobody, it is quite normal|Only the council switchboard#If you see large game on or by the road, or on the wrong side of the fence, you can call Trafikverket customer service on 0771-921 921. Do not try to chase or scare it yourself.');

  // ---------- mobile phones ----------
  A('b10_09', 9, 'TSMOB', null,
    'Gäller förbudet mot att hålla mobilen i handen även när du kör moped?|Ja, även moped klass I och II|Nej, bara när du kör en bil|Nej, bara när du kör under 30 km/h#Regeln gäller förare av motordrivna fordon, bland annat moped klass I och II, motorcykel, traktor och bil (trafikförordningen 4 kap. 10 e §).',
    '¿La prohibición de llevar el móvil en la mano vale también al conducir un ciclomotor?|Sí, también clase I y II|No, solo al conducir coche|No, solo por debajo de 30 km/h#La norma afecta a conductores de vehículos de motor, entre ellos ciclomotores clase I y II, motos, tractores y coches (trafikförordningen 4 kap. 10 e §).',
    'Does the ban on holding a phone also apply when riding a moped?|Yes, class I and II mopeds too|No, only when you drive a car|No, only when riding under 30 km/h#The rule applies to drivers of motor vehicles, including class I and II mopeds, motorcycles, tractors and cars (Traffic Ordinance ch. 4 § 10 e).');
  A('b10_10', 9, 'TSMOB', null,
    'Vad kan hända om du håller mobilen i handen och använder den medan du kör?|Böter, och körkortet kan återkallas|Ingenting, om du inte krockar|Bara en muntlig tillsägelse av polis#Du kan få böter och förlora körkortet. Har du nyligen fått körkort kan du behöva göra om körprovet.',
    '¿Qué puede pasar si usas el móvil en la mano mientras conduces?|Multa, y te pueden retirar el carné|Nada, si no tienes un accidente|Solo un aviso verbal de la policía#Te pueden multar y retirar el carné. Si lo tienes desde hace poco, puede que debas repetir el examen práctico.',
    'What can happen if you hold and use your phone while driving?|A fine, and your licence can be revoked|Nothing, unless you crash into someone|Only a verbal warning from police#You can be fined and lose your licence. If you got your licence recently, you may have to retake the driving test.');

  // ---------- seat belts ----------
  A('b10_11', 9, 'TSBALT', null,
    'Du åker buss och det finns en ledig plats med bälte. Vad gäller?|Du ska sitta där och ha bältet på|Bälte behövs aldrig i en buss alls|Bara chauffören behöver bälte#Alla busspassagerare som är äldre än tre år ska sitta på en plats med bilbälte om en sådan finns ledig, och använda bältet.',
    'Vas en autobús y hay un asiento libre con cinturón. ¿Qué rige?|Debes sentarte ahí con el cinturón|En el autobús nunca hace falta|Solo el conductor necesita cinturón#Todos los pasajeros de autobús mayores de tres años deben ir en un asiento con cinturón si hay uno libre, y usarlo.',
    'You are on a bus and there is a free seat with a belt. What applies?|Sit there and wear the belt|Belts are never needed on any bus|Only the driver needs a belt#All bus passengers older than three must sit in a seat with a belt if one is free, and use it.');

  // ---------- licence validity and foreign licences ----------
  A('b10_12', 1, 'TSFK', null,
    'Hur länge gäller ett svenskt B-körkort (själva kortet) innan det måste förnyas?|10 år|5 år|Hela livet#Körkort för bland annat AM, A och B gäller i tio år och ska förnyas innan de går ut. Blanketten kommer automatiskt 2–3 månader före.',
    '¿Cuánto tiempo vale la tarjeta del carné B sueco antes de renovarla?|10 años|5 años|Toda la vida#Los carnés AM, A y B, entre otros, valen diez años y hay que renovarlos antes de que caduquen. El formulario llega solo 2–3 meses antes.',
    'How long is a Swedish B licence card valid before it must be renewed?|10 years|5 years|For life#Licences for AM, A and B, among others, are valid for ten years and must be renewed before they expire. The form arrives automatically 2–3 months before.');
  A('b10_13', 1, 'TSUK', null,
    'Du har körkort från ett EES-land, till exempel Spanien, och bor i Sverige. Får du köra på det?|Ja, om det gäller i hemlandet|Nej, bara under det första året|Nej, det måste bytas ut genast#Ett körkort från ett EES-land gäller i Sverige om det är giltigt i hemlandet och inte har bytts ut mot ett svenskt. Det gäller även om du är folkbokförd här.',
    'Tienes carné de un país del EEE, por ejemplo España, y vives en Suecia. ¿Puedes conducir con él?|Sí, mientras valga en tu país|No, solo durante el primer año|No, hay que canjearlo enseguida#Un carné de un país del EEE vale en Suecia si es válido en el país de origen y no se ha canjeado por uno sueco. Vale aunque estés empadronado aquí.',
    'You hold a licence from an EEA country, for example Spain, and live in Sweden. May you drive on it?|Yes, while it is valid at home|No, only during the first year|No, it must be exchanged at once#A licence from an EEA country is valid in Sweden if it is valid in the home country and has not been exchanged for a Swedish one. This holds even if you are registered as resident here.');
  A('b10_14', 1, 'TSUK', null,
    'Du har körkort från ett land utanför EES och blir folkbokförd i Sverige. Hur länge gäller det här, som huvudregel?|Ett år|Hur länge som helst|En månad#Ett körkort från ett land utanför EES slutar gälla när du har varit folkbokförd i Sverige i mer än ett år. Undantag finns, till exempel för körkort från Storbritannien och Färöarna.',
    'Tienes carné de un país fuera del EEE y te empadronas en Suecia. ¿Cuánto tiempo vale aquí, por regla general?|Un año|Indefinidamente|Un mes#Un carné de fuera del EEE deja de valer cuando llevas más de un año empadronado en Suecia. Hay excepciones, por ejemplo los carnés del Reino Unido y de las Islas Feroe.',
    'You hold a licence from outside the EEA and become a registered resident of Sweden. As a rule, how long is it valid here?|One year|Indefinitely|One month#A licence from outside the EEA stops being valid once you have been registered as resident in Sweden for more than a year. There are exceptions, for example licences from the UK and the Faroe Islands.');
})();
