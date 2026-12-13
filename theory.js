// Körkort Family – short illustrated theory, one card per official test area (Trafikverket, B).
// Each point is a fact the question bank already teaches, with the same source key. 1–2 minutes per card.
// Points: [sv, es, en, source key]. Keep them short; add only facts checked against the source.
(function () {
  const g = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="120" height="120" rx="30" fill="url(#${id})"/>`;
  const W = 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
  window.KF_THEORY = [
    { ar: 'tr', col: ['#7650e8', '#4cc9f0'],
      svg: g('th-tr', '#7650e8', '#4cc9f0') + `<path d="M60 22 L98 88 H22 Z" ${W}/><path d="M60 46 V64" ${W}/><circle cx="60" cy="75" r="3.5" fill="#fff"/>`,
      intro: ['Reglerna som avgör vem som kör först, hur fort och var du får stanna.', 'Las reglas que deciden quién pasa primero, a qué velocidad y dónde puedes parar.', 'The rules that decide who goes first, how fast, and where you may stop.'],
      pts: [
        ['Bashastighet: 50 km/h i tätort och 70 km/h utanför, om inget annat är skyltat.', 'Velocidad base: 50 km/h en poblado y 70 km/h fuera, si no hay otra señal.', 'Base speed: 50 km/h in built-up areas and 70 km/h outside, unless signed otherwise.', 'TF'],
        ['Högerregeln: utan skyltar och signaler väjer du för fordon som kommer från höger.', 'Prioridad a la derecha: sin señales ni semáforos, cedes el paso a quien viene por la derecha.', 'Right-hand rule: with no signs or signals, give way to vehicles from the right.', 'TF'],
        ['Stopplikt: stanna helt, även om vägen ser tom ut, och lämna sedan företräde.', 'STOP: detente del todo, aunque la vía parezca vacía, y luego cede el paso.', 'Stop sign: stop completely, even if the road looks empty, then give way.', 'VMF'],
        ['Stanna eller parkera aldrig inom 10 meter före ett övergångsställe eller från korsande körbana.', 'Nunca pares ni aparques a menos de 10 metros antes de un paso de peatones o de la calzada que cruza.', 'Never stop or park within 10 metres before a crossing or from the crossing carriageway.', 'TF'],
        ['Mobilen får inte hållas i handen när du kör. Handsfree går bara om det inte stör körningen.', 'No puedes llevar el móvil en la mano al conducir. El manos libres, solo si no afecta a la conducción.', 'You may not hold your phone while driving. Hands-free only if it does not affect your driving.', 'TF']
      ] },
    { ar: 'ts', col: ['#e63946', '#ffb347'],
      svg: g('th-ts', '#e63946', '#ffb347') + `<path d="M60 20 L94 32 V58 Q94 86 60 100 Q26 86 26 58 V32 Z" ${W}/><path d="M44 60 L55 71 L77 48" ${W}/>`,
      intro: ['Marginaler: tid och utrymme att hinna reagera på dina egna och andras misstag.', 'Márgenes: tiempo y espacio para reaccionar a tus errores y a los de los demás.', 'Margins: time and space to react to your own and other people\'s mistakes.'],
      pts: [
        ['Stoppsträcka = reaktionssträcka + bromssträcka.', 'Distancia de detención = distancia de reacción + distancia de frenado.', 'Stopping distance = reaction distance + braking distance.', 'FYS'],
        ['Dubbla farten ger ungefär fyra gånger så lång bromssträcka.', 'Al doble de velocidad, la distancia de frenado es unas cuatro veces mayor.', 'Double the speed and the braking distance is about four times longer.', 'FYS'],
        ['I halvljus syns en mörkklädd fotgängare sent. En reflex syns flera gånger längre bort.', 'Con luz de cruce, un peatón con ropa oscura se ve tarde. Un reflectante se ve mucho antes.', 'On dipped beam a pedestrian in dark clothes is seen late. A reflector is seen several times further away.', 'FYS'],
        ['Står bilen på vägen där gränsen är över 50 km/h och du inte får stanna: sätt ut varningstriangel.', 'Si el coche queda en la vía con límite superior a 50 km/h donde no se puede parar: pon el triángulo.', 'If the car is stuck on a road with a limit over 50 km/h where stopping is not allowed: put out the warning triangle.', 'TF'],
        ['Föraren ansvarar för att passagerare under 15 år har bälte eller bilbarnstol.', 'El conductor responde de que los menores de 15 años lleven cinturón o silla.', 'The driver is responsible for passengers under 15 using a belt or child seat.', 'TF']
      ] },
    { ar: 'pf', col: ['#1a8a4a', '#7ee0a1'],
      svg: g('th-pf', '#1a8a4a', '#7ee0a1') + `<path d="M18 60 Q60 18 102 60 Q60 102 18 60 Z" ${W}/><circle cx="60" cy="60" r="13" ${W}/><circle cx="60" cy="60" r="4" fill="#fff"/>`,
      intro: ['Du själv: syn, trötthet, alkohol, droger och läkemedel påverkar hur säkert du kör.', 'Tú mismo: la vista, el cansancio, el alcohol, las drogas y los medicamentos influyen en tu seguridad.', 'You: eyesight, tiredness, alcohol, drugs and medicines affect how safely you drive.'],
      pts: [
        ['Rattfylleri från 0,2 promille. Från 1,0 promille är det alltid grovt rattfylleri.', 'Conducir ebrio desde 0,2 por mil. Desde 1,0 por mil es siempre delito grave.', 'Drink driving from 0.2 per mille. From 1.0 it is always aggravated drink driving.', 'TVA'],
        ['Narkotika: nollgräns. Bara tid sänker alkoholhalten, inte kaffe eller en dusch.', 'Drogas: tolerancia cero. Solo el tiempo baja el alcohol, no el café ni una ducha.', 'Drugs: zero limit. Only time lowers alcohol, not coffee or a shower.', 'TVA'],
        ['Röd varningstriangel på ett läkemedel: det kan påverka din förmåga att köra.', 'Triángulo rojo en un medicamento: puede afectar a tu capacidad de conducir.', 'A red warning triangle on a medicine: it can affect your ability to drive.', 'FYS'],
        ['Mot trötthet hjälper bara vila och sömn. Musik, fönster och energidryck hjälper bara en kort stund.', 'Contra el cansancio solo sirven el descanso y el sueño. Música, ventanilla o bebida energética, solo un rato.', 'Only rest and sleep help against tiredness. Music, open windows or energy drinks help only briefly.', 'FYS'],
        ['Synkrav: minst 0,5 med båda ögonen. Behöver du glasögon står det på körkortet.', 'Vista: al menos 0,5 con los dos ojos. Si necesitas gafas, consta en el carné.', 'Eyesight: at least 0.5 with both eyes. If you need glasses, it is on your licence.', 'TSSYN']
      ] },
    { ar: 'fm', col: ['#1d6fd8', '#7ad3ff'],
      svg: g('th-fm', '#1d6fd8', '#7ad3ff') + `<path d="M20 74 L28 52 Q31 46 38 46 H82 Q89 46 92 52 L100 74 V86 H20 Z" ${W}/><circle cx="38" cy="86" r="8" fill="#fff"/><circle cx="82" cy="86" r="8" fill="#fff"/><path d="M34 60 H86" ${W}/>`,
      intro: ['Bilen ska vara i trafiksäkert skick. Du ansvarar för däck, lampor och varningar.', 'El coche debe estar en buen estado. Tú respondes de neumáticos, luces y avisos.', 'The car must be roadworthy. You are responsible for tyres, lights and warnings.'],
      pts: [
        ['Besiktning: första senast efter 36 månader, sedan 24, därefter var 14:e månad.', 'Inspección: la primera como máximo a los 36 meses, luego a los 24 y después cada 14.', 'Inspection: first within 36 months, then 24, then every 14 months.', 'TSB'],
        ['Missar du besiktningen blir det körförbud: bara kortaste väg till verkstad eller besiktning.', 'Si se pasa la inspección, prohibición de circular: solo el camino más corto al taller o a la inspección.', 'Miss the inspection and the car is banned: only the shortest way to a workshop or inspection.', 'TSFB'],
        ['Vinterdäck krävs 1 december–31 mars vid vinterväglag, med minst 3 mm mönster. Sommartid minst 1,6 mm.', 'Neumáticos de invierno del 1 de diciembre al 31 de marzo con firme invernal, mínimo 3 mm. En verano, 1,6 mm.', 'Winter tyres 1 December–31 March in winter conditions, at least 3 mm tread. In summer at least 1.6 mm.', 'TSD'],
        ['Röd varningslampa: stanna så snart det är säkert.', 'Testigo rojo: para en cuanto sea seguro.', 'Red warning light: stop as soon as it is safe.', 'FYS'],
        ['Understyrning: framhjulen glider. Släpp gasen och minska rattutslaget lite.', 'Subviraje: patinan las ruedas delanteras. Suelta el gas y gira un poco menos.', 'Understeer: the front wheels slide. Lift off and steer a little less.', 'FYS']
      ] },
    { ar: 'mi', col: ['#2a9d8f', '#b5e48c'],
      svg: g('th-mi', '#2a9d8f', '#b5e48c') + `<path d="M30 88 Q26 40 88 30 Q94 86 42 84" ${W}/><path d="M34 86 Q52 62 74 46" ${W}/>`,
      intro: ['Kör sparsamt: mindre bränsle, mindre utsläpp och lägre kostnad.', 'Conduce de forma eficiente: menos combustible, menos emisiones y menos gasto.', 'Drive economically: less fuel, fewer emissions and lower cost.'],
      pts: [
        ['Inrikes transporter står för drygt en tredjedel av Sveriges växthusgaser. Personbilarna mest.', 'El transporte interior supone algo más de un tercio de los gases de efecto invernadero de Suecia. Sobre todo los turismos.', 'Domestic transport is a little over a third of Sweden\'s greenhouse gases. Cars the most.', 'NVT'],
        ['Förutse och rulla: släpp gasen tidigt i stället för att bromsa sent.', 'Anticípate y deja rodar: suelta el gas pronto en vez de frenar tarde.', 'Look ahead and roll: lift off early instead of braking late.', 'FYS'],
        ['Rätt lufttryck, ingen onödig last och ingen takbox när den inte behövs.', 'Presión correcta, nada de carga innecesaria y sin cofre de techo si no hace falta.', 'Right tyre pressure, no needless load and no roof box when not needed.', 'FYS'],
        ['Kommunen kan införa miljözoner där bara vissa fordon får köra.', 'El municipio puede crear zonas medioambientales donde solo entran ciertos vehículos.', 'The municipality can create environmental zones that only some vehicles may enter.', 'TSM'],
        ['Tomgång regleras lokalt, i många kommuner högst en minut.', 'El ralentí se regula a nivel local; en muchos municipios, un minuto como máximo.', 'Idling is ruled locally, in many municipalities one minute at most.', 'MAL']
      ] }
  ];
})();
