// "No lo entiendo": simpler explanations with an everyday example, per question id: { sv, es, en }.
// Written and checked against the official source like the questions themselves. The button appears only
// for questions listed here. Example entry:  q12: { sv: '…', es: '…', en: '…' },
window.KF_SIMPLE = Object.assign(window.KF_SIMPLE || {}, {
  // Högerregeln (TF 3:18)
  q25: {
    sv: 'Tänk: "den som har en bil på sin högra sida väntar". Exempel: du kommer till en korsning i ett villaområde utan skyltar och en bil kommer från höger. Den kör först, du väntar.',
    es: 'Piensa: "quien tiene un coche a su derecha, espera". Ejemplo: llegas a un cruce de un barrio sin señales y viene un coche por tu derecha. Pasa él primero y tú esperas.',
    en: 'Think: "whoever has a car on their right waits". Example: you reach a junction in a housing area with no signs and a car comes from your right. It goes first and you wait.' },
  b2_15: {
    sv: 'Titta från den andra bilens håll: du är på dess högra sida. Då är det den som ska vänta. Exempel: två bilar möts i en korsning utan skyltar. Den som ser den andra till höger väntar.',
    es: 'Míralo desde el otro coche: tú estás a su derecha, así que es él quien espera. Ejemplo: dos coches llegan a un cruce sin señales. Espera el que ve al otro por su derecha.',
    en: 'Look at it from the other car: you are on its right, so it is the one that waits. Example: two cars meet at a junction with no signs. The one that sees the other on its right waits.' },
  b3_07: {
    sv: 'Den gula triangeln med ett kryss betyder bara "korsning kommer", inte vem som kör först. Då gäller högerregeln. Exempel: på en landsväg ser du märket och en traktor kommer från höger i korsningen. Den kör först.',
    es: 'El triángulo amarillo con una cruz solo dice "viene un cruce", no quién pasa primero. Entonces rige la prioridad a la derecha. Ejemplo: en una carretera ves la señal y por la derecha del cruce llega un tractor. Pasa él primero.',
    en: 'The yellow triangle with a cross only says "junction ahead", not who goes first. So the right-hand rule applies. Example: on a country road you see the sign and a tractor comes from the right at the junction. It goes first.' },
  ph_15: {
    sv: 'Märket med kryss säger inte vem som har företräde. Därför gäller högerregeln. Exempel: en bil kommer från höger i korsningen på bilden. Den kör först.',
    es: 'La señal con la cruz no dice quién tiene preferencia, así que rige la prioridad a la derecha. Ejemplo: si en el cruce de la foto llega un coche por tu derecha, pasa él primero.',
    en: 'The cross sign does not say who has priority, so the right-hand rule applies. Example: if a car comes from your right at the junction in the photo, it goes first.' },
  b5_31: {
    sv: 'När ljuset är släckt och inga skyltar finns blir korsningen som en vanlig korsning utan skyltar: högerregeln gäller. Exempel: strömavbrott i stan och en bil kommer från höger. Den kör först.',
    es: 'Si el semáforo está apagado y no hay señales, el cruce es como uno normal sin señales: prioridad a la derecha. Ejemplo: hay un apagón en la ciudad y viene un coche por tu derecha. Pasa él primero.',
    en: 'With the lights out and no signs, it is like any junction without signs: the right-hand rule applies. Example: there is a power cut in town and a car comes from your right. It goes first.' },
  b2_07: {
    sv: 'Blinkande gult betyder "signalen styr inte just nu". Då gäller skyltarna, och finns inga skyltar gäller högerregeln. Exempel: en väjningspliktsskylt sitter vid ljuset. Då väjer du.',
    es: 'El ámbar intermitente quiere decir que el semáforo no regula ahora. Mandan las señales y, si no hay, la prioridad a la derecha. Ejemplo: junto al semáforo hay un ceda el paso. Entonces cedes.',
    en: 'Flashing amber means the lights are not in control right now. The signs apply, and with no signs the right-hand rule. Example: there is a give-way sign by the lights. Then you give way.' },
  b2_03: {
    sv: 'Ljuset vinner över skylten så länge det lyser normalt. Skylten är "reserv" för när ljuset är släckt eller blinkar gult. Exempel: du har grönt och en väjningspliktsskylt sitter bredvid. Du kör på grönt.',
    es: 'Mientras el semáforo funciona con normalidad, manda sobre la señal. La señal es de "reserva" para cuando está apagado o en ámbar intermitente. Ejemplo: tienes verde y al lado hay un ceda el paso. Pasas con el verde.',
    en: 'While the lights work normally, they beat the sign. The sign is a "backup" for when the lights are off or flashing amber. Example: you have green and there is a give-way sign next to the lights. You go on green.' },
  b2_16: {
    sv: 'Alla måste stanna helt. Sedan avgör högerregeln turordningen. Exempel: du och en bil från höger stannar samtidigt vid var sin stoppskylt. Den från höger kör först.',
    es: 'Todos tienen que parar del todo. Después, el orden lo decide la prioridad a la derecha. Ejemplo: tú y un coche por tu derecha paráis a la vez, cada uno en su stop. Sale primero el de la derecha.',
    en: 'Everyone must stop completely. Then the right-hand rule decides the order. Example: you and a car on your right stop at the same time at your stop signs. The one from the right goes first.' },
  b2_35: {
    sv: 'Alla väjer, så ingen har huvudled. Mellan er gäller högerregeln. Exempel: du och en bil från höger kommer samtidigt till var sin väjningspliktsskylt. Den från höger kör först.',
    es: 'Todos tienen que ceder, así que nadie tiene preferencia por señal. Entre vosotros rige la prioridad a la derecha. Ejemplo: tú y un coche por tu derecha llegáis a la vez, cada uno a su ceda el paso. Sale primero el de la derecha.',
    en: 'Everyone gives way, so nobody has priority by sign. Between you the right-hand rule applies. Example: you and a car on your right arrive at the same time at your give-way signs. The one from the right goes first.' },
  // Huvudled
  q11: {
    sv: 'Huvudled är "den stora vägen": de som kommer från sidovägarna väntar på dig. Exempel: du kör på en huvudled och en bil står vid en väjningspliktsskylt på en sidoväg. Den ska vänta, men håll ändå koll på den.',
    es: 'La vía prioritaria es "la carretera principal": los que vienen de las laterales te esperan a ti. Ejemplo: vas por una vía prioritaria y un coche está en un ceda el paso de una lateral. Debe esperar, pero vigílalo igualmente.',
    en: 'A priority road is "the main road": traffic from side roads waits for you. Example: you are on a priority road and a car is at a give-way sign on a side road. It must wait, but keep an eye on it anyway.' },
  q12: {
    sv: 'Efter märket är du inte längre på den stora vägen. Då gäller vanliga regler, ofta högerregeln. Exempel: strax efter märket kommer en bil från höger i en korsning utan skyltar. Den kör först.',
    es: 'Después de la señal ya no vas por la vía principal. Rigen las normas generales, a menudo la prioridad a la derecha. Ejemplo: poco después llega un coche por tu derecha en un cruce sin señales. Pasa él primero.',
    en: 'After the sign you are no longer on the main road. Normal rules apply, often the right-hand rule. Example: just after it, a car comes from your right at a junction with no signs. It goes first.' },
  b5_24: {
    sv: 'Finns ingen lång påfartssträcka där du kan få upp farten väntar du på luckor i trafiken på den stora vägen. Exempel: från en grusväg ska du ut på en huvudled. Du stannar och låter bilarna där passera först.',
    es: 'Si no hay un carril largo de incorporación para coger velocidad, esperas a que haya hueco en la vía principal. Ejemplo: desde un camino de grava vas a salir a una vía prioritaria. Paras y dejas pasar primero a los coches de esa vía.',
    en: 'If there is no long slip lane to build up speed, you wait for gaps in the traffic on the main road. Example: you are leaving a gravel road for a priority road. You stop and let the cars on it pass first.' },
  // Cirkulationsplats
  b14_11: {
    sv: 'De som redan är inne i rondellen kör först. Du väntar vid infarten tills det finns en lucka. Exempel: en bil kör runt och närmar sig din infart. Du väntar tills den har passerat.',
    es: 'Los que ya están dentro de la rotonda pasan primero. Tú esperas en la entrada hasta que haya hueco. Ejemplo: un coche que va girando se acerca a tu entrada. Esperas a que pase.',
    en: 'Those already in the roundabout go first. You wait at the entry until there is a gap. Example: a car going round is approaching your entry. You wait until it has passed.' },
  ph_01: {
    sv: 'Triangeln vid infarten betyder att du väjer för dem som redan kör runt. Exempel: en buss är inne i rondellen på bilden och kommer mot din infart. Du väntar.',
    es: 'El triángulo de la entrada significa que cedes el paso a los que ya están girando. Ejemplo: si un autobús va por la rotonda de la foto hacia tu entrada, esperas.',
    en: 'The triangle at the entry means you give way to those already going round. Example: if a bus in the roundabout in the photo is heading towards your entry, you wait.' },
  q31: {
    sv: 'Blinka höger strax innan du tar din utfart, så att de som väntar vid den förstår att du lämnar rondellen. Exempel: du ska ta andra utfarten. När du har passerat den första blinkar du höger.',
    es: 'Pon el intermitente derecho justo antes de tu salida, así los que esperan en ella saben que dejas la rotonda. Ejemplo: vas a tomar la segunda salida. Al pasar la primera, pones el derecho.',
    en: 'Signal right just before your exit, so those waiting at it know you are leaving. Example: you are taking the second exit. Once you pass the first exit, you signal right.' },
  // Utfart: väjningsplikt
  q29: {
    sv: 'Den som kör ut från en parkering, gård eller mack kommer "från sidan" och väntar på alla som redan är på gatan. Exempel: du backar ut från en parkering vid en affär. Bilar och cyklister på gatan kör först.',
    es: 'Quien sale de un aparcamiento, una casa o una gasolinera viene "de un lado" y espera a todos los que ya van por la calle. Ejemplo: sales marcha atrás de un aparcamiento de un súper. Los coches y ciclistas de la calle pasan primero.',
    en: 'Whoever drives out of a car park, yard or petrol station comes "from the side" and waits for everyone already on the street. Example: you reverse out of a supermarket car park. Cars and cyclists on the street go first.' },
  b2_12: {
    sv: 'När du lämnar macken kör du in i trafiken "från sidan". Då väntar du på alla som redan är på vägen, oavsett om de kommer från höger eller vänster. Exempel: en bil kommer från vänster. Den kör först.',
    es: 'Al salir de la gasolinera te metes en el tráfico "desde un lado". Esperas a todos los que ya van por la vía, vengan por la derecha o por la izquierda. Ejemplo: viene un coche por tu izquierda. Pasa él primero.',
    en: 'Leaving the petrol station, you join traffic "from the side". You wait for everyone already on the road, from the left or the right. Example: a car is coming from your left. It goes first.' },
  b13_09: {
    sv: 'Vägrenen räknas inte som körbanan. När du kör ut från den väntar du på trafiken som redan kör där. Exempel: du har stannat på vägrenen för att svara i telefon. Innan du kör vidare släpper du förbi bilarna bakom.',
    es: 'El arcén no cuenta como calzada. Al volver a ella esperas al tráfico que ya circula. Ejemplo: has parado en el arcén para contestar el móvil. Antes de seguir dejas pasar a los coches que vienen detrás.',
    en: 'The verge does not count as the carriageway. When you pull out from it, you wait for the traffic already on it. Example: you stopped on the verge to answer the phone. Before driving on, you let the cars behind pass.' },
  // Tidstavlor (VMF 2:30, T6)
  b2_29: {
    sv: 'Svarta siffror = vanliga vardagar (måndag till fredag, men inte dagen före en helgdag). Exempel: "8–18" i svart gäller en vanlig onsdag klockan 10, men inte en vanlig lördag.',
    es: 'Números negros = días laborables normales (de lunes a viernes, salvo la víspera de un festivo). Ejemplo: "8–18" en negro rige un miércoles normal a las 10, pero no un sábado normal.',
    en: 'Black numbers = ordinary weekdays (Monday to Friday, but not the day before a public holiday). Example: "8–18" in black applies on an ordinary Wednesday at 10, but not on an ordinary Saturday.' },
  b2_30: {
    sv: 'Siffror inom parentes = dagen före en sön- eller helgdag, oftast lördag. Exempel: "(8–14)" gäller en vanlig lördag klockan 12.',
    es: 'Números entre paréntesis = víspera de domingo o festivo, casi siempre el sábado. Ejemplo: "(8–14)" rige un sábado normal a las 12.',
    en: 'Numbers in brackets = the day before a Sunday or public holiday, usually Saturday. Example: "(8–14)" applies on an ordinary Saturday at 12.' },
  b2_31: {
    sv: 'Röda siffror = söndagar och helgdagar. Exempel: röda "10–16" gäller på juldagen och en vanlig söndag.',
    es: 'Números rojos = domingos y festivos. Ejemplo: "10–16" en rojo rige el día de Navidad y un domingo normal.',
    en: 'Red numbers = Sundays and public holidays. Example: red "10–16" applies on Christmas Day and on an ordinary Sunday.' },
  b15_05: {
    sv: 'Lördag är "dagen före söndag", och den visas med siffror inom parentes, inte svarta utan parentes. Därför gäller inte "2 tim 8–17" på lördagen. Exempel: står det också "(9–15)" gäller den tiden på lördag.',
    es: 'El sábado es "la víspera del domingo" y se indica con números entre paréntesis, no con negros sin paréntesis. Por eso "2 tim 8–17" no rige el sábado. Ejemplo: si también pone "(9–15)", ese horario sí rige el sábado.',
    en: 'Saturday is "the day before Sunday", shown with numbers in brackets, not black numbers without them. So "2 tim 8–17" does not apply on Saturday. Example: if it also says "(9–15)", that time does apply on Saturday.' },
  ph_20: {
    sv: 'Två saker gäller samtidigt: du betalar (Avgift) och du får stå högst 2 timmar. Svarta siffror betyder vanliga vardagar. Exempel: en tisdag klockan 10 betalar du i automaten eller appen och flyttar bilen inom 2 timmar.',
    es: 'Se aplican dos cosas a la vez: pagas (Avgift) y como mucho 2 horas. Los números negros indican días laborables normales. Ejemplo: un martes a las 10 pagas en la máquina o en la app y mueves el coche antes de 2 horas.',
    en: 'Two things apply at once: you pay (Avgift) and you may stay at most 2 hours. Black numbers mean ordinary weekdays. Example: on a Tuesday at 10 you pay at the machine or in the app and move the car within 2 hours.' },
  // Omkörning
  q42: {
    sv: 'Du kör om på vänster sida. Undantaget är när bilen framför svänger vänster. Exempel: bilen framför står och blinkar vänster vid en korsning. Du passerar till höger.',
    es: 'Se adelanta por la izquierda. La excepción es cuando el de delante gira a la izquierda. Ejemplo: el coche de delante espera con el intermitente izquierdo en un cruce. Lo pasas por la derecha.',
    en: 'You overtake on the left. The exception is when the car ahead is turning left. Example: the car ahead is waiting with its left indicator on at a junction. You pass it on the right.' },
  b1_80: {
    sv: 'Höger sida är bara okej när bilen framför svänger vänster eller tydligt ska göra det. Exempel: en bil har blinkat vänster och ställt sig mot mitten för att svänga in på en gård. Du får passera till höger.',
    es: 'Por la derecha solo cuando el de delante gira a la izquierda o se ve claramente que va a hacerlo. Ejemplo: un coche ha puesto el intermitente izquierdo y se ha pegado al centro para entrar en una finca. Puedes pasarlo por la derecha.',
    en: 'The right side is only OK when the car ahead turns left or clearly is about to. Example: a car has signalled left and moved to the centre to turn into a driveway. You may pass it on the right.' },
  q43: {
    sv: 'Bilen du kör om kan dölja en person som ska gå över, och du ser den inte förrän det är för sent. Exempel: bilen framför saktar in före ett övergångsställe. Kör inte förbi den; den kan stanna för någon du inte ser.',
    es: 'El coche que adelantas puede tapar a alguien que va a cruzar, y no lo verás hasta que sea tarde. Ejemplo: el coche de delante frena antes de un paso de peatones. No lo pases: puede estar parando por alguien que no ves.',
    en: 'The car you overtake can hide someone about to cross, and you will not see them until too late. Example: the car ahead slows before a zebra crossing. Do not pass it: it may be stopping for someone you cannot see.' },
  q48: {
    sv: 'Gör det lätt för den som kör om dig: öka inte farten och håll till höger. Exempel: en bil har lagt sig bredvid dig på landsvägen. Du håller farten eller släpper lite på gasen.',
    es: 'Pónselo fácil a quien te adelanta: no aceleres y mantente a la derecha. Ejemplo: en la carretera un coche se ha puesto a tu lado. Mantienes la velocidad o levantas un poco el pie.',
    en: 'Make it easy for whoever overtakes you: do not speed up and keep right. Example: a car has pulled alongside you on a country road. You hold your speed or ease off a little.' },
  b13_01: {
    sv: 'Om bilen bakom redan har börjat köra om dig får du vänta. Två omkörningar samtidigt kan sluta i en krock. Exempel: du ska precis dra ut, men i spegeln ser du att bilen bakom redan ligger i vänster fält. Vänta tills den har passerat.',
    es: 'Si el de detrás ya ha empezado a adelantarte, esperas. Dos adelantamientos a la vez pueden acabar en choque. Ejemplo: vas a salir, pero en el retrovisor ves que el de detrás ya va por el carril izquierdo. Espera a que pase.',
    en: 'If the car behind has already started overtaking you, you wait. Two overtakes at once can end in a crash. Example: you are about to pull out, but the mirror shows the car behind already in the left lane. Wait until it has passed.' },
  b13_02: {
    sv: 'Bilen framför blinkar vänster, så den ska själv ut till vänster. Om du också drar ut kör ni in i varandra. Exempel: bilen framför blinkar för att köra om en traktor. Vänta bakom tills den är klar.',
    es: 'El de delante pone el intermitente izquierdo porque va a salir él a la izquierda. Si sales tú también, chocáis. Ejemplo: el coche de delante señaliza para adelantar a un tractor. Espera detrás hasta que termine.',
    en: 'The car ahead is signalling left because it is moving left itself. If you pull out too, you collide. Example: the car ahead signals to overtake a tractor. Wait behind it until it is done.' },
  b13_08: {
    sv: 'Vid ett krön ser du inte vad som kommer emot dig, så du får inte lägga dig i mötande körfält. Undantag: cyklar, mopeder och motorcyklar utan sidvagn får köras om, men bara om det sker utan fara. Exempel: en traktor före krönet får du inte köra om, men en cyklist kan du passera med god marginal om det är säkert.',
    es: 'En un cambio de rasante no ves lo que viene de frente, así que no puedes meterte en el carril contrario. Excepción: bicis, ciclomotores y motos sin sidecar sí se pueden adelantar, pero solo sin peligro. Ejemplo: a un tractor antes de la cima no lo adelantas; a un ciclista puedes pasarlo con margen si es seguro.',
    en: 'At a hill crest you cannot see what is coming, so you must not use the oncoming lane. Exception: bicycles, mopeds and motorcycles without a sidecar may be overtaken, but only if it is safe. Example: before the crest you must not overtake a tractor, but you may pass a cyclist with a good margin if it is safe.' },
  b19_03: {
    sv: 'Skylten tar bort ett förbud, men linjen är ett eget förbud. Båda måste vara "okej" innan du får köra om. Exempel: efter skylten är mittlinjen heldragen i 200 m till. Vänta tills den blir streckad.',
    es: 'La señal quita una prohibición, pero la línea es otra prohibición distinta. Las dos tienen que permitirlo antes de adelantar. Ejemplo: tras la señal, la línea central sigue continua 200 m más. Espera a que sea discontinua.',
    en: 'The sign lifts one ban, but the line is a separate ban. Both must allow it before you overtake. Example: after the sign the centre line stays solid for another 200 m. Wait until it becomes broken.' },
});
