// "No lo entiendo", part 2: more simpler explanations, same format as simple.js ({ sv, es, en } per question id).
// Each text only restates the rule already verified in the question's own explanation (same source and paragraph),
// in plain words plus an everyday example. Kept in its own file so question batches and explanations do not collide.
// Rule of thumb for new entries: no new facts here; if the rule needs a fact the question does not cite, check it first.
window.KF_SIMPLE = Object.assign(window.KF_SIMPLE || {}, {
  // ---------- Korsningar, signaler, företräde (lv 4) ----------
  q26: {
    sv: 'Den som svänger vänster korsar de mötandes väg, så den som svänger får vänta. Exempel: du blinkar vänster i en korsning och en bil kommer emot dig rakt fram. Stanna i korsningen och sväng när den har kört förbi.',
    es: 'Quien gira a la izquierda cruza el camino de los que vienen de frente, así que el que gira espera. Ejemplo: pones el intermitente izquierdo en un cruce y viene un coche de frente que sigue recto. Espera y gira cuando haya pasado.',
    en: 'Turning left crosses the path of oncoming cars, so the one turning waits. Example: you signal left at a junction and a car comes towards you going straight on. Wait and turn once it has passed.' },
  b2_01: {
    sv: 'Grönt betyder "du får köra", inte "ingen annan är i vägen". De mötande har också grönt och kör rakt fram. Exempel: vid grönt ljus står du i korsningen och väntar på en lucka bland de mötande innan du svänger vänster.',
    es: 'El verde significa "puedes pasar", no "no hay nadie en tu camino". Los que vienen de frente también tienen verde y siguen recto. Ejemplo: con el semáforo en verde te quedas en el cruce esperando un hueco entre los que vienen antes de girar a la izquierda.',
    en: 'Green means "you may go", not "nobody is in your way". Oncoming cars also have green and go straight on. Example: on green you wait in the junction for a gap in the oncoming traffic before turning left.' },
  b5_30: {
    sv: 'Huvudleden gör dig "viktigare" än bilar från sidovägarna, men inte än de mötande. Svänger du vänster gäller samma sak som överallt: vänta på mötande. Exempel: du kör på en stor väg med huvudledsmärke och ska svänga vänster in till en by. Släpp förbi bilen som kommer emot dig först.',
    es: 'La vía principal te da preferencia frente a los coches de las calles laterales, pero no frente a los que vienen de frente. Si giras a la izquierda pasa lo de siempre: esperas a los que vienen. Ejemplo: vas por una carretera con la señal de vía principal y giras a la izquierda hacia un pueblo. Primero deja pasar al coche que viene de frente.',
    en: 'The main road makes you "more important" than cars from side roads, but not than oncoming cars. If you turn left the usual rule applies: wait for oncoming traffic. Example: you drive on a main road with the priority sign and turn left into a village. Let the car coming towards you pass first.' },
  q27: {
    sv: 'Ett obevakat övergångsställe har inga ljus, så du ska släppa fram den som är på väg ut, inte bara den som redan går. Exempel: en kille står vid kanten och tittar över gatan. Sakta in och stanna så att han kan gå.',
    es: 'Un paso de peatones sin semáforo no tiene luces, así que debes dejar pasar a quien está a punto de cruzar, no solo a quien ya cruza. Ejemplo: un chico espera en el bordillo mirando la calle. Frena y para para que pueda cruzar.',
    en: 'An uncontrolled crossing has no lights, so you must let through anyone about to step out, not only those already crossing. Example: a boy is standing at the kerb looking across the street. Slow down and stop so he can cross.' },
  ph_02: {
    sv: 'Det blå märket med en gående visar ett övergångsställe utan ljus. Den som står vid kanten och ska gå över får gå först. Exempel: en mamma med barnvagn står vid kanten. Sänk farten i god tid och stanna, så slipper du tvärbromsa.',
    es: 'La señal azul con un peatón indica un paso sin semáforo. Quien está en el bordillo para cruzar pasa primero. Ejemplo: una madre con un carrito espera en el bordillo. Baja la velocidad con tiempo y para, así no tienes que frenar de golpe.',
    en: 'The blue sign with a walking person shows a crossing without lights. Whoever is at the kerb about to cross goes first. Example: a mother with a pram is waiting at the kerb. Slow down in good time and stop, so you never need to brake hard.' },
  b3_39: {
    sv: 'Om bilen bredvid står still vid ett övergångsställe har den troligen stannat för någon du inte ser. Exempel: en buss står still vid övergångsstället i fältet bredvid. Bakom den kan ett barn springa ut. Sakta in och var redo att stanna.',
    es: 'Si el coche de al lado está parado ante un paso de peatones, seguramente ha parado por alguien que tú no ves. Ejemplo: un autobús está parado ante el paso en el carril de al lado. Por detrás puede salir un niño corriendo. Frena y prepárate para parar.',
    en: 'If the car next to you has stopped at a crossing, it has probably stopped for someone you cannot see. Example: a bus is standing at the crossing in the next lane. A child could run out from behind it. Slow down and be ready to stop.' },
  q28: {
    sv: 'Blåljus och siren betyder att någon behöver hjälp nu. Gör det lätt för dem att komma fram: åt sidan och sakta in. Exempel: en ambulans kommer bakifrån på en tvåfilig gata. Blinka, flytta dig åt höger och sänk farten tills den har passerat.',
    es: 'Luces azules y sirena significan que alguien necesita ayuda ya. Ponles fácil pasar: apártate y reduce la velocidad. Ejemplo: una ambulancia viene por detrás en una calle de dos carriles. Pon el intermitente, échate a la derecha y frena hasta que pase.',
    en: 'Blue lights and a siren mean someone needs help right now. Make it easy for them to get through: move aside and slow down. Example: an ambulance comes up behind you on a two-lane street. Signal, move to the right and slow down until it has passed.' },
  b5_33: {
    sv: 'Du ska ge plats, men utan att orsaka en ny olycka. Exempel: du står först vid rött och en brandbil kommer bakifrån. Rulla försiktigt åt sidan om det går. Kör inte rakt ut i korsningen mot tvärgående trafik.',
    es: 'Debes dejar sitio, pero sin causar otro accidente. Ejemplo: estás el primero en un semáforo en rojo y llega un camión de bomberos por detrás. Apártate con cuidado si puedes. No te metas de golpe en el cruce delante del tráfico que cruza.',
    en: 'You must make room, but without causing another accident. Example: you are first at a red light and a fire engine comes from behind. Edge carefully to the side if you can. Do not shoot out into the junction in front of crossing traffic.' },
  b7_24: {
    sv: 'Grönt ljus är mindre viktigt än ett utryckningsfordon som larmar. Exempel: du får grönt, men en polisbil med siren är på väg in i korsningen från vänster. Stå kvar tills den har kört förbi.',
    es: 'Un vehículo de emergencia con la sirena puesta va antes que tu semáforo verde. Ejemplo: se te pone verde, pero un coche de policía con sirena está entrando en el cruce por la izquierda. Quédate parado hasta que haya pasado.',
    en: 'An emergency vehicle with its siren on beats your green light. Example: your light turns green, but a police car with its siren is entering the junction from the left. Stay where you are until it has gone through.' },
  b4_21: {
    sv: 'Tänk: "larm och tåg går alltid före". Ett tåg kan inte väja och ett utryckningsfordon har bråttom. Exempel: oavsett skyltar stannar du för ett tåg vid övergången och kör åt sidan för en ambulans med siren.',
    es: 'Piensa: "las emergencias y el tren siempre primero". Un tren no puede esquivar y una ambulancia tiene prisa. Ejemplo: haya las señales que haya, paras ante el tren en el paso a nivel y te apartas para una ambulancia con sirena.',
    en: 'Think: "emergencies and trains always first". A train cannot swerve and an ambulance is in a hurry. Example: whatever the signs say, you stop for a train at the crossing and pull aside for an ambulance with its siren on.' },
  q30: {
    sv: 'När du svänger kör du över cykelbanan, och cyklisten som fortsätter rakt fram har företräde. Exempel: du ska svänga höger in på en gata och en cyklist kommer bakifrån på cykelbanan. Titta över axeln (döda vinkeln) och släpp fram cyklisten först.',
    es: 'Al girar cruzas el carril bici, y el ciclista que sigue recto tiene preferencia. Ejemplo: vas a girar a la derecha y por el carril bici viene un ciclista por detrás. Mira por encima del hombro (ángulo muerto) y déjalo pasar primero.',
    en: 'When you turn you cross the cycle lane, and the cyclist going straight on has priority. Example: you are turning right into a street and a cyclist comes up behind you on the cycle lane. Look over your shoulder (blind spot) and let the cyclist pass first.' },
  b2_02: {
    sv: 'Grönt för dig betyder ofta grönt för de gående också. De har företräde när du svänger in över övergångsstället. Exempel: du svänger höger vid grönt och en grupp går över gatan du svänger in på. Vänta tills de har gått förbi.',
    es: 'Tu verde suele ser también el verde de los peatones. Tienen preferencia cuando giras y cruzas su paso. Ejemplo: giras a la derecha con verde y un grupo está cruzando la calle a la que entras. Espera a que hayan pasado.',
    en: 'Your green is often the pedestrians green as well. They have priority when you turn across their crossing. Example: you turn right on green and a group is crossing the street you are turning into. Wait until they have passed.' },
  b2_14: {
    sv: 'En cykelöverfart är som ett övergångsställe för cyklister. Den som är på väg ut på den får köra först. Exempel: en tjej på cykel saktar in vid överfarten och ska korsa. Stanna och låt henne cykla över.',
    es: 'Un paso para bicis es como un paso de peatones para ciclistas. Quien está a punto de cruzar pasa primero. Ejemplo: una chica en bici llega al paso y va a cruzar. Para y déjala pasar.',
    en: 'A cycle crossing is like a zebra crossing for cyclists. Whoever is about to ride out on it goes first. Example: a girl on a bike reaches the crossing and is about to cross. Stop and let her ride over.' },
  b11_03: {
    sv: 'Märket visar en cykelöverfart. Där väjer du för cyklister (och moped klass II) som är på eller just ska ut på den. Exempel: en cyklist står still vid kanten och tittar mot dig. Hen ska ut, så du stannar.',
    es: 'La señal indica un paso para bicis. Ahí cedes el paso a ciclistas (y ciclomotores clase II) que están cruzando o a punto de cruzar. Ejemplo: un ciclista espera en el borde mirándote. Va a cruzar, así que paras.',
    en: 'The sign shows a cycle crossing. There you give way to cyclists (and class II mopeds) on it or just about to ride onto it. Example: a cyclist is waiting at the edge looking at you. They are about to cross, so you stop.' },
  b5_28: {
    sv: 'Även när du lämnar en cirkulationsplats gäller cykelöverfarten: cyklisten kör först. Exempel: du blinkar höger ut ur rondellen och en cyklist är på väg över utfarten. Stanna före överfarten och låt hen cykla klart.',
    es: 'También al salir de una rotonda el paso para bicis cuenta: el ciclista va primero. Ejemplo: pones el intermitente para salir de la rotonda y un ciclista va a cruzar la salida. Para antes del paso y déjalo terminar.',
    en: 'Even when you leave a roundabout the cycle crossing counts: the cyclist goes first. Example: you signal to leave the roundabout and a cyclist is about to cross the exit. Stop before the crossing and let them finish.' },
  b6_32: {
    sv: 'Du korsar två saker: först de mötandes körfält, sedan cykelbanan. Båda har företräde mot dig. Exempel: du ska svänga vänster in till en bensinmack. Vänta på mötande bilar, och sedan på cyklisten på cykelbanan.',
    es: 'Cruzas dos cosas: primero el carril de los que vienen de frente y luego el carril bici. Los dos tienen preferencia sobre ti. Ejemplo: vas a girar a la izquierda hacia una gasolinera. Espera a los coches de frente y después al ciclista del carril bici.',
    en: 'You cross two things: first the oncoming lane, then the cycle lane. Both have priority over you. Example: you are turning left into a petrol station. Wait for oncoming cars, then for the cyclist on the cycle lane.' },
  b7_11: {
    sv: 'När du kör ut från en tomt eller gård är du den som väjer, för alla. Den som går på trottoaren kommer först. Exempel: du backar ut från grannens uppfart och en pojke går förbi på trottoaren. Vänta tills han har gått förbi.',
    es: 'Cuando sales de una finca o un patio eres tú quien cede, a todos. Quien va por la acera va primero. Ejemplo: sales del garaje del vecino y un niño pasa por la acera. Espera a que haya pasado.',
    en: 'When you drive out of a property or yard you give way to everyone. Whoever is walking on the pavement goes first. Example: you are leaving the driveway next door and a boy is walking past on the pavement. Wait until he has passed.' },
  b2_13: {
    sv: 'Gångfartsområden, gågator och cykelbanor är "långsamma platser". Kör du ut från en sådan till en vanlig gata väjer du. Exempel: du kör ut från ett gångfartsområde vid ett torg. Bilarna på gatan kör först.',
    es: 'Las zonas a paso de peatón, las calles peatonales y los carriles bici son "sitios lentos". Si sales de uno a una calle normal, cedes el paso. Ejemplo: sales de una zona a paso de peatón junto a una plaza. Los coches de la calle pasan primero.',
    en: 'Walking-speed areas, pedestrian streets and cycle tracks are "slow places". When you drive out of one onto a normal street you give way. Example: you leave a walking-speed area by a square. Cars on the street go first.' },
  b20_04: {
    sv: 'Märket visar att gågatan slutar. Den som kommer ut från en gågata väjer, även om högerregeln annars hade gett dig företräde. Exempel: en bil kommer från vänster på gatan. Den kör ändå först.',
    es: 'La señal indica que termina la calle peatonal. Quien sale de una calle peatonal cede el paso, aunque la prioridad a la derecha te lo diera a ti. Ejemplo: por la calle viene un coche por tu izquierda. Igualmente pasa él primero.',
    en: 'The sign shows the pedestrian street ends. Whoever comes out of a pedestrian street gives way, even where the right-hand rule would have given you priority. Example: a car comes from your left on the street. It still goes first.' },
  q32: {
    sv: 'Gult betyder "stanna", inte "skynda dig". Bara om du är så nära att du inte hinner stanna säkert kör du vidare. Exempel: du är 50 m från ljuset när det slår om till gult. Bromsa lugnt och stanna.',
    es: 'El ámbar significa "para", no "date prisa". Solo si estás tan cerca que no puedes parar con seguridad, sigues. Ejemplo: estás a 50 m del semáforo cuando cambia a ámbar. Frena con calma y para.',
    en: 'Amber means "stop", not "hurry up". Only if you are so close that you cannot stop safely do you go on. Example: you are 50 m from the light when it turns amber. Brake calmly and stop.' },
  b2_05: {
    sv: 'Rött + gult är som en nedräkning: grönt kommer strax, men just nu är det fortfarande rött. Exempel: gult tänds bredvid det röda. Gör dig redo, men börja inte rulla förrän det blir grönt.',
    es: 'Rojo + ámbar es como una cuenta atrás: viene el verde, pero ahora sigue siendo rojo. Ejemplo: se enciende el ámbar junto al rojo. Prepárate, pero no avances hasta que se ponga verde.',
    en: 'Red + amber is like a countdown: green is coming, but right now it is still red. Example: amber lights up next to the red. Get ready, but do not move until it turns green.' },
  b5_20: {
    sv: 'Ordningen är en cirkel: rött, rött+gult (gör dig redo), grönt, gult (stanna), rött. Exempel: ser du bara gult vet du att rött kommer härnäst. Ser du rött+gult kommer grönt.',
    es: 'El orden es un círculo: rojo, rojo+ámbar (prepárate), verde, ámbar (para), rojo. Ejemplo: si ves solo ámbar, lo siguiente es rojo. Si ves rojo+ámbar, lo siguiente es verde.',
    en: 'The order is a circle: red, red+amber (get ready), green, amber (stop), red. Example: if you see amber alone, red comes next. If you see red+amber, green comes next.' },
  b2_06: {
    sv: 'Den gröna pilen är som ett eget grönt ljus bara för den riktningen. Exempel: du ska svänga höger och den gröna högerpilen lyser fast huvudljuset är rött. Du får svänga, men titta efter gående.',
    es: 'La flecha verde es como un semáforo verde solo para esa dirección. Ejemplo: vas a girar a la derecha y la flecha verde está encendida aunque el semáforo principal esté en rojo. Puedes girar, pero mira si hay peatones.',
    en: 'The green arrow is like a green light just for that direction. Example: you are turning right and the green right arrow is lit although the main light is red. You may turn, but look out for pedestrians.' },
  b5_17: {
    sv: 'Varje trafikant följer sin egen signal. Cykelsignalen har en cykel i lampan och gäller bara cyklister (och moped klass II). Exempel: cyklisten bredvid dig får grönt och cyklar. Du har fortfarande rött och står kvar.',
    es: 'Cada uno sigue su propio semáforo. El semáforo para bicis lleva una bici en la luz y es solo para ciclistas (y ciclomotores clase II). Ejemplo: el ciclista de al lado tiene verde y arranca. Tú sigues en rojo y esperas.',
    en: 'Everyone follows their own signal. The cycle signal has a bicycle in the lamp and is only for cyclists (and class II mopeds). Example: the cyclist next to you gets green and rides off. You still have red and wait.' },
  b5_16: {
    sv: 'Vita streck och bokstäver i en signal är för bussar i linjetrafik och spårvagnar, inte för dig. Exempel: den vita signalen visar ett lodrätt streck, men din vanliga lampa är röd. Du väntar.',
    es: 'Las rayas y letras blancas en un semáforo son para autobuses de línea y tranvías, no para ti. Ejemplo: la señal blanca muestra una raya vertical, pero tu semáforo normal está en rojo. Esperas.',
    en: 'White bars and letters in a signal are for scheduled buses and trams, not for you. Example: the white signal shows a vertical bar, but your normal light is red. You wait.' },
  b2_04: {
    sv: 'En polis på plats ser vad som händer just nu, så polisens tecken går före ljus, skyltar och regler. Exempel: ljuset är rött men polisen vinkar fram dig. Kör, försiktigt, som polisen visar.',
    es: 'Un policía en el cruce ve lo que pasa en ese momento, así que sus gestos van antes que semáforos, señales y normas. Ejemplo: el semáforo está en rojo pero el policía te hace señas para que pases. Pasa con cuidado como te indica.',
    en: 'A police officer on the spot sees what is happening right now, so their signals beat lights, signs and rules. Example: the light is red but the officer waves you on. Go, carefully, as they show you.' },
  b2_17: {
    sv: 'Blinkande grönt för gående betyder "snart rött". Som förare ska du räkna med att någon springer över i sista sekund. Exempel: den gröna gubben blinkar och en tonåring springer mot övergångsstället. Var redo att stanna.',
    es: 'El verde parpadeante para peatones significa "pronto rojo". Como conductor, cuenta con que alguien cruce corriendo en el último segundo. Ejemplo: el muñeco verde parpadea y un adolescente corre hacia el paso. Prepárate para parar.',
    en: 'Flashing green for pedestrians means "red soon". As a driver, expect someone to run across at the last second. Example: the green man is flashing and a teenager runs towards the crossing. Be ready to stop.' },
  b5_18: {
    sv: 'Den som redan är ute på gatan ska gå klart, och du ska vänta på hen även om du får grönt. Exempel: en äldre man är mitt på gatan när det slår om. Du får grönt, men du väntar tills han har kommit fram.',
    es: 'Quien ya está cruzando termina de cruzar, y tú le esperas aunque te pongas en verde. Ejemplo: un señor mayor está en mitad de la calle cuando cambia el semáforo. Te ponen verde, pero esperas a que llegue.',
    en: 'Anyone already out in the street finishes crossing, and you wait for them even when you get green. Example: an elderly man is halfway across when the light changes. You get green, but you wait until he has reached the other side.' },
  b5_19: {
    sv: 'Tickandet kommer från en ljudfyr. Den hjälper personer som ser dåligt att hitta övergångsstället. Exempel: hör du tickande, räkna med att någon med vit käpp kan vara på väg över.',
    es: 'El tic-tac viene de una baliza sonora. Ayuda a personas con poca visión a encontrar el paso de peatones. Ejemplo: si oyes el tic-tac, cuenta con que alguien con bastón blanco puede ir a cruzar.',
    en: 'The ticking comes from a sound beacon. It helps people with poor sight find the crossing. Example: if you hear ticking, expect that someone with a white cane may be about to cross.' },
  b2_08: {
    sv: 'Körfältssignaler fungerar som ett trafikljus för varje fält. Rött kryss = det här fältet är stängt. Exempel: i en tunnel lyser ett rött kryss över ditt fält, kanske står det en bil trasig längre fram. Byt fält i god tid.',
    es: 'Las señales de carril son como un semáforo para cada carril. Cruz roja = este carril está cerrado. Ejemplo: en un túnel hay una cruz roja sobre tu carril, quizá hay un coche averiado más adelante. Cambia de carril con tiempo.',
    en: 'Lane signals work like a traffic light for each lane. Red cross = this lane is closed. Example: in a tunnel a red cross shows over your lane, perhaps a car has broken down ahead. Change lanes in good time.' },
  b2_09: {
    sv: 'Den gula sneda pilen är en uppmaning: "flytta dig hit". Fältet du står i stängs snart. Exempel: på motorvägen visar skylten över ditt fält en gul pil åt vänster. Blinka och byt till vänster fält.',
    es: 'La flecha amarilla inclinada es un aviso: "muévete hacia aquí". Tu carril se va a cerrar pronto. Ejemplo: en la autopista el panel sobre tu carril muestra una flecha amarilla a la izquierda. Pon el intermitente y cámbiate al carril izquierdo.',
    en: 'The slanted amber arrow is an instruction: "move over this way". Your lane will close soon. Example: on the motorway the panel over your lane shows an amber arrow to the left. Signal and move into the left lane.' },
  b5_14: {
    sv: 'Blinkande rött är aldrig "kör försiktigt". Det betyder stopp, till exempel när en bro öppnas eller en brandbil ska ut. Exempel: vid en klaffbro börjar en röd lampa blinka. Stanna och vänta.',
    es: 'Un rojo intermitente nunca significa "pasa con cuidado". Significa parar, por ejemplo cuando se abre un puente o va a salir un camión de bomberos. Ejemplo: en un puente levadizo empieza a parpadear una luz roja. Para y espera.',
    en: 'Flashing red never means "go carefully". It means stop, for example when a bridge opens or a fire engine is about to come out. Example: at a lifting bridge a red light starts flashing. Stop and wait.' },
  b2_10: {
    sv: 'Rörliga bommar betyder att ett tåg kommer. Du får inte köra in när de går ned. Exempel: bommarna börjar sänkas när du är nära. Stanna, även om du "hade hunnit".',
    es: 'Si las barreras se mueven es que viene un tren. No puedes entrar mientras bajan. Ejemplo: las barreras empiezan a bajar cuando estás cerca. Para, aunque creas que "te daba tiempo".',
    en: 'Moving barriers mean a train is coming. You must not drive in while they come down. Example: the barriers start to drop as you get close. Stop, even if you think you "would have made it".' },
  b14_14: {
    sv: 'Även bommar på väg upp betyder "vänta". Ett andra tåg kan komma från andra hållet. Exempel: ett tåg har just passerat och bommarna lyfts. Vänta tills de är helt uppe och ljuset och ljudet har slutat.',
    es: 'Las barreras subiendo también significan "espera". Puede venir un segundo tren por el otro lado. Ejemplo: acaba de pasar un tren y las barreras suben. Espera a que estén arriba del todo y se apaguen la luz y el sonido.',
    en: 'Barriers going up also mean "wait". A second train may come from the other direction. Example: a train has just gone by and the barriers are lifting. Wait until they are fully up and the lights and sound have stopped.' },
  b14_15: {
    sv: 'Stanna med god marginal, före bommarna och signalerna, inte ute vid rälsen. Exempel: lamporna blinkar rött. Stanna en bit före bommen så att den kan gå ned och tåget får plats.',
    es: 'Para con buen margen, antes de las barreras y semáforos, no junto a las vías. Ejemplo: las luces parpadean en rojo. Para un poco antes de la barrera para que pueda bajar y el tren tenga sitio.',
    en: 'Stop with a good margin, before the barriers and lights, not next to the rails. Example: the lights flash red. Stop a little before the barrier so it can come down and the train has room.' },
  ph_13: {
    sv: 'Röda blinkande lampor vid en järnvägskorsning betyder att ett tåg kommer, även när det saknas bommar och du inte ser något tåg. Exempel: lamporna börjar blinka på en landsväg. Stanna och vänta tills de har slocknat. Ett tåg kan inte bromsa i tid.',
    es: 'Las luces rojas que parpadean en un paso a nivel significan que viene un tren, aunque no haya barreras y no veas ningún tren. Ejemplo: en una carretera empiezan a parpadear las luces. Para y espera a que se apaguen. Un tren no puede frenar a tiempo.',
    en: 'Flashing red lights at a level crossing mean a train is coming, even with no barriers and no train in sight. Example: on a country road the lights start flashing. Stop and wait until they go out. A train cannot brake in time.' },
  b2_11: {
    sv: 'Kör aldrig in på spåret om du inte är säker på att det finns plats efter det. Fastnar du på rälsen kan du inte komma undan om ett tåg kommer. Exempel: kön står still precis efter korsningen. Vänta före bommarna tills det finns en hel billängd ledigt efter.',
    es: 'Nunca entres en las vías si no estás seguro de que hay sitio después. Si te quedas parado encima, no podrás apartarte si viene un tren. Ejemplo: la cola está parada justo después del paso. Espera antes de las barreras hasta que haya un coche entero de hueco al otro lado.',
    en: 'Never drive onto the tracks unless you are sure there is room after them. If you get stuck on the rails you cannot get away if a train comes. Example: the queue is stopped just after the crossing. Wait before the barriers until there is a whole car length free beyond it.' },
  ph_11: {
    sv: 'Samma regel som alltid vid järnvägen: stanna aldrig på spåret. Exempel: kön på bilden rör sig långsamt. Stanna före korsningen och kör över först när du ser att du kommer hela vägen förbi.',
    es: 'La misma regla de siempre en el tren: nunca te quedes parado en las vías. Ejemplo: la cola de la foto avanza despacio. Para antes del paso y cruza solo cuando veas que puedes pasar del todo.',
    en: 'The usual railway rule: never stop on the tracks. Example: the queue in the photo is moving slowly. Stop before the crossing and only go over when you can see you will get all the way past.' },
  b5_32: {
    sv: 'Grönt hjälper inte om du blir stående mitt i korsningen och stänger vägen för andra. Exempel: kön efter korsningen står still. Vänta före stopplinjen tills det finns plats, annars blockerar du dem som får grönt efter dig.',
    es: 'El verde no sirve si te quedas parado en mitad del cruce cerrando el paso a los demás. Ejemplo: la cola después del cruce no avanza. Espera antes de la línea hasta que haya sitio; si no, bloqueas a los que tienen verde después de ti.',
    en: 'Green does not help if you end up stuck in the middle of the junction blocking others. Example: the queue after the junction is not moving. Wait before the stop line until there is room, or you block those who get green after you.' },
  b16_10: {
    sv: 'Tänk "gör inte korsningen till en parkering". Kör bara in om du ser att du kommer ut på andra sidan. Exempel: vid rusningstid står kön still på andra sidan. Stanna före korsningen även om du har grönt.',
    es: 'Piensa "no conviertas el cruce en un aparcamiento". Entra solo si ves que podrás salir por el otro lado. Ejemplo: en hora punta la cola está parada al otro lado. Para antes del cruce aunque tengas verde.',
    en: 'Think "do not turn the junction into a car park". Only drive in if you can see you will get out the other side. Example: at rush hour the queue on the far side is stopped. Stop before the junction even though you have green.' },
  b16_08: {
    sv: 'Andra ska tidigt kunna se att du tänker väja. Därför saktar du in i god tid, inte i sista sekunden. Exempel: du närmar dig en väjningslinje. Släpp gasen och bromsa mjukt långt innan, så att bilen på huvudvägen ser att du stannar.',
    es: 'Los demás tienen que ver pronto que vas a ceder el paso. Por eso frenas con tiempo, no en el último segundo. Ejemplo: te acercas a una línea de ceda el paso. Levanta el pie y frena suave con antelación, para que el coche de la vía principal vea que vas a parar.',
    en: 'Others must see early that you are going to give way. So you slow down in good time, not at the last second. Example: you approach a give-way line. Ease off and brake gently well before, so the car on the main road can see you will stop.' },
  b16_09: {
    sv: 'Stopplikt betyder att hjulen ska stå helt still. Finns ingen linje stannar du precis innan du kör ut på den korsande vägen, där du ser. Exempel: vid en STOPP-skylt på landet saknas linjen. Stanna vid vägkanten innan korsande väg, titta, och kör sedan.',
    es: 'La obligación de STOP significa que las ruedas deben pararse del todo. Si no hay línea, paras justo antes de entrar en la vía que cruzas, donde ves. Ejemplo: en el campo hay un STOP sin línea pintada. Para justo antes de la carretera que cruza, mira y luego sigue.',
    en: 'A stop duty means the wheels must come to a complete stop. If there is no line, you stop just before entering the crossing road, where you can see. Example: at a STOP sign in the countryside there is no line. Stop just before the crossing road, look, then go.' },
  b3_23: {
    sv: 'Om du inte ser, kan de andra inte heller se dig. Rulla fram långsamt tills du har sikt, och var beredd att stanna. Exempel: en häck skymmer åt höger när du ska ut från en sidogata. Krypkör fram en halvmeter i taget.',
    es: 'Si tú no ves, los demás tampoco te ven. Avanza despacio hasta tener visibilidad y prepárate para parar. Ejemplo: un seto tapa la vista a la derecha al salir de una calle. Avanza medio metro cada vez.',
    en: 'If you cannot see, others cannot see you either. Creep forward slowly until you can see, ready to stop. Example: a hedge blocks your view to the right as you pull out of a side street. Edge forward half a metre at a time.' },
  b3_37: {
    sv: 'Att du har rätt hjälper inte om någon annan gör fel. Var redo att bromsa. Exempel: du kör på huvudleden och en bil kommer fort mot korsningen från en sidoväg. Släpp gasen och ha foten nära bromsen tills du ser att den stannar.',
    es: 'Tener razón no sirve si otro se equivoca. Prepárate para frenar. Ejemplo: vas por la vía principal y un coche llega rápido al cruce desde una calle lateral. Levanta el pie y ten el pie cerca del freno hasta ver que para.',
    en: 'Being in the right does not help if someone else gets it wrong. Be ready to brake. Example: you are on the main road and a car is coming fast towards the junction from a side road. Ease off and keep your foot near the brake until you see it stop.' },
  b3_38: {
    sv: 'En motorcykel är smal och syns sämre, och det är svårt att se hur fort den kommer. Exempel: du ska svänga vänster och en motorcykel kommer emot dig. Den verkar långt bort, men vänta ändå tills den har passerat.',
    es: 'Una moto es estrecha y se ve peor, y es difícil calcular a qué velocidad viene. Ejemplo: vas a girar a la izquierda y viene una moto de frente. Parece lejos, pero espera igualmente a que pase.',
    en: 'A motorcycle is narrow and harder to see, and it is hard to judge how fast it is coming. Example: you are turning left and a motorcycle is coming towards you. It looks far away, but wait anyway until it has passed.' },
  b6_25: {
    sv: 'Alla svängar sker inte i korsningar. Folk svänger in till hus, mackar och parkeringar också. Exempel: bilen framför bromsar och blinkar höger mitt på en raksträcka. Den ska nog in på en tomt. Håll avstånd och sakta in.',
    es: 'No todos los giros son en cruces. La gente también entra en casas, gasolineras y aparcamientos. Ejemplo: el coche de delante frena y pone el intermitente derecho en plena recta. Seguramente entra en una finca. Guarda distancia y frena.',
    en: 'Not every turn happens at a junction. People also turn into houses, petrol stations and car parks. Example: the car ahead brakes and signals right on a straight stretch. It is probably turning into a property. Keep your distance and slow down.' },
  b6_26: {
    sv: 'Alla gör fel ibland, även du. Lämna utrymme så att ett misstag inte blir en olycka. Exempel: en bil har väjningsplikt mot dig. Räkna inte med att den stannar förrän du ser det.',
    es: 'Todo el mundo se equivoca a veces, también tú. Deja espacio para que un error no acabe en accidente. Ejemplo: un coche tiene que cederte el paso. No des por hecho que va a parar hasta que lo veas.',
    en: 'Everyone makes mistakes sometimes, you too. Leave room so a mistake does not become a crash. Example: a car has to give way to you. Do not assume it will stop until you see it.' },
  b7_12: {
    sv: 'En spårvagn är tung, går på räls och kan inte väja. Därför släpper du fram den, om inte en skylt säger att spårvagnen ska väja. Exempel: i en korsning utan skyltar kommer en spårvagn från vänster. Den kör först, högerregeln gäller inte här.',
    es: 'Un tranvía es pesado, va sobre raíles y no puede esquivar. Por eso le dejas pasar, salvo que una señal diga que es él quien cede. Ejemplo: en un cruce sin señales viene un tranvía por la izquierda. Pasa él primero; aquí no vale la prioridad a la derecha.',
    en: 'A tram is heavy, runs on rails and cannot swerve. So you let it through, unless a sign says the tram must give way. Example: at a junction with no signs a tram comes from the left. It goes first; the right-hand rule does not apply here.' },
  b2_18: {
    sv: 'Vid en hållplats utan refug kliver folk av rakt ut i gatan, där du kör. Stanna och låt dem gå. Exempel: spårvagnen står och dörrarna öppnas. Du stannar bredvid och väntar tills alla har gått upp på trottoaren.',
    es: 'En una parada sin isleta la gente baja directamente a la calle por donde tú pasas. Para y déjales pasar. Ejemplo: el tranvía está parado y se abren las puertas. Paras a su lado y esperas a que todos suban a la acera.',
    en: 'At a stop without an island, people step off straight into the street where you drive. Stop and let them walk. Example: the tram has stopped and the doors open. You stop alongside and wait until everyone is on the pavement.' },
  b2_19: {
    sv: 'Spårvagnen går oftast mitt i gatan. Därför kör du normalt om den på höger sida, som vid en vanlig omkörning åt andra hållet. Exempel: en spårvagn går långsamt i mitten. Passera den på höger sida.',
    es: 'El tranvía suele ir por el centro de la calle. Por eso normalmente lo adelantas por la derecha, al revés que un adelantamiento normal. Ejemplo: un tranvía va despacio por el centro. Pásalo por la derecha.',
    en: 'The tram usually runs in the middle of the street. So you normally overtake it on the right, the opposite of a normal overtake. Example: a tram is moving slowly in the middle. Pass it on the right.' },
  b4_17: {
    sv: 'Skidor, skridskor, sparkcykel eller en cykel man leder räknas som att gå. Personen följer samma regler som gående. Exempel: en person går bredvid sin cykel över ett övergångsställe. Hen är gående och du väjer.',
    es: 'Esquís, patines, patinete de empuje o una bici llevada de la mano cuentan como ir a pie. Sigue las mismas normas que un peatón. Ejemplo: una persona cruza un paso de peatones empujando su bici. Es peatón y le cedes el paso.',
    en: 'Skis, skates, a kick scooter or a bicycle being pushed count as walking. The person follows the same rules as pedestrians. Example: someone pushes their bike across a zebra crossing. They are a pedestrian and you give way.' },
  b4_18: {
    sv: 'Att dra någon på skidor eller kälke efter bilen är för farligt på vanlig väg. Det är bara tillåtet på enskild väg med lite trafik. Exempel: kompisen vill bli dragen på skidor efter bilen till sjön. Säg nej så länge ni är på allmän väg.',
    es: 'Llevar a alguien en esquís o trineo detrás del coche es demasiado peligroso en una carretera normal. Solo se permite en una vía privada con poco tráfico. Ejemplo: tu amigo quiere que le arrastres en esquís hasta el lago. Di que no mientras estéis en vía pública.',
    en: 'Towing someone on skis or a sledge behind the car is too dangerous on a normal road. It is only allowed on a private road with little traffic. Example: your friend wants to be towed on skis to the lake. Say no while you are on a public road.' },
  b4_19: {
    sv: 'Ett begravningståg ska få hålla ihop. Kör inte in i mellanrummen. Exempel: bilar med tänt ljus kör långsamt efter en likbil genom korsningen. Vänta tills sista bilen har passerat.',
    es: 'Un cortejo fúnebre debe poder ir junto. No te metas en los huecos. Ejemplo: varios coches con luces encendidas siguen despacio a un coche fúnebre por el cruce. Espera a que pase el último.',
    en: 'A funeral procession must be able to stay together. Do not cut into the gaps. Example: cars with lights on follow a hearse slowly through the junction. Wait until the last car has passed.' },
  b4_20: {
    sv: 'En grupp barn med vuxna ska få gå över tillsammans. Du får inte köra in mellan dem. Exempel: förskolebarn i reflexvästar går i en lång rad över gatan. Vänta tills hela raden har gått över.',
    es: 'Un grupo de niños con adultos tiene que poder cruzar junto. No puedes meterte entre ellos. Ejemplo: niños de guardería con chalecos reflectantes cruzan la calle en fila. Espera a que haya cruzado toda la fila.',
    en: 'A group of children with adults must be able to cross together. You must not drive in between them. Example: preschool children in hi-vis vests cross the street in a long line. Wait until the whole line is across.' },
  b9_32: {
    sv: 'Går man ensam på vänster sida ser man bilarna som kommer emot och kan kliva undan. Exempel: du går hem längs en landsväg på kvällen. Gå på vänster sida, med reflex, så att du ser bilarna och de ser dig.',
    es: 'Si vas solo por la izquierda ves los coches que vienen de frente y puedes apartarte. Ejemplo: vuelves a casa andando por una carretera de noche. Ve por la izquierda, con reflectante, para ver los coches y que te vean.',
    en: 'Walking alone on the left means you see the cars coming towards you and can step aside. Example: you walk home along a country road in the evening. Walk on the left, with a reflector, so you see the cars and they see you.' },
  b9_33: {
    sv: 'En ordnad grupp med ledare går på höger sida. En ensam person går till vänster. Exempel: en skolklass med lärare promenerar längs vägen. De går på höger sida, och du kör förbi med stor marginal.',
    es: 'Un grupo ordenado con monitor va por la derecha. Una persona sola va por la izquierda. Ejemplo: una clase con su profesora camina por el arcén. Van por la derecha y tú les pasas con mucho margen.',
    en: 'An organised group with a leader keeps to the right. A person alone walks on the left. Example: a school class with a teacher walks along the road. They keep to the right, and you pass with a wide margin.' },
  b11_01: {
    sv: 'Märket säger: "här väjer du för mötande". Vägen är för smal för två bilar. Exempel: före en smal bro ser du märket och en bil kör redan in på bron från andra hållet. Stanna och vänta tills den har kommit över.',
    es: 'La señal dice: "aquí cedes el paso a los que vienen de frente". La vía es demasiado estrecha para dos coches. Ejemplo: antes de un puente estrecho ves la señal y un coche ya entra en el puente por el otro lado. Para y espera a que cruce.',
    en: 'The sign says: "here you give way to oncoming traffic". The road is too narrow for two cars. Example: before a narrow bridge you see the sign and a car is already driving onto the bridge from the other side. Stop and wait until it is across.' },
  b11_02: {
    sv: 'Det här märket är det omvända: de som kommer emot ska väja för dig. Men kör ändå uppmärksamt. Exempel: vid en smal vägbit har du märket. En mötande bil borde stanna, men om den inte gör det bromsar du.',
    es: 'Esta señal es la contraria: los que vienen de frente te ceden el paso a ti. Pero conduce atento igualmente. Ejemplo: en un tramo estrecho tienes esta señal. Un coche de frente debería parar, pero si no lo hace, frenas.',
    en: 'This sign is the opposite: oncoming traffic gives way to you. But still drive carefully. Example: at a narrow stretch you have this sign. An oncoming car should stop, but if it does not, you brake.' },
  b15_03: {
    sv: 'Tavlan är en liten karta. Det breda strecket är vägen med företräde, även om den svänger. Står du på det smala strecket väjer du. Exempel: huvudvägen svänger vänster i korsningen och du kommer rakt fram på den smala vägen. Du väjer ändå för bilarna på den breda.',
    es: 'El panel es un pequeño mapa. La línea gruesa es la vía con preferencia, aunque gire. Si vas por la línea fina, cedes. Ejemplo: la vía principal gira a la izquierda en el cruce y tú llegas recto por la fina. Igualmente cedes a los coches de la gruesa.',
    en: 'The plate is a small map. The thick line is the road with priority, even where it bends. If you are on the thin line, you give way. Example: the main road turns left at the junction and you come straight on along the thin one. You still give way to cars on the thick one.' },
  b12_06: {
    sv: 'Är körfältet avgränsat med heldragen linje är pilen ett krav, inte ett tips. Exempel: du står i fältet med pil rakt fram och märker att du skulle ha svängt höger. Kör rakt fram och vänd senare. Välj fält i tid nästa gång.',
    es: 'Si el carril está separado con línea continua, la flecha es obligatoria, no un consejo. Ejemplo: estás en el carril con flecha recta y te das cuenta de que tenías que girar a la derecha. Sigue recto y da la vuelta después. La próxima vez elige carril con tiempo.',
    en: 'When the lane is bounded by solid lines, the arrow is a must, not a tip. Example: you are in the straight-ahead lane and realise you should have turned right. Go straight on and turn around later. Pick your lane in time next time.' },
  b12_07: {
    sv: 'Med streckade linjer är pilarna bara ett tips om vilket fält som passar. Du får fortfarande byta fält. Exempel: du står i fältet med vänsterpil men ska rakt fram. Linjerna är streckade, så du blinkar och byter fält försiktigt.',
    es: 'Con líneas discontinuas, las flechas son solo un consejo sobre qué carril conviene. Aún puedes cambiar. Ejemplo: estás en el carril con flecha a la izquierda pero vas recto. Las líneas son discontinuas, así que pones el intermitente y cambias con cuidado.',
    en: 'With broken lines the arrows are only a tip about which lane suits you. You may still change lanes. Example: you are in the left-arrow lane but going straight on. The lines are broken, so you signal and change lanes carefully.' },
  b12_08: {
    sv: 'Den böjda pilen betyder "byt fält nu", ofta för att fältet tar slut. Exempel: du ser en böjd pil i ditt fält före en avsmalning. Blinka och flytta dig så snart det går, vänta inte till sista metern.',
    es: 'La flecha curvada significa "cambia de carril ya", a menudo porque el carril se acaba. Ejemplo: ves una flecha curvada en tu carril antes de un estrechamiento. Pon el intermitente y cámbiate en cuanto puedas, no esperes al último metro.',
    en: 'The bent arrow means "change lanes now", often because the lane ends. Example: you see a bent arrow in your lane before the road narrows. Signal and move over as soon as you can, do not wait until the last metre.' },
  b12_09: {
    sv: 'Sneda pilar mellan körfälten är en varning: snart kommer en heldragen linje eller ett räcke. Är du mitt i en omkörning, avsluta den nu. Exempel: du är bredvid en lastbil och ser pilarna. Avbryt eller gör klart direkt och gå tillbaka till ditt fält.',
    es: 'Las flechas inclinadas entre carriles avisan: pronto habrá una línea continua o una barrera. Si estás adelantando, termina ya. Ejemplo: vas al lado de un camión y ves las flechas. Termina o abandona el adelantamiento y vuelve a tu carril.',
    en: 'Slanted arrows between the lanes are a warning: a solid line or a barrier is coming. If you are overtaking, finish now. Example: you are alongside a lorry and see the arrows. Complete or abandon the overtake at once and return to your lane.' },
  b12_10: {
    sv: 'Titta vilken linje som ligger närmast dig. Är det den streckade får du köra över båda, försiktigt. Exempel: på din sida är linjen streckad och vägen framåt är fri och överblickbar. Du får köra om med särskild försiktighet.',
    es: 'Mira qué línea tienes más cerca. Si es la discontinua, puedes cruzar las dos con cuidado. Ejemplo: de tu lado la línea es discontinua y la carretera está libre y con buena vista. Puedes adelantar con especial cuidado.',
    en: 'Look at which line is nearest to you. If it is the broken one, you may cross both, carefully. Example: on your side the line is broken and the road ahead is clear and visible. You may overtake with special care.' },
  b12_11: {
    sv: 'Den linje som ligger närmast dig bestämmer. Är den heldragen får du inte köra över. Exempel: de mötande har streckat och får köra om, men du har heldraget på din sida. Du stannar kvar i ditt fält.',
    es: 'Manda la línea que tienes más cerca. Si es continua, no puedes cruzarla. Ejemplo: los de enfrente tienen discontinua y pueden adelantar, pero tú tienes continua de tu lado. Te quedas en tu carril.',
    en: 'The line nearest to you decides. If it is solid, you must not cross it. Example: oncoming drivers have the broken line and may overtake, but you have the solid line on your side. You stay in your lane.' },
  b12_12: {
    sv: 'Heldragen kantlinje betyder att vägrenen är till för cyklister, mopeder klass I och långsamma fordon, inte för vanliga bilar. Exempel: en bil ligger tätt bakom dig. Kör inte ut på vägrenen. Håll din fart så kör den om när det går.',
    es: 'Una línea de borde continua significa que el arcén es para ciclistas, ciclomotores clase I y vehículos lentos, no para coches normales. Ejemplo: un coche va pegado detrás de ti. No te metas en el arcén. Sigue a tu ritmo y que adelante cuando pueda.',
    en: 'A solid edge line means the hard shoulder is for cyclists, class I mopeds and slow vehicles, not ordinary cars. Example: a car is close behind you. Do not drive onto the shoulder. Keep your speed and let it overtake when it can.' },
  b12_13: {
    sv: 'Är kantlinjen streckad får du tillfälligt köra ut på vägrenen för att släppa förbi någon, om det är säkert. Exempel: en snabbare bil ligger bakom dig på en bred landsväg. Kör ut lite på vägrenen, låt den köra om, och kör sedan tillbaka.',
    es: 'Si la línea de borde es discontinua, puedes usar el arcén un momento para dejar pasar a alguien, si es seguro. Ejemplo: un coche más rápido va detrás en una carretera ancha. Échate un poco al arcén, deja que adelante y vuelve a tu carril.',
    en: 'If the edge line is broken you may briefly use the shoulder to let someone pass, if it is safe. Example: a faster car is behind you on a wide country road. Move partly onto the shoulder, let it overtake, then move back.' },
  b13_10: {
    sv: 'Det är lättare för alla om du hjälper den som ska in: släpp lite gas eller öka lite så att den hittar en lucka. Exempel: en bil kör på påfarten bredvid dig. Sakta in lite så att den kan köra in framför dig.',
    es: 'Es más fácil para todos si ayudas al que quiere entrar: levanta un poco el pie o acelera un poco para que encuentre hueco. Ejemplo: un coche va por el carril de incorporación a tu lado. Reduce un poco para que pueda entrar delante de ti.',
    en: 'It is easier for everyone if you help the car joining: ease off or speed up a little so it finds a gap. Example: a car is on the slip road next to you. Slow down a little so it can pull in ahead of you.' },
  b13_12: {
    sv: 'Två bilar som svänger vänster från motsatt håll passerar normalt till vänster om varandra, alltså framför varandra, om det är säkert. Exempel: du och bilen mitt emot blinkar vänster. Ni svänger framför varandra, om ni ser att det går säkert.',
    es: 'Dos coches que giran a la izquierda desde lados opuestos suelen pasar por la izquierda uno del otro, es decir, por delante, si es seguro. Ejemplo: tú y el coche de enfrente ponéis el intermitente izquierdo. Giráis cada uno por delante del otro, si veis que es seguro.',
    en: 'Two cars turning left from opposite directions normally pass to the left of each other, that is, in front of each other, if it is safe. Example: you and the car opposite both signal left. You each turn in front of the other, if you can see it is safe.' },
  b16_11: {
    sv: 'Tänk: höger fält för höger, vänster fält för vänster. Byt i god tid så slipper du tvära körfältsbyten. Exempel: före korsningen finns två fält åt ditt håll och du ska svänga höger. Lägg dig i högra fältet redan innan kön.',
    es: 'Piensa: carril derecho para la derecha, izquierdo para la izquierda. Cámbiate con tiempo y evitarás cambios bruscos. Ejemplo: antes del cruce hay dos carriles en tu sentido y vas a girar a la derecha. Ponte en el derecho antes de llegar a la cola.',
    en: 'Think: right lane for right, left lane for left. Move over in good time to avoid sudden lane changes. Example: before the junction there are two lanes your way and you will turn right. Get into the right lane before you reach the queue.' },
  b18_12: {
    sv: 'Normalt passerar du en refug på höger sida, så att du inte hamnar i mötande körfält. På en enkelriktad gata finns inga mötande, så båda sidorna går bra om ingen skylt säger annat. Exempel: på en enkelriktad gata står en refug i mitten. Du får välja sida.',
    es: 'Normalmente pasas una isleta por su derecha para no meterte en el carril contrario. En una calle de sentido único no viene nadie de frente, así que puedes pasar por los dos lados si no hay señal que diga otra cosa. Ejemplo: en una calle de sentido único hay una isleta en el centro. Puedes elegir lado.',
    en: 'Normally you pass a traffic island on its right so you do not end up in the oncoming lane. On a one-way street nobody comes towards you, so either side is fine unless a sign says otherwise. Example: on a one-way street there is an island in the middle. You may choose the side.' },
  b19_12: {
    sv: 'Tavlan med rullstol betyder att platsen är för den som har parkeringstillstånd för rörelsehindrade. Att lämna bilen för ett ärende räknas som parkering, hur kort det än är. Exempel: du ska bara köpa mjölk. Välj en vanlig plats.',
    es: 'La placa con silla de ruedas significa que la plaza es para quien tiene permiso de aparcamiento para personas con movilidad reducida. Dejar el coche para un recado cuenta como aparcar, por corto que sea. Ejemplo: solo vas a comprar leche. Busca una plaza normal.',
    en: 'The plate with a wheelchair means the space is for people with a disabled parking permit. Leaving the car for an errand counts as parking, however short. Example: you are just buying milk. Choose an ordinary space.' },
  b19_13: {
    sv: 'Med parkeringstillstånd får man stå längre än skylten säger, men högst tre timmar, där den lokala regeln tillåter kortare tid. Tillståndet ska ligga synligt, och här åker mamma, som har tillståndet, med. Exempel: skylten säger 2 timmar. Med tillståndet får ni stå i 3.',
    es: 'Con el permiso de movilidad reducida se puede estar más tiempo del que dice la señal, pero como máximo tres horas, donde la norma local permite menos. El permiso debe verse, y aquí viaja tu madre, que es la titular. Ejemplo: la señal dice 2 horas. Con el permiso podéis estar 3.',
    en: 'With a disabled parking permit you may stay longer than the sign says, but at most three hours, where the local rule allows less. The permit must be visible, and here your mum, the holder, is travelling with you. Example: the sign says 2 hours. With the permit you may stay 3.' },
  b19_14: {
    sv: 'Parkeringstillståndet ger några extra rättigheter, bland annat att parkera högst tre timmar på en gågata. Exempel: du skjutsar din pappa som har tillståndet till en affär på gågatan. Ni får parkera där i högst tre timmar.',
    es: 'El permiso de movilidad reducida da algunos derechos extra, entre ellos aparcar hasta tres horas en una calle peatonal. Ejemplo: llevas a tu padre, que tiene el permiso, a una tienda de la calle peatonal. Podéis aparcar allí como máximo tres horas.',
    en: 'The disabled permit gives some extra rights, including parking for up to three hours on a pedestrian street. Example: you drive your dad, who has the permit, to a shop on the pedestrian street. You may park there for up to three hours.' },
  b19_15: {
    sv: 'Tillståndet gäller inte platser för ett visst ändamål, som en lastplats. Där får man bara stanna för att någon kliver i eller ur, eller för att lasta. Exempel: släpp av personen med tillståndet vid lastplatsen, och parkera sedan på en annan plats.',
    es: 'El permiso no vale en plazas con un uso concreto, como una zona de carga. Ahí solo puedes parar para que alguien suba o baje, o para cargar. Ejemplo: deja a la persona con permiso en la zona de carga y luego aparca en otro sitio.',
    en: 'The permit does not cover spaces with a special purpose, like a loading bay. There you may only stop to let someone in or out, or to load. Example: drop off the person with the permit at the loading bay, then park somewhere else.' },
  // ---------- Placering, körfält, omkörning, motorväg (lv 6) ----------
  q41: {
    sv: 'I Sverige kör vi på höger sida. Håll dig till höger så långt det passar, men inte så långt att du kommer för nära cyklister eller kanten. Exempel: på en smal landsväg håller du dig i höger del av ditt körfält, så att mötande får gott om plats.',
    es: 'En Suecia se circula por la derecha. Mantente a la derecha tanto como convenga, pero sin acercarte demasiado a ciclistas o al borde. Ejemplo: en una carretera estrecha vas por la parte derecha de tu carril, para que los que vienen tengan sitio.',
    en: 'In Sweden we drive on the right. Keep as far right as is sensible, but not so far that you get too close to cyclists or the edge. Example: on a narrow country road you keep to the right part of your lane, so oncoming traffic has plenty of room.' },
  q44: {
    sv: 'Blixtlåset: en bil från varje fält, i tur och ordning, precis som tänderna i ett blixtlås. Exempel: vid ett vägarbete går två fält ihop. Bilen i fältet bredvid ska in framför dig, sedan kör du, sedan nästa från andra fältet.',
    es: 'La cremallera: un coche de cada carril, por turnos, como los dientes de una cremallera. Ejemplo: en unas obras dos carriles se juntan. El coche del carril de al lado entra delante de ti, luego vas tú, luego el siguiente del otro carril.',
    en: 'The zip: one car from each lane in turn, just like the teeth of a zip. Example: at roadworks two lanes merge. The car in the next lane goes in ahead of you, then you, then the next one from the other lane.' },
  q45: {
    sv: 'På motorvägen kör alla fort åt samma håll. Någon som vänder eller backar kommer helt oväntat. Exempel: du missar avfarten. Backa aldrig på vägrenen, kör vidare till nästa avfart.',
    es: 'En la autopista todos van rápido en el mismo sentido. Alguien que da la vuelta o va marcha atrás aparece de forma totalmente inesperada. Ejemplo: te pasas la salida. Nunca vayas marcha atrás por el arcén; sigue hasta la siguiente salida.',
    en: 'On the motorway everyone drives fast in the same direction. Someone turning round or reversing is completely unexpected. Example: you miss your exit. Never reverse along the hard shoulder, drive on to the next exit.' },
  b1_62: {
    sv: 'Det känns jobbigt att missa avfarten, men det enda rätta är att köra till nästa. Vända, backa och köra över mittremsan är förbjudet. Exempel: GPS:en säger "sväng av nu" men du hann inte. Kör lugnt vidare några kilometer och vänd vid nästa avfart.',
    es: 'Pasarse la salida fastidia, pero lo único correcto es seguir hasta la siguiente. Dar la vuelta, ir marcha atrás o cruzar la mediana está prohibido. Ejemplo: el GPS dice "sal ahora" pero no te da tiempo. Sigue tranquilo unos kilómetros y cambia de sentido en la siguiente salida.',
    en: 'Missing your exit is annoying, but the only right move is to go on to the next one. Turning, reversing and crossing the central reserve are all banned. Example: the satnav says "exit now" but you are too late. Carry on calmly for a few kilometres and turn round at the next exit.' },
  q46: {
    sv: 'Motorvägen är för snabba motorfordon. Allt som inte får eller kan köra minst 40 km/h hör inte hemma där. Exempel: cyklar, mopeder klass I och A-traktorer får inte köra på motorvägen.',
    es: 'La autopista es para vehículos de motor rápidos. Lo que no puede o no debe ir al menos a 40 km/h no pinta nada allí. Ejemplo: bicis, ciclomotores clase I y tractores A no pueden ir por la autopista.',
    en: 'The motorway is for fast motor vehicles. Anything that may not or cannot do at least 40 km/h does not belong there. Example: bicycles, class I mopeds and A-tractors may not use the motorway.' },
  b5_22: {
    sv: 'En moped klass I går för långsamt för motorvägen och är uttryckligen förbjuden där. Exempel: din kompis med EU-moppe vill ta motorvägen till stan. Hen måste ta en annan väg.',
    es: 'Un ciclomotor clase I es demasiado lento para la autopista y está prohibido expresamente. Ejemplo: tu amigo con su ciclomotor quiere ir al centro por la autopista. Tiene que ir por otra carretera.',
    en: 'A class I moped is too slow for the motorway and is expressly banned there. Example: your friend on their moped wants to take the motorway into town. They have to use another road.' },
  b1_60: {
    sv: 'På motorvägen stannar du bara på markerade parkerings- eller rastplatser, eller om det är en riktig nödsituation. Exempel: du blir trött och vill sova en stund. Kör till nästa rastplats, inte ut på vägrenen.',
    es: 'En la autopista solo paras en aparcamientos o áreas de descanso señalizadas, o en una emergencia real. Ejemplo: te entra sueño y quieres descansar. Ve hasta el siguiente área de descanso, no al arcén.',
    en: 'On the motorway you only stop at marked parking or rest areas, or in a real emergency. Example: you feel tired and want a nap. Drive to the next rest area, not onto the hard shoulder.' },
  b1_63: {
    sv: 'En motortrafikled är som en "lillasyster" till motorvägen: samma regler om att inte vända, backa eller stanna. Men ofta finns mötande trafik utan mittremsa. Exempel: du kör på en motortrafikled och missar en avfart. Kör vidare, precis som på motorväg.',
    es: 'Una motortrafikled es como la "hermana pequeña" de la autopista: mismas normas de no dar la vuelta, no ir marcha atrás y no parar. Pero a menudo hay tráfico de frente sin mediana. Ejemplo: vas por una motortrafikled y te pasas una salida. Sigue, igual que en autopista.',
    en: 'An expressway (motortrafikled) is like the motorway’s little sister: the same rules on no turning, reversing or stopping. But there is often oncoming traffic with no central reserve. Example: you miss an exit on an expressway. Drive on, just as on a motorway.' },
  b1_61: {
    sv: 'Påfarten är till för att komma upp i samma fart som trafiken. Stanna inte där. Exempel: du kör på påfarten. Gasa upp till ungefär samma fart som bilarna i högerfältet, blinka och glid in i en lucka.',
    es: 'El carril de aceleración sirve para alcanzar la velocidad del tráfico. No pares ahí. Ejemplo: vas por la incorporación. Acelera hasta más o menos la velocidad de los coches del carril derecho, pon el intermitente y entra en un hueco.',
    en: 'The slip road is there to reach the same speed as the traffic. Do not stop there. Example: you are on the slip road. Speed up to about the speed of the cars in the right lane, signal and slide into a gap.' },
  b2_41: {
    sv: 'På snabba vägar är höger fält "hemma" och vänster fält bara för omkörning. Exempel: på motorvägen kör du om en lastbil i vänster fält och går sedan tillbaka till höger fält.',
    es: 'En vías rápidas, el carril derecho es "tu casa" y el izquierdo solo sirve para adelantar. Ejemplo: en la autopista adelantas a un camión por la izquierda y luego vuelves al carril derecho.',
    en: 'On fast roads the right lane is "home" and the left lane is only for overtaking. Example: on the motorway you overtake a lorry in the left lane and then go back to the right lane.' },
  b2_40: {
    sv: 'I stan, där gränsen är högst 70, får du välja det fält som passar bäst för vart du ska. Exempel: du ska svänga vänster om två kvarter. Lägg dig i vänster fält redan nu, det är tillåtet.',
    es: 'En ciudad, donde el límite es de 70 o menos, puedes elegir el carril que mejor te vaya para tu destino. Ejemplo: vas a girar a la izquierda dentro de dos manzanas. Ponte ya en el carril izquierdo; está permitido.',
    en: 'In town, where the limit is 70 or lower, you may choose the lane that best suits where you are going. Example: you are turning left in two blocks. Get into the left lane now; that is allowed.' },
  b2_42: {
    sv: 'Placera bilen där den ska svänga: höger kant för högersväng, mitten för vänstersväng. Då förstår alla vad du tänker göra. Exempel: du ska svänga höger in på en gata. Lägg dig nära högra kanten i god tid och kolla efter cyklister.',
    es: 'Coloca el coche hacia donde vas a girar: borde derecho para girar a la derecha, centro para la izquierda. Así todos entienden qué vas a hacer. Ejemplo: vas a girar a la derecha. Pégate al borde derecho con tiempo y vigila a los ciclistas.',
    en: 'Place the car where it will turn: right edge for a right turn, the middle for a left turn. Then everyone understands your plan. Example: you are turning right into a street. Move close to the right edge in good time and check for cyclists.' },
  b2_43: {
    sv: 'På en enkelriktad gata kommer ingen emot dig, så du ställer dig nära vänstra kanten före en vänstersväng. Exempel: på en enkelriktad gata i stan ska du svänga vänster. Lägg dig längst till vänster, så kan andra köra förbi på höger sida.',
    es: 'En una calle de sentido único no viene nadie de frente, así que te pegas al borde izquierdo antes de girar a la izquierda. Ejemplo: en una calle de sentido único vas a girar a la izquierda. Ponte lo más a la izquierda posible y los demás podrán pasar por tu derecha.',
    en: 'On a one-way street nobody comes towards you, so you move close to the left edge before a left turn. Example: on a one-way street in town you are turning left. Keep far left, and others can pass on your right.' },
  b2_44: {
    sv: 'En cyklist får svänga vänster i två steg: först rakt över korsningen längs högerkanten, sedan svänga över. Räkna med det. Exempel: en cyklist står stilla vid högerkanten på andra sidan korsningen. Hen väntar på att korsa åt vänster.',
    es: 'Un ciclista puede girar a la izquierda en dos pasos: primero cruza recto por el borde derecho y luego cruza hacia la izquierda. Cuenta con ello. Ejemplo: un ciclista está parado en el borde derecho al otro lado del cruce. Está esperando para cruzar a la izquierda.',
    en: 'A cyclist may turn left in two steps: first straight across the junction along the right edge, then across. Expect it. Example: a cyclist is waiting at the right edge on the far side of the junction. They are waiting to cross to the left.' },
  b2_45: {
    sv: 'Den som har hindret på sin sida är den som väntar. Exempel: en sopbil står på din sida av gatan och en bil kommer emot dig. Stanna bakom sopbilen och kör förbi när den mötande har passerat.',
    es: 'Quien tiene el obstáculo en su lado es quien espera. Ejemplo: un camión de la basura está parado en tu lado y viene un coche de frente. Para detrás del camión y pasa cuando haya pasado el otro.',
    en: 'Whoever has the obstacle on their side is the one who waits. Example: a bin lorry is standing on your side of the street and a car is coming the other way. Stop behind the lorry and go round once the oncoming car has passed.' },
  b2_46: {
    sv: 'Före ett backkrön ser du inte vad som kommer på andra sidan. Därför får du inte använda det mötande körfältet där. Exempel: en långsam bil kör uppför backen framför dig. Vänta tills du är över krönet och ser att vägen är fri.',
    es: 'Antes de un cambio de rasante no ves lo que viene por el otro lado. Por eso no puedes usar el carril contrario. Ejemplo: un coche lento sube la cuesta delante de ti. Espera a pasar la cima y ver que la vía está libre.',
    en: 'Before a hill crest you cannot see what is coming on the other side. So you must not use the oncoming lane there. Example: a slow car is going up the hill ahead of you. Wait until you are over the top and can see the road is clear.' },
  b2_47: {
    sv: 'Strax före en vanlig korsning kan någon svänga ut eller in. Därför är omkörning där normalt förbjuden. Undantag: korsningen har trafiksignaler, eller den korsande trafiken har väjnings- eller stopplikt. Exempel: framför en korsning utan skyltar blinkar bilen framför vänster. Kör inte om.',
    es: 'Justo antes de un cruce normal alguien puede salir o girar. Por eso adelantar ahí está normalmente prohibido. Excepciones: el cruce tiene semáforos, o el tráfico que cruza tiene ceda el paso o STOP. Ejemplo: antes de un cruce sin señales el coche de delante pone el intermitente izquierdo. No adelantes.',
    en: 'Just before an ordinary junction someone may pull out or turn. So overtaking there is normally banned. Exceptions: the junction has traffic lights, or crossing traffic has a give-way or stop duty. Example: before a junction with no signs the car ahead signals left. Do not overtake.' },
  b2_48: {
    sv: 'Vid en järnvägskorsning utan bommar eller ljus måste alla kunna se och stanna för tåget. Kör inte om där. Exempel: före en obevakad järnvägskorsning på landet kör en traktor framför dig. Vänta tills ni har kommit över spåret.',
    es: 'En un paso a nivel sin barreras ni luces todos tienen que poder ver el tren y parar. No adelantes ahí. Ejemplo: antes de un paso a nivel sin barreras en el campo va un tractor delante. Espera a haber cruzado las vías.',
    en: 'At a level crossing with no barriers or lights, everyone must be able to see the train and stop. Do not overtake there. Example: before an unguarded level crossing in the countryside there is a tractor ahead. Wait until you are both over the tracks.' },
  b2_49: {
    sv: 'Bilen framför kan sakta in för en cyklist som du inte ser. Kör du om just där kan du köra rakt på cyklisten. Exempel: före en cykelöverfart saktar bilen framför in. Kör inte om, sakta in du också.',
    es: 'El coche de delante puede frenar por un ciclista que tú no ves. Si adelantas justo ahí puedes atropellarlo. Ejemplo: antes de un paso para bicis el coche de delante frena. No adelantes; frena tú también.',
    en: 'The car ahead may be slowing for a cyclist you cannot see. If you overtake right there you could hit the cyclist. Example: before a cycle crossing the car ahead slows down. Do not overtake; slow down too.' },
  b2_50: {
    sv: 'Blinkers säger vad du vill göra, men ger dig ingen rätt att göra det. Du måste ändå se att det är fritt. Exempel: du blinkar vänster på motorvägen. Titta i spegeln och över axeln innan du byter. Kommer någon, vänta.',
    es: 'El intermitente dice lo que quieres hacer, pero no te da derecho a hacerlo. Tienes que comprobar que está libre. Ejemplo: pones el intermitente izquierdo en la autopista. Mira el retrovisor y por encima del hombro antes de cambiarte. Si viene alguien, espera.',
    en: 'Your indicator says what you want to do, but it gives you no right to do it. You must still see that it is clear. Example: you signal left on the motorway. Check your mirror and over your shoulder before moving. If someone is coming, wait.' },
  b5_25: {
    sv: 'Kom ihåg ordningen: spegel, blinka, död vinkel, byt mjukt. Exempel: du ska byta till vänster fält. Kolla spegeln, blinka, vrid huvudet och kolla döda vinkeln, och glid sedan över utan att någon behöver bromsa.',
    es: 'Recuerda el orden: espejo, intermitente, ángulo muerto, cambio suave. Ejemplo: vas a pasar al carril izquierdo. Mira el espejo, pon el intermitente, gira la cabeza para ver el ángulo muerto y cámbiate suavemente sin que nadie tenga que frenar.',
    en: 'Remember the order: mirror, signal, blind spot, move smoothly. Example: you are moving to the left lane. Check the mirror, signal, turn your head to check the blind spot, then glide over without anyone having to brake.' },
  b9_35: {
    sv: 'Blinka i god tid när du kör ut från kanten, så att andra vet vad du tänker göra. Men blinkersen ger dig inte rätt att köra ut före dem. Exempel: du står i en parkeringsficka. Blinka vänster, vänta på en lucka och kör ut först när det är fritt.',
    es: 'Pon el intermitente con tiempo al salir del borde, para que los demás sepan lo que vas a hacer. Pero no te da derecho a salir antes que ellos. Ejemplo: estás aparcado en una bahía. Pon el intermitente izquierdo, espera un hueco y sal cuando esté libre.',
    en: 'Signal in good time when pulling out from the kerb, so others know your plan. But the signal does not let you pull out ahead of them. Example: you are in a parking bay. Signal left, wait for a gap and pull out only when it is clear.' },
  b2_51: {
    sv: 'Signalhornet är en varning för fara, inte ett sätt att säga hej eller visa att du är arg. Exempel: ett barn är på väg att springa ut mellan två bilar. Tuta kort så att barnet stannar.',
    es: 'El claxon es un aviso de peligro, no una forma de saludar o enfadarse. Ejemplo: un niño está a punto de salir corriendo entre dos coches. Toca el claxon brevemente para que se pare.',
    en: 'The horn is a danger warning, not a way to say hello or show you are angry. Example: a child is about to run out between two cars. Give a short beep so the child stops.' },
  b2_52: {
    sv: 'På en 2+1-väg växlar det mellan ett och två körfält. Kör om där du har två fält, och ha tålamod när det blir ett. Exempel: en långsam bil ligger framför dig på enfältssträckan. Vänta lugnt, snart kommer en sträcka med två fält.',
    es: 'En una carretera 2+1 se alternan tramos de uno y dos carriles. Adelanta donde tengas dos carriles y ten paciencia cuando haya uno. Ejemplo: un coche lento va delante en el tramo de un carril. Espera tranquilo; pronto viene un tramo de dos.',
    en: 'On a 2+1 road you alternate between one and two lanes. Overtake where you have two lanes, and be patient when there is one. Example: a slow car is ahead on the single-lane stretch. Wait calmly; a two-lane stretch is coming soon.' },
  b3_30: {
    sv: 'Om någon kör för nära bakom, ge dig själv mer plats framåt. Då kan du bromsa mjukt och den bakom hinner också. Exempel: en bil ligger tätt bakom. Öka avståndet till bilen framför och släpp förbi den bakom när det går.',
    es: 'Si alguien va demasiado pegado detrás, date más espacio por delante. Así frenas suave y el de detrás también llega a frenar. Ejemplo: un coche va pegado a ti. Aumenta la distancia con el de delante y déjalo adelantar cuando se pueda.',
    en: 'If someone is too close behind, give yourself more space in front. Then you can brake gently and the car behind can stop too. Example: a car is tailgating you. Drop back from the car ahead and let the one behind pass when possible.' },
  b3_31: {
    sv: 'En omkörning tar längre tid och väg än man tror, särskilt förbi en lång lastbil. Du behöver se långt fram och veta att det finns plats att köra in. Exempel: på en landsväg ser du bara en kort bit framåt innan kurvan. Vänta. Är du osäker, låt bli.',
    es: 'Un adelantamiento lleva más tiempo y espacio de lo que parece, sobre todo a un camión largo. Necesitas ver lejos y saber que hay sitio para volver a tu carril. Ejemplo: en una carretera solo ves un trozo corto antes de la curva. Espera. Si dudas, no adelantes.',
    en: 'An overtake takes more time and distance than you think, especially past a long lorry. You need to see far ahead and know there is room to pull back in. Example: on a country road you can only see a short stretch before a bend. Wait. If in doubt, do not.' },
  b5_27: {
    sv: 'Gå inte tillbaka in för tidigt efter en omkörning. Vänta tills du ser hela fronten på lastbilen i backspegeln. Exempel: du har just passerat en lastbil på motorvägen. Fortsätt en stund i vänster fält tills båda strålkastarna syns i spegeln, blinka och kör in.',
    es: 'No vuelvas a tu carril demasiado pronto tras adelantar. Espera a ver todo el frontal del camión en el retrovisor interior. Ejemplo: acabas de pasar un camión en la autopista. Sigue un poco por la izquierda hasta ver los dos faros en el espejo, pon el intermitente y vuelve.',
    en: 'Do not cut back in too early after overtaking. Wait until you see the whole front of the lorry in your rear-view mirror. Example: you have just passed a lorry on the motorway. Stay in the left lane until both headlights show in the mirror, then signal and move in.' },
  b6_31: {
    sv: 'Även om den som kör om har räknat fel är det ditt jobb att hjälpa till så att ingen krockar. Gasa aldrig när någon kör om dig. Exempel: en bil kör om dig och en lastbil kommer emot. Släpp gasen och bromsa lite så att bilen hinner in framför dig.',
    es: 'Aunque quien te adelanta haya calculado mal, te toca ayudar a que nadie choque. Nunca aceleres cuando te adelantan. Ejemplo: un coche te adelanta y viene un camión de frente. Levanta el pie y frena un poco para que pueda meterse delante.',
    en: 'Even if the overtaking driver misjudged it, it is your job to help avoid a crash. Never speed up while being overtaken. Example: a car overtakes you and a lorry is coming the other way. Ease off and brake a little so the car can get in ahead of you.' },
  b6_33: {
    sv: 'Döda vinkeln är en plats som föraren inte ser i speglarna. Ligg inte kvar där, då kan bilen byta fält rakt in i dig. Exempel: du ligger snett bakom en bil i fältet bredvid. Släpp tillbaka lite eller kör förbi i lugn takt.',
    es: 'El ángulo muerto es una zona que el conductor no ve en los espejos. No te quedes ahí: podría cambiarse de carril encima de ti. Ejemplo: vas un poco por detrás y al lado de un coche en el otro carril. Quédate algo más atrás o adelántalo con calma.',
    en: 'The blind spot is an area the driver cannot see in the mirrors. Do not stay there, or the car could change lanes into you. Example: you are just behind and beside a car in the next lane. Drop back a little or pass it at a steady pace.' },
  b7_13: {
    sv: 'Att köra om någon som kör nästan lika fort som du tar väldigt lång tid och lång sträcka. Går det inte utan att köra för fort, låt bli. Exempel: bilen framför kör 75 på en 80-väg. Häng med i lugn takt i stället.',
    es: 'Adelantar a alguien que va casi tan rápido como tú lleva muchísimo tiempo y distancia. Si no puedes hacerlo sin pasarte del límite, no lo hagas. Ejemplo: el coche de delante va a 75 en una vía de 80. Síguelo tranquilo.',
    en: 'Overtaking someone going almost as fast as you takes a very long time and distance. If you cannot do it without speeding, do not. Example: the car ahead is doing 75 on an 80 road. Just follow it calmly.' },
  q47: {
    sv: 'En cyklist kan vingla, och luftdraget från bilen kan knuffa hen. Ge därför gott om plats i sidled. Exempel: du kör om en cyklist på landsvägen. Kör ut ordentligt, gärna 1,5 meter eller mer, eller vänta tills det går.',
    es: 'Un ciclista puede tambalearse y el aire del coche puede empujarle. Por eso déjale mucho espacio lateral. Ejemplo: adelantas a un ciclista en carretera. Apártate bien, mejor 1,5 metros o más, o espera a poder hacerlo.',
    en: 'A cyclist can wobble, and the air from your car can push them. So give plenty of room to the side. Example: you are overtaking a cyclist on a country road. Move well out, ideally 1.5 metres or more, or wait until you can.' },
  b7_25: {
    sv: 'Ju fortare du kör, desto större luftdrag och desto mer avstånd behöver cyklisten. Exempel: på en 70-väg kommer en cyklist och det är mötande trafik. Vänta bakom tills du kan köra ut med stort avstånd.',
    es: 'Cuanto más rápido vas, más aire mueves y más distancia necesita el ciclista. Ejemplo: en una vía de 70 hay un ciclista y viene tráfico de frente. Espera detrás hasta poder pasarle con mucho espacio.',
    en: 'The faster you go, the stronger the air blast and the more room the cyclist needs. Example: on a 70 road there is a cyclist and oncoming traffic. Wait behind until you can pass with a wide gap.' },
  b6_23: {
    sv: 'Barn kan vingla eller svänga utan att titta. Ge dem extra plats, eller vänta. Exempel: ett barn cyklar framför dig på en smal gata. Kör sakta bakom tills du kan passera med stort avstånd.',
    es: 'Los niños pueden tambalearse o girar sin mirar. Dales más espacio, o espera. Ejemplo: un niño va en bici delante en una calle estrecha. Ve despacio detrás hasta poder pasarle con mucho espacio.',
    en: 'Children can wobble or turn without looking. Give them extra room, or wait. Example: a child is cycling ahead on a narrow street. Drive slowly behind until you can pass with a wide gap.' },
  b6_27: {
    sv: 'På landet är traktorer vanliga. Ha tålamod och kör bara om när du ser långt fram. Exempel: en traktor med gult blinkande ljus kör 25 km/h. Vänta tills du har en lång raksträcka utan mötande.',
    es: 'En el campo hay muchos tractores. Ten paciencia y adelanta solo cuando veas lejos. Ejemplo: un tractor con luz amarilla giratoria va a 25 km/h. Espera a tener una recta larga sin nadie de frente.',
    en: 'Tractors are common in the countryside. Be patient and only overtake when you can see far ahead. Example: a tractor with an amber beacon is doing 25 km/h. Wait for a long straight with nothing coming.' },
  b9_07: {
    sv: 'En A-traktor är en ombyggd bil som får köra högst 30 km/h. Den har en LGF-skylt (röd triangel) baktill. Exempel: du kommer ikapp en gammal bil med röd triangel bak som kör sakta. Räkna med att den kör högst 30.',
    es: 'Un tractor A (A-traktor) es un coche modificado que puede ir como máximo a 30 km/h. Lleva detrás un triángulo rojo de vehículo lento. Ejemplo: alcanzas un coche viejo con un triángulo rojo detrás que va despacio. Cuenta con que no pasará de 30.',
    en: 'An A-tractor is a converted car that may do at most 30 km/h. It carries a slow-vehicle sign (red triangle) at the back. Example: you catch up with an old car with a red triangle on the back going slowly. Expect it to do no more than 30.' },
  b9_09: {
    sv: 'Den kör högst 30, så du kommer ikapp snabbt. Håll avstånd och kör om först när det är säkert. Exempel: en A-traktor framför dig på landsvägen och mötande kommer. Ligg kvar bakom med gott avstånd tills vägen är fri.',
    es: 'Va como máximo a 30, así que lo alcanzas rápido. Guarda distancia y adelanta solo cuando sea seguro. Ejemplo: un tractor A delante en la carretera y viene gente de frente. Quédate detrás con buena distancia hasta que la vía esté libre.',
    en: 'It goes 30 at most, so you catch up fast. Keep your distance and only overtake when it is safe. Example: an A-tractor is ahead on a country road and traffic is coming. Stay behind at a good distance until the road is clear.' },
  b1_73: {
    sv: 'På gator med högst 50 km/h ska du hjälpa bussen ut från hållplatsen. Exempel: en buss står vid hållplatsen och blinkar vänster. Sakta in och låt den köra ut framför dig.',
    es: 'En calles de 50 km/h o menos tienes que ayudar al autobús a salir de la parada. Ejemplo: un autobús está en la parada con el intermitente izquierdo. Frena y déjale salir delante de ti.',
    en: 'On streets with a limit of 50 km/h or lower, you must help the bus pull out of the stop. Example: a bus at a stop is signalling left. Slow down and let it pull out ahead of you.' },
  b2_37: {
    sv: 'På gågator och i gångfartsområden är det de gående som bestämmer takten. Bilar kör i gångfart, alltså lika sakta som någon som går. Exempel: du levererar till en butik på gågatan. Rulla i promenadtakt och låt folk gå först.',
    es: 'En calles peatonales y zonas a paso de peatón mandan los peatones. Los coches van a paso de persona. Ejemplo: llevas un pedido a una tienda de la calle peatonal. Avanza a ritmo de paseo y deja pasar a la gente.',
    en: 'In pedestrian streets and walking-speed areas, pedestrians set the pace. Cars move at walking speed, as slowly as someone on foot. Example: you are delivering to a shop on a pedestrian street. Roll along at walking pace and let people go first.' },
  b2_38: {
    sv: 'En gågata är för gående. Bilar får i princip bara korsa den eller köra där för t.ex. varutransporter, boende eller för att skjutsa sjuka eller rörelsehindrade. Exempel: en budbil får köra in med varor, men du får inte köra där för att det är en genväg.',
    es: 'Una calle peatonal es para peatones. Los coches en principio solo pueden cruzarla o entrar para, por ejemplo, repartos, si viven allí o para llevar a personas enfermas o con movilidad reducida. Ejemplo: una furgoneta de reparto puede entrar con mercancía, pero tú no puedes usarla como atajo.',
    en: 'A pedestrian street is for pedestrians. Cars may in principle only cross it or drive there for things like deliveries, residents, or carrying sick or disabled people. Example: a delivery van may drive in with goods, but you may not use it as a shortcut.' },
  b2_39: {
    sv: 'Bussfilen är till för bussar i linjetrafik. Med vanlig bil kör du inte där, om inte en skylt säger att det är tillåtet. Exempel: det är kö i ditt fält och bussfilen är tom. Stanna kvar i kön.',
    es: 'El carril bus es para autobuses de línea. Con un coche normal no puedes ir por él, salvo que una señal lo permita. Ejemplo: hay atasco en tu carril y el carril bus está vacío. Quédate en la cola.',
    en: 'The bus lane is for scheduled buses. In an ordinary car you do not drive there unless a sign allows it. Example: your lane is queuing and the bus lane is empty. Stay in the queue.' },
  b4_13: {
    sv: 'Cyklister cyklar normalt efter varandra, men får cykla bredvid varandra när det inte ger fara eller hinder. Exempel: två kompisar cyklar i bredd på en tom gata. Det är okej. Kommer du bakom bör de lägga sig i rad.',
    es: 'Los ciclistas normalmente van en fila, pero pueden ir en paralelo si no causan peligro ni estorbo. Ejemplo: dos amigos van uno al lado del otro por una calle vacía. Está bien. Si llegas por detrás, deberían ponerse en fila.',
    en: 'Cyclists normally ride in single file, but may ride side by side when it causes no danger or obstruction. Example: two friends ride side by side on an empty street. That is fine. When you come up behind, they should get into single file.' },
  b4_16: {
    sv: 'Den som fyllt 15 får cykla på körbanan där gränsen är högst 50, även om det finns en cykelbana. Exempel: en vuxen cyklist på stadsgatan bredvid cykelbanan gör inget fel. Ge hen plats.',
    es: 'Quien tiene 15 años o más puede ir por la calzada donde el límite es de 50 o menos, aunque haya carril bici. Ejemplo: un ciclista adulto por la calzada en ciudad, junto al carril bici, no hace nada mal. Déjale espacio.',
    en: 'Anyone aged 15 or over may cycle on the road where the limit is 50 or lower, even if there is a cycle lane. Example: an adult cyclist on the city street next to the cycle lane is doing nothing wrong. Give them room.' },
  b5_21: {
    sv: 'Är vägrenen bred och bra ska långsamma trafikanter använda den: cyklister, mopeder och fordon som går högst 40. Då kan snabbare bilar passera. Exempel: på en landsväg utan cykelbana cyklar en cyklist på vägrenen.',
    es: 'Si el arcén es ancho y adecuado, los más lentos deben usarlo: ciclistas, ciclomotores y vehículos de 40 km/h como máximo. Así los coches rápidos pueden pasar. Ejemplo: en una carretera sin carril bici, un ciclista va por el arcén.',
    en: 'If the hard shoulder is wide and suitable, slow road users must use it: cyclists, mopeds and vehicles doing 40 or less. Then faster cars can pass. Example: on a country road with no cycle lane, a cyclist rides on the shoulder.' },
  b9_34: {
    sv: 'Moped klass II och cyklar ska köra på cykelbanan om det finns en. När du svänger över en cykelbana kan alltså en moped komma snabbare än en cykel. Exempel: du ska svänga höger över cykelbanan. Titta extra noga, en moped kan vara på väg.',
    es: 'Los ciclomotores clase II y las bicis deben ir por el carril bici si lo hay. Así que, al girar cruzando un carril bici, puede llegar un ciclomotor más rápido que una bici. Ejemplo: vas a girar a la derecha cruzando el carril bici. Mira bien: puede venir un ciclomotor.',
    en: 'Class II mopeds and bicycles must use the cycle track if there is one. So when you turn across a cycle track, a moped may arrive faster than a bike. Example: you are turning right across the cycle track. Look extra carefully, a moped could be coming.' },
  b9_01: {
    sv: 'En elsparkcykel räknas som cykel och ska i första hand köras på cykelbanan, aldrig på trottoaren. Exempel: du hyr en elsparkcykel i stan. Kör på cykelbanan och ställ den så att den inte står i vägen.',
    es: 'Un patinete eléctrico cuenta como bici y debe ir preferentemente por el carril bici, nunca por la acera. Ejemplo: alquilas un patinete en la ciudad. Ve por el carril bici y déjalo donde no estorbe.',
    en: 'An e-scooter counts as a bicycle and should mainly be ridden on the cycle track, never on the pavement. Example: you rent an e-scooter in town. Ride on the cycle track and leave it where it is not in the way.' },
  b9_04: {
    sv: 'En elsparkcykel är byggd för en person. Två på samma blir instabilt och farligt, och det är inte tillåtet. Exempel: din kompis vill stå bakom dig på sparkcykeln. Säg nej, hyr en till.',
    es: 'Un patinete eléctrico está hecho para una persona. Dos encima es inestable y peligroso, y no está permitido. Ejemplo: tu amiga quiere subirse detrás de ti. Di que no; que alquile otro.',
    en: 'An e-scooter is built for one person. Two on one is unstable and dangerous, and it is not allowed. Example: your friend wants to stand behind you on the scooter. Say no; rent another one.' },
  b13_16: {
    sv: 'Helljus kan blända även den som kör ett tåg eller en spårvagn längs vägen. Byt till halvljus när de möter dig. Exempel: i mörker kör ett tåg på spåret bredvid vägen mot dig. Blända av tills det har passerat.',
    es: 'Las largas también pueden deslumbrar a quien conduce un tren o tranvía junto a la carretera. Pon las cortas cuando se cruce contigo. Ejemplo: de noche un tren viene de frente por la vía junto a la carretera. Pon las cortas hasta que pase.',
    en: 'High beams can also dazzle the driver of a train or tram running alongside the road. Dip to low beam when one meets you. Example: at night a train comes towards you on the track beside the road. Dip your lights until it has passed.' },
  b13_17: {
    sv: 'På en mörk 50-gata räcker det för en vanlig bil med lamporna på den sida som vetter mot vägens mitt, alltså parkerings- och baklyktor åt trafiken. Exempel: du parkerar längs kanten en mörk kväll. Tänd parkeringsljuset mot mitten av gatan.',
    es: 'En una calle oscura de 50, para un coche normal basta con las luces del lado que da al centro de la vía: luces de posición delante y detrás hacia el tráfico. Ejemplo: aparcas junto al bordillo una noche oscura. Enciende la luz de estacionamiento del lado del centro de la calle.',
    en: 'On a dark 50 street, an ordinary car only needs the lights on the side facing the middle of the road: parking and rear lights towards traffic. Example: you park along the kerb on a dark evening. Switch on the parking light on the side facing the middle of the street.' },
  b13_18: {
    sv: 'Parkeringsljuset ska göra bilen synlig. Är gatan så väl upplyst att den syns ändå, eller står bilen helt utanför körbanan och vägrenen, behövs det inte. Exempel: du parkerar under starka gatlampor. Där syns bilen tydligt ändå.',
    es: 'La luz de estacionamiento sirve para que el coche se vea. Si la calle está tan bien iluminada que se ve igualmente, o el coche está fuera de la calzada y del arcén, no hace falta. Ejemplo: aparcas bajo farolas potentes. Ahí el coche se ve bien igualmente.',
    en: 'Parking lights are there to make the car visible. If the street is lit well enough that it can be seen anyway, or the car is off the carriageway and shoulder, they are not needed. Example: you park under bright street lights. The car is clearly visible anyway.' },
  b13_19: {
    sv: 'Vitt ljus bakåt betyder för andra "bilen backar". Därför får det bara lysa när du backar (eller vid arbete som kräver det). Exempel: om en vit lampa lyste bakåt under färd skulle bilen bakom tro att du backar mot den.',
    es: 'Una luz blanca hacia atrás les dice a los demás "este coche va marcha atrás". Por eso solo puede encenderse al ir marcha atrás (o en trabajos que la necesiten). Ejemplo: si una luz blanca brillara hacia atrás en marcha, el de detrás pensaría que retrocedes hacia él.',
    en: 'A white light to the rear tells others "this car is reversing". So it may only shine when you reverse (or for work that needs it). Example: if a white light shone backwards while driving, the car behind would think you were reversing towards it.' },
  b1_65: {
    sv: 'Om lasten sticker ut långt bak kan den som kör bakom missa den. Mer än en meter ska märkas ut tydligt, och i mörker med rött ljus bakåt. Exempel: du kör hem en lång stege som sticker ut 1,5 m. Sätt en tydlig flagga eller markering på änden.',
    es: 'Si la carga sobresale mucho por detrás, el de atrás podría no verla. Más de un metro debe ir bien señalizado, y de noche con luz roja hacia atrás. Ejemplo: llevas una escalera larga que sobresale 1,5 m. Pon una bandera o marca bien visible en el extremo.',
    en: 'If the load sticks out far at the back, the driver behind might miss it. More than one metre must be clearly marked, and in the dark with a red light to the rear. Example: you carry a long ladder sticking out 1.5 m. Put a clear flag or marker on the end.' },
  b1_66: {
    sv: 'Vid en hård inbromsning eller krock fortsätter allt som är löst framåt med stor kraft. Exempel: en tung väska ligger lös i baksätet. Vid en krock flyger den fram mot huvudet på den som sitter framför. Lägg den i bagageutrymmet eller spänn fast den.',
    es: 'En una frenada fuerte o un choque, todo lo que va suelto sigue hacia delante con mucha fuerza. Ejemplo: una bolsa pesada va suelta en el asiento trasero. En un choque sale volando contra la cabeza de quien va delante. Ponla en el maletero o sujétala.',
    en: 'In hard braking or a crash, everything loose keeps flying forward with great force. Example: a heavy bag is loose on the back seat. In a crash it flies forward into the head of whoever sits in front. Put it in the boot or strap it down.' },
  b1_70: {
    sv: 'En lång bogserlina är svår att se, och någon kan försöka köra in mellan bilarna. Därför ska en lina över 2 meter märkas ut tydligt. Exempel: du drar en kompis bil med en lång lina. Häng en tydlig flagga eller markering mitt på linan.',
    es: 'Una cuerda de remolque larga se ve mal y alguien podría intentar meterse entre los coches. Por eso una cuerda de más de 2 metros debe ir bien señalizada. Ejemplo: remolcas el coche de un amigo con una cuerda larga. Cuelga una bandera o marca visible en medio.',
    en: 'A long tow rope is hard to see, and someone might try to drive between the cars. So a rope over 2 metres must be clearly marked. Example: you tow a friend’s car with a long rope. Hang a clear flag or marker in the middle of it.' },
  b5_23: {
    sv: 'Vända och backa får du bara göra när ingen utsätts för fara eller i onödan hindras. På motorväg och motortrafikled är det helt förbjudet. Exempel: du vill vända på en lugn villagata. Titta åt alla håll, och vänta om en bil kommer.',
    es: 'Dar la vuelta o ir marcha atrás solo puedes hacerlo si no pones a nadie en peligro ni estorbas sin necesidad. En autopista y motortrafikled está totalmente prohibido. Ejemplo: quieres dar la vuelta en una calle tranquila. Mira a todos lados y espera si viene un coche.',
    en: 'You may only turn round or reverse when nobody is put in danger or needlessly held up. On motorways and expressways it is completely banned. Example: you want to turn round on a quiet residential street. Look all around, and wait if a car is coming.' },
  // ---------- Hastighet, avstånd, bromssträcka (lv 5) ----------
  q33: {
    sv: 'Inne i stan (tättbebyggt område) gäller 50 om ingen skylt säger något annat. Exempel: du svänger in i en by och ser ingen hastighetsskylt. Kör högst 50.',
    es: 'Dentro de poblado (tättbebyggt område) el límite es 50 si ninguna señal dice otra cosa. Ejemplo: entras en un pueblo y no ves señal de velocidad. Ve como máximo a 50.',
    en: 'In a built-up area the limit is 50 unless a sign says otherwise. Example: you drive into a village and see no speed sign. Do no more than 50.' },
  q34: {
    sv: 'Utanför tätorten är grundgränsen 70. Allt högre än 70 måste stå på en skylt. Exempel: du kör på en landsväg och har inte sett någon skylt. Kör högst 70.',
    es: 'Fuera de poblado el límite básico es 70. Cualquier límite mayor tiene que estar señalizado. Ejemplo: vas por una carretera y no has visto ninguna señal. Ve como máximo a 70.',
    en: 'Outside built-up areas the basic limit is 70. Anything higher than 70 must be on a sign. Example: you are on a country road and have seen no sign. Do no more than 70.' },
  b5_13: {
    sv: 'Märket för tättbebyggt område betyder 50, om kommunen inte har skyltat 30 eller 40. Exempel: du passerar skylten vid infarten till en stad och ser ingen annan skylt. Sänk till högst 50.',
    es: 'La señal de poblado significa 50, salvo que el municipio haya señalizado 30 o 40. Ejemplo: pasas la señal de entrada a una ciudad y no ves otra. Baja a 50 como máximo.',
    en: 'The built-up area sign means 50, unless the municipality has signed 30 or 40. Example: you pass the sign at the entrance to a town and see no other sign. Slow down to 50 at most.' },
  b11_15: {
    sv: 'Det här märket betyder att tätorten börjar. Utan annan skylt gäller då 50. Exempel: du kommer in i ett samhälle från landsvägen i 70. Vid märket sänker du till 50.',
    es: 'Esta señal indica que empieza el poblado. Sin otra señal, el límite es 50. Ejemplo: entras en un pueblo desde la carretera a 70. Al pasar la señal bajas a 50.',
    en: 'This sign means a built-up area starts. Without another sign the limit is 50. Example: you enter a village from a 70 road. At the sign you slow to 50.' },
  b11_16: {
    sv: 'Märket betyder att tätorten slutar. Står ingen annan skylt gäller grundgränsen 70 utanför tätorten. Exempel: du lämnar en by. Efter märket får du köra 70, inte 80 eller 90 förrän en skylt säger det.',
    es: 'La señal indica que termina el poblado. Si no hay otra señal, rige el límite básico de 70 fuera de poblado. Ejemplo: sales de un pueblo. Tras la señal puedes ir a 70, no a 80 o 90 hasta que una señal lo diga.',
    en: 'The sign means the built-up area ends. With no other sign the basic limit of 70 applies outside it. Example: you leave a village. After the sign you may do 70, not 80 or 90 until a sign says so.' },
  b2_53: {
    sv: 'Grunden inne i stan är 50, men kommunen kan bestämma 30 eller 40 där det behövs, och då skyltas det. Exempel: i ett bostadsområde med många barn har kommunen satt upp 30-skyltar.',
    es: 'Lo básico en ciudad es 50, pero el municipio puede decidir 30 o 40 donde haga falta, y entonces lo señaliza. Ejemplo: en un barrio con muchos niños el municipio ha puesto señales de 30.',
    en: 'The basic limit in town is 50, but the municipality can decide on 30 or 40 where needed, and then it is signed. Example: in a residential area with many children the municipality has put up 30 signs.' },
  q37: {
    sv: 'I Sverige kan skylten visa från 30 upp till 120 km/h. 120 är det högsta, och bara på vissa motorvägar. Exempel: du kör på en motorväg med 120-skyltar. Fortare än så får du aldrig köra någonstans i Sverige.',
    es: 'En Suecia las señales van de 30 a 120 km/h. 120 es lo máximo, y solo en algunas autopistas. Ejemplo: vas por una autopista con señales de 120. Más rápido no puedes ir en ningún sitio de Suecia.',
    en: 'In Sweden signs go from 30 up to 120 km/h. 120 is the highest, and only on some motorways. Example: you drive on a motorway with 120 signs. You may never go faster than that anywhere in Sweden.' },
  b20_05: {
    sv: 'Skylten gäller dygnet runt om det inte sitter en tidstavla under den. Att skolan är stängd ändrar inget. Exempel: klockan 22 kör du förbi skolan med 30-skylten. Kör högst 30.',
    es: 'La señal vale las 24 horas si no hay una placa de horario debajo. Que el colegio esté cerrado no cambia nada. Ejemplo: a las 22 h pasas junto al colegio con la señal de 30. Ve como máximo a 30.',
    en: 'The sign applies around the clock unless there is a time plate under it. The school being closed changes nothing. Example: at 10 pm you pass the school with the 30 sign. Do no more than 30.' },
  b11_09: {
    sv: 'Märket med snedstreck betyder att den tillfälliga gränsen, t.ex. vid ett vägarbete, är slut. Sedan gäller vägens vanliga gräns. Exempel: efter vägarbetet med 50 ser du märket. Nu gäller det som var innan, t.ex. 80.',
    es: 'La señal tachada indica que termina el límite temporal, por ejemplo de unas obras. Después rige el límite normal de la vía. Ejemplo: tras las obras con 50 ves la señal. Ahora vale lo de antes, por ejemplo 80.',
    en: 'The crossed-out sign means the temporary limit, for example at roadworks, has ended. Then the road’s normal limit applies. Example: after roadworks with 50 you see the sign. Now the earlier limit applies again, for example 80.' },
  b11_20: {
    sv: 'Blått märke med siffra = rekommendation, inte förbud. Det röda runda märket är gränsen. Exempel: gränsen är 50, men före en skarp kurva står ett blått märke med 30. Kör helst 30, men 50 är fortfarande det högsta tillåtna.',
    es: 'Señal azul con número = recomendación, no prohibición. La señal redonda roja es el límite. Ejemplo: el límite es 50, pero antes de una curva cerrada hay una señal azul de 30. Mejor ve a 30, aunque el máximo legal sigue siendo 50.',
    en: 'Blue sign with a number = a recommendation, not a ban. The round red sign is the limit. Example: the limit is 50, but before a sharp bend there is a blue 30 sign. Better to do 30, though 50 is still the legal maximum.' },
  b19_11: {
    sv: 'Märket visar att rekommendationen är slut. Då gäller vägens vanliga gräns, men du ska fortfarande anpassa farten. Exempel: rekommenderade 30 tar slut och gränsen är 50. Du får köra högst 50.',
    es: 'La señal indica que termina la recomendación. Vuelve el límite normal de la vía, pero sigues adaptando la velocidad. Ejemplo: termina la recomendación de 30 y el límite es 50. Puedes ir como máximo a 50.',
    en: 'The sign shows the recommendation has ended. The road’s normal limit applies, but you still adapt your speed. Example: the recommended 30 ends and the limit is 50. You may do at most 50.' },
  b14_08: {
    sv: 'Den omställbara skylten med svart botten visar en tillfällig rekommendation, t.ex. vid olycka eller kö. Gränsen är fortfarande 110, men något har hänt längre fram. Exempel: skylten visar 50. Sakta in, troligen står det en kö efter kurvan.',
    es: 'El panel variable con fondo negro muestra una recomendación temporal, por ejemplo por accidente o atasco. El límite sigue siendo 110, pero algo pasa más adelante. Ejemplo: el panel muestra 50. Frena; seguramente hay una cola tras la curva.',
    en: 'The variable sign with a black background shows a temporary recommendation, for example after a crash or in a queue. The limit is still 110, but something is happening ahead. Example: the sign shows 50. Slow down; there is probably a queue after the bend.' },
  ph_06: {
    sv: 'Siffran på skylten är det högsta tillåtna, inte en fart du alltid ska hålla. På grus greppar däcken sämre och bromssträckan blir längre. Exempel: på grusvägen på bilden kör du hellre 60 än 90, särskilt i kurvor.',
    es: 'El número de la señal es el máximo permitido, no una velocidad que siempre tengas que llevar. En grava las ruedas agarran peor y frenas en más distancia. Ejemplo: en la pista de la foto mejor ir a 60 que a 90, sobre todo en curvas.',
    en: 'The number on the sign is the maximum allowed, not a speed you must always do. On gravel the tyres grip less and braking distance is longer. Example: on the gravel road in the photo, 60 is wiser than 90, especially on bends.' },
  q40: {
    sv: 'Skylten säger hur fort du får köra som mest, men du måste alltid kunna stanna på den sträcka du ser. Exempel: i tjock dimma ser du bara 40 meter. Kör så sakta att du kan stanna inom 40 meter, även om skylten säger 70.',
    es: 'La señal dice lo máximo que puedes ir, pero siempre debes poder parar en la distancia que ves. Ejemplo: con niebla espesa solo ves 40 metros. Ve tan despacio que puedas parar en 40 metros, aunque la señal diga 70.',
    en: 'The sign says the most you may do, but you must always be able to stop within the distance you can see. Example: in thick fog you can only see 40 metres. Drive slowly enough to stop within 40 metres, even if the sign says 70.' },
  b5_39: {
    sv: 'Grundregeln: kör aldrig fortare än att du kan stanna på den sträcka du ser. På en smal väg kan den mötande behöva samma plats. Exempel: en smal väg svänger bakom en skog. Sakta in, en bil kan komma mitt i vägen.',
    es: 'La regla básica: nunca vayas más rápido de lo que te permita parar en la distancia que ves. En una vía estrecha el que viene puede necesitar el mismo espacio. Ejemplo: una carretera estrecha gira detrás de un bosque. Frena; puede venir un coche por el centro.',
    en: 'The basic rule: never drive faster than lets you stop within the distance you can see. On a narrow road an oncoming car may need the same space. Example: a narrow road bends behind a wood. Slow down; a car may come round in the middle of the road.' },
  b9_28: {
    sv: 'Bakom ett krön kan det stå en bil, gå en älg eller cykla ett barn. Kör så att du hinner stanna för det du inte ser ännu. Exempel: du kör upp mot ett krön på landet. Släpp gasen så att du kan stanna om något står på andra sidan.',
    es: 'Tras un cambio de rasante puede haber un coche parado, un alce o un niño en bici. Ve de forma que puedas parar ante lo que aún no ves. Ejemplo: subes hacia una cima en el campo. Levanta el pie para poder parar si hay algo al otro lado.',
    en: 'Behind a crest there could be a stopped car, a moose or a child on a bike. Drive so you can stop for what you cannot see yet. Example: you climb towards a crest in the countryside. Ease off so you can stop if something is on the other side.' },
  b9_29: {
    sv: 'På en smal väg behöver ni dela på utrymmet. Sakta in i god tid så att ni kan mötas lugnt. Exempel: en bil kommer emot dig på en smal grusväg. Sänk farten, håll till höger och stanna vid behov.',
    es: 'En una vía estrecha tenéis que compartir el espacio. Frena con tiempo para cruzaros con calma. Ejemplo: viene un coche de frente por un camino estrecho de grava. Reduce, pégate a la derecha y para si hace falta.',
    en: 'On a narrow road you have to share the space. Slow down in good time so you can pass calmly. Example: a car is coming towards you on a narrow gravel road. Slow down, keep right and stop if needed.' },
  b2_54: {
    sv: 'Barn kan springa ut utan att titta. Därför kräver lagen att du sänker farten när barn är på eller vid vägen. Exempel: barn spelar fotboll vid kanten. Sakta in och var redo, bollen och ett barn kan komma ut.',
    es: 'Los niños pueden salir corriendo sin mirar. Por eso la ley exige bajar la velocidad cuando hay niños en la vía o junto a ella. Ejemplo: unos niños juegan al fútbol en el borde. Frena y estate atento: puede salir el balón y un niño detrás.',
    en: 'Children can run out without looking. So the law says slow down when children are on or by the road. Example: children are playing football at the roadside. Slow down and be ready: the ball and a child may come out.' },
  b4_22: {
    sv: 'Vid en buss eller skolskjuts som har stannat kan barn springa ut framför eller bakom den. Sänk farten. Exempel: en skolbuss står vid vägkanten och barn kliver av. Kör förbi mycket sakta, beredd att stanna.',
    es: 'Junto a un autobús o transporte escolar parado pueden salir niños corriendo por delante o por detrás. Reduce la velocidad. Ejemplo: un autobús escolar está en el arcén y bajan niños. Pasa muy despacio y listo para parar.',
    en: 'Near a stopped bus or school transport, children may run out in front of or behind it. Slow down. Example: a school bus is at the roadside and children are getting off. Pass very slowly, ready to stop.' },
  b4_23: {
    sv: 'Djur förstår inte trafik och kan bli rädda och röra sig plötsligt. Sänk farten och kör lugnt. Exempel: kor går på vägen framför dig. Kör sakta, tuta inte och ge dem tid att flytta sig.',
    es: 'Los animales no entienden el tráfico y pueden asustarse y moverse de golpe. Reduce y conduce con calma. Ejemplo: hay vacas en la carretera delante. Ve despacio, no toques el claxon y dales tiempo a apartarse.',
    en: 'Animals do not understand traffic and can get scared and move suddenly. Slow down and drive calmly. Example: cows are on the road ahead. Go slowly, do not honk and give them time to move.' },
  b4_24: {
    sv: 'En häst kan bli rädd för ljud och snabba rörelser och hoppa åt sidan. Sakta in och ge stort avstånd. Exempel: du kommer ikapp en ryttare på vägrenen. Kör förbi sakta och tyst, långt ut, och gasa inte direkt bredvid.',
    es: 'Un caballo puede asustarse con ruidos y movimientos rápidos y saltar a un lado. Reduce y déjale mucho espacio. Ejemplo: alcanzas a un jinete en el arcén. Pásale despacio y sin ruido, bien abierto, y no aceleres a su lado.',
    en: 'A horse can be scared by noise and fast movements and jump sideways. Slow down and give a wide gap. Example: you catch up with a rider on the shoulder. Pass slowly and quietly, well out, and do not accelerate right beside them.' },
  b6_24: {
    sv: 'I mörker är gående svåra att se och kan vingla eller kliva ut. Sakta in och flytta ut om det inte kommer mötande. Exempel: din lykta lyser plötsligt upp en reflex vid kanten. Släpp gasen och ge personen gott om plats.',
    es: 'De noche los peatones se ven mal y pueden tambalearse o salir a la calzada. Frena y apártate si no viene nadie de frente. Ejemplo: tus faros iluminan de repente un reflectante en el borde. Levanta el pie y deja mucho espacio.',
    en: 'In the dark pedestrians are hard to see and may wobble or step out. Slow down and move out if nothing is coming. Example: your lights suddenly pick up a reflector at the edge. Ease off and give the person plenty of room.' },
  b9_27: {
    sv: 'Lagen säger att du inte får stänka ned andra med smuts. Sakta in i slask och vattenpölar. Exempel: en person väntar på bussen vid kanten och det är slask på vägen. Kör så sakta att hen inte blir blöt.',
    es: 'La ley dice que no puedes salpicar de barro a los demás. Frena con nieve derretida y charcos. Ejemplo: alguien espera el autobús junto al borde y hay aguanieve en la calzada. Ve tan despacio que no le mojes.',
    en: 'The law says you must not splash others with dirt. Slow down in slush and puddles. Example: someone is waiting for the bus at the roadside and there is slush on the road. Drive slowly enough not to soak them.' },
  b6_34: {
    sv: 'Vägarbetare står bara några decimeter från bilarna. Den sänkta farten är till för att skydda dem. Exempel: vid ett vägarbete visar skylten 50. Håll 50 eller lägre, även om ingen arbetar just där du kör.',
    es: 'Los operarios trabajan a pocos centímetros de los coches. El límite reducido es para protegerlos. Ejemplo: en unas obras la señal marca 50. Ve a 50 o menos, aunque justo donde pasas no haya nadie.',
    en: 'Road workers stand just a few decimetres from the cars. The lower limit is there to protect them. Example: at roadworks the sign shows 50. Keep to 50 or less, even if nobody is working right where you are.' },
  ph_08: {
    sv: 'Vid vägarbeten ska du hålla så låg fart som behövs. Det kan finnas arbetare, maskiner och lös grus nära körfältet. Exempel: vid vägarbetet på bilden släpper du gasen och kör förbi lugnt, med gott avstånd till konerna.',
    es: 'En obras debes ir tan despacio como haga falta. Puede haber operarios, máquinas y grava suelta junto al carril. Ejemplo: en las obras de la foto levantas el pie y pasas con calma, con buen margen a los conos.',
    en: 'At roadworks keep your speed as low as needed. There may be workers, machines and loose gravel near the lane. Example: at the roadworks in the photo, ease off and pass calmly with a good gap to the cones.' },
  q35: {
    sv: 'Bromssträckan växer i kvadrat: dubbla farten ger ungefär fyra gånger så lång bromssträcka (2 × 2 = 4). Exempel: om bilen behöver 10 m för att bromsa från 40, behöver den ungefär 40 m från 80.',
    es: 'La distancia de frenado crece al cuadrado: el doble de velocidad da unas cuatro veces más distancia (2 × 2 = 4). Ejemplo: si el coche necesita 10 m para frenar desde 40, necesita unos 40 m desde 80.',
    en: 'Braking distance grows with the square: double the speed gives about four times the braking distance (2 × 2 = 4). Example: if the car needs 10 m to brake from 40, it needs about 40 m from 80.' },
  b2_56: {
    sv: 'Rörelseenergin växer i kvadrat med farten. Dubbel fart = ungefär fyra gånger så mycket energi som bromsarna, eller en krock, måste ta upp. Exempel: att krocka i 100 är inte dubbelt så illa som i 50, det är ungefär fyra gånger så mycket energi.',
    es: 'La energía de movimiento crece al cuadrado de la velocidad. El doble de velocidad = unas cuatro veces más energía que los frenos, o un choque, tienen que absorber. Ejemplo: chocar a 100 no es el doble de grave que a 50; es unas cuatro veces más energía.',
    en: 'Movement energy grows with the square of the speed. Double the speed = about four times the energy the brakes, or a crash, must absorb. Example: crashing at 100 is not twice as bad as at 50; it is about four times the energy.' },
  b7_15: {
    sv: 'Eftersom bromssträckan växer i kvadrat blir den mycket kortare i lägre fart: (30/50)² ≈ 0,36, alltså drygt en tredjedel. Exempel: behöver bilen 20 m för att bromsa från 50, räcker cirka 7 m från 30. Det kan rädda ett barn.',
    es: 'Como la distancia de frenado crece al cuadrado, a menos velocidad es mucho más corta: (30/50)² ≈ 0,36, algo más de un tercio. Ejemplo: si el coche necesita 20 m para frenar desde 50, desde 30 le bastan unos 7 m. Eso puede salvar a un niño.',
    en: 'Because braking distance grows with the square, it is much shorter at lower speed: (30/50)² ≈ 0.36, just over a third. Example: if the car needs 20 m to brake from 50, about 7 m is enough from 30. That can save a child.' },
  q36: {
    sv: 'Stoppsträckan har två delar. Först kör bilen medan du hinner reagera (reaktionssträcka), sedan bromsar den (bromssträcka). Exempel: ett rådjur hoppar ut. Under sekunden innan foten når bromsen rullar bilen vidare i full fart, sedan börjar inbromsningen.',
    es: 'La distancia de detención tiene dos partes. Primero el coche avanza mientras reaccionas (distancia de reacción) y luego frena (distancia de frenado). Ejemplo: salta un corzo. Durante el segundo hasta que pisas el freno el coche sigue a toda velocidad; luego empieza a frenar.',
    en: 'Stopping distance has two parts. First the car travels while you react (reaction distance), then it brakes (braking distance). Example: a deer jumps out. During the second before your foot hits the brake, the car rolls on at full speed; then braking starts.' },
  q39: {
    sv: 'Dela farten med 3,6 så får du meter per sekund. 90 / 3,6 = 25. På en sekund hinner bilen alltså 25 meter innan du ens börjat bromsa. Exempel: det är ungefär fem billängder, bara under din reaktion.',
    es: 'Divide la velocidad entre 3,6 y tienes metros por segundo. 90 / 3,6 = 25. En un segundo el coche recorre 25 metros antes de que empieces a frenar. Ejemplo: son unos cinco coches de largo, solo mientras reaccionas.',
    en: 'Divide the speed by 3.6 to get metres per second. 90 / 3.6 = 25. So in one second the car covers 25 metres before you even start braking. Example: that is about five car lengths, just while you react.' },
  b7_14: {
    sv: 'Samma knep: 50 / 3,6 ≈ 14 meter per sekund. Under en sekunds reaktion hinner bilen alltså 14 meter. Exempel: ett barn springer ut 14 meter framför dig i 50. Du har inte ens börjat bromsa när du når fram.',
    es: 'El mismo truco: 50 / 3,6 ≈ 14 metros por segundo. En un segundo de reacción el coche recorre 14 metros. Ejemplo: un niño sale corriendo a 14 metros delante de ti a 50. Ni siquiera has empezado a frenar cuando llegas.',
    en: 'Same trick: 50 / 3.6 ≈ 14 metres per second. In one second of reaction the car covers 14 metres. Example: a child runs out 14 metres ahead of you at 50. You have not even started braking when you get there.' },
  b5_38: {
    sv: 'Trötthet, alkohol och distraktion gör att det tar längre tid innan du reagerar. Då hinner bilen längre. Exempel: du tittar på mobilen en sekund. Under den tiden rullar bilen flera meter utan att du ser vägen.',
    es: 'El cansancio, el alcohol y las distracciones hacen que tardes más en reaccionar. Así el coche recorre más distancia. Ejemplo: miras el móvil un segundo. En ese tiempo el coche avanza varios metros sin que veas la carretera.',
    en: 'Tiredness, alcohol and distraction make you react later. So the car travels further. Example: you look at your phone for one second. In that time the car rolls several metres without you seeing the road.' },
  q38: {
    sv: 'Tresekundersregeln: när bilen framför passerar en lyktstolpe, räkna "ett-och-tjugo, två-och-tjugo, tre-och-tjugo". Når du stolpen innan du räknat klart ligger du för nära. Exempel: på en torr landsväg håller du minst tre sekunder.',
    es: 'La regla de los tres segundos: cuando el coche de delante pase una farola, cuenta "mil uno, mil dos, mil tres". Si llegas a la farola antes de terminar, vas demasiado cerca. Ejemplo: en una carretera seca mantén al menos tres segundos.',
    en: 'The three-second rule: when the car ahead passes a lamp post, count "one thousand and one, two, three". If you reach the post before you finish, you are too close. Example: on a dry country road keep at least three seconds.' },
  b6_30: {
    sv: 'Reglerna är ett enkelt sätt att mäta avstånd i tid: välj en fast punkt och räkna sekunderna tills du kommer dit. Exempel: bilen framför passerar en skylt, du räknar till tre innan du passerar samma skylt. Då har du tre sekunder.',
    es: 'Estas reglas son una forma sencilla de medir la distancia en tiempo: elige un punto fijo y cuenta los segundos hasta llegar tú. Ejemplo: el coche de delante pasa una señal y cuentas hasta tres antes de pasarla tú. Tienes tres segundos.',
    en: 'These rules are a simple way to measure distance in time: pick a fixed point and count the seconds until you reach it. Example: the car ahead passes a sign and you count to three before you pass it. You have three seconds.' },
  b2_58: {
    sv: 'Tre sekunder gäller när det är torrt och ljust. I regn och mörker ser du sämre och bromsar sämre, så du behöver mer. Exempel: en regnig novemberkväll räknar du till fyra eller fem i stället.',
    es: 'Tres segundos sirven con seco y de día. Con lluvia y oscuridad ves y frenas peor, así que necesitas más. Ejemplo: una noche lluviosa de noviembre cuenta hasta cuatro o cinco.',
    en: 'Three seconds is for dry roads in daylight. In rain and darkness you see and brake worse, so you need more. Example: on a rainy November evening count to four or five instead.' },
  b2_57: {
    sv: 'Is är mycket halare än asfalt, så däcken greppar nästan inte. Bromssträckan kan bli många gånger längre. Exempel: en kall morgon är vägen blank. Kör mycket sakta och håll stort avstånd, bromsa tidigt och mjukt.',
    es: 'El hielo es mucho más resbaladizo que el asfalto, así que las ruedas casi no agarran. La distancia de frenado puede ser muchas veces mayor. Ejemplo: una mañana fría la carretera brilla. Ve muy despacio, con mucha distancia, y frena pronto y suave.',
    en: 'Ice is far more slippery than tarmac, so the tyres barely grip. Braking distance can be many times longer. Example: on a cold morning the road is shiny. Drive very slowly with a big gap, and brake early and gently.' },
  b5_37: {
    sv: 'I nedförsbacke drar tyngdkraften bilen framåt, så den behöver längre sträcka för att stanna. Uppför hjälper backen till att bromsa. Exempel: du kör nedför en lång backe mot ett rödljus. Börja bromsa tidigare än på plan väg.',
    es: 'Cuesta abajo la gravedad empuja el coche hacia delante, así que necesita más distancia para parar. Cuesta arriba la pendiente ayuda a frenar. Ejemplo: bajas una cuesta larga hacia un semáforo en rojo. Empieza a frenar antes que en llano.',
    en: 'Downhill, gravity pulls the car forward, so it needs more distance to stop. Uphill the slope helps you brake. Example: you are going down a long hill towards a red light. Start braking earlier than on a flat road.' },
  b6_15: {
    sv: 'Om du bromsar länge blir bromsarna så varma att de tappar effekt. Lägg i en lägre växel så hjälper motorn till att bromsa. Exempel: i en lång brant backe i fjällen växlar du ned och bromsar bara korta stunder.',
    es: 'Si frenas mucho rato, los frenos se calientan tanto que pierden fuerza. Pon una marcha más corta y el motor te ayuda a frenar. Ejemplo: en una bajada larga y empinada en la montaña reduces marcha y frenas solo a ratos.',
    en: 'If you brake for a long time the brakes get so hot they lose power. Select a lower gear and the engine helps you brake. Example: on a long steep hill in the mountains you change down and only brake in short bursts.' },
  b3_28: {
    sv: 'Bromsa medan bilen går rakt, före kurvan. Mitt i kurvan har däcken fullt upp med att svänga, och bromsar du då kan bilen sladda. Exempel: du ser en skarp kurva. Sänk farten på raksträckan och kör sedan jämnt genom kurvan.',
    es: 'Frena con el coche recto, antes de la curva. En plena curva las ruedas ya están ocupadas girando, y si frenas ahí puedes derrapar. Ejemplo: ves una curva cerrada. Reduce en la recta y luego pasa la curva a ritmo constante.',
    en: 'Brake while the car is going straight, before the bend. In the middle of the bend the tyres are busy turning, and braking then can make you skid. Example: you see a sharp bend. Slow down on the straight, then drive through the bend at a steady speed.' },
  b3_29: {
    sv: 'Titta långt fram. Ser du bromsljus långt bort kan du släppa gasen direkt och sakta in mjukt, så att ingen kör på dig bakifrån. Exempel: på motorvägen tänds många röda lampor en bit fram. Släpp gasen nu, vänta inte tills bilen framför bromsar.',
    es: 'Mira lejos. Si ves luces de freno a lo lejos puedes levantar el pie ya y frenar suave, para que nadie te golpee por detrás. Ejemplo: en la autopista se encienden muchas luces rojas más adelante. Levanta el pie ya; no esperes a que frene el de delante.',
    en: 'Look far ahead. If you see brake lights far away you can ease off right away and slow down gently, so nobody hits you from behind. Example: on the motorway lots of red lights come on further ahead. Ease off now; do not wait for the car in front to brake.' },
  b2_55: {
    sv: 'Några km/h gör stor skillnad för den som blir påkörd. Mellan 30 och 50 ökar risken att en gående dör kraftigt. Exempel: därför är det ofta 30 vid skolor och där många går och cyklar.',
    es: 'Unos pocos km/h marcan una gran diferencia para quien es atropellado. Entre 30 y 50 el riesgo de que un peatón muera sube muchísimo. Ejemplo: por eso suele haber límite de 30 junto a colegios y donde hay muchos peatones y ciclistas.',
    en: 'A few km/h make a big difference to someone who is hit. Between 30 and 50 the risk of a pedestrian dying rises sharply. Example: that is why it is often 30 near schools and where many people walk and cycle.' },
  b5_36: {
    sv: 'Efter lång tid i hög fart vänjer sig hjärnan, och 50 känns som att krypa. Därför kör många för fort utan att märka det. Exempel: du kör av motorvägen in i en by. Titta på hastighetsmätaren, kanske visar den 70 fast det känns som 50.',
    es: 'Tras mucho rato a alta velocidad el cerebro se acostumbra y 50 parece ir a paso de tortuga. Por eso mucha gente va demasiado rápido sin notarlo. Ejemplo: sales de la autopista y entras en un pueblo. Mira el velocímetro: quizá marca 70 aunque parezca 50.',
    en: 'After a long time at high speed the brain gets used to it, and 50 feels like crawling. That is why many people speed without noticing. Example: you leave the motorway and enter a village. Check the speedometer; it may say 70 although it feels like 50.' },
  b5_35: {
    sv: 'Behåll farten tills du är ute i avfartens körfält (retardationsfältet), och sakta in där. Bromsar du redan på motorvägen måste bilarna bakom också bromsa. Exempel: du ska av. Blinka, glid ut i avfartsfältet och bromsa först där.',
    es: 'Mantén la velocidad hasta estar en el carril de salida (carril de deceleración) y frena allí. Si frenas ya en la autopista, los de detrás también tienen que frenar. Ejemplo: vas a salir. Pon el intermitente, pasa al carril de salida y frena solo allí.',
    en: 'Keep your speed until you are in the exit lane (deceleration lane), and slow down there. If you brake on the motorway itself, the cars behind must brake too. Example: you are leaving. Signal, move into the exit lane and only brake there.' },
  b5_34: {
    sv: 'Att i sista sekunden kasta sig över flera fält till avfarten överraskar alla bakom. Planera i tid, och missar du, kör till nästa avfart. Exempel: du ligger i vänster fält och ser din avfart nu. Låt den vara och ta nästa.',
    es: 'Cruzar varios carriles en el último segundo para coger la salida sorprende a todos los de detrás. Planifica con tiempo y, si te la pasas, ve a la siguiente. Ejemplo: vas por el carril izquierdo y ves tu salida justo ahora. Déjala y coge la siguiente.',
    en: 'Swerving across several lanes at the last second to reach the exit surprises everyone behind. Plan ahead, and if you miss it, take the next exit. Example: you are in the left lane and only now see your exit. Let it go and take the next one.' },
  b1_64: {
    sv: 'Med en bromsad släpvagn får du köra högst 80, även om skylten visar 100 eller 110. Exempel: du drar en husvagn på motorvägen med 120-skyltar. Du kör ändå högst 80.',
    es: 'Con un remolque con frenos puedes ir como máximo a 80, aunque la señal diga 100 o 110. Ejemplo: llevas una caravana por una autopista de 120. Igualmente vas como máximo a 80.',
    en: 'With a braked trailer you may do at most 80, even if the sign says 100 or 110. Example: you tow a caravan on a motorway with 120 signs. You still do no more than 80.' },
  b18_04: {
    sv: 'En obromsad släpkärra får dras i 80 om den lastad väger högst hälften av bilens tjänstevikt och högst 750 kg. Här: hälften av 1 400 är 700, och 600 är mindre. Exempel: med kärran fylld med trädgårdsavfall på 600 kg får du köra 80.',
    es: 'Un remolque sin frenos puede ir a 80 si cargado pesa como máximo la mitad del peso en vacío del coche y como máximo 750 kg. Aquí: la mitad de 1 400 es 700, y 600 es menos. Ejemplo: con el remolque lleno de restos del jardín, 600 kg, puedes ir a 80.',
    en: 'An unbraked trailer may be towed at 80 if, loaded, it weighs no more than half the car’s kerb weight and no more than 750 kg. Here: half of 1,400 is 700, and 600 is less. Example: with the trailer full of garden waste at 600 kg you may do 80.' },
  b18_05: {
    sv: 'Väger den obromsade släpvagnen mer än hälften av bilens tjänstevikt är 80 inte tillåtet. Är den ändå lättare än bilen gäller högst 40. Exempel: bilen väger 1 400 kg och släpet 900 kg utan bromsar. Du får köra högst 40.',
    es: 'Si el remolque sin frenos pesa más de la mitad del peso en vacío del coche, no puedes ir a 80. Si aun así pesa menos que el coche, el máximo es 40. Ejemplo: el coche pesa 1 400 kg y el remolque sin frenos 900 kg. Puedes ir como máximo a 40.',
    en: 'If the unbraked trailer weighs more than half the car’s kerb weight, 80 is not allowed. If it is still lighter than the car, the limit is 40. Example: the car weighs 1,400 kg and the unbraked trailer 900 kg. You may do at most 40.' },
  b1_71: {
    sv: 'Ett tungt släp trycker på bakifrån när du bromsar och kan börja kränga. Håll lägre fart och längre avstånd. Exempel: med en full släpkärra bakom bromsar du tidigare och mjukare inför rödljuset.',
    es: 'Un remolque pesado empuja por detrás al frenar y puede empezar a balancearse. Ve más despacio y con más distancia. Ejemplo: con un remolque lleno detrás frenas antes y más suave ante el semáforo.',
    en: 'A heavy trailer pushes from behind when you brake and can start to sway. Keep a lower speed and a longer gap. Example: with a full trailer behind you, brake earlier and more gently for the red light.' },
  b1_72: {
    sv: 'Lägg det tyngsta över hjulaxeln och lite framåt, så att släpet trycker lagom ned på dragkulan. För lite tryck gör att släpet börjar slingra. Exempel: lasta tunga säckar mitt över hjulen, inte längst bak.',
    es: 'Pon lo más pesado sobre el eje y un poco hacia delante, para que el remolque apriete lo justo sobre la bola. Si aprieta poco, el remolque empieza a culebrear. Ejemplo: carga los sacos pesados encima de las ruedas, no al fondo.',
    en: 'Put the heaviest things over the axle and slightly forward, so the trailer presses down on the towball just enough. Too little pressure makes it start to snake. Example: load heavy sacks right over the wheels, not at the very back.' },
  b13_03: {
    sv: 'Två saker måste stämma innan du kör om: vägen framåt är fri tillräckligt långt, och du vet att du kan komma tillbaka in till höger utan fara. Exempel: du ser en lång fri raksträcka och en lucka efter bilen du ska förbi. Då kan det gå.',
    es: 'Dos cosas deben cumplirse antes de adelantar: la vía por delante está libre en una distancia suficiente, y sabes que puedes volver a la derecha sin peligro. Ejemplo: ves una recta larga libre y un hueco detrás del coche que vas a pasar. Entonces puede ser.',
    en: 'Two things must be true before you overtake: the road ahead is clear for long enough, and you know you can get back to the right without danger. Example: you see a long clear straight and a gap beyond the car you are passing. Then it may be possible.' },
  b13_04: {
    sv: 'På en väg med minst två körfält åt ditt håll behöver du inte hoppa in och ut mellan varje bil, om du inte stör dem som kommer bakifrån. Exempel: du kör om tre lastbilar i rad på motorvägen. Stanna kvar i vänster fält tills du har passerat alla, om ingen snabbare ligger bakom.',
    es: 'En una vía con al menos dos carriles en tu sentido no tienes que entrar y salir entre cada vehículo, si no molestas a los que vienen detrás. Ejemplo: adelantas tres camiones seguidos en la autopista. Sigue en el carril izquierdo hasta pasarlos todos, si no viene nadie más rápido detrás.',
    en: 'On a road with at least two lanes your way, you need not dodge in and out between each vehicle, as long as you do not hold up those coming from behind. Example: you overtake three lorries in a row on the motorway. Stay in the left lane until you have passed them all, if nobody faster is behind.' },
  b13_05: {
    sv: 'Kör du sakta på en smal väg ska du hjälpa dem bakom att komma förbi: sakta in och kör åt sidan när det går. Exempel: du drar husvagn och fem bilar ligger bakom. Kör in på en ficka eller bred vägren en stund och låt dem passera.',
    es: 'Si vas despacio por una vía estrecha debes ayudar a los de detrás a pasar: reduce y apártate cuando puedas. Ejemplo: llevas una caravana y tienes cinco coches detrás. Métete un momento en un apartadero o arcén ancho y déjalos pasar.',
    en: 'If you are slow on a narrow road you must help those behind get past: slow down and pull aside when you can. Example: you tow a caravan with five cars behind. Pull into a lay-by or wide shoulder for a moment and let them pass.' },
  b13_06: {
    sv: 'I tät kö i alla fält räknas det inte som omkörning om ditt fält råkar rulla fortare. Exempel: i rusningstrafiken går vänster fält lite snabbare och du glider förbi bilarna till höger. Det är okej.',
    es: 'En atasco denso en todos los carriles no cuenta como adelantamiento que tu carril avance algo más rápido. Ejemplo: en hora punta el carril izquierdo va un poco más rápido y pasas a los de la derecha. No pasa nada.',
    en: 'In dense queues in every lane it does not count as overtaking if your lane happens to move faster. Example: at rush hour the left lane moves a bit quicker and you glide past cars on the right. That is fine.' },
  b13_07: {
    sv: 'Står bilarna bredvid stilla före ett övergångsställe kan de ha stannat för en gående du inte ser. Kör så sakta att du kan stanna direkt. Exempel: fältet till höger står still vid ett övergångsställe. Krypkör förbi, beredd att stanna.',
    es: 'Si los coches de al lado están parados ante un paso de peatones, puede que hayan parado por alguien que no ves. Ve tan despacio que puedas parar en el acto. Ejemplo: el carril derecho está parado en un paso de peatones. Pasa muy despacio, listo para parar.',
    en: 'If the cars next to you are stopped before a crossing, they may have stopped for someone you cannot see. Drive slowly enough to stop at once. Example: the right lane is stopped at a crossing. Creep past, ready to stop.' },
  b14_04: {
    sv: 'Märket säger hur långt avstånd du minst måste ha till fordonet framför. Exempel: före en lång bro visar märket 50 m. Släpp tillbaka så att det är minst 50 meter, ungefär tio billängder.',
    es: 'La señal indica la distancia mínima que debes dejar con el vehículo de delante. Ejemplo: antes de un puente largo la señal marca 50 m. Quédate atrás hasta tener al menos 50 metros, unos diez coches.',
    en: 'The sign says the minimum gap you must keep to the vehicle ahead. Example: before a long bridge the sign shows 50 m. Drop back until there are at least 50 metres, about ten car lengths.' },
  b14_05: {
    sv: 'Märket med lastbilen gäller bara tunga lastbilar. Du med personbil får köra om om vanliga regler tillåter det. Exempel: på en lång backe ser du märket. Lastbilarna stannar i höger fält, men du får köra förbi.',
    es: 'La señal con el camión solo vale para camiones pesados. Con turismo puedes adelantar si las normas habituales lo permiten. Ejemplo: en una cuesta larga ves la señal. Los camiones se quedan en el carril derecho, pero tú puedes pasarlos.',
    en: 'The sign with the lorry only applies to heavy lorries. In a car you may overtake if the usual rules allow it. Example: on a long hill you see the sign. The lorries stay in the right lane, but you may pass them.' },
  b15_01: {
    sv: 'Tavlan under märket visar vem märket gäller för. Här är det fordon med släp. Kör du utan släp gäller förbudet inte dig. Exempel: du kör vanlig bil utan släpkärra. Du får köra om om det annars är tillåtet och säkert.',
    es: 'La placa bajo la señal indica para quién vale. Aquí, vehículos con remolque. Si vas sin remolque, la prohibición no es para ti. Ejemplo: vas en coche sin remolque. Puedes adelantar si por lo demás está permitido y es seguro.',
    en: 'The plate under the sign shows who the sign applies to. Here it is vehicles with trailers. Without a trailer the ban does not apply to you. Example: you are in an ordinary car with no trailer. You may overtake if it is otherwise allowed and safe.' },
  b16_01: {
    sv: 'På en väg med tre fält och trafik åt båda hållen är fältet längst till vänster för de mötande. Du får inte köra där. Exempel: på en bred gata med tre fält och mötande trafik använder du bara de två till höger.',
    es: 'En una vía de tres carriles con tráfico en ambos sentidos, el de más a la izquierda es para los que vienen de frente. No puedes ir por él. Ejemplo: en una calle ancha de tres carriles con doble sentido usas solo los dos de la derecha.',
    en: 'On a three-lane road with traffic both ways, the far-left lane is for oncoming traffic. You must not drive there. Example: on a wide three-lane street with two-way traffic you only use the two on the right.' },
  b16_02: {
    sv: 'Även utan mittlinje är halva vägen till vänster de mötandes. Med fyra fält åt båda hållen kör du bara i de två till höger om mitten. Exempel: en bred gata saknar mittlinje i snön. Räkna ändå med att vänstra halvan är för de mötande.',
    es: 'Aunque no haya línea central, la mitad izquierda es de los que vienen. Con cuatro carriles y doble sentido, vas solo por los dos a la derecha del centro. Ejemplo: en una calle ancha la línea central está tapada por la nieve. Igualmente cuenta con que la mitad izquierda es de los que vienen.',
    en: 'Even with no centre line, the left half belongs to oncoming traffic. With four lanes and two-way traffic you only use the two to the right of the middle. Example: on a wide street the centre line is hidden by snow. Still treat the left half as theirs.' },
  b16_03: {
    sv: 'I tät kö i alla fält får bara den som ligger längst till höger byta fält. Andra får byta bara för att stanna, parkera eller hamna rätt inför en korsning. Exempel: du står i vänster fält i en tät kö och ska rakt fram långt bort. Stanna kvar i ditt fält.',
    es: 'En atasco denso en todos los carriles, solo quien va en el carril de más a la derecha puede cambiarse. Los demás solo para parar, aparcar o colocarse para un cruce. Ejemplo: estás en el carril izquierdo en un atasco y vas recto muy lejos. Quédate en tu carril.',
    en: 'In dense queues in every lane only the driver in the far-right lane may change lanes. Others may change only to stop, park or get in position for a junction. Example: you are in the left lane in a dense queue and going straight on a long way. Stay in your lane.' },
  b16_04: {
    sv: 'En heldragen linje mellan två fält åt samma håll betyder "stanna i ditt fält". Exempel: före en tunnel skiljs fälten åt med en heldragen linje. Välj fält före linjen börjar, sedan byter du inte.',
    es: 'Una línea continua entre dos carriles del mismo sentido significa "quédate en tu carril". Ejemplo: antes de un túnel los carriles están separados por línea continua. Elige carril antes de que empiece y luego no cambies.',
    en: 'A solid line between two lanes in the same direction means "stay in your lane". Example: before a tunnel the lanes are separated by a solid line. Pick your lane before the line starts, then do not change.' },
  b16_07: {
    sv: 'Att köra onödigt sakta eller bromsa plötsligt utan skäl kan orsaka olyckor och är inte tillåtet. Exempel: bilen bakom ligger nära och du bromsar hårt "för att visa". Det får du inte, det kan sluta med en krock.',
    es: 'Ir exageradamente despacio o frenar de golpe sin motivo puede causar accidentes y no está permitido. Ejemplo: el de detrás va pegado y frenas fuerte "para que aprenda". No puedes hacerlo; puede acabar en choque.',
    en: 'Driving needlessly slowly or braking suddenly for no reason can cause crashes and is not allowed. Example: the car behind is close and you brake hard "to teach them". You must not; it can end in a crash.' },
  b18_01: {
    sv: 'Ligger du tätt bakom en lastbil kan den som vill köra om er inte komma in mellan. Håll så stort avstånd att en bil får plats. Exempel: på landsvägen ligger du bakom en lastbil och en bil vill förbi. Med en lucka kan den köra om er en i taget.',
    es: 'Si vas pegado a un camión, quien quiera adelantaros no puede meterse entre vosotros. Deja espacio para que quepa un coche. Ejemplo: en carretera vas detrás de un camión y un coche quiere pasar. Con un hueco puede adelantaros de uno en uno.',
    en: 'If you sit close behind a lorry, someone overtaking you both cannot slot in between. Leave enough room for a car. Example: on a country road you are behind a lorry and a car wants to pass. With a gap it can overtake you one at a time.' },
  b18_03: {
    sv: 'En tung lastbil får köra högst 80 på vanlig väg (90 på motorväg), även om skylten visar mer. Räkna med att den kör långsammare än du. Exempel: på en 100-väg kommer du ikapp en lastbil i 80. Det är helt normalt.',
    es: 'Un camión pesado puede ir como máximo a 80 en carretera normal (90 en autopista), aunque la señal marque más. Cuenta con que irá más lento que tú. Ejemplo: en una vía de 100 alcanzas a un camión a 80. Es lo normal.',
    en: 'A heavy lorry may do at most 80 on an ordinary road (90 on a motorway), even if the sign shows more. Expect it to be slower than you. Example: on a 100 road you catch up with a lorry doing 80. That is quite normal.' },
  b11_21: {
    sv: 'När två fält blir ett ska båda hjälpas åt. Ingen har "rätt" att trycka sig före. Exempel: vid märket glider bilarna ihop omväxlande, och du släpper in en bil framför dig.',
    es: 'Cuando dos carriles se hacen uno, los dos deben colaborar. Nadie tiene "derecho" a colarse. Ejemplo: en la señal los coches se van juntando por turnos y tú dejas entrar a uno delante.',
    en: 'When two lanes become one, both must help each other. Nobody has the "right" to push in first. Example: at the sign the cars merge in turn and you let one in ahead of you.' },
  b17_07: {
    sv: 'Märket säger att körfälten blir färre. Ligger du i fältet som tar slut, visa hänsyn och anpassa dig. De andra ska också göra plats. Exempel: ditt fält slutar om 300 m. Blinka i tid och glid in i en lucka.',
    es: 'La señal indica que se reduce el número de carriles. Si vas en el que se acaba, adáptate con consideración. Los demás también deben hacer sitio. Ejemplo: tu carril se acaba en 300 m. Pon el intermitente con tiempo y entra en un hueco.',
    en: 'The sign says the number of lanes is reducing. If you are in the lane that ends, adapt with consideration. Others must also make room. Example: your lane ends in 300 m. Signal in time and slide into a gap.' },
  b17_08: {
    sv: 'Det här orange märket betyder att ditt körfält är avstängt och att det inte finns något annat fält åt samma håll. Du kommer alltså inte förbi den vägen. Exempel: vid ett vägarbete ser du märket. Följ omledningen eller vänta enligt anvisningarna.',
    es: 'Esta señal naranja indica que tu carril está cerrado y que no hay otro carril en el mismo sentido. Por ahí no vas a poder pasar. Ejemplo: en unas obras ves la señal. Sigue el desvío o espera según las indicaciones.',
    en: 'This orange sign means your lane is closed and there is no other lane in the same direction. So you cannot get through that way. Example: at roadworks you see the sign. Follow the diversion or wait as directed.' },
  b17_09: {
    sv: 'Det här orange märket betyder att ett fält är stängt men att ett annat fält åt samma håll går att använda. Exempel: vid ett vägarbete på motorvägen ser du märket. Blinka och byt i god tid till det öppna fältet.',
    es: 'Esta señal naranja indica que un carril está cerrado pero que se puede usar otro del mismo sentido. Ejemplo: en unas obras de autopista ves la señal. Pon el intermitente y cámbiate con tiempo al carril abierto.',
    en: 'This orange sign means one lane is closed but another lane in the same direction can be used. Example: at motorway roadworks you see the sign. Signal and move to the open lane in good time.' },
  b19_02: {
    sv: 'Förbudet mot omkörning före en järnvägskorsning gäller inte om korsningen har bommar eller signaler. Men omkörningen måste ändå vara säker. Exempel: märket visar bommar, och vägen är fri och överblickbar. Du får köra om den långsamma bilen.',
    es: 'La prohibición de adelantar antes de un paso a nivel no rige si tiene barreras o semáforos. Pero el adelantamiento debe ser seguro igualmente. Ejemplo: la señal indica barreras y la vía está libre y con buena vista. Puedes adelantar al coche lento.',
    en: 'The ban on overtaking before a level crossing does not apply if it has barriers or signals. But the overtake must still be safe. Example: the sign shows barriers, and the road is clear and visible. You may overtake the slow car.' },
  b9_16: {
    sv: 'Att köra 31–40 km/h för fort är det vanligaste skälet till att körkortet dras in, oftast i två månader. Exempel: 105 på en 70-väg är 35 för mycket. Det betyder normalt två månader utan körkort.',
    es: 'Ir entre 31 y 40 km/h por encima es el motivo más habitual de retirada del carné, normalmente dos meses. Ejemplo: 105 en una vía de 70 son 35 de más. Eso suele suponer dos meses sin carné.',
    en: 'Speeding by 31–40 km/h is the most common reason for losing your licence, usually for two months. Example: 105 on a 70 road is 35 too fast. That normally means two months without a licence.' },
  b9_17: {
    sv: 'Där gränsen är 30 eller lägre är det strängare, för där finns ofta barn och gående. Redan 21–30 för fort ger normalt två månader utan körkort. Exempel: 55 förbi en skola med 30-skylt kan alltså kosta körkortet.',
    es: 'Donde el límite es de 30 o menos es más estricto, porque suele haber niños y peatones. Ya con 21–30 de más suelen ser dos meses sin carné. Ejemplo: ir a 55 junto a un colegio con señal de 30 puede costarte el carné.',
    en: 'Where the limit is 30 or lower it is stricter, because there are often children and pedestrians. Even 21–30 too fast normally means two months without a licence. Example: 55 past a school with a 30 sign can cost you your licence.' },
  b18_02: {
    sv: 'En moped klass I (EU-moped) får köra högst 45 km/h, även där bilar får köra fortare. Exempel: du kör moped på en 70-väg. Du får inte köra fortare än 45, så håll till höger.',
    es: 'Un ciclomotor clase I puede ir como máximo a 45 km/h, aunque los coches puedan ir más rápido. Ejemplo: vas en ciclomotor por una vía de 70. No puedes pasar de 45, así que mantente a la derecha.',
    en: 'A class I moped may do at most 45 km/h, even where cars may go faster. Example: you ride a moped on a 70 road. You may not exceed 45, so keep to the right.' },
  b9_25: {
    sv: 'Ett släp med ledad dragstång och påskjutsbroms (styrande framaxel) är svårare att hålla stabilt och får bara dras i högst 40 km/h. Exempel: grannen lånar ut ett gammalt släp med vridbar framaxel. Kör högst 40 med det.',
    es: 'Un remolque con lanza articulada y freno de inercia (eje delantero que gira) es más difícil de mantener estable y solo puede ir a 40 km/h como máximo. Ejemplo: el vecino te presta un remolque viejo con eje delantero giratorio. Con él ve como máximo a 40.',
    en: 'A trailer with an articulated drawbar and overrun brake (steering front axle) is harder to keep stable and may only be towed at 40 km/h at most. Example: a neighbour lends you an old trailer with a turning front axle. Do no more than 40 with it.' },
  b18_11: {
    sv: 'Fordon som bara kan köra högst 40 km/h ska hålla sig så nära högra kanten som möjligt, gärna på vägrenen. Då kan snabbare trafik passera. Exempel: du kör traktor på en landsväg med bred vägren. Kör längst ut till höger.',
    es: 'Los vehículos que solo pueden ir a 40 km/h como máximo deben ir lo más pegados posible al borde derecho, en el arcén si lo hay. Así los más rápidos pueden pasar. Ejemplo: conduces un tractor por una carretera con arcén ancho. Ve todo a la derecha.',
    en: 'Vehicles that can do at most 40 km/h must keep as close to the right edge as possible, on the shoulder if there is one. Then faster traffic can pass. Example: you drive a tractor on a road with a wide shoulder. Keep to the far right.' },
  b11_25: {
    sv: 'Nöduppställningsplatsen är till för haveri och motorstopp, inte för pauser. Vill du vila, kör till en rastplats. Exempel: du är trött och ser en ficka med märket. Kör vidare till närmaste rastplats i stället.',
    es: 'El apartadero de emergencia es para averías y motores parados, no para descansar. Si quieres descansar, ve a un área de descanso. Ejemplo: estás cansado y ves un apartadero con la señal. Sigue hasta el área de descanso más cercana.',
    en: 'The emergency lay-by is for breakdowns and engine failure, not for breaks. If you want to rest, drive to a rest area. Example: you are tired and see a lay-by with the sign. Drive on to the nearest rest area instead.' },
  b16_05: {
    sv: 'Möter du en spårvagn eller ett tåg som går mitt i vägen håller du dig till höger, som vid vanliga möten. Exempel: spårvagnen kommer emot dig mitt på gatan. Håll till höger så går ni förbi varandra.',
    es: 'Si te cruzas con un tranvía o tren que va por el centro de la vía, mantente a la derecha, como en cualquier cruce. Ejemplo: el tranvía viene de frente por el centro de la calle. Mantente a la derecha y os cruzaréis.',
    en: 'When you meet a tram or train running in the middle of the road, keep right, as with any oncoming vehicle. Example: the tram is coming towards you in the middle of the street. Keep right and you will pass each other.' },
  // ---------- Stanna och parkera (lv 7) ----------
  q52: {
    sv: 'Tänk: "väntar bilen för trafikens skull, för att någon kliver i eller ur, eller för lastning?" Om inte, är det parkering, även om du sitter kvar. Exempel: du stannar 20 sekunder för att kompisen hoppar ur = stanna. Du väntar fem minuter på att kompisen kommer ut = parkering.',
    es: 'Piensa: "¿el coche está parado por el tráfico, porque alguien sube o baja, o para cargar?" Si no, es aparcar, aunque sigas dentro. Ejemplo: paras 20 segundos para que tu amiga se baje = parar. Esperas cinco minutos a que salga = aparcar.',
    en: 'Think: "is the car standing because of traffic, because someone is getting in or out, or for loading?" If not, it is parking, even if you stay inside. Example: you stop 20 seconds while your friend hops out = stopping. You wait five minutes for your friend to come out = parking.' },
  ph_27: {
    sv: 'På en på- och avstigningsplats får du stanna medan någon kliver i eller ur. Att stå och vänta på någon som inte har kommit ut är parkering, även om du sitter kvar. Exempel: kompisen står redo vid dörren och hoppar in direkt = okej. Hen är inte klar än = kör ett varv och kom tillbaka.',
    es: 'En una zona de subida y bajada puedes parar mientras alguien sube o baja. Esperar a alguien que todavía no ha salido es aparcar, aunque sigas en el coche. Ejemplo: tu amiga está lista en la puerta y sube en el acto = bien. Aún no está = da una vuelta y vuelve.',
    en: 'At a pick-up and drop-off point you may stop while someone gets in or out. Waiting for someone who has not come out yet is parking, even if you stay in the car. Example: your friend is ready at the door and jumps straight in = fine. They are not ready = drive round the block and come back.' },
  q49: {
    sv: 'Står en bil precis före ett övergångsställe skymmer den barn och gående som ska gå över. Därför: inte på det och inte inom 10 meter före. Exempel: 10 meter är ungefär två billängder. Parkera längre bak än så.',
    es: 'Un coche aparcado justo antes de un paso de peatones tapa a los niños y peatones que van a cruzar. Por eso: ni encima ni a menos de 10 metros antes. Ejemplo: 10 metros son unos dos coches. Aparca más atrás.',
    en: 'A car parked just before a crossing hides children and pedestrians about to cross. So: not on it and not within 10 metres before it. Example: 10 metres is about two car lengths. Park further back than that.' },
  q50: {
    sv: 'En bil nära korsningen skymmer sikten för alla som svänger. Därför får du inte stanna eller parkera inom 10 meter från den korsande körbanan. Exempel: du ska parkera på en villagata nära en korsning. Gå två billängder bort från hörnet.',
    es: 'Un coche junto al cruce tapa la vista a todos los que giran. Por eso no puedes parar ni aparcar a menos de 10 metros de la calzada que cruza. Ejemplo: vas a aparcar cerca de una esquina en un barrio. Aléjate dos coches de la esquina.',
    en: 'A car near a junction blocks everyone’s view as they turn. So you must not stop or park within 10 metres of the crossing road. Example: you are parking near a corner in a residential street. Move two car lengths away from the corner.' },
  b4_12: {
    sv: 'Samma tanke som vid övergångsställen: inte på en korsande cykel- eller gångbana, och inte inom 10 meter före. Exempel: du vill släppa av en kompis precis före cykelbanan. Stanna minst två billängder innan, eller efter den.',
    es: 'La misma idea que con los pasos de peatones: ni encima de un carril bici o paso peatonal que cruza, ni a menos de 10 metros antes. Ejemplo: quieres dejar a un amigo justo antes del carril bici. Para al menos dos coches antes, o después.',
    en: 'Same idea as at zebra crossings: not on a crossing cycle track or footpath, and not within 10 metres before it. Example: you want to drop a friend just before the cycle track. Stop at least two car lengths before it, or after it.' },
  q51: {
    sv: 'Parkera på höger sida, i samma riktning som du kör. Då kör du inte tvärs över mötande körfält och kommer ut åt rätt håll. Exempel: huset du ska till ligger på vänster sida. Vänd eller kör runt och parkera på höger sida.',
    es: 'Aparca a la derecha, en el mismo sentido en que circulas. Así no cruzas el carril contrario y sales hacia el lado correcto. Ejemplo: la casa a la que vas está a la izquierda. Da la vuelta y aparca a la derecha.',
    en: 'Park on the right, facing the way you are driving. Then you do not cross the oncoming lane and you pull out in the right direction. Example: the house you are visiting is on the left. Turn round and park on the right.' },
  b1_79: {
    sv: 'På en enkelriktad gata kommer ingen emot dig, så du får parkera på båda sidor. Exempel: på en enkelriktad gata i stan finns en ledig plats till vänster. Du får ta den.',
    es: 'En una calle de sentido único no viene nadie de frente, así que puedes aparcar a ambos lados. Ejemplo: en una calle de sentido único hay un hueco libre a la izquierda. Puedes cogerlo.',
    en: 'On a one-way street nobody comes towards you, so you may park on either side. Example: on a one-way street in town there is a free space on the left. You may take it.' },
  b12_21: {
    sv: 'Normalt parkerar du till höger. Men ligger spårvägsspår på höger sida får du stanna eller parkera till vänster, så att du inte står i vägen för spårvagnen. Exempel: spårvagnsspåren går längs höger kant. Ställ bilen vid vänster kant.',
    es: 'Normalmente aparcas a la derecha. Pero si las vías del tranvía van por la derecha, puedes parar o aparcar a la izquierda para no estorbar al tranvía. Ejemplo: las vías del tranvía van junto al borde derecho. Deja el coche en el izquierdo.',
    en: 'Normally you park on the right. But if tram tracks run along the right side, you may stop or park on the left so you are not in the tram’s way. Example: the tram tracks run along the right kerb. Leave the car by the left kerb.' },
  b7_16: {
    sv: 'Utan skyltar eller markeringar parkerar du parallellt med kanten och så nära den som möjligt. Då tar bilen minst plats på gatan. Exempel: du parkerar längs en gata utan rutor. Ställ bilen rakt och nära trottoarkanten, inte snett ut i gatan.',
    es: 'Sin señales ni marcas, aparcas en paralelo al borde y lo más pegado posible. Así el coche ocupa poco espacio de la calle. Ejemplo: aparcas en una calle sin plazas pintadas. Deja el coche recto y junto al bordillo, no torcido hacia la calle.',
    en: 'With no signs or markings you park parallel to the kerb and as close to it as possible. Then the car takes up little room. Example: you park on a street with no marked bays. Put the car straight and close to the kerb, not angled out into the street.' },
  q54: {
    sv: 'I en kurva eller vid ett krön med skymd sikt ser andra inte din bil förrän de är alldeles nära. Stanna inte där. Exempel: kompisen vill gå av mitt i en skarp kurva. Kör vidare till en rak bit där bilen syns långt.',
    es: 'En una curva o cambio de rasante sin visibilidad, los demás no ven tu coche hasta tenerlo encima. No pares ahí. Ejemplo: tu amigo quiere bajarse en plena curva cerrada. Sigue hasta una recta donde el coche se vea de lejos.',
    en: 'On a bend or crest with poor visibility, others do not see your car until they are right on it. Do not stop there. Example: your friend wants to get out in the middle of a sharp bend. Drive on to a straight bit where the car can be seen from far away.' },
  q55: {
    sv: 'Cykelbanor och gångbanor är till för cyklister och gående. En bil där, även kort, tvingar ut dem i gatan. Exempel: du ska släppa av en kompis. Stanna inte på cykelbanan, hitta en plats vid gatukanten där det är tillåtet.',
    es: 'Los carriles bici y las aceras son para ciclistas y peatones. Un coche ahí, aunque sea un momento, les obliga a salir a la calzada. Ejemplo: vas a dejar a un amigo. No pares en el carril bici; busca un sitio permitido junto al bordillo.',
    en: 'Cycle tracks and footpaths are for cyclists and pedestrians. A car there, even briefly, forces them out into the road. Example: you are dropping off a friend. Do not stop on the cycle track; find a spot at the kerb where it is allowed.' },
  b4_03: {
    sv: 'Ett cykelfält är en del av gatan som är målad för cyklister. Du får inte stanna där, inte ens kort. Exempel: kompisen vill hoppa av vid caféet och cykelfältet ligger längs kanten. Hitta en plats där du inte står i cykelfältet.',
    es: 'Un carril bici pintado en la calzada es para ciclistas. No puedes parar ahí, ni siquiera un momento. Ejemplo: tu amiga quiere bajarse en la cafetería y el carril bici va junto al borde. Busca un sitio fuera del carril bici.',
    en: 'A cycle lane is part of the road painted for cyclists. You must not stop there, not even briefly. Example: your friend wants to hop out at the café and the cycle lane runs along the kerb. Find a spot that is not in the cycle lane.' },
  b4_07: {
    sv: 'I tätort är trottoaren för gående. Bilar får inte stanna eller parkera där, inte ens med två hjul. Exempel: gatan är smal och du vill ställa två hjul på trottoaren. Det är inte tillåtet, hitta en annan plats.',
    es: 'En poblado la acera es para peatones. Los coches no pueden parar ni aparcar en ella, ni siquiera con dos ruedas. Ejemplo: la calle es estrecha y quieres subir dos ruedas a la acera. No está permitido; busca otro sitio.',
    en: 'In built-up areas the pavement is for pedestrians. Cars may not stop or park on it, not even with two wheels. Example: the street is narrow and you want to put two wheels on the pavement. That is not allowed; find another spot.' },
  b12_24: {
    sv: 'På gång- och cykelbanor får bara tvåhjuliga cyklar och mopeder klass II stanna eller parkera. En bil får aldrig stå där. Exempel: du vill parkera bilen på gång- och cykelbanan bakom huset. Det får du inte.',
    es: 'En aceras y carriles bici solo pueden parar o aparcar bicis de dos ruedas y ciclomotores clase II. Un coche nunca. Ejemplo: quieres dejar el coche en el carril bici-peatonal detrás de casa. No puedes.',
    en: 'On footpaths and cycle tracks only two-wheeled bicycles and class II mopeds may stop or park. A car never may. Example: you want to park on the shared path behind the house. You may not.' },
  b4_01: {
    sv: 'I en cirkulationsplats kör alla runt i samma flöde. En bil som stannar där blockerar hela rondellen. Exempel: kompisen vill gå av vid rondellen. Kör ut och stanna på en tillåten plats efter den.',
    es: 'En una rotonda todos circulan en el mismo flujo. Un coche parado ahí bloquea toda la rotonda. Ejemplo: tu amigo quiere bajarse en la rotonda. Sal de ella y para en un sitio permitido después.',
    en: 'In a roundabout everyone moves in one flow. A car stopping there blocks the whole roundabout. Example: your friend wants to get out at the roundabout. Leave it and stop at an allowed place afterwards.' },
  b4_02: {
    sv: 'En tunnel är trång och mörk, och en bil som står still där är svår att se och svår att komma förbi. Du stannar bara om det är kö eller nödläge. Exempel: du vill kolla kartan inne i tunneln. Vänta tills du har kommit ut.',
    es: 'Un túnel es estrecho y oscuro, y un coche parado ahí se ve mal y es difícil de esquivar. Solo paras si hay cola o emergencia. Ejemplo: quieres mirar el mapa dentro del túnel. Espera a haber salido.',
    en: 'A tunnel is narrow and dark, and a car standing still there is hard to see and hard to get past. You only stop for a queue or an emergency. Example: you want to check the map inside the tunnel. Wait until you are out.' },
  b4_04: {
    sv: 'Bussfilen ska vara fri för bussarna. Stannar du där, även kort, får bussen gå runt dig. Exempel: kompisen vill gå av vid en affär och bussfilen ligger längs kanten. Stanna inte där, hitta en annan plats.',
    es: 'El carril bus tiene que estar libre para los autobuses. Si paras ahí, aunque sea un momento, el autobús tiene que esquivarte. Ejemplo: tu amiga quiere bajarse en una tienda y el carril bus va junto al borde. No pares ahí; busca otro sitio.',
    en: 'The bus lane must be kept clear for buses. If you stop there, even briefly, the bus has to go round you. Example: your friend wants to get out at a shop and the bus lane runs along the kerb. Do not stop there; find another place.' },
  b4_05: {
    sv: 'Står bilen nära en heldragen mittlinje kan andra inte köra förbi utan att korsa linjen. Därför minst 3 meter mellan bilen och linjen, om inte en streckad linje finns emellan. Exempel: på en smal väg med heldragen linje ryms inte bilen. Hitta en bredare plats.',
    es: 'Si el coche está cerca de una línea central continua, los demás no pueden pasar sin cruzarla. Por eso, al menos 3 metros entre el coche y la línea, salvo que haya una discontinua en medio. Ejemplo: en una vía estrecha con línea continua no cabe el coche. Busca un sitio más ancho.',
    en: 'If the car is close to a solid centre line, others cannot pass without crossing it. So keep at least 3 metres between car and line, unless a broken line runs between. Example: on a narrow road with a solid line the car will not fit. Find a wider spot.' },
  b4_06: {
    sv: 'Att dubbelparkera, alltså ställa bilen bredvid en som redan står vid kanten, blockerar gatan. Det är förbjudet (motorcyklar och andra tvåhjulingar utan sidvagn är undantagna). Exempel: alla platser är tagna utanför affären. Kör vidare och leta i stället för att ställa dig bredvid.',
    es: 'Aparcar en doble fila, es decir junto a un coche que ya está en el borde, bloquea la calle. Está prohibido (salvo motos y otros vehículos de dos ruedas sin sidecar). Ejemplo: todas las plazas delante de la tienda están ocupadas. Sigue buscando en vez de ponerte en doble fila.',
    en: 'Double parking, leaving the car beside one already at the kerb, blocks the street. It is banned (two-wheelers without a sidecar are exempt). Example: all the spaces outside the shop are taken. Drive on and look elsewhere instead of parking alongside.' },
  b4_08: {
    sv: 'Inom en ruta ska hela bilen stå inne, inget hjul utanför, och den får inte hindra andra. Exempel: rutan är trång och ett hjul hamnar på linjen. Backa ut och ställ om bilen.',
    es: 'En una plaza marcada todo el coche debe quedar dentro, sin ruedas fuera, y sin bloquear a otros. Ejemplo: la plaza es estrecha y una rueda queda sobre la línea. Sal y vuelve a aparcar.',
    en: 'In a marked bay the whole car must be inside, no wheel outside, and it must not block others. Example: the bay is tight and a wheel ends up on the line. Pull out and park again.' },
  b12_25: {
    sv: 'Du får inte parkera så att en annan bil blir instängd. Exempel: på en full parkering vill du ställa dig bakom en parkerad bil "bara en stund". Då kan den inte köra ut, så det är förbjudet.',
    es: 'No puedes aparcar de forma que otro coche quede encerrado. Ejemplo: en un aparcamiento lleno quieres ponerte detrás de un coche aparcado "solo un momento". Así no puede salir, y está prohibido.',
    en: 'You must not park so another car is shut in. Example: in a full car park you want to stop behind a parked car "just for a minute". Then it cannot get out, so it is banned.' },
  b1_78: {
    sv: 'Framför en infart måste de som bor där kunna komma in och ut. Parkera inte så att infarten blockeras. Exempel: du hälsar på en kompis och den enda lediga platsen är framför grannens garageport. Leta vidare.',
    es: 'Delante de una entrada, los que viven ahí tienen que poder entrar y salir. No aparques bloqueándola. Ejemplo: visitas a una amiga y el único hueco está delante del garaje del vecino. Sigue buscando.',
    en: 'In front of a driveway the people who live there must be able to get in and out. Do not park so the driveway is blocked. Example: you visit a friend and the only free spot is in front of the garage door next door. Keep looking.' },
  b4_11: {
    sv: 'Andra måste kunna se skyltar och trafikljus. Ställ inte bilen så att den skymmer dem. Exempel: du vill stanna precis framför en stoppskylt. Då ser bilen bakom inte skylten, så stanna någon annanstans.',
    es: 'Los demás tienen que poder ver las señales y los semáforos. No dejes el coche tapándolos. Ejemplo: quieres parar justo delante de una señal de STOP. El de detrás no la vería, así que para en otro sitio.',
    en: 'Others must be able to see signs and traffic lights. Do not leave the car where it hides them. Example: you want to stop right in front of a STOP sign. The car behind would not see it, so stop somewhere else.' },
  b1_74: {
    sv: 'Bussen behöver plats att köra in och ut. Ingen parkering från 20 meter före till 5 meter efter hållplatsskylten. Att stanna kort för att någon kliver i eller ur går bra. Exempel: kompisen hoppar av vid busshållplatsen = okej. Lämna bilen där och gå in i en affär = inte okej.',
    es: 'El autobús necesita sitio para entrar y salir. No se aparca desde 20 metros antes hasta 5 metros después de la señal de parada. Parar un momento para que alguien suba o baje sí vale. Ejemplo: tu amiga se baja en la parada = bien. Dejar el coche ahí e ir a una tienda = no.',
    en: 'The bus needs room to pull in and out. No parking from 20 metres before to 5 metres after the stop sign. Stopping briefly for someone to get in or out is fine. Example: your friend hops out at the bus stop = fine. Leaving the car there to go into a shop = not fine.' },
  b1_75: {
    sv: 'Nära en järnvägskorsning måste alla se tåget och kunna komma undan. Ingen parkering inom 30 meter från den. Exempel: 30 meter är ungefär sex billängder. Parkera längre bort än så från spåret.',
    es: 'Cerca de un paso a nivel todos tienen que ver el tren y poder apartarse. No se aparca a menos de 30 metros. Ejemplo: 30 metros son unos seis coches. Aparca más lejos de las vías.',
    en: 'Near a level crossing everyone must see the train and be able to get away. No parking within 30 metres of it. Example: 30 metres is about six car lengths. Park further from the tracks than that.' },
  b1_76: {
    sv: 'På en huvudled går trafiken fort och har företräde. En parkerad bil blir ett farligt hinder. Att stanna kort, t.ex. för att släppa av någon, kan vara tillåtet. Exempel: du vill lämna bilen vid vägkanten på huvudleden och handla. Hitta en parkering i stället.',
    es: 'En una vía principal el tráfico va rápido y tiene preferencia. Un coche aparcado es un obstáculo peligroso. Parar un momento, por ejemplo para que alguien baje, puede estar permitido. Ejemplo: quieres dejar el coche en el borde de la vía principal para comprar. Busca un aparcamiento.',
    en: 'On a main road traffic is fast and has priority. A parked car becomes a dangerous obstacle. Stopping briefly, for example to drop someone off, may be allowed. Example: you want to leave the car at the edge of the main road and go shopping. Find a car park instead.' },
  ph_10: {
    sv: 'Den gula romben visar att vägen är huvudled. Där är parkering förbjuden, men ett kort stopp för att släppa av någon kan vara tillåtet. Exempel: på vägen på bilden lämnar du inte bilen, men en kompis får hoppa ur snabbt om det är säkert.',
    es: 'El rombo amarillo indica que es una vía principal. Ahí está prohibido aparcar, pero una parada corta para que alguien baje puede estar permitida. Ejemplo: en la vía de la foto no dejas el coche, pero un amigo puede bajarse rápido si es seguro.',
    en: 'The yellow diamond shows the road is a main road. Parking is banned there, but a short stop to drop someone off may be allowed. Example: on the road in the photo you do not leave the car, but a friend may hop out quickly if it is safe.' },
  b7_17: {
    sv: 'En mötesplats på en smal väg är till för att bilar ska kunna mötas. Står du parkerad där finns ingen plats att väja. Exempel: på en smal skogsväg finns en ficka med mötesplatsmärke. Använd den för att mötas, inte för att parkera.',
    es: 'Un apartadero en una vía estrecha sirve para que los coches puedan cruzarse. Si aparcas ahí, nadie tiene donde apartarse. Ejemplo: en un camino estrecho de bosque hay un ensanche con la señal de apartadero. Úsalo para cruzarte, no para aparcar.',
    en: 'A passing place on a narrow road lets cars meet each other. If you park there, nobody has room to pull in. Example: on a narrow forest road there is a lay-by with the passing-place sign. Use it to let cars pass, not to park.' },
  b1_77: {
    sv: 'På en gata i tätort får du på vardagar stå på samma plats högst 24 timmar i följd, om inga lokala regler säger något annat. Exempel: du ställer bilen utanför huset en måndag morgon. På tisdag morgon behöver du flytta den.',
    es: 'En una calle de poblado, en días laborables puedes estar en el mismo sitio como máximo 24 horas seguidas, si las normas locales no dicen otra cosa. Ejemplo: dejas el coche delante de casa el lunes por la mañana. El martes por la mañana tienes que moverlo.',
    en: 'On a street in a built-up area, on weekdays you may stay in the same place for at most 24 hours in a row, unless local rules say otherwise. Example: you leave the car outside the house on Monday morning. By Tuesday morning you need to move it.' },
  b12_22: {
    sv: 'På parkeringsskivan avrundar du alltid uppåt till nästa hel- eller halvtimme. Exempel: du parkerar 10.10 och ställer skivan på 10.30. Parkerar du 10.40 ställer du på 11.00.',
    es: 'En el disco de aparcamiento siempre redondeas hacia arriba a la siguiente hora o media hora. Ejemplo: aparcas a las 10.10 y pones el disco en las 10.30. Si aparcas a las 10.40, lo pones en las 11.00.',
    en: 'On the parking disc you always round up to the next hour or half hour. Example: you park at 10.10 and set the disc to 10.30. If you park at 10.40, you set it to 11.00.' },
  b15_04: {
    sv: 'Två steg: avrunda uppåt till nästa halvtimme och lägg sedan till tiden på tavlan. 9.40 blir 10.00, plus 2 timmar = 12.00. Exempel: du parkerar 13.05 en onsdag. Skivan 13.30, och du ska vara borta senast 15.30.',
    es: 'Dos pasos: redondea hacia arriba a la siguiente media hora y suma el tiempo de la placa. Las 9.40 pasan a 10.00, más 2 horas = 12.00. Ejemplo: aparcas a las 13.05 un miércoles. Disco a las 13.30, y debes irte como tarde a las 15.30.',
    en: 'Two steps: round up to the next half hour, then add the time on the plate. 9.40 becomes 10.00, plus 2 hours = 12.00. Example: you park at 13.05 on a Wednesday. Disc at 13.30, and you must leave by 15.30.' },
  b2_32: {
    sv: 'En tavla med en parkeringsskiva betyder att du ska lägga en p-skiva i bilen med tiden du kom. Ofta står också hur länge du får stå. Exempel: tavlan visar skivan och "1 tim". Ställ in tiden, lägg skivan framtill och kom tillbaka inom en timme.',
    es: 'Una placa con un disco de aparcamiento significa que debes poner el disco en el coche con tu hora de llegada. A menudo indica también cuánto tiempo puedes estar. Ejemplo: la placa muestra el disco y "1 tim". Pon la hora, deja el disco delante y vuelve antes de una hora.',
    en: 'A plate with a parking disc means you must put a disc in the car showing when you arrived. It often also says how long you may stay. Example: the plate shows the disc and "1 tim". Set the time, put the disc at the front and be back within an hour.' },
  b12_23: {
    sv: 'Biljetten eller skivan ska ligga framtill i bilen och synas utifrån, så att den som kontrollerar kan läsa den. Exempel: du lägger p-biljetten på instrumentbrädan bakom vindrutan, med texten uppåt.',
    es: 'El tique o el disco deben ir en la parte delantera del coche y verse desde fuera, para que el vigilante los pueda leer. Ejemplo: dejas el tique en el salpicadero detrás del parabrisas, con el texto hacia arriba.',
    en: 'The ticket or disc must be at the front of the car and visible from outside, so the warden can read it. Example: you put the ticket on the dashboard behind the windscreen, text facing up.' },
  b15_06: {
    sv: 'Tavlan "P-biljett" betyder att parkeringen är gratis, men du måste ändå ta en biljett och lägga den synligt framtill. Exempel: automaten ger dig en gratis biljett med tiden. Lägg den på instrumentbrädan.',
    es: 'La placa "P-biljett" significa que aparcar es gratis, pero aun así tienes que sacar un tique y dejarlo visible delante. Ejemplo: la máquina te da un tique gratis con la hora. Déjalo en el salpicadero.',
    en: 'The "P-biljett" plate means parking is free, but you must still take a ticket and leave it visible at the front. Example: the machine gives you a free ticket with the time. Put it on the dashboard.' },
  b5_04: {
    sv: 'Tavlan visar hur länge du får stå som mest. "2 tim" betyder högst två timmar. Exempel: du parkerar klockan 14 vid skylten. Senast 16 ska bilen vara flyttad.',
    es: 'La placa indica el tiempo máximo. "2 tim" significa como máximo dos horas. Ejemplo: aparcas a las 14 junto a la señal. Como tarde a las 16 tienes que haber movido el coche.',
    en: 'The plate shows the longest you may stay. "2 tim" means two hours at most. Example: you park at 14.00 by the sign. By 16.00 the car must be moved.' },
  ph_29: {
    sv: 'Tavlan "10 min" visar längsta tiden. Utan tavla med klockslag gäller den hela tiden. Exempel: du parkerar här för att hämta ett paket. Efter 10 minuter måste bilen vara borta, oavsett vilken tid det är.',
    es: 'La placa "10 min" indica el tiempo máximo. Sin placa de horario, vale siempre. Ejemplo: aparcas aquí para recoger un paquete. A los 10 minutos el coche tiene que haberse ido, sea la hora que sea.',
    en: 'The "10 min" plate shows the longest time. With no plate showing hours, it applies all the time. Example: you park here to collect a parcel. After 10 minutes the car must be gone, whatever the time.' },
  b5_05: {
    sv: '"Avgift" betyder att du ska betala för att parkera, enligt anvisningarna på platsen. Exempel: du ser "Avgift" under P-märket. Leta efter automaten eller betalappen innan du går.',
    es: '"Avgift" significa que tienes que pagar para aparcar, según las indicaciones del lugar. Ejemplo: ves "Avgift" bajo la señal de P. Busca la máquina o la app de pago antes de irte.',
    en: '"Avgift" means you must pay to park, as shown on site. Example: you see "Avgift" under the P sign. Look for the machine or payment app before you walk away.' },
  ph_23: {
    sv: '"Boende" ger boende med tillstånd särskilda villkor, men förbjuder inte andra. "Avgift" betyder att du betalar. Exempel: du bor inte här men får parkera på platsen på bilden om du betalar avgiften.',
    es: '"Boende" da condiciones especiales a los residentes con permiso, pero no prohíbe aparcar a los demás. "Avgift" significa que pagas. Ejemplo: no vives aquí, pero puedes aparcar en el sitio de la foto si pagas.',
    en: '"Boende" gives residents with a permit special terms, but does not ban others. "Avgift" means you pay. Example: you do not live here, but you may park at the spot in the photo if you pay.' },
  b5_07: {
    sv: 'Tavlan "Boende" betyder att de som bor i området och har tillstånd har egna villkor. Du som inte bor där följer de vanliga reglerna på skylten. Exempel: skylten säger "Avgift" och "Boende". Du betalar, de boende med tillstånd har sina egna regler.',
    es: 'La placa "Boende" significa que los residentes con permiso tienen sus propias condiciones. Si no vives allí, sigues las normas normales de la señal. Ejemplo: la señal dice "Avgift" y "Boende". Tú pagas; los residentes con permiso tienen sus reglas.',
    en: 'The "Boende" plate means residents with a permit have their own terms. If you do not live there, you follow the normal rules on the sign. Example: the sign says "Avgift" and "Boende". You pay; residents with permits have their own rules.' },
  b5_06: {
    sv: 'Rullstolssymbolen betyder att platsen är för fordon med parkeringstillstånd för rörelsehindrade. Har du inget tillstånd får du inte stå där, hur kort det än är. Exempel: platsen närmast affären har rullstolssymbol. Välj en annan plats.',
    es: 'El símbolo de la silla de ruedas significa que la plaza es para vehículos con permiso de movilidad reducida. Sin permiso no puedes ponerte ahí, por corto que sea. Ejemplo: la plaza más cercana a la tienda tiene el símbolo. Elige otra.',
    en: 'The wheelchair symbol means the space is for vehicles with a disabled parking permit. Without a permit you may not use it, however briefly. Example: the space nearest the shop has the symbol. Choose another one.' },
  b12_20: {
    sv: 'En målad rullstol på marken betyder samma sak som tavlan: platsen är bara för den som har parkeringstillstånd för rörelsehindrade. Exempel: du ser symbolen målad i rutan men ingen skylt. Platsen är ändå reserverad.',
    es: 'Una silla de ruedas pintada en el suelo significa lo mismo que la placa: la plaza es solo para quien tiene permiso de movilidad reducida. Ejemplo: ves el símbolo pintado en la plaza pero no hay señal. Igualmente está reservada.',
    en: 'A wheelchair painted on the ground means the same as the plate: the space is only for people with a disabled parking permit. Example: you see the symbol painted in the bay but no sign. It is still reserved.' },
  ph_31: {
    sv: 'Rullstolstavlan säger vem platsen är till för. Att du betalar ändrar inte det. Exempel: platsen på bilden har både rullstol och "Avgift". Utan tillstånd får du inte stå där, även om du betalar.',
    es: 'La placa de la silla de ruedas dice para quién es la plaza. Pagar no cambia eso. Ejemplo: la plaza de la foto tiene silla de ruedas y "Avgift". Sin permiso no puedes aparcar ahí, aunque pagues.',
    en: 'The wheelchair plate says who the space is for. Paying does not change that. Example: the space in the photo has both a wheelchair and "Avgift". Without a permit you may not park there, even if you pay.' },
  b2_33: {
    sv: 'Laddplats betyder att bara bilar som kan laddas med sladd får stå där. Platsen ska vara ledig för dem som behöver ladda. Exempel: du kör en vanlig bensinbil. Ställ dig inte på laddplatsen, även om den är tom.',
    es: 'Plaza de carga significa que solo pueden ponerse ahí coches que se cargan con cable. Tiene que estar libre para quien necesite cargar. Ejemplo: llevas un coche de gasolina normal. No aparques en la plaza de carga, aunque esté vacía.',
    en: 'A charging space means only cars that can be plugged in may stand there. It must be free for those who need to charge. Example: you drive an ordinary petrol car. Do not park in the charging space, even if it is empty.' },
  b15_02: {
    sv: 'Symboltavlan visar vilket fordon skylten gäller. Här är det personbilar. Med motorcykel får du alltså inte parkera där. Exempel: P-märket har en tavla med en bil. Med moped eller motorcykel letar du en annan plats.',
    es: 'La placa con el símbolo indica para qué vehículo es la señal. Aquí, turismos. Con moto no puedes aparcar ahí. Ejemplo: la señal de P tiene una placa con un coche. Con ciclomotor o moto busca otro sitio.',
    en: 'The symbol plate shows which vehicle the sign is for. Here, cars. So you may not park a motorcycle there. Example: the P sign has a plate with a car. On a moped or motorcycle, find another spot.' },
  b15_09: {
    sv: 'Tavlan är en liten bild av hur bilarna ska stå. Lodräta streck = sida vid sida, vinkelrätt mot gatan. Exempel: tavlan visar fyra lodräta streck. Kör in rakt, inte parallellt längs kanten.',
    es: 'La placa es un pequeño dibujo de cómo deben colocarse los coches. Rayas verticales = uno al lado del otro, en batería. Ejemplo: la placa muestra cuatro rayas verticales. Aparca de frente, no en paralelo al bordillo.',
    en: 'The plate is a little picture of how cars must stand. Vertical lines = side by side, at right angles to the street. Example: the plate shows four vertical lines. Park nose-in, not parallel to the kerb.' },
  b2_34: {
    sv: 'Tavlor under förbudsmärken för stannande och parkering är gula med svart text. Exempel: under ett märke med rött snedstreck sitter en gul tavla "8–17". Den visar när förbudet gäller.',
    es: 'Las placas bajo las señales de prohibido parar o aparcar son amarillas con texto negro. Ejemplo: bajo una señal con la raya roja hay una placa amarilla "8–17". Indica cuándo rige la prohibición.',
    en: 'Plates under no-stopping and no-parking signs are yellow with black text. Example: under a sign with a red slash there is a yellow plate "8–17". It shows when the ban applies.' },
  b11_05: {
    sv: 'Ett streck = udda datum. Då är parkering förbjuden på datum som 1, 3, 5 ... 15 ... 31. Exempel: den 15 maj är udda, så du får inte parkera. Den 16 får du.',
    es: 'Una raya = días impares. Ese día está prohibido aparcar: 1, 3, 5 ... 15 ... 31. Ejemplo: el 15 de mayo es impar, así que no puedes aparcar. El 16 sí.',
    en: 'One stripe = odd dates. Parking is banned on dates like 1, 3, 5 ... 15 ... 31. Example: 15 May is odd, so you may not park. On the 16th you may.' },
  b11_06: {
    sv: 'Två streck = jämna datum. Då är parkering förbjuden på datum som 2, 4, 6, 8 ... Exempel: den 8 juni är jämnt, så du får inte parkera. Den 9 får du.',
    es: 'Dos rayas = días pares. Ese día está prohibido aparcar: 2, 4, 6, 8 ... Ejemplo: el 8 de junio es par, así que no puedes aparcar. El 9 sí.',
    en: 'Two stripes = even dates. Parking is banned on dates like 2, 4, 6, 8 ... Example: 8 June is even, so you may not park. On the 9th you may.' },
  b11_07: {
    sv: 'Datumparkering: datumet och husnumret "krockar". Jämnt datum = inte på sidan med jämna husnummer. Udda datum = inte på udda sidan. Exempel: den 12:e (jämnt) parkerar du på sidan med udda nummer, t.ex. utanför nr 7.',
    es: 'Aparcamiento por fechas: el día y el número de la casa "chocan". Día par = no en el lado de los números pares. Día impar = no en el lado impar. Ejemplo: el día 12 (par) aparcas en el lado impar, por ejemplo delante del n.º 7.',
    en: 'Date parking: the date and the house number "clash". Even date = not on the side with even house numbers. Odd date = not on the odd side. Example: on the 12th (even) you park on the odd side, for example outside no. 7.' },
  ph_19: {
    sv: 'Läs skylten som en lista: vilken dag, vilka timmar, vilka månader. Onsdag 12–15, 1 okt–30 april. Onsdag kl. 13 i november passar alla tre, så det är förbjudet. Exempel: samma tid i juli får du stå där, för juli är utanför perioden.',
    es: 'Lee la señal como una lista: qué día, qué horas, qué meses. Miércoles 12–15, del 1 oct al 30 abril. Un miércoles a las 13 en noviembre cumple las tres cosas, así que está prohibido. Ejemplo: a la misma hora en julio sí puedes, porque julio está fuera del periodo.',
    en: 'Read the sign as a list: which day, which hours, which months. Wednesday 12–15, 1 Oct–30 April. Wednesday at 13.00 in November matches all three, so it is banned. Example: at the same time in July you may park, because July is outside the period.' },
  b11_08: {
    sv: 'En vändplats är till för att vända bilen, oftast i slutet av en återvändsgränd. Står någon parkerad där kan till exempel sopbilen inte vända. Exempel: gatan tar slut i en rund plats med märket. Vänd där, men parkera inte.',
    es: 'Una zona de giro sirve para dar la vuelta, normalmente al final de una calle sin salida. Si alguien aparca ahí, por ejemplo el camión de la basura no puede girar. Ejemplo: la calle termina en una zona redonda con la señal. Da la vuelta ahí, pero no aparques.',
    en: 'A turning place is for turning the car round, usually at the end of a dead end. If someone parks there, the bin lorry, for example, cannot turn. Example: the street ends in a round area with the sign. Turn there, but do not park.' },
  ph_30: {
    sv: 'Skylten "Vändplats" visar en plats för att vända, och där är parkering förbjuden. Exempel: på bilden kan du vända bilen vid skylten, men lämna den inte där.',
    es: 'La señal "Vändplats" indica una zona para dar la vuelta, donde está prohibido aparcar. Ejemplo: en la foto puedes dar la vuelta junto a la señal, pero no dejar el coche.',
    en: 'The "Vändplats" sign shows a place for turning round, and parking there is banned. Example: in the photo you may turn the car round by the sign, but not leave it there.' },
  b12_14: {
    sv: 'Gul heldragen linje vid kanten = du får varken stanna eller parkera här. Exempel: vid en smal gata är kanten målad gul och heldragen. Släpp inte av någon där, kör vidare.',
    es: 'Línea amarilla continua en el borde = no puedes ni parar ni aparcar aquí. Ejemplo: en una calle estrecha el borde está pintado de amarillo continuo. No dejes a nadie ahí; sigue.',
    en: 'Solid yellow line at the edge = no stopping and no parking here. Example: on a narrow street the edge is painted solid yellow. Do not drop anyone off there; drive on.' },
  b12_15: {
    sv: 'Gul streckad linje vid kanten = du får inte parkera, men du får stanna kort, t.ex. för att släppa av någon. Exempel: vid kanten är det gult och streckat. Kompisen får hoppa ur, men du lämnar inte bilen.',
    es: 'Línea amarilla discontinua en el borde = no puedes aparcar, pero sí parar un momento, por ejemplo para dejar a alguien. Ejemplo: el borde está pintado de amarillo discontinuo. Tu amigo puede bajarse, pero no dejas el coche.',
    en: 'Broken yellow line at the edge = no parking, but you may stop briefly, for example to drop someone off. Example: the edge is painted broken yellow. Your friend may hop out, but you do not leave the car.' },
  b12_16: {
    sv: 'En gul sicksacklinje förstärker ett förbud att stanna eller parkera, ofta vid busshållplatser. Den säger "här är det extra viktigt att hålla fritt". Exempel: vid hållplatsen är kanten målad i gul sicksack. Stanna inte där.',
    es: 'Una línea amarilla en zigzag refuerza una prohibición de parar o aparcar, a menudo en paradas de autobús. Dice "aquí es muy importante dejarlo libre". Ejemplo: en la parada el borde está pintado en zigzag amarillo. No pares ahí.',
    en: 'A yellow zigzag line reinforces a no-stopping or no-parking ban, often at bus stops. It says "keeping this clear really matters". Example: at the bus stop the edge has a yellow zigzag. Do not stop there.' },
  b12_17: {
    sv: 'Ordet BUSS målat i fältet betyder att det är bussfil. Du får inte köra, stanna eller parkera där med vanlig bil. Exempel: du ser BUSS på marken i högerfältet. Stanna kvar i ditt eget fält.',
    es: 'La palabra BUSS pintada en el carril significa carril bus. Con un coche normal no puedes circular, parar ni aparcar en él. Ejemplo: ves BUSS en el suelo del carril derecho. Quédate en tu carril.',
    en: 'The word BUSS painted in the lane means it is a bus lane. In an ordinary car you may not drive, stop or park there. Example: you see BUSS on the road in the right lane. Stay in your own lane.' },
  b11_14: {
    sv: 'Märket visar ett körfält för linjetrafik, alltså bussar. Med bil kör du inte där, om inte en tavla säger att det är tillåtet. Exempel: bussfilen är tom och ditt fält står still. Stanna ändå kvar i ditt fält.',
    es: 'La señal indica un carril para transporte de línea, es decir, autobuses. En coche no vas por él, salvo que una placa lo permita. Ejemplo: el carril bus está vacío y el tuyo parado. Igualmente quédate en el tuyo.',
    en: 'The sign shows a lane for scheduled services, that is, buses. In a car you do not drive there unless a plate allows it. Example: the bus lane is empty and yours is stopped. Stay in your lane anyway.' },
  b14_07: {
    sv: 'Lastplatsen är till för att lasta eller lossa tungt eller skrymmande gods. Att parkera för att handla är inte det. Du får bara stanna kort för att någon kliver i eller ur. Exempel: du ska köpa en tidning. Parkera på en vanlig plats.',
    es: 'La zona de carga es para cargar o descargar mercancía pesada o voluminosa. Aparcar para ir de compras no lo es. Solo puedes parar un momento para que alguien suba o baje. Ejemplo: vas a comprar el periódico. Aparca en una plaza normal.',
    en: 'The loading bay is for loading or unloading heavy or bulky goods. Parking to go shopping is not that. You may only stop briefly for someone to get in or out. Example: you are buying a newspaper. Park in an ordinary space.' },
  ph_25: {
    sv: 'En lätt matkasse är inte tungt eller skrymmande gods, och att lämna bilen för ett ärende är parkering. Därför inte här. Exempel: att lasta in en tung tvättmaskin hade varit okej på lastplatsen, men inte en kasse.',
    es: 'Una bolsa ligera de la compra no es mercancía pesada ni voluminosa, y dejar el coche para un recado es aparcar. Por eso aquí no. Ejemplo: cargar una lavadora pesada sí valdría en la zona de carga, pero una bolsa no.',
    en: 'A light shopping bag is not heavy or bulky goods, and leaving the car for an errand is parking. So not here. Example: loading a heavy washing machine would be fine in the loading bay, but not a bag.' },
  b12_19: {
    sv: 'På en lastplats får du stanna kort för att någon kliver i eller ur, om det inte stör lastningen. Exempel: lastplatsen är tom och kompisen hoppar ur på några sekunder. Det går bra. Står en lastbil och lastar, stanna någon annanstans.',
    es: 'En una zona de carga puedes parar un momento para que alguien suba o baje, si no molestas a la carga. Ejemplo: la zona está vacía y tu amiga se baja en unos segundos. Está bien. Si hay un camión cargando, para en otro sitio.',
    en: 'In a loading bay you may stop briefly for someone to get in or out, if it does not get in the way of loading. Example: the bay is empty and your friend hops out in seconds. That is fine. If a lorry is loading, stop elsewhere.' },
  ph_26: {
    sv: '"0–26 m" betyder att lastplatsen börjar vid skylten (0) och slutar 26 meter längre fram. Exempel: 26 meter är ungefär fem billängder. Efter det är det en vanlig plats igen.',
    es: '"0–26 m" significa que la zona de carga empieza en la señal (0) y termina 26 metros más adelante. Ejemplo: 26 metros son unos cinco coches. Después vuelve a ser una zona normal.',
    en: '"0–26 m" means the loading bay starts at the sign (0) and ends 26 metres further on. Example: 26 metres is about five car lengths. After that it is an ordinary stretch again.' },
  ph_24: {
    sv: 'Röd ring med kryss = förbud att stanna och parkera, inte ens för att släppa av. Tavlan undantar bara bussar i linjetrafik. Exempel: kompisen vill hoppa ur vid skylten på bilden. Kör vidare till en plats där du får stanna.',
    es: 'Círculo rojo con aspa = prohibido parar y aparcar, ni siquiera para dejar a alguien. La placa solo excluye a los autobuses de línea. Ejemplo: tu amiga quiere bajarse junto a la señal de la foto. Sigue hasta un sitio donde puedas parar.',
    en: 'Red ring with a cross = no stopping and no parking, not even to drop off. The plate only exempts scheduled buses. Example: your friend wants to get out at the sign in the photo. Drive on to a place where you may stop.' },
  ph_16: {
    sv: 'Ett rött snedstreck = parkering förbjuden. "Räddningsväg" betyder att ambulans och brandbil måste kunna komma fram här. Exempel: står din bil där när det brinner kan brandbilen inte komma fram. Parkera aldrig där.',
    es: 'Una raya roja = prohibido aparcar. "Räddningsväg" significa que ambulancias y bomberos tienen que poder pasar. Ejemplo: si tu coche está ahí durante un incendio, los bomberos no pueden llegar. Nunca aparques ahí.',
    en: 'A red slash = no parking. "Räddningsväg" means ambulances and fire engines must be able to get through here. Example: if your car is there during a fire, the fire engine cannot get through. Never park there.' },
  ph_28: {
    sv: 'Förbudet gäller cyklar, men cyklar i ett cykelställ är undantagna. Mot stolpen är inte ett cykelställ, så där får cykeln inte stå. Exempel: ställ cykeln i cykelstället en bit bort, inte mot stolpen.',
    es: 'La prohibición es para bicis, pero las que están en un aparcabicis quedan exentas. Apoyada en el poste no es un aparcabicis, así que ahí no puede estar. Ejemplo: deja la bici en el aparcabicis de al lado y no contra el poste.',
    en: 'The ban is for bicycles, but bikes in a cycle rack are exempt. Leaning on the post is not a rack, so the bike may not stand there. Example: put the bike in the rack nearby instead of against the post.' },
  b11_22: {
    sv: 'Ett områdesmärke gäller i hela området, även efter korsningar, tills märket "Slut på område" kommer. Exempel: du kör förbi en zonskylt med parkeringsförbud vid infarten till en stadsdel. Förbudet gäller på alla gator där inne, fast skylten inte upprepas.',
    es: 'Una señal de zona vale en toda la zona, también después de los cruces, hasta la señal de fin de zona. Ejemplo: pasas una señal de zona con prohibición de aparcar al entrar en un barrio. La prohibición vale en todas sus calles, aunque no se repita la señal.',
    en: 'A zone sign applies throughout the area, even after junctions, until the "end of zone" sign. Example: you pass a zone sign with a parking ban as you enter a district. The ban applies on every street inside, even though the sign is not repeated.' },
  ph_22: {
    sv: 'Den gula skylten är ett områdesmärke: i hela området får du parkera högst 4 timmar, tills området slutar. Andra skyltar inne i området kan ändå säga något annat. Exempel: du parkerar på en gata i området. Kom tillbaka inom 4 timmar.',
    es: 'La señal amarilla es una señal de zona: en toda la zona puedes aparcar como máximo 4 horas, hasta que termine. Otras señales dentro pueden decir otra cosa. Ejemplo: aparcas en una calle de la zona. Vuelve antes de 4 horas.',
    en: 'The yellow sign is a zone sign: throughout the area you may park for at most 4 hours, until the zone ends. Other signs inside can still say something different. Example: you park on a street in the area. Be back within 4 hours.' },
  b14_09: {
    sv: 'Det här märket betyder "slut på området". Förbudet eller tillåtelsen från områdesmärket gäller inte längre. Exempel: du lämnar en stadsdel med parkeringsförbud och ser märket. Nu gäller vanliga regler och skyltar igen.',
    es: 'Esta señal significa "fin de zona". La prohibición o permiso de la señal de zona deja de valer. Ejemplo: sales de un barrio con prohibición de aparcar y ves la señal. Ahora vuelven las normas y señales habituales.',
    en: 'This sign means "end of zone". The ban or permission from the zone sign no longer applies. Example: you leave a district with a parking ban and see the sign. Normal rules and signs apply again.' },
  q53: {
    sv: 'I ett gångfartsområde kör du lika sakta som någon går, gående har företräde, och du får bara parkera på markerade platser. Exempel: på ett torg med gångfartsmärke parkerar du bara i de målade rutorna.',
    es: 'En una zona a paso de peatón vas tan despacio como alguien andando, los peatones tienen preferencia y solo aparcas en plazas marcadas. Ejemplo: en una plaza con la señal de paso de peatón aparcas solo en las plazas pintadas.',
    en: 'In a walking-speed area you drive as slowly as someone walks, pedestrians have priority, and you may only park in marked spaces. Example: in a square with the walking-speed sign you only park in the painted bays.' },
  b11_18: {
    sv: 'På en gågata får du inte parkera. Även om du får köra in med varor ska bilen inte bli stående. Exempel: du har lämnat varorna i butiken. Kör ut från gågatan och parkera någon annanstans.',
    es: 'En una calle peatonal no puedes aparcar. Aunque puedas entrar a repartir, el coche no puede quedarse. Ejemplo: has dejado la mercancía en la tienda. Sal de la calle peatonal y aparca en otro sitio.',
    en: 'You may not park on a pedestrian street. Even if you may drive in with deliveries, the car must not be left there. Example: you have dropped the goods at the shop. Drive out of the pedestrian street and park elsewhere.' },
  b11_19: {
    sv: 'På en gågata är de gående viktigast. Den som kör väjer alltid för dem. Exempel: du levererar varor och en grupp går mitt på gatan. Vänta och rulla sakta förbi när de har gett plats.',
    es: 'En una calle peatonal los peatones son lo primero. Quien conduce siempre les cede el paso. Ejemplo: estás repartiendo y un grupo camina por el centro de la calle. Espera y pasa despacio cuando te dejen sitio.',
    en: 'On a pedestrian street pedestrians come first. Drivers always give way to them. Example: you are delivering and a group is walking down the middle of the street. Wait and roll slowly past once they make room.' },
  b11_17: {
    sv: 'Får du köra på gågatan, t.ex. med varor, är högsta farten gångfart, alltså lika sakta som någon som går. Exempel: du levererar till en butik på gågatan. Kör i promenadtakt hela vägen.',
    es: 'Si puedes entrar en la calle peatonal, por ejemplo a repartir, la velocidad máxima es a paso de peatón, igual de lento que alguien andando. Ejemplo: repartes a una tienda de la calle peatonal. Ve a ritmo de paseo todo el camino.',
    en: 'If you may drive on the pedestrian street, for example with deliveries, the top speed is walking pace, as slow as someone on foot. Example: you deliver to a shop on the pedestrian street. Drive at walking pace all the way.' },
  b11_23: {
    sv: 'Där gränsen är högst 50 ska du hjälpa bussen ut från hållplatsen: sakta in och stanna om det behövs. Exempel: du kör 40 och bussen blinkar vänster vid hållplatsen. Släpp gasen och låt den köra ut framför dig.',
    es: 'Donde el límite es 50 o menos debes ayudar al autobús a salir de la parada: reduce y para si hace falta. Ejemplo: vas a 40 y el autobús pone el intermitente izquierdo en la parada. Levanta el pie y déjale salir delante.',
    en: 'Where the limit is 50 or lower you must help the bus pull out of the stop: slow down and stop if needed. Example: you are doing 40 and the bus signals left at the stop. Ease off and let it pull out ahead of you.' },
  b16_12: {
    sv: 'Kör inte in på ett övergångsställe om du ser att du kommer att bli stående på det i kön. Då måste gående gå runt din bil. Exempel: kön har just rullat över övergångsstället. Vänta före det tills det finns plats efter.',
    es: 'No entres en un paso de peatones si ves que te vas a quedar parado encima en la cola. Los peatones tendrían que rodear tu coche. Ejemplo: la cola acaba de pasar el paso de peatones. Espera antes hasta que haya sitio después.',
    en: 'Do not drive onto a crossing if you can see you will end up stopped on it in the queue. Pedestrians would have to walk round your car. Example: the queue has just moved past the crossing. Wait before it until there is room beyond.' },
  b16_14: {
    sv: 'Får bilen motorstopp där det är förbjudet att stanna måste du se till att den flyttas så fort det går. Exempel: bilen dör i en bussfil. Sätt på varningsblinkers, ring bärgning och få bort bilen så snabbt som möjligt.',
    es: 'Si el coche se avería donde está prohibido parar, debes hacer que lo muevan cuanto antes. Ejemplo: el coche se para en un carril bus. Pon los warnings, llama a la grúa y saca el coche lo antes posible.',
    en: 'If the car breaks down where stopping is banned, you must get it moved as soon as possible. Example: the car dies in a bus lane. Switch on the hazard lights, call a recovery service and get the car away as fast as you can.' },
  b4_09: {
    sv: 'När du lämnar bilen ska den stå still av sig själv (handbroms, växel) och vara låst, och du ska öppna dörren utan att skapa fara. Exempel: du parkerar i en backe. Dra åt handbromsen, lås bilen och titta bakåt innan du öppnar dörren.',
    es: 'Al dejar el coche debe quedarse quieto por sí solo (freno de mano, marcha) y cerrado con llave, y debes abrir la puerta sin crear peligro. Ejemplo: aparcas en una cuesta. Pon el freno de mano, cierra el coche y mira atrás antes de abrir la puerta.',
    en: 'When you leave the car it must stay put on its own (handbrake, gear) and be locked, and you must open the door without causing danger. Example: you park on a hill. Pull the handbrake, lock the car and look back before opening the door.' },
  b4_10: {
    sv: 'Öppna dörren med den hand som är längst från dörren. Då vrider du kroppen och ser automatiskt bakåt efter cyklister. Exempel: du sitter i förarsätet. Ta i dörrhandtaget med höger hand, så tittar du över axeln innan dörren öppnas.',
    es: 'Abre la puerta con la mano más alejada de ella. Así giras el cuerpo y miras hacia atrás por si vienen ciclistas. Ejemplo: vas en el asiento del conductor. Abre con la mano derecha y verás por encima del hombro antes de abrir.',
    en: 'Open the door with the hand furthest from it. That turns your body so you automatically look back for cyclists. Example: you are in the driver’s seat. Use your right hand on the handle, and you will look over your shoulder before the door opens.' },
  b6_08: {
    sv: 'I en nedförsbacke vrider du hjulen mot trottoarkanten. Om bromsen släpper rullar bilen in i kanten och stannar, i stället för ut i gatan. Exempel: du parkerar nedför en brant gata. Vrid ratten mot kanten och dra åt handbromsen.',
    es: 'En una bajada giras las ruedas hacia el bordillo. Si el freno falla, el coche se apoya en el bordillo y se para, en vez de salir a la calle. Ejemplo: aparcas en una calle empinada cuesta abajo. Gira el volante hacia el bordillo y pon el freno de mano.',
    en: 'Facing downhill, turn the wheels towards the kerb. If the brake fails, the car rolls into the kerb and stops instead of out into the street. Example: you park facing down a steep street. Turn the wheel towards the kerb and pull the handbrake.' },
  b6_09: {
    sv: 'Backar du in när du kommer kan du köra ut framåt när du ska åka, och framåt ser du mycket bättre. Exempel: på en full parkering med barn som springer backar du in i rutan. När du åker ser du allt framför dig.',
    es: 'Si entras marcha atrás al aparcar, luego sales de frente, y de frente ves mucho mejor. Ejemplo: en un aparcamiento lleno con niños corriendo entras marcha atrás en la plaza. Al irte lo ves todo por delante.',
    en: 'If you reverse in when you arrive, you can drive out forwards when you leave, and you see much better forwards. Example: in a full car park with children running about, you reverse into the bay. When you leave, you see everything ahead.' },
  b6_10: {
    sv: 'Ett litet barn bakom bilen syns inte, varken i spegeln eller genom bakrutan. Gå runt bilen först och backa i krypfart. Exempel: barnen leker i grannskapet. Kolla runt bilen innan du sätter dig och backa sakta ut.',
    es: 'Un niño pequeño detrás del coche no se ve ni en el espejo ni por la luna trasera. Da una vuelta al coche antes y sal marcha atrás muy despacio. Ejemplo: hay niños jugando en el barrio. Mira alrededor del coche antes de subir y sal despacio.',
    en: 'A small child behind the car cannot be seen in the mirror or through the rear window. Walk round the car first and reverse at a crawl. Example: children are playing in the neighbourhood. Check round the car before getting in and back out slowly.' },
  b9_02: {
    sv: 'En elsparkcykel får inte stå i vägen på gång- eller cykelbanan. Ställ den på en uppställningsplats. Exempel: när du är framme ställer du sparkcykeln i cykelstället eller på den markerade platsen, inte mitt på trottoaren.',
    es: 'Un patinete eléctrico no puede quedar estorbando en la acera o el carril bici. Déjalo en una zona de aparcamiento. Ejemplo: al llegar dejas el patinete en el aparcabicis o en la zona marcada, no en medio de la acera.',
    en: 'An e-scooter must not be left in the way on a footpath or cycle track. Park it in a parking area. Example: when you arrive, leave the scooter in the bike rack or the marked area, not in the middle of the pavement.' },
  b16_16: {
    sv: 'Den som har fyllt 15 får ha med ett barn under 10 år på cykeln, om det finns en riktig sits och skydd mot ekrarna. Exempel: du är 16 och din syster 8. Med barnsits och ekerskydd får du skjutsa henne.',
    es: 'Quien tiene 15 años o más puede llevar en la bici a un niño menor de 10, si hay un asiento adecuado y protección de radios. Ejemplo: tienes 16 y tu hermana 8. Con sillita y protector de radios puedes llevarla.',
    en: 'Anyone aged 15 or over may carry a child under 10 on the bike, with a proper seat and spoke guard. Example: you are 16 and your sister is 8. With a child seat and spoke guard you may carry her.' },
  b16_17: {
    sv: 'Två små barn på samma cykel är tyngre och svårare att balansera. Därför krävs att den som cyklar har fyllt 18. Exempel: en 17-åring får inte skjutsa två småsyskon, men en förälder får, med rätt säten och ekerskydd.',
    es: 'Dos niños pequeños en la misma bici pesan más y cuesta más equilibrarla. Por eso quien pedalea debe tener 18 años. Ejemplo: alguien de 17 no puede llevar a dos hermanos pequeños, pero un padre sí, con sillitas y protección de radios.',
    en: 'Two small children on one bike are heavier and harder to balance. So the rider must be 18 or older. Example: a 17-year-old may not carry two little siblings, but a parent may, with proper seats and spoke guards.' },
  b16_18: {
    sv: 'Att hålla i sig i en bil på cykeln är livsfarligt: bromsar eller svänger bilen åker cyklisten omkull. Det är förbjudet. Exempel: din kompis vill hänga i bilen uppför backen. Säg nej.',
    es: 'Agarrarse a un coche yendo en bici es muy peligroso: si el coche frena o gira, el ciclista se cae. Está prohibido. Ejemplo: tu amigo quiere agarrarse al coche para subir la cuesta. Di que no.',
    en: 'Holding on to a car while cycling is extremely dangerous: if the car brakes or turns, the cyclist falls. It is banned. Example: your friend wants to hold on to the car up the hill. Say no.' },
  b16_19: {
    sv: 'En cykelpassage är inte en cykelöverfart: där har bilarna ingen väjningsplikt. Cyklisten ska sakta in och korsa bara när det är säkert. Exempel: du cyklar fram till en cykelpassage och en bil kommer. Vänta tills den har passerat.',
    es: 'Un paso ciclista (cykelpassage) no es un paso con prioridad (cykelöverfart): ahí los coches no tienen que ceder. El ciclista reduce y cruza solo si es seguro. Ejemplo: llegas en bici a un paso ciclista y viene un coche. Espera a que pase.',
    en: 'A cycle passage is not a priority cycle crossing: cars there do not have to give way. The cyclist slows down and only crosses when it is safe. Example: you cycle up to a cycle passage and a car is coming. Wait until it has passed.' },
  b16_20: {
    sv: 'Finns en bred vägren går du på den, längst till vänster, så att du möter trafiken och ser bilarna som kommer. Exempel: du går hem längs en landsväg med bred vägren. Gå på vänster vägren, mot trafiken.',
    es: 'Si hay un arcén ancho caminas por él, lo más a la izquierda posible, de cara al tráfico para ver los coches que vienen. Ejemplo: vuelves a casa por una carretera con arcén ancho. Ve por el arcén izquierdo, de cara al tráfico.',
    en: 'If there is a wide shoulder you walk on it, as far left as possible, facing traffic so you see the cars coming. Example: you walk home along a country road with a wide shoulder. Walk on the left shoulder, facing traffic.' },
  b19_10: {
    sv: 'Märket varnar för att gående ofta går på eller korsar vägen. När det skymmer syns de ännu sämre. Sakta in och spana. Exempel: i skymningen ser du märket vid en by. Släpp gasen och leta efter reflexer längs kanten.',
    es: 'La señal avisa de que suele haber peatones en la vía o cruzándola. Al anochecer se ven todavía peor. Reduce y mira con atención. Ejemplo: al atardecer ves la señal junto a un pueblo. Levanta el pie y busca reflectantes en el borde.',
    en: 'The sign warns that pedestrians often walk on or cross the road. At dusk they are even harder to see. Slow down and look carefully. Example: at dusk you see the sign near a village. Ease off and look for reflectors along the edge.' },
  ph_21: {
    sv: 'På bilden finns två saker på några sekunder: ett farthinder och ett övergångsställe. Båda betyder: sakta in nu. Exempel: du svänger in på gatan. Bromsa före farthindret och var redo att släppa fram en gående vid övergångsstället.',
    es: 'En la foto hay dos cosas en pocos segundos: un resalto y un paso de peatones. Las dos significan: frena ya. Ejemplo: entras en la calle. Frena antes del resalto y prepárate para dejar pasar a un peatón en el paso.',
    en: 'In the photo there are two things within seconds: a speed bump and a zebra crossing. Both mean: slow down now. Example: you turn into the street. Brake before the bump and be ready to let a pedestrian cross.' },
  b20_03: {
    sv: 'Märket varnar för en svag eller hög vägkant: kör du ut på den kan den ge vika eller få bilen att dra. Möter du en lastbil på en smal väg, sakta in och stanna hellre än att köra ut på kanten. Exempel: lastbilen tar mycket plats. Stanna och låt den passera.',
    es: 'La señal avisa de un borde débil o con escalón: si te sales a él puede ceder o hacer que el coche tire hacia un lado. Si te cruzas con un camión en una vía estrecha, reduce y mejor para antes que salirte al borde. Ejemplo: el camión ocupa mucho. Para y déjalo pasar.',
    en: 'The sign warns of a weak or high road edge: if you drive onto it, it may give way or pull the car. If you meet a lorry on a narrow road, slow down and rather stop than drive onto the edge. Example: the lorry takes up a lot of room. Stop and let it pass.' },
  q56: {
    sv: 'Den blå skylten med P betyder att du får parkera. Men läs alltid tavlorna under: de säger hur länge, när och om det kostar. Exempel: P-skylten har tavlan "Avgift 9–18". Då betalar du mellan 9 och 18.',
    es: 'La señal azul con P significa que puedes aparcar. Pero lee siempre las placas de abajo: dicen cuánto tiempo, cuándo y si se paga. Ejemplo: la P tiene la placa "Avgift 9–18". Pagas entre las 9 y las 18.',
    en: 'The blue sign with a P means you may park. But always read the plates below: they say how long, when and whether you pay. Example: the P sign has the plate "Avgift 9–18". You pay between 9 and 18.' },
  // ---------- Ljus, mörker, vinter, halka (lv 8) ----------
  q57: {
    sv: 'När du kör ska lyktorna vara tända, normalt halvljus. I dagsljus får varselljus räcka. Exempel: en ljus sommardag räcker varselljuset. När det skymmer eller regnar slår du på halvljuset, så lyser bilen också bak.',
    es: 'Al conducir las luces deben ir encendidas, normalmente las de cruce. A plena luz del día basta con las de circulación diurna. Ejemplo: un día claro de verano bastan las diurnas. Cuando anochece o llueve pones las de cruce, y así el coche también se ve por detrás.',
    en: 'When driving your lights must be on, normally dipped beams. In daylight, daytime running lights are enough. Example: on a bright summer day the running lights do. At dusk or in rain you switch on dipped beams, so the car is lit at the back too.' },
  b4_32: {
    sv: 'På många bilar lyser bara framlamporna med varselljus, baklyktorna är släckta. I skymning syns du då inte bakifrån. Exempel: det skymmer en höstkväll. Slå på halvljuset så att bilen bakom ser dig.',
    es: 'En muchos coches, con las luces diurnas solo se encienden las de delante y las traseras van apagadas. Al anochecer no se te ve por detrás. Ejemplo: anochece una tarde de otoño. Pon las de cruce para que el de detrás te vea.',
    en: 'On many cars, running lights only light the front and the rear lamps stay off. At dusk you cannot be seen from behind. Example: it is getting dark on an autumn evening. Switch on dipped beams so the car behind can see you.' },
  q58: {
    sv: 'Helljus bländar den som kommer emot, och en bländad förare ser nästan ingenting. Byt till halvljus i god tid. Exempel: på en mörk landsväg ser du ljus från en mötande bil långt fram. Blända av redan då, inte när den är bredvid dig.',
    es: 'Las largas deslumbran a quien viene de frente, y un conductor deslumbrado casi no ve nada. Pon las cortas con tiempo. Ejemplo: en una carretera oscura ves a lo lejos las luces de un coche que viene. Cambia ya, no cuando lo tengas al lado.',
    en: 'High beams dazzle oncoming drivers, and a dazzled driver can hardly see. Dip to low beam in good time. Example: on a dark country road you see an oncoming car’s lights far ahead. Dip now, not when it is next to you.' },
  b3_34: {
    sv: 'Ser du ljusskenet från en bil bakom krönet, blända av innan den kommer upp. Annars får föraren ditt helljus rakt i ögonen. Exempel: himlen ljusnar bakom ett krön. Byt till halvljus nu.',
    es: 'Si ves el resplandor de un coche tras la cima, cambia a cortas antes de que asome. Si no, le darás las largas en plena cara. Ejemplo: el cielo se ilumina detrás de un cambio de rasante. Pon las cortas ya.',
    en: 'If you see the glow of a car beyond the crest, dip before it comes over. Otherwise the driver gets your high beam right in the eyes. Example: the sky lights up beyond a crest. Dip your lights now.' },
  b1_50: {
    sv: 'Helljuset lyser in i backspeglarna på bilen framför och bländar föraren. Byt till halvljus när du kör nära bakom någon. Exempel: du kommer ikapp en bil på landsvägen i mörker. Blända av när du närmar dig.',
    es: 'Las largas se reflejan en los retrovisores del coche de delante y deslumbran al conductor. Pon las cortas cuando vayas cerca detrás de alguien. Ejemplo: alcanzas a un coche en la carretera de noche. Cambia a cortas al acercarte.',
    en: 'Your high beam shines into the mirrors of the car ahead and dazzles the driver. Dip when you are close behind someone. Example: you catch up with a car on a country road at night. Dip as you get closer.' },
  b1_49: {
    sv: 'På en väl upplyst gata behövs inte helljus, och det bländar bara andra. Exempel: du kör in i en stad med gatubelysning. Byt till halvljus.',
    es: 'En una calle bien iluminada no hacen falta las largas, y solo deslumbran a los demás. Ejemplo: entras en una ciudad con farolas. Pon las cortas.',
    en: 'On a well-lit street high beams are not needed and only dazzle others. Example: you drive into a town with street lights. Switch to dipped beams.' },
  q64: {
    sv: 'Titta inte rakt in i ljuset. Flytta blicken till högra vägkanten och följ den, och sänk farten tills du ser igen. Exempel: en mötande bil har för starka lampor. Titta på kantlinjen till höger och släpp gasen.',
    es: 'No mires directamente a las luces. Lleva la vista al borde derecho, síguelo y reduce hasta volver a ver bien. Ejemplo: un coche viene con las luces demasiado fuertes. Mira la línea del borde derecho y levanta el pie.',
    en: 'Do not look straight into the light. Move your eyes to the right edge of the road, follow it and slow down until you can see again. Example: an oncoming car has very bright lights. Look at the right edge line and ease off.' },
  b9_30: {
    sv: 'Låg sol kan göra dig nästan blind några sekunder. Sakta in så att du hinner stanna för något du inte ser än. Exempel: en vinterkväll har du solen rakt framför dig. Fäll ned solskyddet och sänk farten.',
    es: 'El sol bajo puede dejarte casi ciego unos segundos. Frena para poder parar ante algo que todavía no ves. Ejemplo: una tarde de invierno tienes el sol de frente. Baja el parasol y reduce la velocidad.',
    en: 'A low sun can leave you almost blind for a few seconds. Slow down so you can stop for something you cannot see yet. Example: on a winter afternoon the sun is straight ahead. Lower the sun visor and slow down.' },
  q59: {
    sv: 'Dimbakljuset är mycket starkt och bländar den bakom om sikten är bra. Använd det bara i tät dimma eller snö. Exempel: dimman lättar och du ser långt igen. Stäng av dimbakljuset.',
    es: 'La antiniebla trasera es muy fuerte y deslumbra al de detrás si hay buena visibilidad. Úsala solo con niebla espesa o nieve. Ejemplo: la niebla se levanta y vuelves a ver lejos. Apaga la antiniebla trasera.',
    en: 'The rear fog light is very bright and dazzles the driver behind when visibility is good. Only use it in thick fog or snow. Example: the fog lifts and you can see far again. Switch the rear fog light off.' },
  b1_48: {
    sv: 'Främre dimljus får användas i stället för halvljus i dimma eller kraftigt regn eller snöfall, men inte samtidigt med halvljuset. Exempel: tät dimma på morgonen. Du kan byta halvljuset mot dimljuset fram.',
    es: 'Las antiniebla delanteras pueden sustituir a las cortas con niebla o lluvia o nieve intensas, pero no usarse a la vez que las cortas. Ejemplo: niebla espesa por la mañana. Puedes cambiar las cortas por las antiniebla delanteras.',
    en: 'Front fog lights may replace dipped beams in fog or heavy rain or snow, but not be used together with dipped beams. Example: thick fog in the morning. You may switch from dipped beams to front fog lights.' },
  b6_29: {
    sv: 'I snöyra ser du kort och andra ser dig sent. Helljus reflekteras i snöflingorna så att du ser ännu sämre. Exempel: snön yr rakt mot vindrutan. Använd halvljus, sakta in och håll stort avstånd.',
    es: 'Con ventisca ves poco y los demás te ven tarde. Las largas rebotan en los copos y ves todavía peor. Ejemplo: la nieve golpea de frente el parabrisas. Usa las cortas, frena y deja mucha distancia.',
    en: 'In a snowstorm you see only a short way and others see you late. High beams reflect off the flakes so you see even less. Example: snow is blowing straight at the windscreen. Use dipped beams, slow down and keep a big gap.' },
  b1_59: {
    sv: 'I mörker ser du bara så långt som lamporna lyser. Kör inte fortare än att du kan stanna inom den sträckan. Exempel: på en mörk landsväg med halvljus ser du inte särskilt långt. Kör så att du hinner stanna inom den biten som lamporna lyser upp.',
    es: 'De noche solo ves hasta donde llegan los faros. No vayas más rápido de lo que te permita parar en esa distancia. Ejemplo: en una carretera oscura con las cortas no ves muy lejos. Ve de forma que puedas parar dentro del tramo que iluminan los faros.',
    en: 'At night you only see as far as your lights reach. Do not drive faster than lets you stop within that distance. Example: on a dark country road with dipped beams you cannot see very far. Drive so you can stop within the stretch your lights show.' },
  b1_51: {
    sv: 'En mörkklädd person syns mycket sent i halvljus, ofta för sent för att hinna stanna. Med reflex syns hen flera gånger längre bort. Exempel: på en mörk landsväg ser du plötsligt en person i svart jacka. Sänk farten tidigt när du kör där folk kan gå.',
    es: 'Una persona vestida de oscuro se ve muy tarde con las cortas, a menudo demasiado tarde para parar. Con reflectante se ve varias veces más lejos. Ejemplo: en una carretera oscura ves de repente a alguien con chaqueta negra. Reduce pronto donde pueda haber peatones.',
    en: 'A person in dark clothes is seen very late in dipped beams, often too late to stop. With a reflector they are seen several times further away. Example: on a dark country road you suddenly see someone in a black jacket. Slow down early where people may be walking.' },
  b1_47: {
    sv: 'En bil som står still på en mörk väg måste synas. Ha parkerings- och baklyktor tända. Exempel: du stannar vid vägkanten en mörk kväll för att hämta någon. Låt parkeringsljuset vara på.',
    es: 'Un coche parado en una carretera oscura tiene que verse. Lleva encendidas las luces de posición delante y detrás. Ejemplo: paras en el arcén una noche oscura para recoger a alguien. Deja las luces de posición encendidas.',
    en: 'A car standing on a dark road must be visible. Keep parking and rear lights on. Example: you stop at the roadside on a dark evening to pick someone up. Leave the parking lights on.' },
  b4_30: {
    sv: 'En cykel ska ha vitt eller gult ljus fram och rött bak när det är mörkt. Men alla har inte det, så räkna med cyklister som syns dåligt. Exempel: på en mörk gata dyker en cyklist utan lampa upp. Sakta in där det kan finnas cyklister.',
    es: 'Una bici debe llevar luz blanca o amarilla delante y roja detrás cuando es de noche. Pero no todos la llevan, así que cuenta con ciclistas que se ven mal. Ejemplo: en una calle oscura aparece un ciclista sin luz. Reduce donde pueda haber ciclistas.',
    en: 'A bicycle must have a white or yellow light at the front and red at the back in the dark. But not everyone does, so expect cyclists who are hard to see. Example: on a dark street a cyclist without a light appears. Slow down where cyclists may be.' },
  b4_31: {
    sv: 'Smuts och repor på rutan sprider ljuset från mötande bilar, så du bländas mer. Exempel: en vinterkväll är vindrutan full av saltstänk. Torka och spola den innan du kör i mörker.',
    es: 'La suciedad y los arañazos del cristal dispersan la luz de los coches que vienen y te deslumbran más. Ejemplo: una noche de invierno el parabrisas está lleno de sal. Límpialo antes de conducir de noche.',
    en: 'Dirt and scratches on the windscreen scatter the light of oncoming cars, so you are dazzled more. Example: on a winter evening the windscreen is covered in road salt. Wash it before driving in the dark.' },
  b7_19: {
    sv: 'Rätt inställda strålkastare lyser upp vägen utan att blända. Har bilen manuell nivåreglering ställer du in den efter lasten. Exempel: bagageutrymmet är fullt och bilen pekar uppåt fram. Sänk strålkastarnivån så att du inte bländar mötande.',
    es: 'Unos faros bien regulados iluminan la carretera sin deslumbrar. Si el coche tiene regulación manual, la ajustas según la carga. Ejemplo: el maletero va lleno y el morro apunta hacia arriba. Baja el nivel de los faros para no deslumbrar.',
    en: 'Correctly aimed headlights light the road without dazzling. If the car has manual levelling, adjust it to the load. Example: the boot is full and the nose points up. Lower the headlight level so you do not dazzle oncoming drivers.' },
  b7_18: {
    sv: 'Du måste se ut innan du kör. AC torkar luften och tar bort imman snabbt. Exempel: en regnig morgon är rutorna immiga. Sätt fläkten på rutan och AC på, och vänta tills du ser ordentligt.',
    es: 'Tienes que ver bien antes de arrancar. El aire acondicionado seca el aire y quita el vaho rápido. Ejemplo: una mañana de lluvia los cristales están empañados. Pon el aire hacia el parabrisas y el AC, y espera hasta ver bien.',
    en: 'You must be able to see out before you drive. Air conditioning dries the air and clears mist quickly. Example: on a rainy morning the windows are misted. Put the fan on the windscreen with AC on, and wait until you can see properly.' },
  b1_52: {
    sv: 'Du måste se ut och synas. Snö på taket kan också glida ned över vindrutan när du bromsar. Exempel: en snöig morgon borstar du av rutor, lampor, speglar och taket innan du kör, inte bara ett litet titthål.',
    es: 'Tienes que ver y que te vean. La nieve del techo además puede caer sobre el parabrisas al frenar. Ejemplo: una mañana con nieve limpias cristales, faros, espejos y techo antes de salir, no solo un agujerito para mirar.',
    en: 'You must see out and be seen. Snow on the roof can also slide down over the windscreen when you brake. Example: on a snowy morning you clear the windows, lights, mirrors and roof before driving, not just a small peephole.' },
  b8_32: {
    sv: 'Vanligt vatten fryser i kylan, och då kan du inte spola rent rutan. Använd spolarvätska med frostskydd. Exempel: en salt vinterväg smutsar ned rutan hela tiden. Utan fungerande spolare ser du snart ingenting.',
    es: 'El agua normal se congela con el frío y entonces no puedes limpiar el cristal. Usa líquido limpiaparabrisas con anticongelante. Ejemplo: en una carretera con sal el cristal se ensucia continuamente. Sin limpiaparabrisas pronto no verás nada.',
    en: 'Plain water freezes in the cold, and then you cannot wash the windscreen. Use washer fluid with antifreeze. Example: on a salty winter road the windscreen gets dirty all the time. Without working washers you soon see nothing.' },
  q60: {
    sv: 'Vinterdäck krävs 1 december–31 mars, men bara när det är vinterväglag: snö, is, snömodd eller frost. Exempel: en kall januaridag med frost på vägen måste bilen ha vinterdäck.',
    es: 'Los neumáticos de invierno son obligatorios del 1 de diciembre al 31 de marzo, pero solo cuando hay condiciones invernales: nieve, hielo, aguanieve o escarcha. Ejemplo: un día frío de enero con escarcha en la carretera el coche debe llevarlos.',
    en: 'Winter tyres are required 1 December–31 March, but only in winter road conditions: snow, ice, slush or frost. Example: on a cold January day with frost on the road the car must have winter tyres.' },
  b1_57: {
    sv: 'Det är polisen som bedömer om det är vinterväglag på en viss plats. Exempel: vid en kontroll i december säger polisen att det är vinterväglag. Har bilen sommardäck kan du få böter.',
    es: 'Es la policía quien decide si hay condiciones invernales en un lugar concreto. Ejemplo: en un control en diciembre la policía dice que hay condiciones invernales. Si llevas neumáticos de verano, te pueden multar.',
    en: 'It is the police who judge whether there are winter road conditions at a given place. Example: at a check in December the police say there are winter conditions. If the car has summer tyres you can be fined.' },
  q61: {
    sv: 'Vinterdäck behöver djupa spår för att greppa i snö och slask. Minst 3 mm när vinterdäckskravet gäller. Exempel: du mäter däcken i november och de har 2,5 mm. Byt innan vintern.',
    es: 'Los neumáticos de invierno necesitan dibujo profundo para agarrar en nieve y aguanieve. Mínimo 3 mm cuando son obligatorios. Ejemplo: mides los neumáticos en noviembre y tienen 2,5 mm. Cámbialos antes del invierno.',
    en: 'Winter tyres need deep tread to grip in snow and slush. At least 3 mm when winter tyres are required. Example: you measure your tyres in November and they have 2.5 mm. Replace them before winter.' },
  q62: {
    sv: 'Dubbdäck får användas 1 oktober–15 april. Utanför den tiden bara om det är eller kan bli vinterväglag. Exempel: den 20 april är det torrt och varmt. Då ska dubbdäcken vara bytta.',
    es: 'Los neumáticos de clavos se pueden usar del 1 de octubre al 15 de abril. Fuera de ese periodo, solo si hay o puede haber condiciones invernales. Ejemplo: el 20 de abril hace calor y está seco. Ya tendrías que haberlos cambiado.',
    en: 'Studded tyres may be used 1 October–15 April. Outside that period only if there are, or may be, winter road conditions. Example: on 20 April it is dry and warm. The studded tyres should be off by now.' },
  b1_56: {
    sv: 'Efter 15 april får du ha kvar dubbdäcken om det är, eller kan väntas bli, vinterväglag. Exempel: den 20 april i Norrland är det snö på vägen. Då får du köra med dubbar.',
    es: 'Después del 15 de abril puedes seguir con clavos si hay, o se espera, condiciones invernales. Ejemplo: el 20 de abril en el norte de Suecia hay nieve en la carretera. Puedes llevar clavos.',
    en: 'After 15 April you may keep studded tyres if there are, or are expected to be, winter conditions. Example: on 20 April in northern Sweden there is snow on the road. You may drive with studs.' },
  b1_54: {
    sv: 'Dubbade och odubbade däck greppar olika mycket. Blandar du får bilen olika grepp fram och bak och kan sladda. Därför får de inte blandas. Exempel: du har två dubbdäck och två friktionsdäck. Använd fyra av samma sort.',
    es: 'Los neumáticos con y sin clavos agarran distinto. Si los mezclas, el coche agarra diferente delante y detrás y puede derrapar. Por eso no se pueden mezclar. Ejemplo: tienes dos de clavos y dos sin clavos. Usa cuatro del mismo tipo.',
    en: 'Studded and non-studded tyres grip differently. If you mix them, the front and back grip differently and the car may skid. So they must not be mixed. Example: you have two studded and two non-studded tyres. Use four of the same kind.' },
  b1_55: {
    sv: 'Har bilen dubbar ska släpet också ha det, så att släpet inte halkar mer än bilen. Tvärtom går bra: en bil utan dubbar får dra ett släp med dubbar. Exempel: du har dubbdäck och lånar en släpkärra med sommardäck. Det är inte tillåtet.',
    es: 'Si el coche lleva clavos, el remolque también, para que no patine más que el coche. Al revés sí vale: un coche sin clavos puede llevar un remolque con clavos. Ejemplo: llevas clavos y te prestan un remolque con neumáticos de verano. No está permitido.',
    en: 'If the car has studs, the trailer must too, so it does not slide more than the car. The other way round is fine: a car without studs may tow a trailer with studs. Example: you have studded tyres and borrow a trailer on summer tyres. That is not allowed.' },
  q63: {
    sv: 'Vid vattenplaning flyter däcken på vattnet och greppar inte. Släpp gasen, håll ratten rakt och bromsa inte hårt, så får hjulen grepp igen. Exempel: i en vattenpöl blir ratten plötsligt lätt. Lyft foten och vänta tills du känner vägen igen.',
    es: 'En el aquaplaning las ruedas flotan sobre el agua y no agarran. Levanta el pie, mantén el volante recto y no frenes fuerte, y volverán a agarrar. Ejemplo: en un charco el volante se vuelve de repente ligero. Levanta el pie y espera a notar la carretera.',
    en: 'In aquaplaning the tyres float on water and do not grip. Ease off, keep the wheel straight and do not brake hard, and they will grip again. Example: in a puddle the steering suddenly feels light. Lift your foot and wait until you feel the road again.' },
  b5_43: {
    sv: 'Snömodd i eller mellan hjulspåren kan dra bilen åt sidan och ge vattenplaning. Sakta in och håll ratten stadigt. Exempel: du kör över en sträng av slask mitt i vägen och bilen rycker åt vänster. Håll emot lugnt och släpp gasen.',
    es: 'El aguanieve en las rodadas o entre ellas puede tirar del coche hacia un lado y provocar aquaplaning. Reduce y sujeta bien el volante. Ejemplo: pasas por una franja de aguanieve en el centro y el coche tira a la izquierda. Corrige con calma y levanta el pie.',
    en: 'Slush in or between the wheel tracks can pull the car sideways and cause aquaplaning. Slow down and hold the wheel firmly. Example: you drive over a ridge of slush in the middle and the car jerks left. Hold it calmly and ease off.' },
  ph_05: {
    sv: 'Snömodden på bilden greppar dåligt och kan dra bilen åt sidan om ett hjul hamnar i den. Sakta in och håll stadigt i ratten. Exempel: när du ska möta en bil måste du kanske köra ut i sörjan vid kanten. Sänk farten innan.',
    es: 'El aguanieve de la foto agarra poco y puede tirar del coche si una rueda entra en él. Reduce y sujeta bien el volante. Ejemplo: al cruzarte con un coche quizá tengas que pisar el aguanieve del borde. Baja la velocidad antes.',
    en: 'The slush in the photo grips poorly and can pull the car sideways if a wheel goes into it. Slow down and hold the wheel firmly. Example: to meet an oncoming car you may have to drive into the slush at the edge. Slow down first.' },
  b1_53: {
    sv: 'Broar kyls både uppifrån och underifrån, och i skuggan når inte solen. Där kan det vara is fast resten av vägen är torr. Exempel: en kall morgon är vägen bar, men på bron är det blankt. Sakta in före bron.',
    es: 'Los puentes se enfrían por arriba y por abajo, y a la sombra no llega el sol. Ahí puede haber hielo aunque el resto de la vía esté seco. Ejemplo: una mañana fría la carretera está seca, pero el puente brilla. Frena antes del puente.',
    en: 'Bridges cool from above and below, and the sun does not reach shady spots. There may be ice there although the rest of the road is dry. Example: on a cold morning the road is clear, but the bridge is shiny. Slow down before the bridge.' },
  b3_33: {
    sv: 'På våren smälter snö på dagen och fryser på natten. På morgonen kan det vara isfläckar där solen inte når. Exempel: en aprilmorgon är vägen torr i solen men blank i skuggan bakom en skog. Kör försiktigt där.',
    es: 'En primavera la nieve se derrite de día y se congela de noche. Por la mañana puede haber placas de hielo donde no da el sol. Ejemplo: una mañana de abril la carretera está seca al sol pero brilla a la sombra de un bosque. Ve con cuidado ahí.',
    en: 'In spring snow melts by day and freezes at night. In the morning there may be patches of ice where the sun does not reach. Example: on an April morning the road is dry in the sun but shiny in the shade of a wood. Drive carefully there.' },
  b6_28: {
    sv: 'Minusgrader och en blank väg betyder troligen is. Kör sakta och mjukt, utan hastiga rörelser, och håll längre avstånd. Exempel: skylten visar −1 °C och asfalten glänser. Släpp gasen och bromsa försiktigt i god tid.',
    es: 'Temperaturas bajo cero y carretera brillante probablemente significan hielo. Ve despacio y suave, sin movimientos bruscos, y con más distancia. Ejemplo: el panel marca −1 °C y el asfalto brilla. Levanta el pie y frena con suavidad y con tiempo.',
    en: 'Below zero and a shiny road probably means ice. Drive slowly and smoothly, with no sudden moves, and keep a longer gap. Example: the sign shows −1 °C and the tarmac is shiny. Ease off and brake gently in good time.' },
  ph_04: {
    sv: 'Svart och blank asfalt på vintern kan vara is, särskilt i skuggan. Bromsa före kurvan, när bilen går rakt. Exempel: på vägen på bilden saktar du in på raksträckan och kör sedan mjukt genom kurvan.',
    es: 'El asfalto negro y brillante en invierno puede ser hielo, sobre todo a la sombra. Frena antes de la curva, con el coche recto. Ejemplo: en la carretera de la foto reduces en la recta y luego pasas la curva con suavidad.',
    en: 'Black, shiny tarmac in winter can be ice, especially in shade. Brake before the bend, while the car is straight. Example: on the road in the photo you slow down on the straight and then drive gently through the bend.' },
  ph_12: {
    sv: 'Lagen kräver att du anpassar farten till väglaget, så att du har kontroll och kan stanna. Vinterdäck hjälper men tar inte bort halkan. Exempel: på den snöiga vägen på bilden kör du klart under skyltens fart.',
    es: 'La ley exige adaptar la velocidad al estado de la vía, para tener control y poder parar. Los neumáticos de invierno ayudan pero no eliminan el riesgo. Ejemplo: en la carretera nevada de la foto vas bastante por debajo del límite.',
    en: 'The law requires you to adapt your speed to the road conditions, so you keep control and can stop. Winter tyres help but do not remove the slipperiness. Example: on the snowy road in the photo you drive well below the signed limit.' },
  b3_32: {
    sv: 'Efter en lång torr period ligger damm, gummi och olja på vägen. När det börjar regna blir det som en hal hinna. Exempel: första regnet efter en varm vecka. Sakta in och håll längre avstånd de första minuterna.',
    es: 'Tras mucho tiempo seco hay polvo, goma y aceite en la carretera. Cuando empieza a llover se forma una capa resbaladiza. Ejemplo: primera lluvia tras una semana de calor. Reduce y aumenta la distancia los primeros minutos.',
    en: 'After a long dry spell there is dust, rubber and oil on the road. When it starts raining it forms a slippery film. Example: the first rain after a hot week. Slow down and keep a longer gap for the first few minutes.' },
  b5_40: {
    sv: 'En försiktig provbromsning på en säker raksträcka, utan bilar bakom, visar hur bra greppet är. Men det kan vara halare på andra ställen. Exempel: en vintermorgon trycker du lätt på bromsen när vägen är tom. Glider det, kör ännu lugnare.',
    es: 'Una frenada de prueba suave en una recta segura, sin nadie detrás, te dice cuánto agarre hay. Pero puede estar más resbaladizo en otros sitios. Ejemplo: una mañana de invierno pisas un poco el freno con la vía vacía. Si resbala, ve aún más tranquilo.',
    en: 'A gentle test brake on a safe straight, with nobody behind, shows how much grip there is. But it may be more slippery elsewhere. Example: on a winter morning you press the brake lightly on an empty road. If it slides, drive even more calmly.' },
  b5_42: {
    sv: 'Hjul som spinner tappar greppet. Starta mjukt med lite gas, gärna på tvåans växel, så får hjulen fäste. Exempel: du står på en isig parkering. Släpp kopplingen långsamt med nästan ingen gas.',
    es: 'Las ruedas que patinan pierden agarre. Arranca suave con poco gas, mejor en segunda, para que agarren. Ejemplo: estás en un aparcamiento helado. Suelta el embrague despacio casi sin gas.',
    en: 'Spinning wheels lose grip. Start gently with little throttle, ideally in second gear, so the wheels can grip. Example: you are in an icy car park. Let the clutch out slowly with almost no throttle.' },
  b1_58: {
    sv: 'När bakvagnen sladdar: titta och styr dit du vill åka, släpp gasen och gör inga hårda rörelser. Då kan hjulen få grepp igen. Exempel: i en kurva på is glider bakdelen ut. Titta mot vägen framåt och styr lugnt dit.',
    es: 'Cuando derrapa la parte trasera: mira y gira hacia donde quieres ir, levanta el pie y no hagas movimientos bruscos. Así las ruedas vuelven a agarrar. Ejemplo: en una curva con hielo se te va la parte de atrás. Mira hacia la carretera y gira con calma hacia allí.',
    en: 'When the back skids out: look and steer where you want to go, ease off and make no sudden moves. Then the wheels can grip again. Example: on an icy bend the back slides out. Look down the road and steer calmly that way.' },
  b8_29: {
    sv: 'Understyrning är när framhjulen glider och bilen fortsätter rakt fram fast du svänger. Släpp gasen och vrid lite mindre på ratten, så att framhjulen får grepp. Exempel: i en halkig kurva går bilen rakt fram. Vrid inte mer, minska rattutslaget lite.',
    es: 'El subviraje es cuando las ruedas delanteras deslizan y el coche sigue recto aunque gires. Levanta el pie y gira un poco menos el volante para que agarren. Ejemplo: en una curva resbaladiza el coche sigue recto. No gires más; quita un poco de giro.',
    en: 'Understeer is when the front wheels slide and the car carries straight on although you are steering. Ease off and turn the wheel a little less so the front wheels grip. Example: on a slippery bend the car goes straight on. Do not turn more; reduce the steering a little.' },
  b5_41: {
    sv: 'En plogbil eller sandbil slungar sand och is bakåt, och snömolnet gör att du ser dåligt. Håll stort avstånd och kör inte om utan god sikt och plats. Exempel: du kommer ikapp en plogbil på landsvägen. Lägg dig långt bakom.',
    es: 'Una quitanieves o esparcidora lanza arena y hielo hacia atrás, y la nube de nieve te quita visibilidad. Deja mucha distancia y no adelantes sin buena visibilidad y espacio. Ejemplo: alcanzas a una quitanieves en la carretera. Quédate bien atrás.',
    en: 'A snowplough or gritter throws grit and ice backwards, and the snow cloud makes it hard to see. Keep well back and do not overtake without good visibility and room. Example: you catch up with a snowplough on a country road. Stay well behind.' },
  b5_15: {
    sv: 'Gula blinkande lampor vid ett hinder betyder att vägen är delvis avstängd eller att något ska synas extra. Kör försiktigt förbi. Exempel: vid ett vägarbete blinkar gula lampor på en skärm. Sakta in och följ körfältet förbi.',
    es: 'Las luces amarillas intermitentes junto a un obstáculo indican que la vía está parcialmente cortada o que algo debe verse bien. Pasa con cuidado. Ejemplo: en unas obras parpadean luces amarillas en una barrera. Reduce y sigue el carril.',
    en: 'Flashing amber lights at an obstacle mean the road is partly closed or something needs to be seen. Pass carefully. Example: at roadworks amber lights flash on a barrier. Slow down and follow the lane past.' },
  b4_28: {
    sv: 'Ögonen behöver några sekunder för att vänja sig från solsken till mörker. Ha halvljuset på och följ tunnelns skyltar. Exempel: du kör in i en tunnel en solig dag och allt blir svart en stund. Släpp lite gas tills du ser igen.',
    es: 'Los ojos necesitan unos segundos para pasar del sol a la oscuridad. Lleva las cortas y sigue las señales del túnel. Ejemplo: entras en un túnel un día de sol y todo se ve negro un momento. Levanta un poco el pie hasta volver a ver.',
    en: 'Your eyes need a few seconds to adjust from sunshine to darkness. Keep dipped beams on and follow the tunnel signs. Example: you enter a tunnel on a sunny day and everything goes black for a moment. Ease off a little until you can see again.' },
  b4_29: {
    sv: 'Röken från en brand är livsfarlig. Lämna bilen, med nyckeln kvar, och gå bort från röken till närmaste nödutgång. Exempel: en bil brinner framför dig i tunneln. Stanna, kliv ur och följ de gröna skyltarna till nödutgången.',
    es: 'El humo de un incendio es mortal. Deja el coche, con la llave puesta, y aléjate del humo hacia la salida de emergencia más cercana. Ejemplo: un coche arde delante de ti en el túnel. Para, bájate y sigue las señales verdes hasta la salida de emergencia.',
    en: 'Smoke from a fire is deadly. Leave the car, with the key left in, and walk away from the smoke to the nearest emergency exit. Example: a car is burning ahead of you in the tunnel. Stop, get out and follow the green signs to the emergency exit.' },
  b4_33: {
    sv: 'Älgar och rådjur går ofta flera tillsammans, och ett djur kan vända tillbaka ut på vägen. Exempel: en älg korsar vägen framför dig. Sakta in ordentligt, det kan komma en kalv efter.',
    es: 'Los alces y corzos suelen ir en grupo, y un animal puede volver a la carretera. Ejemplo: un alce cruza delante de ti. Frena bien: puede venir una cría detrás.',
    en: 'Moose and deer often move in groups, and an animal may turn back onto the road. Example: a moose crosses in front of you. Slow right down; a calf may follow.' },
  // ---------- Föraren: alkohol, trötthet, uppmärksamhet, ansvar (lv 9) ----------
  q65: {
    sv: '0,2 promille är väldigt lite och kan nås efter en liten mängd alkohol. Därför: drick inget alls om du ska köra. Exempel: du tar en öl på en fest och tänker köra hem. Låt bli, det kan räcka för rattfylleri.',
    es: '0,2 por mil es muy poco y se puede alcanzar con poca cantidad de alcohol. Por eso: no bebas nada si vas a conducir. Ejemplo: te tomas una cerveza en una fiesta y piensas volver conduciendo. No lo hagas; puede bastar para dar positivo.',
    en: '0.2 per mille is very little and can be reached after a small amount of alcohol. So: drink nothing at all if you are driving. Example: you have one beer at a party and plan to drive home. Do not; it could be enough for drink driving.' },
  q66: {
    sv: 'Från 1,0 promille är det alltid grovt rattfylleri. Men det kan bli grovt även under det, om föraren är tydligt påverkad. Exempel: en förare med 0,8 promille vinglar över vägen. Det kan också räknas som grovt.',
    es: 'Desde 1,0 por mil siempre es rattfylleri grave. Pero puede serlo también por debajo, si el conductor está claramente afectado. Ejemplo: un conductor con 0,8 por mil va haciendo eses. También puede contar como grave.',
    en: 'From 1.0 per mille it is always gross drink driving. But it can be gross below that too, if the driver is clearly impaired. Example: a driver with 0.8 per mille is weaving across the road. That can also count as gross.' },
  b1_03: {
    sv: 'Grovt rattfylleri handlar inte bara om siffran. Är föraren avsevärt påverkad, eller körningen innebar tydlig fara, kan det bli grovt under 1,0. Exempel: en förare med 0,6 promille kör mot rött i hög fart. Det kan räknas som grovt.',
    es: 'El rattfylleri grave no depende solo de la cifra. Si el conductor está muy afectado, o la conducción supuso un peligro claro, puede ser grave por debajo de 1,0. Ejemplo: un conductor con 0,6 por mil se salta un rojo a gran velocidad. Puede contar como grave.',
    en: 'Gross drink driving is not only about the number. If the driver is considerably impaired, or the driving was clearly dangerous, it can be gross below 1.0. Example: a driver at 0.6 per mille runs a red light at high speed. That can count as gross.' },
  b1_02: {
    sv: 'Rattfylleri leder nästan alltid till att körkortet dras in, även om ingenting hände. Exempel: polisen stoppar dig på en vanlig kontroll och du har 0,3 promille. Du har inte krockat, men körkortet åker ändå.',
    es: 'El rattfylleri casi siempre supone perder el carné, aunque no pase nada. Ejemplo: la policía te para en un control rutinario y das 0,3 por mil. No has chocado, pero igualmente te quitan el carné.',
    en: 'Drink driving almost always means losing your licence, even if nothing happened. Example: the police stop you at a routine check and you blow 0.3 per mille. You have not crashed, but you still lose your licence.' },
  b1_01: {
    sv: 'Polisen får låta vem som helst blåsa, utan att du gjort något fel. Det kallas sållningsprov. Exempel: på väg hem från skolan står polisen och stoppar alla bilar för att blåsa. Det är helt normalt.',
    es: 'La policía puede hacer soplar a cualquiera, aunque no hayas hecho nada mal. Se llama control preventivo. Ejemplo: volviendo del instituto la policía para a todos los coches para soplar. Es totalmente normal.',
    en: 'The police may breath-test anyone, even if you did nothing wrong. It is called screening. Example: on the way home from school the police are stopping every car for a breath test. That is completely normal.' },
  b1_04: {
    sv: 'Kroppen bryter ned alkohol långsamt, och sömn gör det inte snabbare. Efter en sen kväll kan du fortfarande vara över gränsen på morgonen. Exempel: du drack mycket till klockan två. Låt någon annan köra till skolan på morgonen.',
    es: 'El cuerpo elimina el alcohol despacio, y dormir no lo acelera. Tras una noche larga puedes seguir por encima del límite por la mañana. Ejemplo: bebiste mucho hasta las dos. Que otra persona conduzca por la mañana.',
    en: 'The body breaks alcohol down slowly, and sleep does not speed it up. After a late night you can still be over the limit in the morning. Example: you drank a lot until 2 am. Let someone else drive to school in the morning.' },
  b8_38: {
    sv: 'Bara tid tar bort alkohol ur blodet. Kaffe, dusch eller mat gör dig inte nykter snabbare. Exempel: en kompis säger "drick en kopp kaffe så är du okej". Det stämmer inte. Vänta, eller låt någon annan köra.',
    es: 'Solo el tiempo elimina el alcohol de la sangre. Café, ducha o comida no te despejan más rápido. Ejemplo: un amigo dice "tómate un café y estarás bien". No es verdad. Espera, o que conduzca otra persona.',
    en: 'Only time removes alcohol from the blood. Coffee, a shower or food do not sober you up faster. Example: a friend says "have a coffee and you will be fine". That is not true. Wait, or let someone else drive.' },
  b1_05: {
    sv: 'Ett alkolås är som ett lås på startknappen: du måste blåsa först, och har du druckit startar inte bilen. Exempel: du har druckit och blåser i alkolåset. Bilen startar inte. Den som dömts för rattfylleri kan få köra med ett.',
    es: 'Un alkolås es como un candado en el arranque: primero tienes que soplar, y si has bebido el coche no arranca. Ejemplo: has bebido y soplas en el alkolås. El coche no arranca. Quien ha sido condenado por alcohol puede conducir con uno.',
    en: 'An alcohol interlock is like a lock on the starter: you must blow first, and if you have been drinking the car will not start. Example: you have been drinking and blow into the interlock. The car will not start. Someone convicted of drink driving may be allowed to drive with one.' },
  q67: {
    sv: 'För narkotika gäller nollgräns: varje spår i blodet räcker, oavsett hur påverkad du känner dig. Undantaget är medicin du tar enligt läkarens ordination. Exempel: någon rökte cannabis i helgen och kör på måndagen. Det kan ändå vara drograttfylleri.',
    es: 'Para las drogas el límite es cero: cualquier rastro en la sangre basta, te sientas como te sientas. La excepción es la medicina que tomas según receta médica. Ejemplo: alguien fumó cannabis el fin de semana y conduce el lunes. Aun así puede ser delito.',
    en: 'For drugs there is a zero limit: any trace in the blood counts, however you feel. The exception is medicine taken as a doctor prescribed. Example: someone smoked cannabis at the weekend and drives on Monday. It can still be drug driving.' },
  b1_06: {
    sv: 'Även medicin från läkaren kan göra dig för dåsig att köra. Är du för påverkad räknas det som rattfylleri, trots receptet. Exempel: du har fått en tablett som gör dig sömnig. Ta bussen tills du vet hur den påverkar dig.',
    es: 'Incluso un medicamento recetado puede dejarte demasiado adormilado para conducir. Si estás muy afectado cuenta como rattfylleri, aunque tengas receta. Ejemplo: te recetan una pastilla que da sueño. Ve en autobús hasta saber cómo te afecta.',
    en: 'Even medicine from your doctor can make you too drowsy to drive. If you are too impaired it counts as drink driving, prescription or not. Example: you have been given a pill that makes you sleepy. Take the bus until you know how it affects you.' },
  q69: {
    sv: 'Den röda triangeln på förpackningen varnar: medicinen kan göra dig sämre på att köra. Läs bipacksedeln och fråga apoteket. Exempel: allergitabletter kan ha triangeln. Testa hur du mår innan du kör.',
    es: 'El triángulo rojo del envase avisa: el medicamento puede empeorar tu capacidad de conducir. Lee el prospecto y pregunta en la farmacia. Ejemplo: algunas pastillas para la alergia llevan el triángulo. Comprueba cómo te sientan antes de conducir.',
    en: 'The red triangle on the pack warns: the medicine can make you a worse driver. Read the leaflet and ask the pharmacy. Example: some allergy tablets carry the triangle. See how you feel before you drive.' },
  b6_20: {
    sv: 'Även receptfria mediciner kan göra dig dåsig. Det är ditt ansvar att vara i skick att köra. Exempel: du tar ett förkylningsmedel. Läs bipacksedeln om körning innan du sätter dig bakom ratten.',
    es: 'También los medicamentos sin receta pueden dar sueño. Es tu responsabilidad estar en condiciones de conducir. Ejemplo: tomas algo para el resfriado. Lee el prospecto sobre la conducción antes de ponerte al volante.',
    en: 'Over-the-counter medicines can also make you drowsy. It is your responsibility to be fit to drive. Example: you take a cold remedy. Read what the leaflet says about driving before you get behind the wheel.' },
  q68: {
    sv: 'Mot trötthet hjälper bara vila och sömn. Öppet fönster och hög musik fungerar bara en kort stund. Exempel: du gäspar på motorvägen. Kör in på nästa rastplats och sov en stund.',
    es: 'Contra el cansancio solo sirve descansar o dormir. Abrir la ventana o subir la música funciona un ratito. Ejemplo: bostezas en la autopista. Para en la siguiente área de descanso y duerme un rato.',
    en: 'Only rest and sleep help against tiredness. An open window or loud music only works for a short while. Example: you are yawning on the motorway. Pull into the next rest area and have a short nap.' },
  b1_10: {
    sv: 'Gäspningar, tunga ögonlock, vinglande eller att du inte minns de sista kilometrarna betyder att du är för trött. Exempel: du märker att du inte minns att du passerade en by. Stanna och vila direkt.',
    es: 'Bostezos, párpados pesados, ir haciendo eses o no recordar los últimos kilómetros indican que estás demasiado cansado. Ejemplo: te das cuenta de que no recuerdas haber pasado un pueblo. Para y descansa ya.',
    en: 'Yawning, heavy eyelids, weaving or not remembering the last few kilometres mean you are too tired. Example: you realise you do not remember passing a village. Stop and rest right away.' },
  b1_11: {
    sv: 'Mikrosömn är när du somnar några sekunder utan att märka det. I 90 km/h kör bilen 25 meter per sekund, alltså 75 meter på 3 sekunder, helt utan förare. Exempel: det räcker för att köra över i mötande körfält.',
    es: 'El microsueño es dormirse unos segundos sin darte cuenta. A 90 km/h el coche recorre 25 metros por segundo, es decir, 75 metros en 3 segundos, sin nadie al volante. Ejemplo: basta para meterte en el carril contrario.',
    en: 'Microsleep is dozing off for a few seconds without noticing. At 90 km/h the car covers 25 metres a second, so 75 metres in 3 seconds, with nobody steering. Example: that is enough to drift into the oncoming lane.' },
  b1_12: {
    sv: 'Kroppen vill sova sent på natten och tidigt på morgonen. Då är risken att somna vid ratten störst. Exempel: ni ska köra till fjällen och vill åka klockan fyra på morgonen. Det är den farligaste tiden, se till att föraren har sovit.',
    es: 'El cuerpo quiere dormir de madrugada y a primera hora. Es cuando más riesgo hay de dormirse al volante. Ejemplo: queréis salir a la montaña a las cuatro de la mañana. Es la hora más peligrosa: que el conductor haya dormido bien.',
    en: 'The body wants to sleep late at night and early in the morning. That is when the risk of falling asleep at the wheel is highest. Example: you plan to leave for the mountains at 4 am. That is the riskiest time; make sure the driver has slept.' },
  b6_21: {
    sv: 'Ta en paus ungefär varannan timme, och oftare om du blir trött. Rör på dig och få frisk luft. Exempel: på en lång resa till mormor stannar ni på en rastplats efter två timmar och sträcker på benen.',
    es: 'Haz una pausa más o menos cada dos horas, y antes si te cansas. Muévete y toma aire fresco. Ejemplo: en un viaje largo a casa de la abuela paráis en un área de descanso a las dos horas y estiráis las piernas.',
    en: 'Take a break about every two hours, and more often if you get tired. Move around and get fresh air. Example: on a long trip to grandma’s you stop at a rest area after two hours and stretch your legs.' },
  b6_22: {
    sv: 'Att vara vaken mer än ett dygn påverkar dig ungefär som alkohol. Du reagerar sämre och kan somna. Exempel: efter en hel natt vaken på en fest ska du inte köra hem, även om du inte druckit.',
    es: 'Estar despierto más de un día te afecta parecido al alcohol. Reaccionas peor y puedes dormirte. Ejemplo: tras pasar toda la noche despierto en una fiesta no deberías volver conduciendo, aunque no hayas bebido.',
    en: 'Being awake for more than a day affects you much like alcohol. You react worse and may fall asleep. Example: after staying up all night at a party you should not drive home, even if you have not been drinking.' },
  b8_39: {
    sv: 'En energidryck kan dölja tröttheten en stund, men du kan ändå få mikrosömn. Bara sömn hjälper på riktigt. Exempel: du dricker en energidryck och känner dig pigg. En halvtimme senare kommer tröttheten tillbaka, starkare.',
    es: 'Una bebida energética puede tapar el cansancio un rato, pero igual puedes tener microsueños. Solo dormir ayuda de verdad. Ejemplo: tomas una bebida energética y te sientes despierto. Media hora después vuelve el cansancio, más fuerte.',
    en: 'An energy drink can hide tiredness for a while, but you can still get microsleep. Only sleep really helps. Example: you have an energy drink and feel alert. Half an hour later the tiredness comes back, stronger.' },
  b1_13: {
    sv: 'När du är arg tänker du mindre på trafiken och tar större risker. Lugna dig innan du kör. Exempel: du har just bråkat med någon. Sitt kvar några minuter, andas, och kör först när du känner dig lugn.',
    es: 'Cuando estás enfadado piensas menos en el tráfico y arriesgas más. Cálmate antes de conducir. Ejemplo: acabas de discutir con alguien. Quédate unos minutos, respira y conduce solo cuando estés tranquilo.',
    en: 'When you are angry you think less about traffic and take bigger risks. Calm down before you drive. Example: you have just had an argument. Sit for a few minutes, breathe, and only drive when you feel calm.' },
  b6_16: {
    sv: 'När du är sen kör du fortare och har mindre tålamod, och då missar du saker. Exempel: du ska till jobbet och är fem minuter sen. Hellre fem minuter sen än en olycka. Åk i tid nästa gång.',
    es: 'Cuando llegas tarde vas más rápido y con menos paciencia, y se te escapan cosas. Ejemplo: vas al trabajo y llegas cinco minutos tarde. Mejor cinco minutos tarde que un accidente. La próxima vez sal antes.',
    en: 'When you are late you drive faster with less patience, and you miss things. Example: you are five minutes late for work. Better five minutes late than a crash. Leave earlier next time.' },
  b6_17: {
    sv: 'Självkännedom är att känna dina egna svagheter, t.ex. att du lätt blir arg, trött eller distraherad. Då kan du planera för det. Exempel: du vet att du blir sömnig efter maten. Ta en paus innan du kör efter lunch.',
    es: 'Conocerse a uno mismo es saber tus puntos débiles, por ejemplo que te enfadas, te cansas o te distraes fácilmente. Así puedes planificarlo. Ejemplo: sabes que te entra sueño después de comer. Descansa antes de conducir tras la comida.',
    en: 'Self-knowledge means knowing your own weak spots, for example that you get angry, tired or distracted easily. Then you can plan for it. Example: you know you get sleepy after eating. Take a break before driving after lunch.' },
  b6_18: {
    sv: 'Att kunna styra och växla är inte samma sak som att se faror i tid. Det lär man sig med erfarenhet. Exempel: du klarar parkering perfekt, men har aldrig kört i halka. Kör extra försiktigt första vintern.',
    es: 'Saber manejar el volante y las marchas no es lo mismo que ver los peligros a tiempo. Eso se aprende con experiencia. Ejemplo: aparcas perfecto, pero nunca has conducido con hielo. Ve con mucho cuidado tu primer invierno.',
    en: 'Being able to steer and change gear is not the same as spotting dangers in time. That comes with experience. Example: you park perfectly, but you have never driven on ice. Drive extra carefully your first winter.' },
  b1_17: {
    sv: 'Nya förare har inte hunnit lära sig upptäcka och bedöma risker, och tar oftare större risker. Därför är olycksrisken högst för unga, nyblivna förare. Exempel: de första åren med körkort, kör med extra marginaler.',
    es: 'Los conductores nuevos aún no han aprendido a ver y valorar los riesgos, y se arriesgan más a menudo. Por eso el riesgo es mayor para los jóvenes recién titulados. Ejemplo: tus primeros años con carné, conduce con márgenes extra.',
    en: 'New drivers have not yet learned to spot and judge risks, and take bigger risks more often. So young new drivers have the highest crash risk. Example: in your first years with a licence, drive with extra margins.' },
  b3_41: {
    sv: 'Erfarenhet lär dig känna igen tidiga tecken på fara, som en boll på gatan eller en dörr som öppnas. Därför är övningskörning viktig. Exempel: en van förare ser en buss stanna och tänker direkt "barn kan springa ut".',
    es: 'La experiencia te enseña a reconocer señales tempranas de peligro, como un balón en la calle o una puerta que se abre. Por eso practicar es importante. Ejemplo: un conductor con experiencia ve parar un autobús y piensa enseguida "puede salir un niño corriendo".',
    en: 'Experience teaches you to recognise early signs of danger, like a ball in the street or a door opening. That is why practice matters. Example: an experienced driver sees a bus stop and thinks at once "a child might run out".' },
  b3_27: {
    sv: 'Många unga kör av vägen för att farten är för hög för vad de klarar och för väglaget, t.ex. i en kurva. Exempel: en kurva som går bra i 70 på torr väg kan vara för snabb i 70 när det är vått. Sakta in före.',
    es: 'Muchos jóvenes se salen de la carretera porque van demasiado rápido para su nivel y para el estado de la vía, por ejemplo en una curva. Ejemplo: una curva que se hace bien a 70 en seco puede ser demasiado rápida a 70 con lluvia. Reduce antes.',
    en: 'Many young drivers leave the road because their speed is too high for their skill and the conditions, for example on a bend. Example: a bend that is fine at 70 when dry can be too fast at 70 in the wet. Slow down before it.' },
  b1_16: {
    sv: 'Det är du som kör, så det är du som bestämmer och har ansvaret. Grupptryck är en vanlig orsak till olyckor bland unga. Exempel: kompisarna ropar "gasa!". Säg lugnt att du kör som du vill.',
    es: 'Conduces tú, así que decides tú y la responsabilidad es tuya. La presión de grupo es una causa frecuente de accidentes entre jóvenes. Ejemplo: tus amigos gritan "¡acelera!". Diles con calma que conduces a tu manera.',
    en: 'You are driving, so you decide and you are responsible. Peer pressure is a common cause of crashes among young people. Example: your friends shout "go faster!". Calmly tell them you drive your way.' },
  b8_40: {
    sv: 'Med flera kompisar i bilen blir det lättare att bli distraherad och att ta risker för att imponera. Därför ökar risken för unga förare. Exempel: första månaderna med körkort, kör hellre med en kompis än med fyra.',
    es: 'Con varios amigos en el coche es más fácil distraerse y arriesgar para impresionar. Por eso sube el riesgo para los conductores jóvenes. Ejemplo: los primeros meses con carné, mejor conducir con un amigo que con cuatro.',
    en: 'With several friends in the car it is easier to get distracted and take risks to impress. So the risk rises for young drivers. Example: in your first months with a licence, better drive with one friend than with four.' },
  b1_14: {
    sv: 'I 50 km/h kör du knappt 14 meter per sekund. Tittar du på mobilen i 2 sekunder kör du nästan 28 meter utan att se vägen. Exempel: det är som att blunda och köra förbi fem-sex parkerade bilar.',
    es: 'A 50 km/h recorres casi 14 metros por segundo. Si miras el móvil 2 segundos, recorres casi 28 metros sin ver la carretera. Ejemplo: es como cerrar los ojos mientras pasas cinco o seis coches aparcados.',
    en: 'At 50 km/h you cover nearly 14 metres a second. Looking at your phone for 2 seconds means almost 28 metres without seeing the road. Example: it is like closing your eyes while passing five or six parked cars.' },
  b1_15: {
    sv: 'Du får använda mobilen när du kör om du inte håller den i handen och den inte gör körningen sämre. Exempel: ett kort samtal i handsfree på en lugn väg kan gå bra. Blir samtalet jobbigt eller trafiken tät, avsluta det.',
    es: 'Puedes usar el móvil conduciendo si no lo llevas en la mano y no empeora tu conducción. Ejemplo: una llamada corta con manos libres en una vía tranquila puede estar bien. Si la llamada se complica o hay mucho tráfico, cuelga.',
    en: 'You may use your phone while driving if you do not hold it and it does not make your driving worse. Example: a short hands-free call on a quiet road may be fine. If the call gets stressful or the traffic heavy, end it.' },
  b7_20: {
    sv: 'Även i kö behövs din uppmärksamhet: gående, signaler och bilen framför. Och du får inte hålla mobilen i handen när du kör. Exempel: kön står still och du börjar skriva ett sms. Kön rullar, du märker det inte och kör på bilen framför.',
    es: 'También en atasco hace falta tu atención: peatones, semáforos y el coche de delante. Y no puedes llevar el móvil en la mano conduciendo. Ejemplo: la cola está parada y empiezas a escribir un mensaje. La cola avanza, no te enteras y le das al de delante.',
    en: 'Even in a queue your attention is needed: pedestrians, signals and the car ahead. And you may not hold your phone while driving. Example: the queue is stopped and you start texting. The queue moves, you do not notice and hit the car in front.' },
  b7_21: {
    sv: 'Varje blick bort från vägen är en risk. Du som kör bestämmer: titta senare. Exempel: kompisen håller upp mobilen och säger "kolla!". Svara "när vi har stannat".',
    es: 'Cada vez que apartas la vista de la carretera es un riesgo. Quien conduce decide: ya lo verás luego. Ejemplo: tu amigo te pone el móvil delante y dice "¡mira!". Contesta "cuando paremos".',
    en: 'Every glance away from the road is a risk. You are driving, so you decide: look later. Example: your friend holds up a phone and says "look!". Answer "when we have stopped".' },
  b8_41: {
    sv: 'Att skriva in en adress tar blicken från vägen i flera sekunder. Gör det innan du kör, eller stanna på en säker plats. Exempel: du sätter dig i bilen, knappar in adressen, och kör först när rutten är klar.',
    es: 'Escribir una dirección te quita la vista de la carretera varios segundos. Hazlo antes de arrancar, o para en un sitio seguro. Ejemplo: te subes al coche, pones la dirección y arrancas solo cuando la ruta está lista.',
    en: 'Typing an address takes your eyes off the road for several seconds. Do it before you drive, or stop somewhere safe. Example: you get in, enter the address, and only set off once the route is ready.' },
  b6_19: {
    sv: 'Hög musik kan dölja sirener och andra varningsljud, och kan få dig att köra fortare. Exempel: en ambulans kommer bakifrån men du hör den inte för musiken. Håll en volym där du hör omgivningen.',
    es: 'La música alta puede tapar sirenas y otros avisos, y puede hacer que corras más. Ejemplo: viene una ambulancia por detrás pero no la oyes por la música. Pon un volumen que te deje oír lo de fuera.',
    en: 'Loud music can hide sirens and other warning sounds, and can make you drive faster. Example: an ambulance comes up behind you but you cannot hear it over the music. Keep a volume where you can hear what is around you.' },
  b10_09: {
    sv: 'Förbudet mot mobil i handen gäller alla motordrivna fordon, även moped klass I och II. Exempel: du kör moped och vill byta låt på mobilen. Stanna först, eller låt bli.',
    es: 'La prohibición de llevar el móvil en la mano vale para todos los vehículos de motor, también ciclomotores clase I y II. Ejemplo: vas en ciclomotor y quieres cambiar de canción. Para primero, o déjalo.',
    en: 'The ban on holding a phone applies to all motor vehicles, including class I and II mopeds. Example: you are on a moped and want to change song on your phone. Stop first, or leave it.' },
  b10_10: {
    sv: 'Mobil i handen kan ge böter, och körkortet kan dras in. Har du nyss fått körkort kan du behöva göra om körprovet. Exempel: under ditt första år med körkort tar polisen dig med mobilen i handen. Det kan kosta både pengar och körkortet.',
    es: 'El móvil en la mano puede costarte una multa y el carné. Si acabas de sacarlo, puede que tengas que repetir el examen práctico. Ejemplo: en tu primer año con carné la policía te pilla con el móvil en la mano. Te puede costar dinero y el carné.',
    en: 'A phone in your hand can mean a fine and losing your licence. If you only recently passed, you may have to retake the driving test. Example: in your first year with a licence the police catch you holding your phone. It can cost you money and your licence.' },
  b1_18: {
    sv: 'Ju fortare du kör, desto mer tittar du rakt fram, och desto mindre ser du vid sidorna. Exempel: i 50 hinner du se ett barn vid kanten. I 90 märker du det kanske inte alls.',
    es: 'Cuanto más rápido vas, más miras al frente y menos ves por los lados. Ejemplo: a 50 te da tiempo a ver a un niño en el borde. A 90 quizá ni lo notes.',
    en: 'The faster you go, the more you look straight ahead and the less you see at the sides. Example: at 50 you have time to notice a child at the edge. At 90 you might not notice at all.' },
  b3_40: {
    sv: 'Titta långt fram, så ser du faror tidigt, och kolla speglarna regelbundet. Exempel: på landsvägen ser du en traktor svänga ut 300 meter fram. Du hinner släppa gasen lugnt i stället för att tvärbromsa.',
    es: 'Mira lejos para ver los peligros pronto, y revisa los espejos a menudo. Ejemplo: en la carretera ves un tractor que sale 300 metros más adelante. Te da tiempo a levantar el pie en vez de frenar en seco.',
    en: 'Look far ahead so you see danger early, and check your mirrors regularly. Example: on a country road you see a tractor pulling out 300 metres ahead. You have time to ease off calmly instead of braking hard.' },
  b3_26: {
    sv: 'Säkerhetsmarginal är tid och plats att hinna rätta till ett misstag, ditt eget eller någon annans. Lägre fart, större avstånd och full uppmärksamhet ger marginal. Exempel: med tre sekunder till bilen framför hinner du bromsa när den tvärnitar.',
    es: 'El margen de seguridad es tiempo y espacio para corregir un error, tuyo o de otro. Menos velocidad, más distancia y atención total dan margen. Ejemplo: con tres segundos con el de delante te da tiempo a frenar si frena de golpe.',
    en: 'A safety margin is time and space to fix a mistake, yours or someone else’s. Lower speed, more distance and full attention give margin. Example: with three seconds to the car ahead you have time to brake when it stops suddenly.' },
  b3_20: {
    sv: 'Efter en boll kommer ofta ett barn, och barnet tittar inte efter bilar. Bromsa och var beredd att stanna. Exempel: en boll studsar ut mellan två parkerade bilar. Stanna, och vänta på barnet som kanske springer efter.',
    es: 'Detrás de un balón suele venir un niño, y no mira si vienen coches. Frena y prepárate para parar. Ejemplo: un balón sale botando entre dos coches aparcados. Para y espera al niño que seguramente va detrás.',
    en: 'A ball is often followed by a child, and the child does not look for cars. Brake and be ready to stop. Example: a ball bounces out between two parked cars. Stop and wait for the child who may run after it.' },
  b3_21: {
    sv: 'Den som just klivit av en buss kan springa över vägen framför eller bakom bussen, där du inte ser. Särskilt barn. Exempel: bussen på andra sidan har just stannat. Sakta in, någon kan springa ut framför den.',
    es: 'Quien acaba de bajar de un autobús puede cruzar corriendo por delante o por detrás, donde no le ves. Sobre todo los niños. Ejemplo: el autobús del otro lado acaba de parar. Reduce: alguien puede salir corriendo por delante.',
    en: 'Someone who has just got off a bus may run across in front of or behind it, where you cannot see. Children especially. Example: the bus on the other side has just stopped. Slow down; someone may run out in front of it.' },
  q72: {
    sv: 'Barn är svåra att se och gör oväntade saker. Vid en skola när barnen går hem: sänk farten och var beredd att stanna. Exempel: klockan tre strömmar barn ut från skolan. Kör mycket sakta och håll blicken på trottoarerna.',
    es: 'Los niños se ven mal y hacen cosas inesperadas. Junto a un colegio a la salida: reduce y prepárate para parar. Ejemplo: a las tres salen niños del colegio. Ve muy despacio y vigila las aceras.',
    en: 'Children are hard to see and do unexpected things. By a school when children are going home: slow down and be ready to stop. Example: at three o’clock children pour out of school. Drive very slowly and watch the pavements.' },
  b1_19: {
    sv: 'Lagen kräver extra hänsyn mot dem som har svårt att klara sig i trafiken: barn, äldre, skolpatruller och personer med funktionsnedsättning eller sjukdom. Exempel: en äldre man med rollator går långsamt över gatan. Ge honom gott om tid.',
    es: 'La ley exige consideración especial con quienes lo tienen más difícil en el tráfico: niños, mayores, patrullas escolares y personas con discapacidad o enfermedad. Ejemplo: un señor mayor con andador cruza despacio. Dale todo el tiempo que necesite.',
    en: 'The law requires extra care towards those who find traffic hard: children, older people, school crossing patrols and people with disabilities or illness. Example: an elderly man with a walker crosses slowly. Give him plenty of time.' },
  b4_25: {
    sv: 'Den som redan gått ut på övergångsstället ska få gå klart, även när du får grönt. Äldre kan behöva mer tid. Exempel: du får grönt men en äldre kvinna är mitt på gatan. Vänta tills hon har kommit fram.',
    es: 'Quien ya está cruzando debe poder terminar, aunque a ti se te ponga verde. Las personas mayores pueden necesitar más tiempo. Ejemplo: se te pone verde pero una señora mayor está en medio. Espera a que llegue.',
    en: 'Anyone already on the crossing must be allowed to finish, even when you get green. Older people may need more time. Example: you get green but an elderly woman is halfway across. Wait until she reaches the other side.' },
  b4_26: {
    sv: 'En vit käpp betyder att personen ser dåligt eller inte alls. Hen kanske inte ser din bil. Ge tid och plats. Exempel: en person med vit käpp står vid kanten. Stanna och vänta, tuta inte.',
    es: 'Un bastón blanco significa que la persona ve poco o nada. Puede que no vea tu coche. Dale tiempo y espacio. Ejemplo: alguien con bastón blanco espera en el bordillo. Para y espera; no toques el claxon.',
    en: 'A white cane means the person sees poorly or not at all. They may not see your car. Give time and room. Example: a person with a white cane is waiting at the kerb. Stop and wait; do not honk.' },
  b3_22: {
    sv: 'En lastbil har stora döda vinklar. Cyklister bredvid den syns inte i speglarna, och när lastbilen svänger höger kan den köra på dem. Exempel: på cykel, ställ dig aldrig bredvid en lastbil som ska svänga. Stanna bakom.',
    es: 'Un camión tiene ángulos muertos enormes. Los ciclistas a su lado no se ven en los espejos, y al girar a la derecha puede atropellarlos. Ejemplo: en bici, nunca te pongas al lado de un camión que va a girar. Quédate detrás.',
    en: 'A lorry has huge blind spots. Cyclists beside it are not visible in the mirrors, and when it turns right it can hit them. Example: on a bike, never stop beside a lorry that is turning. Stay behind it.' },
  b4_27: {
    sv: 'Den farligaste stunden är när cyklisten fortsätter rakt fram bredvid dig och du svänger höger. Cyklisten har företräde. Exempel: innan du svänger höger, titta i spegeln och över axeln efter cyklister.',
    es: 'El momento más peligroso es cuando el ciclista sigue recto a tu lado y tú giras a la derecha. El ciclista tiene preferencia. Ejemplo: antes de girar a la derecha, mira el espejo y por encima del hombro por si viene un ciclista.',
    en: 'The most dangerous moment is when the cyclist goes straight on beside you and you turn right. The cyclist has priority. Example: before turning right, check the mirror and over your shoulder for cyclists.' },
  b3_24: {
    sv: 'Speglarna visar inte allt: det finns en död vinkel snett bakom dig. En snabb blick över axeln avslöjar den. Exempel: spegeln ser tom ut, men en motorcykel ligger precis i döda vinkeln. Blicken över axeln räddar dig.',
    es: 'Los espejos no lo muestran todo: hay un ángulo muerto detrás y al lado. Una mirada rápida por encima del hombro lo descubre. Ejemplo: el espejo parece vacío, pero hay una moto justo en el ángulo muerto. Mirar por encima del hombro te salva.',
    en: 'Mirrors do not show everything: there is a blind spot just behind you to the side. A quick look over your shoulder reveals it. Example: the mirror looks empty, but a motorcycle is right in the blind spot. The shoulder check saves you.' },
  b3_25: {
    sv: 'Sitter någon i en parkerad bil kan dörren öppnas plötsligt. Ge extra plats i sidled och sakta in. Exempel: du ser ett huvud i förarsätet på en parkerad bil. Flytta ut en bit, så att en öppen dörr inte träffar dig.',
    es: 'Si hay alguien dentro de un coche aparcado, la puerta puede abrirse de golpe. Deja más espacio lateral y reduce. Ejemplo: ves una cabeza en el asiento del conductor de un coche aparcado. Apártate un poco para que una puerta abierta no te alcance.',
    en: 'If someone is sitting in a parked car, the door may open suddenly. Give extra room to the side and slow down. Example: you see a head in the driver’s seat of a parked car. Move out a little so an opening door cannot hit you.' },
  q70: {
    sv: 'Ett vanligt bälte passar inte förrän barnet är ungefär 135 cm. Innan dess behövs bilbarnstol, bälteskudde eller liknande. Exempel: din 7-åriga kusin är 125 cm. Hen ska sitta på en bältesstol eller bälteskudde.',
    es: 'El cinturón normal no se ajusta bien hasta que el niño mide unos 135 cm. Antes necesita silla, cojín elevador o similar. Ejemplo: tu primo de 7 años mide 125 cm. Debe ir en un elevador o silla adecuada.',
    en: 'An ordinary seat belt does not fit until a child is about 135 cm. Before that they need a child seat, booster cushion or similar. Example: your 7-year-old cousin is 125 cm. They must sit on a booster seat or cushion.' },
  q71: {
    sv: 'En krockkudde löser ut med enorm kraft och kan skada ett barn i en bakåtvänd stol mycket svårt. Därför aldrig framför en aktiverad krockkudde. Exempel: babyn ska sitta fram. Då måste krockkudden vara avstängd, annars baksätet.',
    es: 'Un airbag se abre con una fuerza enorme y puede herir gravemente a un niño en una silla a contramarcha. Por eso nunca delante de un airbag activado. Ejemplo: el bebé va a ir delante. El airbag tiene que estar desactivado; si no, al asiento de atrás.',
    en: 'An airbag inflates with huge force and can badly injure a child in a rear-facing seat. So never in front of an active airbag. Example: the baby is going in the front. The airbag must be switched off; otherwise use the back seat.' },
  b1_20: {
    sv: 'Bältet behövs inte när bilen står still, när du backar, eller när du kör på en parkering, bensinstation eller verkstadsområde. Annars ska det alltid vara på. Exempel: du backar ut ur garaget. Sedan, innan du kör ut på gatan, sätter du på bältet.',
    es: 'El cinturón no hace falta con el coche parado, marcha atrás, o en un aparcamiento, gasolinera o taller. En lo demás, siempre puesto. Ejemplo: sales del garaje marcha atrás. Luego, antes de salir a la calle, te pones el cinturón.',
    en: 'The belt is not needed when the car is stationary, when reversing, or when driving in a car park, petrol station or workshop area. Otherwise always wear it. Example: you reverse out of the garage. Then, before driving onto the street, you buckle up.' },
  b1_21: {
    sv: 'Föraren ansvarar för att passagerare under 15 år har bälte. Från 15 år ansvarar passageraren själv. Exempel: din kompis på 16 vägrar bälte. Det är hens ansvar enligt lagen, men säg ändå att du inte kör förrän bältet är på.',
    es: 'El conductor responde de que los pasajeros menores de 15 lleven cinturón. Desde los 15, cada pasajero es responsable. Ejemplo: tu amigo de 16 no quiere ponérselo. Según la ley es su responsabilidad, pero dile igualmente que no arrancas hasta que se lo ponga.',
    en: 'The driver is responsible for passengers under 15 wearing a belt. From 15 the passenger is responsible. Example: your 16-year-old friend refuses to buckle up. By law it is their responsibility, but still say you will not drive until it is on.' },
  b4_14: {
    sv: 'Den som är under 15 år måste ha hjälm när hen cyklar. Exempel: din lillasyster på 12 ska cykla till skolan. Hon måste ha hjälm.',
    es: 'Los menores de 15 años tienen que llevar casco en bici. Ejemplo: tu hermana pequeña de 12 va al colegio en bici. Tiene que llevar casco.',
    en: 'Anyone under 15 must wear a helmet when cycling. Example: your 12-year-old sister is cycling to school. She must wear a helmet.' },
  b4_15: {
    sv: 'Små barn, till och med året de fyller 8, får cykla på trottoaren där det saknas cykelbana. Räkna med dem vid utfarter. Exempel: du backar ut från en uppfart. Ett litet barn kan komma cyklande på trottoaren.',
    es: 'Los niños pequeños, hasta el año en que cumplen 8, pueden ir en bici por la acera si no hay carril bici. Cuenta con ellos en las salidas. Ejemplo: sales marcha atrás de un garaje. Puede venir un niño pequeño en bici por la acera.',
    en: 'Small children, up to the year they turn 8, may cycle on the pavement where there is no cycle track. Expect them at driveways. Example: you are reversing out of a driveway. A small child could come cycling along the pavement.' },
  b9_06: {
    sv: 'En elsparkcykel räknas som ett fordon. Har du druckit får du inte köra den, precis som en cykel eller bil. Exempel: efter festen vill du ta en hyrsparkcykel hem. Gå eller ta bussen i stället.',
    es: 'Un patinete eléctrico cuenta como vehículo. Si has bebido no puedes usarlo, igual que una bici o un coche. Ejemplo: después de la fiesta quieres volver en un patinete de alquiler. Ve andando o en autobús.',
    en: 'An e-scooter counts as a vehicle. If you have been drinking you may not ride it, just like a bike or car. Example: after the party you want to ride a rental scooter home. Walk or take the bus instead.' },
  b9_19: {
    sv: 'Även små trafikbrott räknas ihop. Flera inom två år kan leda till att körkortet dras in. Exempel: först kör du lite för fort, sedan mobil i handen, sedan rött ljus. Tillsammans kan det kosta körkortet.',
    es: 'Las infracciones pequeñas también se suman. Varias en dos años pueden llevar a perder el carné. Ejemplo: primero vas algo rápido, luego el móvil en la mano, luego un semáforo en rojo. Juntas pueden costarte el carné.',
    en: 'Small offences add up. Several within two years can lead to losing your licence. Example: first a little speeding, then holding your phone, then a red light. Together they can cost you your licence.' },
  b14_16: {
    sv: 'Om du skadar något och ingen är där måste du snarast berätta det för ägaren eller polisen. Att bara åka därifrån är fel. Exempel: du repar en parkerad bil på parkeringen. Lämna en lapp med ditt namn och nummer, eller ring polisen.',
    es: 'Si dañas algo y no hay nadie, debes avisar cuanto antes al dueño o a la policía. Irte sin más está mal. Ejemplo: rayas un coche aparcado en el aparcamiento. Deja una nota con tu nombre y teléfono, o llama a la policía.',
    en: 'If you damage something and nobody is there, you must tell the owner or the police as soon as possible. Just driving off is wrong. Example: you scratch a parked car in the car park. Leave a note with your name and number, or call the police.' },
  b14_17: {
    sv: 'Om någon har skadats svårt behöver polisen se hur olyckan gick till. Flytta bilen bara om den är en fara för annan trafik. Exempel: din bil står i vägen efter en olycka där någon skadats svårt. Låt den stå, sätt ut varningstriangel och ring 112.',
    es: 'Si alguien ha resultado gravemente herido, la policía necesita ver cómo fue el accidente. Mueve el coche solo si es un peligro para el resto del tráfico. Ejemplo: tu coche está en la vía tras un accidente con un herido grave. Déjalo, pon el triángulo y llama al 112.',
    en: 'If someone has been seriously hurt, the police need to see how the crash happened. Only move the car if it endangers other traffic. Example: your car is in the road after a crash with a serious injury. Leave it, put out the warning triangle and call 112.' },
  b14_18: {
    sv: 'Har du tappat något på vägen ska du genast ta bort det. Går det inte, varna andra tills faran är borta. Exempel: en kartong blåser av ditt släp. Stanna säkert, plocka bort den, eller sätt ut varningstriangel om du inte kan.',
    es: 'Si se te cae algo en la carretera debes retirarlo enseguida. Si no puedes, avisa a los demás hasta que no haya peligro. Ejemplo: una caja sale volando de tu remolque. Para con seguridad y retírala, o pon el triángulo si no puedes.',
    en: 'If you drop something on the road you must remove it straight away. If you cannot, warn others until the danger is gone. Example: a box blows off your trailer. Stop safely and remove it, or put out a warning triangle if you cannot.' },
  b14_19: {
    sv: 'Har du flyttat eller böjt ett vägmärke ska du genast rätta till det. Går det inte, meddela polisen eller den som sköter märket. Exempel: du backar på en skylt så att den pekar fel. Rätta till den, eller ring och berätta.',
    es: 'Si mueves o doblas una señal debes ponerla bien enseguida. Si no puedes, avisa a la policía o a quien la mantiene. Ejemplo: das marcha atrás contra una señal y queda torcida. Ponla bien, o llama y avisa.',
    en: 'If you move or bend a road sign you must put it right straight away. If you cannot, tell the police or whoever looks after it. Example: you reverse into a sign and it points the wrong way. Straighten it, or call and report it.' },
  b8_42: {
    sv: 'Synen kan bli sämre långsamt utan att du märker hur mycket. Det är ditt ansvar att se tillräckligt bra när du kör. Exempel: du har svårt att läsa skyltar i mörker. Boka en synundersökning.',
    es: 'La vista puede empeorar poco a poco sin que notes cuánto. Es tu responsabilidad ver lo suficiente al conducir. Ejemplo: te cuesta leer las señales de noche. Pide cita para revisarte la vista.',
    en: 'Eyesight can get worse slowly without you noticing how much. It is your responsibility to see well enough when driving. Example: you struggle to read signs in the dark. Book an eye test.' },
  // ---------- Olyckor, första hjälpen, vilt (lv 10) ----------
  q73: {
    sv: '112 är numret till polis, ambulans och räddningstjänst i hela Sverige. Exempel: du ser en bil i diket och någon rör sig inte. Ring 112 och säg var du är och vad som hänt.',
    es: 'El 112 es el número de policía, ambulancia y bomberos en toda Suecia. Ejemplo: ves un coche en la cuneta y alguien no se mueve. Llama al 112 y di dónde estás y qué ha pasado.',
    en: '112 is the number for police, ambulance and fire service all over Sweden. Example: you see a car in the ditch and someone is not moving. Call 112 and say where you are and what happened.' },
  q74: {
    sv: 'Är du inblandad i en olycka ska du stanna, hjälpa skadade och lämna namn och adress. Att köra därifrån kallas smitning och är ett brott. Exempel: du nuddar en cyklist som ramlar. Stanna, hjälp till och ge dina uppgifter.',
    es: 'Si estás implicado en un accidente debes parar, ayudar a los heridos y dar tu nombre y dirección. Irte se llama fuga y es delito. Ejemplo: rozas a un ciclista que se cae. Para, ayuda y da tus datos.',
    en: 'If you are involved in a crash you must stop, help the injured and give your name and address. Driving off is called hit-and-run and is a crime. Example: you clip a cyclist who falls. Stop, help and give your details.' },
  q76: {
    sv: 'Först skyddar du platsen så att ingen ny olycka sker: varningsblinkers, väst, varningstriangel. Sedan larmar du 112 och hjälper de skadade. Exempel: du kommer först till en krock på landsvägen. Sätt på blinkers och väst innan du springer fram.',
    es: 'Primero proteges el lugar para que no haya otro accidente: warnings, chaleco, triángulo. Después llamas al 112 y ayudas a los heridos. Ejemplo: llegas el primero a un choque en carretera. Pon los warnings y el chaleco antes de acercarte corriendo.',
    en: 'First protect the scene so no new crash happens: hazard lights, vest, warning triangle. Then call 112 and help the injured. Example: you are first at a crash on a country road. Put on the hazards and your vest before you run over.' },
  b3_44: {
    sv: 'Parkera en bit före olyckan med varningsblinkers på. Då skyddar din bil platsen mot trafiken bakifrån. Exempel: en bil står på tvären i vägen. Stanna en bit före, blinkers på, väst på och sätt ut triangeln längre bak.',
    es: 'Aparca un poco antes del accidente con los warnings puestos. Así tu coche protege el lugar del tráfico que viene detrás. Ejemplo: un coche está cruzado en la vía. Para unos metros antes, warnings, chaleco, y coloca el triángulo más atrás.',
    en: 'Park a little before the crash with hazard lights on. Your car then shields the scene from traffic behind. Example: a car is sideways across the road. Stop some way before it, hazards and vest on, and put the triangle further back.' },
  b3_45: {
    sv: 'Larma tidigt, så fort platsen är skyddad och du sett ungefär hur många som är skadade. Säg var du är, vad som hänt och hur många som är skadade. Exempel: två bilar har krockat och en person sitter fast. Ring 112 direkt efter att du satt ut triangeln.',
    es: 'Llama pronto, en cuanto el lugar esté protegido y hayas visto más o menos cuántos heridos hay. Di dónde estás, qué ha pasado y cuántos heridos hay. Ejemplo: dos coches han chocado y alguien está atrapado. Llama al 112 justo después de poner el triángulo.',
    en: 'Call early, as soon as the scene is protected and you have seen roughly how many are hurt. Say where you are, what happened and how many are injured. Example: two cars have crashed and someone is trapped. Call 112 right after putting out the triangle.' },
  b1_36: {
    sv: 'L-ABC är en lista i rätt ordning: L = flytta från livsfarligt läge, A = andning, B = blödning, C = chock. Exempel: en skadad ligger på vägen där bilar kommer. Först (L) får du bort hen därifrån, sedan kollar du andningen.',
    es: 'L-ABC es una lista en el orden correcto: L = sacar de un lugar con peligro de muerte, A = respiración, B = hemorragia, C = shock. Ejemplo: un herido está tumbado en la carretera donde pasan coches. Primero (L) lo apartas de ahí y luego miras si respira.',
    en: 'L-ABC is a list in the right order: L = move out of mortal danger, A = breathing, B = bleeding, C = shock. Example: an injured person lies on the road where cars are passing. First (L) get them out of there, then check breathing.' },
  b1_37: {
    sv: 'Andas personen men är medvetslös kan tungan eller kräkningar täppa till luftvägarna. Stabilt sidoläge håller dem fria. Exempel: en cyklist ligger medvetslös men andas. Lägg hen på sidan, larma 112 och kolla andningen hela tiden.',
    es: 'Si respira pero está inconsciente, la lengua o el vómito pueden tapar las vías respiratorias. La posición lateral de seguridad las mantiene libres. Ejemplo: un ciclista está inconsciente pero respira. Ponlo de lado, llama al 112 y vigila su respiración.',
    en: 'If they are breathing but unconscious, the tongue or vomit can block the airway. The recovery position keeps it clear. Example: a cyclist is unconscious but breathing. Turn them on their side, call 112 and keep checking their breathing.' },
  b1_38: {
    sv: 'Andas personen inte normalt behövs hjärt-lungräddning direkt. Larma 112, så kan larmoperatören guida dig. Exempel: en förare andas inte. Ring 112 på högtalare och börja trycka på bröstet: 30 tryck, 2 inblåsningar.',
    es: 'Si no respira con normalidad hace falta reanimación (RCP) enseguida. Llama al 112 y el operador te guiará. Ejemplo: un conductor no respira. Llama al 112 en altavoz y empieza a presionar el pecho: 30 compresiones, 2 insuflaciones.',
    en: 'If the person is not breathing normally, CPR is needed straight away. Call 112 and the operator can guide you. Example: a driver is not breathing. Call 112 on speaker and start chest compressions: 30 pushes, 2 breaths.' },
  b1_39: {
    sv: 'En kraftig blödning stoppar du genom att trycka direkt på såret och hålla armen högt. Exempel: en person blöder mycket från armen efter en krock. Tryck hårt med ett förband, en tröja eller handen, och lyft armen.',
    es: 'Una hemorragia fuerte se para presionando directamente sobre la herida y con el brazo en alto. Ejemplo: alguien sangra mucho del brazo tras un choque. Aprieta fuerte con una venda, una camiseta o la mano, y levántale el brazo.',
    en: 'You stop heavy bleeding by pressing directly on the wound and keeping the arm raised. Example: someone is bleeding a lot from the arm after a crash. Press hard with a bandage, a T-shirt or your hand, and lift the arm.' },
  b1_40: {
    sv: 'Vid chock: låt personen ligga, håll hen varm och lugn, och larma. Ge inget att äta eller dricka. Exempel: en skadad är blek, kallsvettig och orolig. Lägg en jacka över hen och prata lugnt tills ambulansen kommer.',
    es: 'En caso de shock: deja a la persona tumbada, abrigada y tranquila, y llama al 112. No le des de comer ni de beber. Ejemplo: un herido está pálido, con sudor frío y nervioso. Ponle una chaqueta encima y háblale con calma hasta que llegue la ambulancia.',
    en: 'For shock: let the person lie down, keep them warm and calm, and call for help. Give nothing to eat or drink. Example: an injured person is pale, cold and sweaty and anxious. Put a jacket over them and talk calmly until the ambulance arrives.' },
  b5_46: {
    sv: 'Andas motorcyklisten ska hjälmen sitta kvar, så att du inte skadar nacken. Den tas bara av om det behövs för att rädda livet, t.ex. för HLR. Exempel: motorcyklisten är medvetslös men andas. Låt hjälmen vara, håll huvudet stilla och ring 112.',
    es: 'Si el motorista respira, el casco se queda puesto para no dañar el cuello. Solo se quita si hace falta para salvarle la vida, por ejemplo para hacer RCP. Ejemplo: el motorista está inconsciente pero respira. Deja el casco, mantén la cabeza quieta y llama al 112.',
    en: 'If the motorcyclist is breathing, the helmet stays on so you do not hurt the neck. It only comes off if needed to save their life, for example for CPR. Example: the rider is unconscious but breathing. Leave the helmet, keep the head still and call 112.' },
  q80: {
    sv: 'På motorvägen kör alla fort, så det farligaste är att stå kvar i eller vid bilen. Gör dig synlig och vänta bakom räcket. Exempel: bilen dör i högerfältet. Varningsblinkers, väst på, ut på högersidan och bakom räcket, sedan triangeln om det går säkert och ring hjälp.',
    es: 'En la autopista todos van rápido, así que lo más peligroso es quedarse en el coche o junto a él. Hazte visible y espera detrás del guardarraíl. Ejemplo: el coche se para en el carril derecho. Warnings, chaleco, sal por la derecha y ponte detrás del guardarraíl; luego el triángulo si es seguro, y pide ayuda.',
    en: 'On the motorway everyone is fast, so the most dangerous thing is staying in or next to the car. Make yourself visible and wait behind the barrier. Example: the car dies in the right lane. Hazards, vest on, get out on the right side and behind the barrier, then the triangle if safe, and call for help.' },
  b1_45: {
    sv: 'Står bilen på vägen där det är över 50 km/h och du inte får stanna, ska varningstriangeln ut så att andra hinner se dig. Exempel: bilen får punktering på vägrenen på en 70-väg. Sätt ut triangeln en bra bit bakom bilen.',
    es: 'Si el coche se queda en la vía donde el límite es de más de 50 y no se puede parar, debes poner el triángulo para que los demás te vean a tiempo. Ejemplo: pinchas en el arcén de una vía de 70. Coloca el triángulo bastante por detrás del coche.',
    en: 'If the car stands on the road where the limit is over 50 and stopping is not allowed, put out the warning triangle so others see you in time. Example: you get a puncture on the shoulder of a 70 road. Place the triangle well behind the car.' },
  b6_14: {
    sv: 'Varningsblinkers betyder "fara eller hinder här". Använder du dem i vanlig trafik förvirrar du andra. Exempel: du närmar dig en kö som tvärstannat på motorvägen. Då kan du slå på varningsblinkers en stund för att varna bilarna bakom.',
    es: 'Los warnings significan "peligro u obstáculo aquí". Si los usas en tráfico normal confundes a los demás. Ejemplo: te acercas a un atasco que se ha parado de golpe en la autopista. Ahí puedes poner los warnings un momento para avisar a los de detrás.',
    en: 'Hazard lights mean "danger or obstacle here". Using them in normal traffic confuses others. Example: you approach a queue that has suddenly stopped on the motorway. Then you may switch on the hazards briefly to warn cars behind.' },
  b7_23: {
    sv: 'Det enda som lagen kräver i en svensk personbil är en varningstriangel. Väst, förbandslåda och brandsläckare är bra att ha men inte krav. Exempel: innan en lång resa kollar du att triangeln ligger i bagaget.',
    es: 'Lo único que la ley exige llevar en un turismo sueco es un triángulo de emergencia. Chaleco, botiquín y extintor son buena idea pero no obligatorios. Ejemplo: antes de un viaje largo compruebas que el triángulo está en el maletero.',
    en: 'The only thing the law requires in a Swedish car is a warning triangle. A vest, first-aid kit and extinguisher are good to have but not required. Example: before a long trip you check that the triangle is in the boot.' },
  b1_46: {
    sv: 'Rök från motorn kan vara brand. Stanna, stäng av motorn, få ut alla och gå bort från vägen. Öppna inte huven helt, då får elden mer luft. Exempel: det luktar bränt och ryker. Ut ur bilen och ring 112.',
    es: 'Humo del motor puede ser fuego. Para, apaga el motor, que salgan todos y alejaos de la vía. No abras el capó del todo: el fuego recibiría más aire. Ejemplo: huele a quemado y sale humo. Fuera del coche y llama al 112.',
    en: 'Smoke from the engine can mean fire. Stop, switch off, get everyone out and move away from the road. Do not open the bonnet fully, or the fire gets more air. Example: it smells burnt and smoke appears. Everyone out and call 112.' },
  b9_31: {
    sv: 'Vid en olycksplats arbetar folk nära vägen. Kör sakta förbi, och stanna inte för att titta eller filma, det skapar nya olyckor. Exempel: brandbilar står vid en krock i motsatt körfält. Håll blicken på vägen och kör lugnt förbi.',
    es: 'En un accidente hay gente trabajando junto a la vía. Pasa despacio y no pares a mirar o grabar: eso provoca nuevos accidentes. Ejemplo: hay bomberos en un choque en el carril contrario. Mira tu carretera y pasa con calma.',
    en: 'At a crash scene people are working near the road. Pass slowly, and do not stop to look or film, as that causes new crashes. Example: fire engines are at a crash in the opposite lane. Keep your eyes on your road and pass calmly.' },
  q75: {
    sv: 'Krockar du med älg (eller rådjur, vildsvin, hjort m.fl.) måste du märka ut platsen och ringa polisen, 112. Exempel: en älg springer in i skogen efter krocken. Sätt en remsa eller något synligt där den försvann och ring 112.',
    es: 'Si chocas con un alce (o corzo, jabalí, ciervo, etc.) debes marcar el lugar y llamar a la policía, al 112. Ejemplo: el alce huye al bosque tras el golpe. Pon una cinta o algo visible donde desapareció y llama al 112.',
    en: 'If you hit a moose (or deer, wild boar and so on) you must mark the spot and call the police on 112. Example: the moose runs into the forest after the crash. Tie a strip or something visible where it disappeared and call 112.' },
  b1_41: {
    sv: 'Även om rådjuret springer iväg kan det vara skadat. Därför ska kollisionen alltid anmälas och platsen märkas ut. Exempel: du hör en smäll och ser rådjuret springa. Stanna, märk ut och ring 112.',
    es: 'Aunque el corzo huya puede estar herido. Por eso siempre hay que avisar y marcar el lugar. Ejemplo: oyes un golpe y ves al corzo correr. Para, marca el sitio y llama al 112.',
    en: 'Even if the deer runs off it may be injured. So the collision must always be reported and the spot marked. Example: you hear a bang and see the deer run away. Stop, mark the spot and call 112.' },
  b1_42: {
    sv: 'Märkningen visar jägaren som letar efter djuret var och åt vilket håll det sprang. Har du ingen remsa går en plastpåse eller halsduk bra. Exempel: knyt en halsduk på en stolpe precis där djuret gick in i skogen.',
    es: 'La marca le indica al cazador que busca al animal dónde y hacia dónde huyó. Si no tienes cinta, sirve una bolsa o una bufanda. Ejemplo: ata una bufanda a un poste justo donde el animal entró en el bosque.',
    en: 'The marker shows the tracker where the animal went and in which direction. If you have no strip, a plastic bag or scarf will do. Example: tie a scarf to a post right where the animal went into the forest.' },
  b1_43: {
    sv: 'Ett skadat djur kan vara farligt. Leta inte själv, polisen skickar en eftersöksjägare. Var nåbar på telefon en stund. Exempel: ett skadat vildsvin har sprungit in i skogen. Stanna kvar vid bilen och vänta på samtal.',
    es: 'Un animal herido puede ser peligroso. No lo busques tú: la policía envía a un cazador de rastreo. Ten el móvil a mano un rato. Ejemplo: un jabalí herido se ha metido en el bosque. Quédate junto al coche y espera la llamada.',
    en: 'An injured animal can be dangerous. Do not search yourself; the police send a tracker. Stay reachable by phone for a while. Example: an injured boar has run into the forest. Stay by the car and wait for the call.' },
  b1_44: {
    sv: 'Ren räknas inte som vilt, men en krock med ren ska ändå anmälas till polisen. Exempel: i norra Sverige kör du på en ren. Ring 112 som vid en viltolycka.',
    es: 'El reno no cuenta como fauna salvaje, pero un choque con un reno también se tiene que denunciar a la policía. Ejemplo: en el norte de Suecia atropellas a un reno. Llama al 112 como con cualquier animal salvaje.',
    en: 'Reindeer are not counted as game, but a collision with one must still be reported to the police. Example: in northern Sweden you hit a reindeer. Call 112 as you would for a wildlife crash.' },
  b10_07: {
    sv: 'Vid vildsvin, björn, lo eller varg: kör 200 meter till, stanna, märk ut platsen och ring polisen. Gå inte fram till djuret, det kan attackera. Exempel: du kör på ett vildsvin. Rulla vidare en bit och stanna sedan.',
    es: 'Con jabalí, oso, lince o lobo: sigue 200 metros, para, marca el lugar y llama a la policía. No te acerques al animal, puede atacar. Ejemplo: atropellas un jabalí. Avanza un poco y luego para.',
    en: 'For wild boar, bear, lynx or wolf: drive on 200 metres, stop, mark the spot and call the police. Do not go up to the animal; it may attack. Example: you hit a wild boar. Roll on a bit, then stop.' },
  b3_35: {
    sv: 'Svänger du tvärt för ett djur kan du krocka med mötande eller köra av vägen, vilket ofta är värre. Bromsa hårt och håll kursen. Exempel: ett rådjur hoppar ut i 80. Bromsa så hårt du kan rakt fram.',
    es: 'Si das un volantazo por un animal puedes chocar con alguien de frente o salirte de la vía, que suele ser peor. Frena fuerte y mantén la dirección. Ejemplo: un corzo salta a 80 km/h. Frena todo lo que puedas en línea recta.',
    en: 'Swerving for an animal can put you into oncoming traffic or off the road, which is often worse. Brake hard and hold your course. Example: a deer jumps out at 80. Brake as hard as you can in a straight line.' },
  b3_36: {
    sv: 'Djuren går ofta längs stängslet och kommer upp på vägen där det tar slut. Exempel: du ser att viltstängslet slutar vid en skogsväg. Var extra vaksam och sakta in där.',
    es: 'Los animales suelen caminar junto a la valla y salen a la carretera donde termina. Ejemplo: ves que la valla para animales se acaba junto a un camino. Ve con más atención y frena ahí.',
    en: 'Animals often walk along the fence and come onto the road where it ends. Example: you see the wildlife fence ending by a forest track. Be extra alert and slow down there.' },
  b10_06: {
    sv: 'Det kan komma älg året runt, men mest på våren, när fjolårets kalvar stöts bort och vandrar runt, och på hösten när djuren rör sig mer. Exempel: en kväll i maj på en skogsväg: kör extra uppmärksamt.',
    es: 'Puede haber alces todo el año, pero sobre todo en primavera, cuando las crías del año anterior se independizan y deambulan, y en otoño, cuando los animales se mueven más. Ejemplo: una tarde de mayo en un camino de bosque, ve muy atento.',
    en: 'Moose can appear all year, but most in spring, when last year’s calves are pushed away and wander, and in autumn, when animals move more. Example: on a May evening on a forest road, drive extra alert.' },
  b10_08: {
    sv: 'Ser du stort vilt på eller vid vägen, eller på fel sida av stängslet, kan du ringa Trafikverket (0771-921 921). Försök inte jaga bort djuret själv. Exempel: en älg går innanför stängslet vid motorvägen. Ring och berätta var.',
    es: 'Si ves un animal grande en la vía o junto a ella, o al otro lado de la valla, puedes llamar a Trafikverket (0771-921 921). No intentes espantarlo tú. Ejemplo: un alce camina por dentro de la valla de la autopista. Llama y di dónde está.',
    en: 'If you see large game on or by the road, or on the wrong side of the fence, you can call Trafikverket (0771-921 921). Do not try to chase it away yourself. Example: a moose is walking inside the motorway fence. Call and say where.' },
  // ---------- Bilen: säkerhet, teknik, kontroller ----------
  b3_42: {
    sv: 'Vid en krock fortsätter din kropp framåt i samma fart som bilen hade. Bältet håller kvar dig. Krockkudden är gjord för att fungera tillsammans med bältet. Exempel: även i 30 km/h slås du i ratten utan bälte.',
    es: 'En un choque tu cuerpo sigue hacia delante a la velocidad que llevaba el coche. El cinturón te sujeta. El airbag está hecho para funcionar junto con el cinturón. Ejemplo: incluso a 30 km/h sin cinturón te golpeas con el volante.',
    en: 'In a crash your body keeps moving forward at the car’s speed. The belt holds you in place. The airbag is designed to work together with the belt. Example: even at 30 km/h you hit the wheel without a belt.' },
  b6_06: {
    sv: 'Bältet ska ligga lågt över höfterna och mitt över axeln, och vara sträckt. Då tar skelettet emot kraften. Tjocka jackor gör bältet löst. Exempel: en vinterdag tar du av dig den tjocka dunjackan innan du spänner fast dig.',
    es: 'El cinturón debe ir bajo sobre las caderas y por el centro del hombro, y bien tenso. Así los huesos absorben la fuerza. Los abrigos gruesos lo aflojan. Ejemplo: un día de invierno te quitas el plumífero grueso antes de abrocharte.',
    en: 'The belt should lie low across the hips and over the middle of the shoulder, pulled tight. Then your skeleton takes the force. Thick coats make it slack. Example: on a winter day you take off your thick puffer jacket before buckling up.' },
  b3_43: {
    sv: 'Nackstödet ska vara högt och nära bakhuvudet. Då kastas huvudet inte bakåt vid en påkörning bakifrån (whiplash). Exempel: du lånar pappas bil. Höj nackstödet så att överkanten är i höjd med toppen av ditt huvud.',
    es: 'El reposacabezas debe ir alto y cerca de la nuca. Así la cabeza no sale disparada hacia atrás si te golpean por detrás (latigazo). Ejemplo: coges el coche de tu padre. Sube el reposacabezas hasta la altura de la parte de arriba de tu cabeza.',
    en: 'The head restraint should be high and close to the back of your head. Then the head does not snap back in a rear-end crash (whiplash). Example: you borrow your dad’s car. Raise the head restraint so its top is level with the top of your head.' },
  b6_05: {
    sv: 'Sitt så att knäna är lätt böjda när du trampar ned pedalerna, och handlederna når ratten med raka armar. Då har du kontroll och bältet och krockkudden skyddar rätt. Exempel: du flyttar stolen närmare tills du når ratten utan att luta dig fram.',
    es: 'Siéntate de forma que las rodillas queden algo dobladas al pisar los pedales y las muñecas lleguen al volante con los brazos rectos. Así controlas el coche y el cinturón y el airbag protegen bien. Ejemplo: acercas el asiento hasta llegar al volante sin inclinarte.',
    en: 'Sit so your knees are slightly bent with the pedals pressed and your wrists reach the wheel with straight arms. Then you have control and the belt and airbag protect properly. Example: you move the seat closer until you reach the wheel without leaning forward.' },
  b1_23: {
    sv: 'ABS hindrar hjulen från att låsa sig, så att du kan styra samtidigt som du bromsar. Det vibrerar och låter, det är normalt. Exempel: en bil tvärstannar framför dig. Tryck bromsen i botten, håll kvar och styr runt.',
    es: 'El ABS impide que las ruedas se bloqueen, para que puedas girar mientras frenas. Vibra y hace ruido: es normal. Ejemplo: el coche de delante frena en seco. Pisa el freno a fondo, mantenlo y esquiva.',
    en: 'ABS stops the wheels locking, so you can steer while braking. It vibrates and makes noise; that is normal. Example: the car ahead stops dead. Press the brake hard, keep it there and steer round.' },
  b1_24: {
    sv: 'Antisladdsystemet känner av när bilen börjar sladda och bromsar enskilda hjul för att hålla kursen. Men det kan inte rädda dig om farten är för hög. Exempel: i en halkig kurva hjälper ESC lite, men du måste ändå sakta in före.',
    es: 'El control de estabilidad nota cuando el coche empieza a derrapar y frena ruedas sueltas para mantener la trayectoria. Pero no te salva si vas demasiado rápido. Ejemplo: en una curva resbaladiza el ESC ayuda algo, pero igualmente tienes que frenar antes.',
    en: 'Stability control senses when the car starts to skid and brakes individual wheels to hold the line. But it cannot save you if you are too fast. Example: on a slippery bend ESC helps a little, but you still have to slow down first.' },
  b6_11: {
    sv: 'Farthållaren håller farten åt dig, men du styr, bromsar och ansvarar. Använd den inte när det är halt. Exempel: på en torr motorväg kan den vara skön. När det börjar snöa stänger du av den.',
    es: 'El control de crucero mantiene la velocidad, pero tú diriges, frenas y eres responsable. No lo uses con la carretera resbaladiza. Ejemplo: en una autopista seca es cómodo. Cuando empieza a nevar, desactívalo.',
    en: 'Cruise control holds the speed, but you steer, brake and remain responsible. Do not use it on slippery roads. Example: on a dry motorway it is handy. When it starts snowing, switch it off.' },
  b6_12: {
    sv: 'Förarstöd hjälper, men kan missa saker, särskilt i snö, mörker och där linjerna är slitna. Du är alltid föraren. Exempel: bilen har nödbroms, men en dag i snöyra reagerar den inte. Det är din uppmärksamhet som räknas.',
    es: 'Las ayudas a la conducción ayudan, pero pueden fallar, sobre todo con nieve, de noche o con líneas borradas. Tú siempre eres el conductor. Ejemplo: el coche tiene frenada de emergencia, pero un día de ventisca no reacciona. Cuenta tu atención.',
    en: 'Driver aids help, but they can miss things, especially in snow, darkness and where lines are worn. You are always the driver. Example: the car has emergency braking, but one snowy day it does not react. Your attention is what counts.' },
  b1_25: {
    sv: 'Röd varningslampa betyder "stanna". Utan oljetryck kan motorn gå sönder på kort tid. Exempel: oljelampan lyser rött på landsvägen. Stanna på ett säkert ställe och stäng av motorn.',
    es: 'Un testigo rojo significa "para". Sin presión de aceite el motor puede romperse en poco tiempo. Ejemplo: se enciende el testigo rojo del aceite en carretera. Para en un sitio seguro y apaga el motor.',
    en: 'A red warning light means "stop". Without oil pressure the engine can be ruined quickly. Example: the red oil light comes on on a country road. Stop somewhere safe and switch off the engine.' },
  b6_13: {
    sv: 'Röd bromslampa kan betyda att handbromsen är i, att bromsvätskan är låg eller att det är fel på bromsarna. Stanna säkert och kolla. Exempel: lampan tänds. Kolla handbromsen först. Är den inte i, ring en verkstad.',
    es: 'El testigo rojo de frenos puede indicar freno de mano puesto, poco líquido de frenos o una avería. Para con seguridad y compruébalo. Ejemplo: se enciende el testigo. Mira primero el freno de mano. Si no está puesto, llama a un taller.',
    en: 'A red brake light can mean the handbrake is on, the brake fluid is low or the brakes have a fault. Stop safely and check. Example: the light comes on. Check the handbrake first. If it is off, call a garage.' },
  b8_30: {
    sv: 'Batterilampan betyder oftast att batteriet inte laddas, t.ex. för att generatorn är trasig. Då tar strömmen snart slut. Exempel: lampan tänds på väg hem. Kör direkt till en verkstad eller stanna säkert, och stäng av sådant som drar ström.',
    es: 'El testigo de batería suele indicar que la batería no se carga, por ejemplo porque falla el alternador. Pronto se quedará sin corriente. Ejemplo: se enciende volviendo a casa. Ve directo a un taller o para con seguridad, y apaga lo que gaste electricidad.',
    en: 'The battery light usually means the battery is not charging, for example because the alternator has failed. Power will soon run out. Example: it comes on on the way home. Go straight to a garage or stop safely, and switch off things that use power.' },
  b4_34: {
    sv: 'En bromspedal som är mjuk och går långt ned tyder på fel i bromsarna, t.ex. läckage. Det är farligt att fortsätta. Exempel: du bromsar vid ett rödljus och pedalen sjunker nästan till golvet. Stanna försiktigt och ring bärgning.',
    es: 'Un pedal de freno blando que baja mucho indica una avería en los frenos, por ejemplo una fuga. Es peligroso seguir. Ejemplo: frenas en un semáforo y el pedal casi llega al suelo. Para con cuidado y llama a la grúa.',
    en: 'A soft brake pedal that sinks far points to a brake fault, such as a leak. It is dangerous to carry on. Example: you brake at a red light and the pedal sinks almost to the floor. Stop carefully and call recovery.' },
  b4_35: {
    sv: 'Drar bilen åt ena sidan när du bromsar kan bromsarna eller däcken vara fel. Låt kontrollera det. Exempel: varje gång du bromsar vill bilen åt höger. Mät lufttrycket och boka en verkstad.',
    es: 'Si el coche tira hacia un lado al frenar, pueden fallar los frenos o los neumáticos. Que lo revisen. Ejemplo: cada vez que frenas el coche se va a la derecha. Mide la presión y pide cita en el taller.',
    en: 'If the car pulls to one side when braking, the brakes or tyres may be at fault. Get it checked. Example: every time you brake the car pulls right. Check the tyre pressures and book a garage.' },
  b8_31: {
    sv: 'Mät oljan på plan mark när motorn har varit avstängd en stund, så att oljan har runnit ned. Annars visar stickan fel. Exempel: du ställer bilen på parkeringen, väntar några minuter och drar sedan upp oljestickan.',
    es: 'Mide el aceite en suelo llano con el motor apagado un rato, para que el aceite haya bajado. Si no, la varilla marca mal. Ejemplo: aparcas en llano, esperas unos minutos y sacas la varilla.',
    en: 'Check the oil on level ground after the engine has been off for a while, so the oil has drained down. Otherwise the dipstick reads wrong. Example: you park on the flat, wait a few minutes, then pull out the dipstick.' },
  b1_26: {
    sv: 'Varma däck visar högre tryck än kalla. Mät därför när däcken är kalla. Exempel: mät trycket hemma på morgonen, inte efter en timmes motorvägskörning.',
    es: 'Los neumáticos calientes marcan más presión que los fríos. Por eso mide en frío. Ejemplo: mide la presión en casa por la mañana, no tras una hora de autopista.',
    en: 'Warm tyres show higher pressure than cold ones. So measure when they are cold. Example: check the pressure at home in the morning, not after an hour on the motorway.' },
  b8_33: {
    sv: 'Siffran på däcksidan är det högsta däcket tål, inte det rätta för din bil. Rätt tryck står i instruktionsboken, ofta också i dörrkarmen eller tankluckan. Exempel: öppna förardörren och leta efter en dekal med tryck för fram och bak.',
    es: 'La cifra del lateral del neumático es el máximo que aguanta, no la presión correcta para tu coche. La correcta está en el manual, a menudo también en el marco de la puerta o la tapa del depósito. Ejemplo: abre la puerta del conductor y busca una pegatina con las presiones delante y detrás.',
    en: 'The number on the tyre wall is the most it can take, not the right pressure for your car. The right one is in the handbook, often also in the door frame or fuel flap. Example: open the driver’s door and look for a sticker with front and rear pressures.' },
  b8_13: {
    sv: 'Däck tappar luft långsamt utan att du märker det. Kolla ungefär en gång i månaden. Exempel: när du tankar första gången i månaden, mät trycket med en gång.',
    es: 'Los neumáticos pierden aire poco a poco sin que lo notes. Revísalos más o menos una vez al mes. Ejemplo: la primera vez que repostes cada mes, mide la presión.',
    en: 'Tyres lose air slowly without you noticing. Check about once a month. Example: the first time you fill up each month, check the pressures too.' },
  q78: {
    sv: 'För lite luft gör att däcken rullar tyngre, slits mer och greppar sämre. Exempel: med för lite luft drar bilen mer bränsle och bromsar sämre i en kurva. Pumpa till rätt tryck.',
    es: 'Con poco aire los neumáticos ruedan peor, se gastan más y agarran menos. Ejemplo: con poca presión el coche gasta más y frena peor en una curva. Ínflalos a la presión correcta.',
    en: 'Too little air makes tyres roll heavier, wear faster and grip worse. Example: with low pressure the car uses more fuel and brakes worse on a bend. Pump them to the right pressure.' },
  b7_22: {
    sv: 'För lågt däcktryck ger sämre styrning, längre bromssträcka, högre förbrukning och kan få däcket att gå sönder. Exempel: ett däck ser lite platt ut. Pumpa det innan du åker, särskilt före en lång resa.',
    es: 'La presión baja empeora la dirección, alarga la frenada, sube el consumo y puede reventar el neumático. Ejemplo: una rueda se ve algo aplastada. Ínflala antes de salir, sobre todo antes de un viaje largo.',
    en: 'Low tyre pressure gives worse steering, longer braking, higher consumption and can make the tyre fail. Example: one tyre looks a bit flat. Pump it up before you go, especially before a long trip.' },
  b1_27: {
    sv: 'Sommardäck måste ha minst 1,6 mm mönster, vinterdäck minst 3 mm under vinterperioden. Mer mönster tar bort mer vatten och ger bättre grepp i regn. Exempel: dina sommardäck har 2 mm. Lagligt, men byt snart om det regnar mycket.',
    es: 'Los neumáticos de verano necesitan al menos 1,6 mm de dibujo; los de invierno, 3 mm en temporada de invierno. Más dibujo evacúa más agua y agarra mejor con lluvia. Ejemplo: tus neumáticos de verano tienen 2 mm. Es legal, pero cámbialos pronto si llueve mucho.',
    en: 'Summer tyres need at least 1.6 mm of tread, winter tyres at least 3 mm in the winter period. More tread clears more water and grips better in rain. Example: your summer tyres have 2 mm. Legal, but replace them soon if it rains a lot.' },
  b4_36: {
    sv: 'De bästa däcken bak minskar risken att bakvagnen sladdar ut i kurvor och på halt väglag. Exempel: du har två nya och två slitna däck. Sätt de nya bak.',
    es: 'Los mejores neumáticos detrás reducen el riesgo de que la parte trasera derrape en curvas y con firme resbaladizo. Ejemplo: tienes dos nuevos y dos gastados. Pon los nuevos detrás.',
    en: 'The best tyres at the back reduce the risk of the rear sliding out on bends and slippery roads. Example: you have two new and two worn tyres. Put the new ones at the back.' },
  b5_45: {
    sv: 'En snabb koll före en lång resa: däck, lampor, spolarvätska och att inga varningslampor lyser. Exempel: kvällen före semestern går du runt bilen, tänder alla lampor och kollar däcken.',
    es: 'Un repaso rápido antes de un viaje largo: neumáticos, luces, limpiaparabrisas y que no haya testigos encendidos. Ejemplo: la noche antes de las vacaciones das una vuelta al coche, enciendes todas las luces y miras los neumáticos.',
    en: 'A quick check before a long trip: tyres, lights, washer fluid and no warning lights on. Example: the evening before your holiday you walk round the car, switch on all the lights and check the tyres.' },
  b6_07: {
    sv: 'Handbromsen eller bilens backstartshjälp håller bilen still tills motorn drar, så att du inte rullar bakåt. Exempel: du står i en brant backe vid rött. Ha handbromsen i, och släpp den när du känner att bilen vill framåt.',
    es: 'El freno de mano o el asistente de arranque en pendiente sujetan el coche hasta que el motor tira, para que no vayas hacia atrás. Ejemplo: estás en una cuesta empinada en rojo. Ten el freno de mano puesto y suéltalo cuando notes que el coche quiere avanzar.',
    en: 'The handbrake or the car’s hill-start assist holds the car until the engine pulls, so you do not roll back. Example: you are on a steep hill at a red light. Keep the handbrake on and release it when you feel the car wanting to move.' },
  b8_35: {
    sv: 'Även ett lätt tryck på kopplingen kan få den att slira. Den slits i onödan och du förbrukar mer bränsle. Exempel: ställ vänsterfoten på stödet bredvid pedalerna när du inte växlar.',
    es: 'Incluso apoyar el pie un poco en el embrague puede hacerlo patinar. Se gasta sin necesidad y consumes más. Ejemplo: deja el pie izquierdo en el reposapiés cuando no cambias de marcha.',
    en: 'Even light pressure on the clutch can make it slip. It wears for nothing and you use more fuel. Example: rest your left foot on the footrest when you are not changing gear.' },
  b4_39: {
    sv: 'Tung last långt bak gör bilen instabil. Lasta tungt lågt och långt fram i bagaget, och pumpa däcken för full last. Exempel: ni ska flytta och har tunga lådor. Lägg dem längst in mot baksätet, på golvet.',
    es: 'Mucho peso atrás del todo vuelve el coche inestable. Carga lo pesado abajo y hacia delante en el maletero, e infla los neumáticos para carga completa. Ejemplo: hacéis una mudanza con cajas pesadas. Ponlas en el suelo, pegadas al asiento trasero.',
    en: 'A heavy load right at the back makes the car unstable. Load heavy things low and forward in the boot, and set tyre pressures for full load. Example: you are moving house with heavy boxes. Put them on the floor right up against the back seat.' },
  b16_22: {
    sv: 'Lasten får inte skymma lyktor, blinkers eller stoppljus, och inte hindra din sikt. Exempel: bagaget är fullt upp till taket och täcker en baklykta. Lasta om så att alla lampor syns.',
    es: 'La carga no puede tapar luces, intermitentes ni luces de freno, ni impedirte ver. Ejemplo: el maletero va lleno hasta el techo y tapa una luz trasera. Recoloca la carga para que se vean todas las luces.',
    en: 'The load must not hide lights, indicators or brake lights, or block your view. Example: the boot is packed to the roof and covers a rear light. Repack so every light is visible.' },
  b16_23: {
    sv: 'Remmar, rep och presenningar får inte hänga löst eller släpa i marken. De kan fastna eller flyga iväg. Exempel: en spännrem fladdrar från takräcket. Stanna och knyt fast den.',
    es: 'Correas, cuerdas y lonas no pueden ir sueltas ni arrastrando. Pueden engancharse o salir volando. Ejemplo: una cinta ondea desde la baca. Para y átala bien.',
    en: 'Straps, ropes and covers must not hang loose or drag on the ground. They can catch or fly off. Example: a strap is flapping from the roof rack. Stop and tie it down.' },
  b16_24: {
    sv: 'Last som sticker ut mer än 20 cm åt sidan ska märkas ut om den inte syns tydligt ändå. I mörker alltid med lykta och reflexer. Exempel: en traktor med ett brett lass hö. Lasset ska märkas ut tydligt.',
    es: 'La carga que sobresale más de 20 cm por un lado debe señalizarse si no se ve claramente. De noche, siempre con luz y reflectantes. Ejemplo: un tractor con una carga ancha de heno. La carga debe ir bien señalizada.',
    en: 'A load sticking out more than 20 cm to the side must be marked unless it is clearly visible anyway. In the dark always with a lamp and reflectors. Example: a tractor with a wide load of hay. The load must be clearly marked.' },
  b18_08: {
    sv: 'I mörker ska last som sticker ut åt sidan visa samma färger som en bil: vitt ljus och vita reflexer fram, rött ljus och röda reflexer bak. Exempel: en bred last på släpet i mörker får en vit lampa framtill och en röd baktill.',
    es: 'De noche, la carga que sobresale por los lados debe mostrar los mismos colores que un coche: luz y reflectante blancos delante, luz y reflectante rojos detrás. Ejemplo: una carga ancha en el remolque de noche lleva una luz blanca delante y una roja detrás.',
    en: 'In the dark a load sticking out sideways must show the same colours as a car: white light and reflectors at the front, red light and reflectors at the back. Example: a wide load on a trailer at night gets a white lamp at the front and a red one at the back.' },
  b15_17: {
    sv: 'Totalvikten är det mest bilen får väga, med förare, passagerare och last. Den står i registreringsbeviset. Exempel: fem personer plus tungt semesterbagage kan gå över. Kolla siffran och väg lasten om du är osäker.',
    es: 'El peso máximo autorizado (MMA) es lo máximo que puede pesar el coche con conductor, pasajeros y carga. Aparece en el permiso de circulación. Ejemplo: cinco personas con mucho equipaje pueden pasarse. Mira la cifra y pesa la carga si dudas.',
    en: 'The maximum authorised mass is the most the car may weigh, with driver, passengers and load. It is in the registration certificate. Example: five people plus heavy holiday luggage may exceed it. Check the figure and weigh the load if unsure.' },
  b8_34: {
    sv: 'Totalvikt = den högsta vikt bilen får ha med allt i: förare, passagerare och last. Den står i registreringsbeviset. Exempel: bilen väger 1 500 kg tom och har totalvikt 2 000 kg. Då får ni ha högst 500 kg i den.',
    es: 'Peso máximo autorizado (MMA) = lo máximo que puede pesar el coche con todo dentro: conductor, pasajeros y carga. Está en el permiso de circulación. Ejemplo: el coche pesa 1 500 kg vacío y su MMA es 2 000 kg. Podéis llevar como máximo 500 kg.',
    en: 'Maximum authorised mass = the most the car may weigh with everything in it: driver, passengers and load. It is in the registration certificate. Example: the car weighs 1,500 kg empty and its maximum mass is 2,000 kg. You may carry at most 500 kg.' },
  b15_10: {
    sv: 'Bilen får inte ha fler passagerare än den är registrerad för, och alla ska sitta på riktiga platser. Ett barn i knät räknas också. Exempel: bilen är för fem och ni är sex. Någon får åka med en annan bil.',
    es: 'El coche no puede llevar más pasajeros de los registrados, y todos deben ir en plazas de verdad. Un niño en brazos también cuenta. Ejemplo: el coche es de cinco y sois seis. Alguien tiene que ir en otro coche.',
    en: 'The car may not carry more passengers than it is registered for, and everyone must sit in a proper seat. A child on a lap counts too. Example: the car is for five and you are six. Someone must go in another car.' },
  b18_07: {
    sv: 'Passagerare får inte placeras så att det kan bli farligt, och i en bil ska de sitta på en riktig plats. På ett flak kan man flyga av. Exempel: kompisarna vill sitta på flaket till badplatsen. Säg nej.',
    es: 'Los pasajeros no pueden ir colocados de forma peligrosa, y en un coche deben ir en una plaza de verdad. En una caja abierta se puede salir despedido. Ejemplo: tus amigos quieren ir en la caja de la pickup hasta el lago. Di que no.',
    en: 'Passengers must not be placed where it is dangerous, and in a car they must sit in a proper seat. On a pickup bed you can be thrown off. Example: your friends want to ride on the back of the pickup to the lake. Say no.' },
  b15_15: {
    sv: 'Ett barn från tre år men kortare än 135 cm får på en kort, tillfällig resa åka utan bälteskudde, men då med bilbälte och inte i framsätet. Exempel: ni skjutsar kompisens 5-åring några kvarter. Bälte på, i baksätet.',
    es: 'Un niño de tres años o más pero de menos de 135 cm puede, en un trayecto corto y ocasional, ir sin elevador, pero con cinturón y no delante. Ejemplo: lleváis al hijo de 5 años de una amiga unas manzanas. Cinturón puesto y detrás.',
    en: 'A child aged three or more but under 135 cm may, on a short occasional trip, travel without a booster, but with a seat belt and not in the front. Example: you drive a friend’s 5-year-old a few blocks. Belt on, in the back.' },
  b15_16: {
    sv: 'Barn under tre år ska alltid ha bilbarnstol. Enda undantaget är en kort, tillfällig taxiresa, och då inte i framsätet. Exempel: du skjutsar din lillebror på 2 år i din bil. Han måste sitta i en bilbarnstol.',
    es: 'Los niños menores de tres años deben ir siempre en silla infantil. La única excepción es un trayecto corto y ocasional en taxi, y entonces no delante. Ejemplo: llevas a tu hermano de 2 años en tu coche. Tiene que ir en su silla.',
    en: 'Children under three must always use a child seat. The only exception is a short occasional taxi trip, and then not in the front. Example: you drive your 2-year-old brother in your car. He must sit in a child seat.' },
  // ---------- Besiktning, försäkring, papper ----------
  b1_22: {
    sv: 'En ny bil besiktas första gången senast efter 36 månader (3 år), sedan efter 24 månader, och därefter var 14:e månad. Exempel: en bil som togs i trafik i juni 2024 ska besiktas senast juni 2027.',
    es: 'Un coche nuevo pasa la primera ITV como tarde a los 36 meses (3 años), luego a los 24 meses, y después cada 14 meses. Ejemplo: un coche matriculado en junio de 2024 debe pasarla como tarde en junio de 2027.',
    en: 'A new car has its first inspection within 36 months (3 years), then within 24 months, then every 14 months. Example: a car first registered in June 2024 must be inspected by June 2027.' },
  b8_24: {
    sv: 'Andra besiktningen ska göras senast 24 månader efter den första. Mönstret: 3 år, 2 år, sedan 14 månader. Exempel: första besiktningen i maj 2027, nästa senast maj 2029.',
    es: 'La segunda ITV debe hacerse como tarde 24 meses después de la primera. El patrón: 3 años, 2 años y después 14 meses. Ejemplo: primera en mayo de 2027, la siguiente como tarde en mayo de 2029.',
    en: 'The second inspection is due within 24 months of the first. The pattern: 3 years, 2 years, then 14 months. Example: first in May 2027, next by May 2029 at the latest.' },
  b8_25: {
    sv: 'Efter de två första besiktningarna gäller senast var 14:e månad, alltså lite mer än en gång om året. Exempel: besiktad i mars, nästa gång senast i maj året efter.',
    es: 'Tras las dos primeras ITV, toca como tarde cada 14 meses, o sea, algo más de una vez al año. Ejemplo: pasada en marzo, la siguiente como tarde en mayo del año siguiente.',
    en: 'After the first two inspections it is due at least every 14 months, a little more than once a year. Example: inspected in March, the next one by May the following year at the latest.' },
  b8_26: {
    sv: 'Missar du sista dagen för besiktning får bilen automatiskt körförbud. Du får bara köra kortaste lämpliga väg till verkstad och besiktning. Exempel: du glömde besiktningen. Boka en tid och kör dit direkt, inte till skolan.',
    es: 'Si se te pasa el plazo de la ITV, el coche queda automáticamente prohibido para circular. Solo puedes ir por el camino más corto al taller y a la ITV. Ejemplo: se te olvidó la ITV. Pide cita y ve directo, no al instituto.',
    en: 'If you miss the inspection deadline the car automatically gets a driving ban. You may only drive the shortest suitable route to a garage and the inspection. Example: you forgot the inspection. Book a slot and drive straight there, not to school.' },
  b8_27: {
    sv: 'Underkänd utan körförbud betyder: laga felen och gör en efterkontroll i tid. Missar du det får bilen körförbud. Exempel: bilen fick anmärkning på en lampa. Byt den och åk på efterkontroll innan tiden går ut.',
    es: 'Suspender sin prohibición de circular significa: arregla los fallos y pasa la revisión de nuevo a tiempo. Si no, el coche queda prohibido. Ejemplo: te pusieron un fallo en una luz. Cámbiala y vuelve a la ITV antes de que acabe el plazo.',
    en: 'Failed without a driving ban means: fix the faults and have the re-check in time. Miss it and the car gets a driving ban. Example: the car failed on a lamp. Replace it and go for the re-check before the deadline.' },
  b8_28: {
    sv: 'Är bilen så farlig att den får körförbud direkt vid besiktningen ska den bärgas därifrån. Efter lagning får den bara köras kortaste väg till ny besiktning. Exempel: bromsarna är helt slut. Ring bärgning i stället för att köra hem.',
    es: 'Si el coche es tan peligroso que le prohíben circular en la misma ITV, hay que llevárselo con grúa. Tras repararlo solo puede ir por el camino más corto a una nueva ITV. Ejemplo: los frenos están destrozados. Llama a la grúa en vez de volver conduciendo.',
    en: 'If the car is so dangerous it is banned on the spot at inspection, it must be towed away. After repair it may only be driven the shortest way to a new inspection. Example: the brakes are completely worn. Call recovery instead of driving home.' },
  b9_11: {
    sv: 'En avställd bil får du som regel inte köra. Undantag: kortaste väg till och från närmaste besiktning, och då måste den vara försäkrad och skatten betald. Exempel: bilen har stått avställd hela vintern. Ställ på den innan du kör.',
    es: 'Un coche dado de baja temporal no se puede conducir, por regla general. Excepción: el camino más corto a la ITV más cercana y de vuelta, con seguro y el impuesto pagado. Ejemplo: el coche ha estado de baja todo el invierno. Dalo de alta antes de usarlo.',
    en: 'You generally may not drive a car that is off the road (avställd). Exception: the shortest route to and from the nearest inspection, and then it must be insured and taxed. Example: the car was off the road all winter. Put it back on before driving.' },
  b9_12: {
    sv: 'Är bilen avställd behöver den ingen trafikförsäkring och du betalar ingen fordonsskatt, men du får inte heller köra den. Exempel: du ställer av bilen när du pluggar utomlands ett halvår och sparar pengar.',
    es: 'Si el coche está de baja temporal no necesita seguro obligatorio ni pagas impuesto, pero tampoco puedes conducirlo. Ejemplo: das de baja el coche mientras estudias fuera medio año y ahorras dinero.',
    en: 'If the car is off the road it needs no motor insurance and you pay no vehicle tax, but you may not drive it either. Example: you take the car off the road while studying abroad for six months and save money.' },
  b9_13: {
    sv: 'Alla motorfordon som används i trafik måste ha trafikförsäkring från dagen de ställs på. Exempel: du köper en moped. Den måste vara försäkrad innan du kör ut på gatan.',
    es: 'Todo vehículo de motor que circule debe tener seguro obligatorio desde el día en que se da de alta. Ejemplo: te compras un ciclomotor. Tiene que estar asegurado antes de salir a la calle.',
    en: 'Every motor vehicle used in traffic must have motor insurance from the day it is put on the road. Example: you buy a moped. It must be insured before you ride it on the street.' },
  b9_14: {
    sv: 'Trafikförsäkringen betalar för skadorna du orsakar andra, inte för din egen bil. För din egen bil behövs en extra försäkring (halv- eller helförsäkring). Exempel: du kör in i en annan bil. Din trafikförsäkring betalar den andra bilens skador.',
    es: 'El seguro obligatorio paga los daños que causas a otros, no a tu coche. Para el tuyo hace falta un seguro adicional. Ejemplo: chocas con otro coche. Tu seguro obligatorio paga los daños del otro coche.',
    en: 'Motor insurance pays for damage you cause to others, not to your own car. Your own car needs extra cover. Example: you drive into another car. Your motor insurance pays for the other car’s damage.' },
  b9_15: {
    sv: 'Saknar en påställd bil försäkring får ägaren betala en avgift som är mycket dyrare än en vanlig försäkring. Exempel: du glömmer att försäkra bilen du just köpt. Räkningen blir mycket högre än försäkringen hade kostat.',
    es: 'Si un coche dado de alta no tiene seguro, el dueño paga una tasa mucho más cara que un seguro normal. Ejemplo: olvidas asegurar el coche que acabas de comprar. La factura será mucho más alta que el seguro.',
    en: 'If a car on the road has no insurance, the owner pays a charge that is much dearer than ordinary insurance. Example: you forget to insure the car you just bought. The bill will be far higher than the insurance would have cost.' },
  b8_10: {
    sv: 'För nyare bilar beror skatten på hur mycket koldioxid bilen släpper ut. Mer utsläpp = högre skatt. Exempel: en stor bensinbil kostar mer i skatt än en liten snål bil.',
    es: 'En los coches más nuevos el impuesto depende del CO₂ que emiten. Más emisiones = más impuesto. Ejemplo: un coche de gasolina grande paga más que uno pequeño y eficiente.',
    en: 'For newer cars the tax depends on how much CO₂ the car emits. More emissions = higher tax. Example: a big petrol car costs more in tax than a small, efficient one.' },
  b9_22: {
    sv: 'Hur tungt släp bilen får dra står i registreringsbeviset (O.1 och O.2), och tågvikten för bil och släp tillsammans vid F.3. Exempel: innan du lånar en husvagn kollar du de siffrorna.',
    es: 'Cuánto remolque puede arrastrar el coche aparece en el permiso de circulación (O.1 y O.2), y el peso del conjunto coche + remolque en F.3. Ejemplo: antes de pedir prestada una caravana miras esas cifras.',
    en: 'How heavy a trailer the car may tow is in the registration certificate (O.1 and O.2), and the combined weight of car and trailer at F.3. Example: before borrowing a caravan you check those figures.' },
  b9_23: {
    sv: 'När släpet är kopplat ska handtaget vara låst och kulan inte synas. Kolla också elkontakten och lamporna. Exempel: du kopplar släpkärran, trycker ned handtaget tills det klickar och kollar att blinkers bak fungerar.',
    es: 'Con el remolque enganchado la palanca debe quedar bloqueada y la bola no debe verse. Comprueba también el enchufe y las luces. Ejemplo: enganchas el remolque, bajas la palanca hasta el clic y miras que funcionan los intermitentes de atrás.',
    en: 'Once the trailer is coupled the handle must be locked and the ball must not be visible. Also check the electrical plug and lights. Example: you couple the trailer, press the handle down until it clicks and check the rear indicators work.' },
  b9_24: {
    sv: 'Säkerhetsvajern bromsar släpet om det lossnar. Fäst den i öglan på bilen, inte runt kulhalsen om det finns en ögla. Exempel: titta under kopplingen efter en liten ögla och kroka fast vajern där.',
    es: 'El cable de seguridad frena el remolque si se suelta. Engánchalo en la anilla del coche, no alrededor del cuello de la bola si hay anilla. Ejemplo: busca la anilla debajo del enganche y sujeta ahí el cable.',
    en: 'The breakaway cable brakes the trailer if it comes loose. Attach it to the eye on the car, not round the towball neck if there is an eye. Example: look for the small eye under the coupling and clip the cable there.' },
  b9_26: {
    sv: 'En bred husvagn kan skymma sikten bakåt i bilens vanliga speglar. Då kan du behöva extra speglar. Exempel: du ser bara husvagnen i sidospegeln. Sätt på förlängda speglar innan du kör.',
    es: 'Una caravana ancha puede tapar la vista trasera en los espejos normales. Puede que necesites espejos extra. Ejemplo: en el retrovisor lateral solo ves la caravana. Pon espejos prolongadores antes de salir.',
    en: 'A wide caravan can block the rear view in the car’s normal mirrors. You may need extra mirrors. Example: all you see in the side mirror is caravan. Fit extension mirrors before driving.' },
  b18_06: {
    sv: 'Den bil som drar måste väga minst lika mycket som det som dras. Annars kan den tunga bilen knuffa den lätta. Exempel: din bil väger 1 300 kg och skåpbilen 2 000 kg. Ring en bärgare i stället.',
    es: 'El coche que remolca debe pesar al menos lo mismo que lo que arrastra. Si no, el pesado puede empujar al ligero. Ejemplo: tu coche pesa 1 300 kg y la furgoneta 2 000 kg. Llama a una grúa.',
    en: 'The towing car must weigh at least as much as what it tows. Otherwise the heavy one can push the light one. Example: your car weighs 1,300 kg and the van 2,000 kg. Call a recovery truck instead.' },
  b15_11: {
    sv: 'För att ta med passagerare på motorcykel måste föraren ha fyllt 18, och motorcykeln ska vara byggd för det. Exempel: du är 17 med lätt motorcykel. Kompisen får inte åka med förrän du fyllt 18.',
    es: 'Para llevar pasajero en moto, el conductor debe tener 18 años y la moto debe estar preparada para ello. Ejemplo: tienes 17 y una moto ligera. Tu amigo no puede subir hasta que cumplas 18.',
    en: 'To carry a passenger on a motorcycle the rider must be 18 and the bike must be built for it. Example: you are 17 with a light motorcycle. Your friend may not ride with you until you turn 18.' },
  b15_12: {
    sv: 'Onödig och störande körning nära bostäder är förbjuden, t.ex. högt varvtal och spinnande hjul. Exempel: en sen kväll vill kompisarna att du "drar på" i kvarteret. Låt bli, grannarna ska kunna sova.',
    es: 'Está prohibido conducir sin necesidad y molestando cerca de viviendas, por ejemplo acelerando a tope o quemando rueda. Ejemplo: una noche tus amigos quieren que hagas ruido por el barrio. No lo hagas; los vecinos tienen que dormir.',
    en: 'Needless, disturbing driving near homes is banned, for example high revs and spinning wheels. Example: late one evening your friends want you to rev it up round the block. Do not; the neighbours need to sleep.' },
  b15_13: {
    sv: 'Hjälm behövs på moped, men inte inne på en parkering, bensinstation eller verkstadsgård. Exempel: du rullar sakta från pumpen till luftslangen på macken. Där behöver du inte hjälm, men på vägen hem igen.',
    es: 'El casco es obligatorio en ciclomotor, pero no dentro de un aparcamiento, gasolinera o taller. Ejemplo: vas despacio del surtidor a la máquina de aire. Ahí no hace falta, pero al salir a la carretera sí.',
    en: 'A helmet is needed on a moped, but not inside a car park, petrol station or workshop yard. Example: you roll slowly from the pump to the air hose. You do not need it there, but you do on the road home.' },
  b15_14: {
    sv: 'Föraren ansvarar för att passagerare under 15 år har hjälm. Exempel: din kusin på 12 åker med på mopeden. Det är du som ska se till att hjälmen är på.',
    es: 'El conductor responde de que los pasajeros menores de 15 lleven casco. Ejemplo: tu primo de 12 va contigo en el ciclomotor. Eres tú quien debe asegurarse de que lleve el casco.',
    en: 'The rider is responsible for passengers under 15 wearing a helmet. Example: your 12-year-old cousin rides with you on the moped. You must make sure the helmet is on.' },
  b18_10: {
    sv: 'En motorcykel får inte dra eller skjuta någon annan, och får inte låta sig dras. Exempel: kompisen på cykel vill hålla i din axel för att få skjuts. Säg nej, ni kan båda ramla.',
    es: 'Una moto no puede arrastrar ni empujar a nadie, ni dejarse arrastrar. Ejemplo: tu amigo en bici quiere agarrarse a tu hombro. Di que no: os podéis caer los dos.',
    en: 'A motorcycle may not tow or push anyone, nor be towed. Example: your friend on a bike wants to hold your shoulder for a ride. Say no; you could both fall.' },
  // ---------- Miljö och sparsam körning ----------
  q77: {
    sv: 'Sparsam körning: jämn fart, tidig uppväxling, mjuka inbromsningar och att planera framåt. Det sparar bränsle och minskar utsläpp. Exempel: du ser rött långt fram, släpper gasen och rullar i stället för att gasa och tvärbromsa.',
    es: 'Conducción eficiente: velocidad constante, cambiar pronto a marchas largas, frenadas suaves y anticipación. Ahorra combustible y reduce emisiones. Ejemplo: ves un rojo a lo lejos, levantas el pie y dejas rodar en vez de acelerar y frenar de golpe.',
    en: 'Eco-driving: steady speed, early upshifts, gentle braking and planning ahead. It saves fuel and cuts emissions. Example: you see a red light far ahead, ease off and coast instead of accelerating and braking hard.' },
  b5_44: {
    sv: 'Den som kör jämnt och planerar kör både säkrare och snålare: mer avstånd, färre inbromsningar, mindre bränsle. Exempel: du håller avstånd i kön och rullar jämnt i stället för att gasa och bromsa.',
    es: 'Quien conduce suave y con anticipación va más seguro y gasta menos: más distancia, menos frenazos, menos combustible. Ejemplo: guardas distancia en la cola y avanzas suave en vez de acelerar y frenar.',
    en: 'Driving smoothly and planning ahead is both safer and cheaper: more distance, less braking, less fuel. Example: you keep a gap in the queue and roll steadily instead of speeding up and braking.' },
  b8_23: {
    sv: 'Jämn körning i kö sparar bränsle och bromsar, och minskar risken att någon kör på dig bakifrån. Exempel: i stället för att köra ikapp och tvärbromsa håller du en lucka och rullar sakta hela tiden.',
    es: 'Ir suave en un atasco ahorra combustible y frenos, y reduce el riesgo de que te golpeen por detrás. Ejemplo: en vez de acelerar y frenar de golpe, dejas un hueco y avanzas despacio todo el rato.',
    en: 'Smooth driving in a queue saves fuel and brakes and lowers the risk of being hit from behind. Example: instead of catching up and braking hard you keep a gap and roll slowly all the time.' },
  b8_12: {
    sv: 'Ser du rött långt fram, släpp gasen tidigt och låt bilen rulla. Ofta hinner det bli grönt innan du är framme. Exempel: du rullar fram i 30 och det slår om till grönt. Du slipper stanna och starta om.',
    es: 'Si ves un rojo a lo lejos, levanta el pie pronto y deja rodar el coche. A menudo se pone verde antes de llegar. Ejemplo: llegas rodando a 30 y cambia a verde. Te ahorras parar y arrancar.',
    en: 'If you see red far ahead, ease off early and let the car roll. It often turns green before you get there. Example: you roll up at 30 and it changes to green. You avoid stopping and starting again.' },
  b1_29: {
    sv: 'När du rullar med växeln i och utan gas stänger moderna motorer av bränslet helt. Exempel: du ser rödljuset långt fram, släpper gasen och låter bilen motorbromsa. Under tiden går ingen bensin åt.',
    es: 'Cuando ruedas con una marcha metida y sin acelerar, los motores modernos cortan del todo el combustible. Ejemplo: ves el semáforo en rojo a lo lejos, levantas el pie y dejas que frene el motor. Mientras, no gastas gasolina.',
    en: 'When you coast in gear without throttle, modern engines cut fuel completely. Example: you see the red light far ahead, lift off and let the engine brake. Meanwhile no fuel is used.' },
  b1_33: {
    sv: 'Hög växel och lågt varvtal ger lägst förbrukning, så länge motorn inte kämpar. Växla upp tidigt. Exempel: i 50 kör du hellre på fyran än på trean, om bilen drar jämnt.',
    es: 'Marcha larga y pocas revoluciones dan el menor consumo, mientras el motor no sufra. Cambia pronto. Ejemplo: a 50 mejor en cuarta que en tercera, si el coche va suave.',
    en: 'A high gear and low revs give the lowest consumption, as long as the engine is not struggling. Shift up early. Example: at 50 you are better in fourth than third, if the car pulls smoothly.' },
  b1_34: {
    sv: 'Luftmotståndet växer kraftigt med farten, så 120 kostar mycket mer bränsle än 90. Exempel: på en lång resa kan du spara en hel del bränsle genom att köra lite lugnare, och du kommer fram nästan lika snabbt.',
    es: 'La resistencia del aire crece mucho con la velocidad, así que a 120 gastas mucho más que a 90. Ejemplo: en un viaje largo puedes ahorrar bastante combustible yendo algo más tranquilo, y llegas casi igual de rápido.',
    en: 'Air resistance grows sharply with speed, so 120 costs much more fuel than 90. Example: on a long trip you can save quite a lot of fuel by driving a bit calmer, and you arrive almost as fast.' },
  b9_36: {
    sv: 'Över 70–75 km/h ökar förbrukningen med 0,5–1 deciliter per mil för varje 10 km/h snabbare. Exempel: kör du 110 i stället för 90 är det 20 km/h mer, alltså 1–2 deciliter extra per mil.',
    es: 'Por encima de 70–75 km/h el consumo sube 0,5–1 decilitro por cada 10 km por cada 10 km/h más rápido. Ejemplo: ir a 110 en vez de a 90 son 20 km/h más, es decir, 1–2 decilitros extra cada 10 km.',
    en: 'Above 70–75 km/h consumption rises by 0.5–1 decilitre per 10 km for every extra 10 km/h. Example: doing 110 instead of 90 is 20 km/h more, so 1–2 decilitres extra every 10 km.' },
  b1_28: {
    sv: 'Takbox och takräcke gör att bilen tar mer vind, så den drar mer bränsle. Ta av dem när de inte behövs. Exempel: efter skidresan lyfter du av takboxen i stället för att ha den kvar hela våren.',
    es: 'El cofre y las barras de techo hacen que el coche corte más aire y gaste más. Quítalos cuando no los uses. Ejemplo: tras el viaje de esquí quitas el cofre en vez de llevarlo toda la primavera.',
    en: 'A roof box and roof bars catch more wind, so the car uses more fuel. Take them off when not needed. Example: after the ski trip you lift off the roof box instead of keeping it all spring.' },
  b8_14: {
    sv: 'Öppna fönster stör luften runt bilen. I hög fart ökar det förbrukningen. Exempel: på motorvägen en varm dag är det ofta snålare med stängda fönster och lite AC.',
    es: 'Las ventanillas abiertas alteran el aire alrededor del coche. A alta velocidad suben el consumo. Ejemplo: en la autopista un día de calor suele gastar menos ir con las ventanillas cerradas y un poco de aire acondicionado.',
    en: 'Open windows disturb the airflow round the car. At high speed they raise consumption. Example: on the motorway on a hot day it is often cheaper to close the windows and use a little AC.' },
  b4_40: {
    sv: 'AC drar energi och ökar förbrukningen lite. Använd den med förnuft, men i hög fart är det bättre än öppna fönster. Exempel: i stan med låg fart kan du öppna fönstret. På motorvägen, hellre AC.',
    es: 'El aire acondicionado gasta energía y sube algo el consumo. Úsalo con cabeza, pero a alta velocidad es mejor que las ventanillas abiertas. Ejemplo: en ciudad, despacio, puedes abrir la ventanilla. En autopista, mejor el AC.',
    en: 'AC uses energy and raises consumption a little. Use it sensibly, but at high speed it beats open windows. Example: in town at low speed you can open the window. On the motorway, use the AC.' },
  b8_11: {
    sv: 'Varje extra kilo kräver energi när bilen ska accelerera. Ta ur det du inte behöver. Exempel: golfbagen och vinterkläderna har legat i bagaget i månader. Plocka ur dem.',
    es: 'Cada kilo extra necesita energía cuando el coche acelera. Saca lo que no necesites. Ejemplo: la bolsa de golf y la ropa de invierno llevan meses en el maletero. Sácalas.',
    en: 'Every extra kilo takes energy when the car accelerates. Take out what you do not need. Example: the golf bag and winter clothes have been in the boot for months. Take them out.' },
  b1_30: {
    sv: 'En kall motor drar mer bränsle och katalysatorn renar sämre tills allt är varmt. Korta resor blir därför onödigt smutsiga. Exempel: till affären 800 meter bort är det bättre att gå eller cykla.',
    es: 'Un motor frío gasta más y el catalizador limpia peor hasta que todo se calienta. Por eso los trayectos cortos contaminan de más. Ejemplo: para ir a la tienda a 800 metros, mejor andando o en bici.',
    en: 'A cold engine uses more fuel and the catalytic converter cleans less until everything warms up. So short trips are needlessly dirty. Example: for the shop 800 metres away, walk or cycle instead.' },
  b6_35: {
    sv: 'Korta resor med kall motor, ryckig körning och tvär gas ger mest avgaser per kilometer. Exempel: att köra till grannen och tillbaka på kall motor är bland det smutsigaste du kan göra med en bil.',
    es: 'Los trayectos cortos con el motor frío, la conducción a tirones y los acelerones dan más gases por kilómetro. Ejemplo: ir a casa del vecino y volver con el motor frío es de lo que más contamina.',
    en: 'Short trips with a cold engine, jerky driving and hard acceleration produce the most exhaust per kilometre. Example: driving to the neighbour’s and back on a cold engine is among the dirtiest things you can do in a car.' },
  b6_37: {
    sv: 'Gör flera ärenden på samma resa, så blir det färre kallstarter och kortare sträcka totalt. Exempel: i stället för tre resor under veckan handlar du, hämtar paketet och tankar på samma tur.',
    es: 'Junta varios recados en un mismo viaje: menos arranques en frío y menos kilómetros en total. Ejemplo: en vez de tres viajes en la semana, compras, recoges el paquete y repostas en la misma salida.',
    en: 'Combine errands into one trip: fewer cold starts and a shorter total distance. Example: instead of three trips during the week, you shop, collect the parcel and fill up on the same run.' },
  q79: {
    sv: 'Med motorvärmare är motorn varm redan när du startar. Den slits mindre och släpper ut mindre, och kupén blir varm fortare. Exempel: en morgon med −10 °C kopplar du in motorvärmaren en stund innan du åker.',
    es: 'Con el calefactor de motor, el motor ya está caliente al arrancar. Se desgasta menos y contamina menos, y el habitáculo se calienta antes. Ejemplo: una mañana a −10 °C enchufas el calefactor un rato antes de salir.',
    en: 'With an engine heater the engine is already warm when you start. It wears less and emits less, and the cabin warms faster. Example: on a −10 °C morning you plug in the heater for a while before you leave.' },
  b8_22: {
    sv: 'Runt 0 °C räcker ungefär en timme med motorvärmaren (cirka 1,5 timme under −15 °C). Längre tid ger lite nytta men drar mer el. Exempel: ställ timern så att värmaren startar en timme innan du ska åka.',
    es: 'Con unos 0 °C basta más o menos una hora de calefactor (unas 1,5 h por debajo de −15 °C). Más tiempo apenas ayuda y gasta más electricidad. Ejemplo: programa el temporizador para que empiece una hora antes de salir.',
    en: 'Around 0 °C about one hour of engine heating is enough (about 1.5 hours below −15 °C). Longer gives little extra and uses more power. Example: set the timer to start the heater one hour before you leave.' },
  b1_32: {
    sv: 'Tomgång ger avgaser och buller utan nytta. Står du still en längre stund, stäng av motorn. Många kommuner har regler mot tomgång. Exempel: du väntar fem minuter utanför skolan på din syster. Stäng av motorn.',
    es: 'El ralentí da gases y ruido sin ninguna utilidad. Si vas a estar parado un rato, apaga el motor. Muchos municipios tienen normas contra el ralentí. Ejemplo: esperas cinco minutos a tu hermana en el colegio. Apaga el motor.',
    en: 'Idling gives exhaust and noise for nothing. If you will stand still for a while, switch off. Many municipalities have anti-idling rules. Example: you wait five minutes outside school for your sister. Switch the engine off.' },
  b4_38: {
    sv: 'Även elbilar drar mer vid hög fart och hårda accelerationer. Mjuk körning ger längre räckvidd. Exempel: på motorvägen med elbil håller du en jämn, lagom fart i stället för att ligga och gasa.',
    es: 'También los eléctricos gastan más a alta velocidad y con acelerones. Conducir suave da más autonomía. Ejemplo: en autopista con un eléctrico mantienes una velocidad constante y moderada en vez de ir acelerando.',
    en: 'Electric cars also use more at high speed and with hard acceleration. Smooth driving gives more range. Example: on the motorway in an EV you hold a steady, moderate speed instead of accelerating hard.' },
  b8_17: {
    sv: 'Kyla gör att batteriet ger mindre, och värmen i kupén tar också ström. Räckvidden blir kortare. Exempel: en kall januaridag räcker laddningen inte lika långt som i juli. Planera laddningen.',
    es: 'El frío hace que la batería rinda menos, y la calefacción también gasta. La autonomía baja. Ejemplo: un día frío de enero la carga no te dura tanto como en julio. Planifica dónde cargar.',
    en: 'Cold makes the battery deliver less, and heating the cabin uses power too. Range drops. Example: on a cold January day a charge does not go as far as in July. Plan your charging.' },
  b8_16: {
    sv: 'Förnybara bränslen görs av sådant som växer eller återskapas, t.ex. avfall och växter. Biogas och HVO är förnybara, vanlig bensin och diesel är fossila. Exempel: biogas kan göras av matavfall.',
    es: 'Los combustibles renovables se hacen de cosas que crecen o se regeneran, como residuos y plantas. El biogás y el HVO son renovables; la gasolina y el gasóleo normales son fósiles. Ejemplo: el biogás se puede hacer con restos de comida.',
    en: 'Renewable fuels are made from things that grow or renew, like waste and plants. Biogas and HVO are renewable; ordinary petrol and diesel are fossil. Example: biogas can be made from food waste.' },
  b6_36: {
    sv: 'Vägtrafikens största klimatpåverkan är koldioxid från bensin och diesel. Snålare körning, färre bilresor och förnybar energi minskar den. Exempel: varje liter bensin du inte bränner är mindre koldioxid i luften.',
    es: 'El mayor impacto climático del tráfico es el CO₂ de la gasolina y el gasóleo. Conducir eficiente, hacer menos viajes y usar energía renovable lo reduce. Ejemplo: cada litro de gasolina que no quemas es menos CO₂ en el aire.',
    en: 'Road traffic’s biggest climate impact is CO₂ from petrol and diesel. Eco-driving, fewer car trips and renewable energy reduce it. Example: every litre of petrol you do not burn is less CO₂ in the air.' },
  b8_18: {
    sv: 'Ju fler som delar på en bilresa, desto mindre utsläpp per person. Buss eller tåg är ofta ännu bättre. Exempel: fyra kompisar som ska till samma fest tar en bil i stället för fyra.',
    es: 'Cuantos más compartan un coche, menos emisiones por persona. El bus o el tren suelen ser aún mejores. Ejemplo: cuatro amigos que van a la misma fiesta van en un coche en vez de en cuatro.',
    en: 'The more people share a car trip, the lower the emissions per person. Bus or train is often better still. Example: four friends going to the same party take one car instead of four.' },
  b1_31: {
    sv: 'Dubbar river upp små bitar av asfalten som blir partiklar i luften, särskilt i städer. De bullrar också mer. Exempel: en vårdag med torra gator ser du dammet virvla när bilar med dubbdäck kör förbi.',
    es: 'Los clavos arrancan trocitos de asfalto que acaban como partículas en el aire, sobre todo en ciudad. Además hacen más ruido. Ejemplo: un día seco de primavera ves el polvo levantarse al pasar coches con clavos.',
    en: 'Studs tear tiny bits off the asphalt that become particles in the air, especially in cities. They are also noisier. Example: on a dry spring day you see dust swirl as cars with studded tyres pass.' },
  b8_19: {
    sv: 'Däckbullret ökar mycket med farten, och dubbdäck bullrar mer. Exempel: den som bor vid en 90-väg hör mycket mer än den som bor vid en 50-gata.',
    es: 'El ruido de los neumáticos sube mucho con la velocidad, y los de clavos hacen más ruido. Ejemplo: quien vive junto a una vía de 90 oye mucho más que quien vive junto a una calle de 50.',
    en: 'Tyre noise rises a lot with speed, and studded tyres are noisier. Example: someone living by a 90 road hears much more than someone by a 50 street.' },
  b8_20: {
    sv: 'Kommunen kan förbjuda dubbdäck på vissa gator med en lokal regel, ofta där luften är dålig. Det visas med skyltar. Exempel: på en innerstadsgata i en storstad ser du en skylt om dubbdäcksförbud. Kör en annan väg om du har dubbar.',
    es: 'El municipio puede prohibir los neumáticos de clavos en algunas calles con una norma local, a menudo donde el aire está peor. Se indica con señales. Ejemplo: en una calle del centro de una gran ciudad ves una señal de prohibición. Si llevas clavos, ve por otra calle.',
    en: 'The municipality can ban studded tyres on certain streets with a local rule, often where air quality is poor. It is shown by signs. Example: on a central street in a big city you see a studded-tyre ban sign. Take another route if you have studs.' },
  b8_21: {
    sv: 'Partiklar från avgaser, däck och vägslitage hamnar i luften vi andas och kan skada lungor och hjärta. Exempel: därför mäter städer luften och kan begränsa dubbdäck eller trafik på vissa gator.',
    es: 'Las partículas de los gases, los neumáticos y el desgaste de la carretera acaban en el aire que respiramos y pueden dañar pulmones y corazón. Ejemplo: por eso las ciudades miden el aire y pueden limitar los clavos o el tráfico en algunas calles.',
    en: 'Particles from exhaust, tyres and road wear end up in the air we breathe and can harm lungs and heart. Example: that is why cities measure air quality and may restrict studs or traffic on some streets.' },
  b8_01: {
    sv: 'En miljözon är ett område i en stad där bara fordon som är tillräckligt rena får köra, för att luften ska bli bättre. Exempel: en äldre dieselbil kan vara förbjuden i stadens miljözon, medan en elbil får köra.',
    es: 'Una zona ambiental es un área de la ciudad donde solo pueden entrar vehículos suficientemente limpios, para mejorar el aire. Ejemplo: un diésel antiguo puede tener prohibida la zona, mientras que un eléctrico puede entrar.',
    en: 'An environmental zone is an area of a city where only clean enough vehicles may drive, to improve the air. Example: an older diesel car may be banned from the zone while an electric car may enter.' },
  b8_02: {
    sv: 'Det är kommunen som beslutar om miljözoner i sin stad. Exempel: om din stad inför en miljözon i centrum står det på skyltar vid infarterna.',
    es: 'Es el municipio quien decide las zonas ambientales de su ciudad. Ejemplo: si tu ciudad crea una zona ambiental en el centro, lo verás en señales a la entrada.',
    en: 'The municipality decides on environmental zones in its city. Example: if your city brings in a zone in the centre, you will see signs at the entrances.' },
  b8_03: {
    sv: 'Klass 3 är strängast: bara el-, bränslecells- och vissa gasbilar får köra. Exempel: med en ny bensinbil får du inte köra in i en klass 3-zon, men en elbil får det.',
    es: 'La clase 3 es la más estricta: solo coches eléctricos, de pila de combustible y algunos de gas. Ejemplo: con un coche de gasolina nuevo no puedes entrar en una zona de clase 3, pero con un eléctrico sí.',
    en: 'Class 3 is the strictest: only electric, fuel-cell and some gas vehicles may drive there. Example: a new petrol car may not enter a class 3 zone, but an electric car may.' },
  b8_04: {
    sv: 'I klass 2 måste dieselbilar klara Euro 6 (bensinbilar Euro 5 eller 6). Euro-klassen visar hur ren bilen är. Exempel: en dieselbil med Euro 5 får inte köra in i en klass 2-zon.',
    es: 'En clase 2 los diésel deben cumplir Euro 6 (los de gasolina, Euro 5 o 6). La clase Euro indica lo limpio que es el coche. Ejemplo: un diésel Euro 5 no puede entrar en una zona de clase 2.',
    en: 'In class 2 diesel cars must meet Euro 6 (petrol cars Euro 5 or 6). The Euro class shows how clean the car is. Example: a Euro 5 diesel may not enter a class 2 zone.' },
  b8_06: {
    sv: 'EU:s däcketikett visar tre saker: hur snålt däcket rullar (energiklass), hur bra det greppar på vått, och hur mycket det bullrar. Exempel: när du köper däck jämför du etiketterna, inte bara priset.',
    es: 'La etiqueta europea del neumático muestra tres cosas: cuánto ahorra al rodar (clase energética), cómo agarra en mojado y cuánto ruido hace. Ejemplo: al comprar neumáticos comparas las etiquetas, no solo el precio.',
    en: 'The EU tyre label shows three things: how efficiently it rolls (energy class), how well it grips in the wet, and how noisy it is. Example: when buying tyres you compare the labels, not just the price.' },
  b8_07: {
    sv: 'Skalan går från A till E. A har lägst rullmotstånd och drar minst bränsle. Titta också på greppet på vått. Exempel: två däck kostar lika mycket, ett har energiklass A och ett E. A-däcket sparar bränsle.',
    es: 'La escala va de la A a la E. La A tiene la menor resistencia a la rodadura y gasta menos. Mira también el agarre en mojado. Ejemplo: dos neumáticos cuestan lo mismo, uno es clase A y otro E. El A ahorra combustible.',
    en: 'The scale runs from A to E. A has the lowest rolling resistance and uses the least fuel. Also look at wet grip. Example: two tyres cost the same, one is class A and one E. The A tyre saves fuel.' },
  b1_35: {
    sv: 'Tvättvatten innehåller olja och kemikalier. I en biltvätt renas vattnet, men på gatan rinner det rakt ut i naturen. Exempel: i stället för att tvätta bilen på uppfarten kör du till en tvätthall.',
    es: 'El agua de lavado lleva aceite y químicos. En un túnel de lavado se depura; en la calle va directo a la naturaleza. Ejemplo: en vez de lavar el coche en la entrada de casa, vas a un lavadero.',
    en: 'Wash water contains oil and chemicals. In a car wash it is treated, but on the street it runs straight into nature. Example: instead of washing the car on the driveway, you go to a car wash.' },
  b8_15: {
    sv: 'Olja förorenar mark och vatten. Låt en verkstad laga läckan, och spola aldrig ned oljan i brunnen. Exempel: du ser en svart fläck under bilen varje morgon. Boka en verkstad snart.',
    es: 'El aceite contamina suelo y agua. Que un taller arregle la fuga, y nunca tires el aceite por la alcantarilla. Ejemplo: cada mañana ves una mancha negra bajo el coche. Pide cita en el taller pronto.',
    en: 'Oil pollutes soil and water. Have a garage fix the leak, and never wash oil down the drain. Example: every morning you see a black patch under the car. Book a garage soon.' },
  b4_37: {
    sv: 'Däck, batterier och olja innehåller ämnen som skadar naturen. Lämna dem till rätt insamling, ofta på återvinningscentralen eller verkstaden. Exempel: du har bytt bilbatteri. Lämna det gamla på återvinningscentralen.',
    es: 'Neumáticos, baterías y aceite contienen sustancias que dañan la naturaleza. Llévalos al punto de recogida correcto, a menudo el punto limpio o el taller. Ejemplo: has cambiado la batería del coche. Lleva la vieja al punto limpio.',
    en: 'Tyres, batteries and oil contain substances that harm nature. Take them to the right collection point, often the recycling centre or the garage. Example: you have replaced the car battery. Take the old one to the recycling centre.' },
  // ---------- Körkortet, övningskörning, provet (lv 1) ----------
  q1: {
    sv: 'Övningsköra får du från 16, men körkortet får du först när du fyllt 18. Exempel: du fyller 18 i mars. Du kan ha övat i två år, men kunskapsprovet och körprovet gör du först när du har fyllt 18.',
    es: 'Puedes practicar desde los 16, pero el carné no te lo dan hasta los 18. Ejemplo: cumples 18 en marzo. Puedes haber practicado dos años, pero el teórico y el práctico solo puedes hacerlos con 18 cumplidos.',
    en: 'You may practise from 16, but you only get the licence once you are 18. Example: you turn 18 in March. You can have practised for two years, but you can only take the theory and driving tests once you are 18.' },
  q2: {
    sv: 'En privat handledare ska vara minst 24 år och ha haft körkort i minst fem av de senaste tio åren. Exempel: din mamma är 45 och har kört i 20 år, så hon kan bli handledare. Din bror på 22 kan inte.',
    es: 'Un supervisor privado debe tener al menos 24 años y haber tenido carné al menos cinco de los últimos diez años. Ejemplo: tu madre tiene 45 y conduce desde hace 20 años: puede ser supervisora. Tu hermano de 22 no.',
    en: 'A private supervisor must be at least 24 and have held a licence for at least five of the last ten years. Example: your mum is 45 and has driven for 20 years, so she can supervise. Your 22-year-old brother cannot.' },
  b2_61: {
    sv: 'En handledare får ha högst fem elever samtidigt, men en elev får ha hur många handledare som helst. Exempel: du kan övningsköra med både mamma och morbror, så länge båda är godkända som handledare för dig.',
    es: 'Un supervisor puede tener como máximo cinco alumnos a la vez, pero un alumno puede tener todos los supervisores que quiera. Ejemplo: puedes practicar con tu madre y con tu tío, si los dos están aprobados como tus supervisores.',
    en: 'A supervisor may have at most five learners at once, but a learner may have as many supervisors as they like. Example: you can practise with both your mum and your uncle, as long as both are approved as your supervisors.' },
  b2_62: {
    sv: 'Skylten ÖVNINGSKÖR ska synas tydligt bakifrån, så att de bakom vet att en ny förare kör. Den får inte skymma sikten. Exempel: sätt skylten där bilarna bakom ser den tydligt, men inte så att den skymmer din sikt bakåt.',
    es: 'El cartel ÖVNINGSKÖR (prácticas) debe verse bien desde atrás, para que los de detrás sepan que conduce un aprendiz. No puede tapar la vista. Ejemplo: ponlo donde los de detrás lo vean bien, pero sin taparte la vista hacia atrás.',
    en: 'The ÖVNINGSKÖR (learner) sign must be clearly visible from behind, so drivers behind know a learner is driving. It must not block the view. Example: put it where drivers behind clearly see it, but not where it blocks your view back.' },
  b2_63: {
    sv: 'Vanlig bil utan släp får du övningsköra från 16. Med lätt släp, lätt lastbil eller B96 måste du vara 17 och ett halvt. Exempel: du är 16 och vill öva med släpkärran till tippen. Vänta tills du är 17,5.',
    es: 'Puedes practicar con un coche normal sin remolque desde los 16. Con remolque ligero, camioneta ligera o B96 hay que tener 17 años y medio. Ejemplo: tienes 16 y quieres practicar con el remolque para ir al punto limpio. Espera a los 17 y medio.',
    en: 'You may practise in an ordinary car without a trailer from 16. With a light trailer, light van or B96 you must be 17 and a half. Example: you are 16 and want to practise with the trailer to the tip. Wait until you are 17.5.' },
  b2_64: {
    sv: 'Övar du bara på trafikskola räcker körkortstillståndet. Vill du också öva privat behövs en godkänd handledare. Exempel: du tar bara lektioner på trafikskolan. Då behöver du ingen handledare hemma.',
    es: 'Si solo practicas en la autoescuela basta con el permiso de aprendizaje. Si también quieres practicar en privado, hace falta un supervisor aprobado. Ejemplo: solo das clases en la autoescuela. No necesitas supervisor en casa.',
    en: 'If you only practise with a driving school, the learner permit is enough. To also practise privately you need an approved supervisor. Example: you only take lessons at the driving school. Then you need no supervisor at home.' },
  b4_42: {
    sv: 'Passagerare får åka med när du övningskör, om det kan ske säkert. Exempel: din lillasyster vill åka med när du övar med pappa. Det går bra, så länge hon inte stör.',
    es: 'Pueden ir pasajeros mientras practicas, si es seguro. Ejemplo: tu hermana pequeña quiere venir cuando practicas con tu padre. Puede, mientras no te distraiga.',
    en: 'Passengers may come along when you practise, if it can be done safely. Example: your little sister wants to ride along when you practise with dad. That is fine, as long as she does not distract you.' },
  b2_59: {
    sv: 'Körkortstillståndet gäller i fem år och kan inte förlängas. Hinner du inte bli klar måste du söka ett nytt. Exempel: du fick tillståndet när du var 16. Det gäller tills du är 21.',
    es: 'El permiso de aprendizaje vale cinco años y no se puede prorrogar. Si no terminas a tiempo, tienes que pedir otro. Ejemplo: te lo dieron a los 16. Vale hasta los 21.',
    en: 'The learner permit is valid for five years and cannot be extended. If you do not finish in time you must apply again. Example: you got it at 16. It is valid until you are 21.' },
  b4_41: {
    sv: 'Har tillståndet gått ut kan det inte förlängas, du får söka ett nytt. Exempel: du övade lite som 16-åring och slutade. Som 22-åring vill du börja igen. Då behöver du ett nytt körkortstillstånd.',
    es: 'Si el permiso ha caducado no se puede prorrogar: tienes que pedir uno nuevo. Ejemplo: practicaste algo a los 16 y lo dejaste. A los 22 quieres retomarlo. Necesitas un permiso nuevo.',
    en: 'If the permit has expired it cannot be extended; you apply for a new one. Example: you practised a bit at 16 and stopped. At 22 you want to start again. You need a new learner permit.' },
  b2_60: {
    sv: 'För B-körkortstillstånd lämnar du in en hälsodeklaration och ett synintyg som inte är äldre än två månader. Exempel: du gör synundersökningen hos en optiker och skickar in ansökan inom två månader.',
    es: 'Para el permiso de aprendizaje B entregas una declaración de salud y un certificado de vista de menos de dos meses. Ejemplo: te haces la prueba de vista en una óptica y envías la solicitud antes de dos meses.',
    en: 'For a category B learner permit you submit a health declaration and an eye-test certificate no older than two months. Example: you have your eyes tested at an optician and send in the application within two months.' },
  q3: {
    sv: 'Prövotiden är de två första åren med körkort. Då är reglerna strängare om du gör något allvarligt fel. Exempel: du tar körkort i maj 2027. Prövotiden gäller till maj 2029.',
    es: 'El periodo de prueba son los dos primeros años con carné. En ese tiempo las consecuencias son más duras si cometes una falta grave. Ejemplo: sacas el carné en mayo de 2027. El periodo de prueba dura hasta mayo de 2029.',
    en: 'The probation period is the first two years with a licence. During it the consequences are tougher if you do something seriously wrong. Example: you pass in May 2027. Probation lasts until May 2029.' },
  q4: {
    sv: 'Förlorar du körkortet under prövotiden måste du göra om både teoriprovet och körprovet. Exempel: ett år efter att du fått körkort kör du alldeles för fort och förlorar det. Då börjar du nästan om från början.',
    es: 'Si te retiran el carné en el periodo de prueba tienes que repetir el examen teórico y el práctico. Ejemplo: un año después de sacarlo vas muy por encima del límite y te lo quitan. Casi empiezas de cero.',
    en: 'If you lose your licence during probation you must retake both the theory and the driving test. Example: a year after passing you speed badly and lose it. You almost start from scratch.' },
  b5_47: {
    sv: 'Under prövotiden betyder ett indraget körkort att båda proven måste göras om. Exempel: du får körkortet och åker fast för grov fortkörning efter ett halvår. Du måste plugga och köra upp igen.',
    es: 'En el periodo de prueba, perder el carné significa repetir los dos exámenes. Ejemplo: sacas el carné y a los seis meses te pillan con un exceso de velocidad grave. Tienes que volver a estudiar y examinarte.',
    en: 'During probation, a revoked licence means retaking both tests. Example: you pass and six months later get caught badly speeding. You have to study and take the tests again.' },
  q7: {
    sv: '70 frågor, men 5 är testfrågor som inte räknas. Av 65 riktiga frågor måste du ha minst 52 rätt, och du har 50 minuter. Exempel: 52 av 65 är ungefär 80 %, alltså får du ha högst 13 fel.',
    es: '70 preguntas, pero 5 son de prueba y no cuentan. De las 65 reales necesitas al menos 52 bien, y tienes 50 minutos. Ejemplo: 52 de 65 es aproximadamente el 80 %, así que puedes fallar como mucho 13.',
    en: '70 questions, but 5 are trial questions that do not count. Of the 65 real ones you need at least 52 right, and you have 50 minutes. Example: 52 out of 65 is about 80 %, so you may get at most 13 wrong.' },
  b5_48: {
    sv: 'Du har 50 minuter på dig för 70 frågor, alltså lite mindre än en minut per fråga. Exempel: hoppa över en svår fråga och kom tillbaka till den på slutet, i stället för att fastna.',
    es: 'Tienes 50 minutos para 70 preguntas, algo menos de un minuto por pregunta. Ejemplo: sáltate una pregunta difícil y vuelve a ella al final, en vez de atascarte.',
    en: 'You have 50 minutes for 70 questions, a little under a minute each. Example: skip a hard question and come back to it at the end instead of getting stuck.' },
  b6_01: {
    sv: 'Provet täcker fem områden: fordonet, miljö, trafiksäkerhet, trafikregler och du själv som förare. Efteråt får du veta vilka områden du hade fel i. Exempel: får du veta att du var svag i "miljö", plugga mer just där.',
    es: 'El examen cubre cinco áreas: el vehículo, medio ambiente, seguridad vial, normas de tráfico y tú como conductor. Después te dicen en qué áreas fallaste. Ejemplo: si te dicen que flojeaste en "medio ambiente", estudia más eso.',
    en: 'The test covers five areas: the vehicle, the environment, road safety, traffic rules and you as a driver. Afterwards you learn which areas you got wrong. Example: if you were weak in "environment", study that more.' },
  b6_02: {
    sv: 'Du får bara göra ett kunskapsprov för B per dag. Exempel: du missar med två poäng på förmiddagen. Du kan inte göra om det samma eftermiddag, boka en ny dag och plugga under tiden.',
    es: 'Solo puedes hacer un examen teórico B al día. Ejemplo: suspendes por dos puntos por la mañana. No puedes repetirlo esa tarde: reserva otro día y estudia mientras.',
    en: 'You may only take one category B theory test per day. Example: you miss by two points in the morning. You cannot retake it that afternoon; book another day and study in between.' },
  b6_03: {
    sv: 'Provet finns på flera språk, du kan begära tolk, och det finns uppläsning på svenska i hörlurar. Exempel: läser du lättare på engelska kan du välja provet på engelska.',
    es: 'El examen existe en varios idiomas, puedes pedir intérprete y hay lectura en voz alta en sueco con auriculares. Ejemplo: si lees mejor en inglés, puedes elegir el examen en inglés.',
    en: 'The test is available in several languages, you can ask for an interpreter, and there is a Swedish read-aloud option on headphones. Example: if you read more easily in English, you can take it in English.' },
  b6_04: {
    sv: 'För att boka provet behöver du körkortstillstånd, och båda delarna av riskutbildningen ska vara klara innan du gör proven. Exempel: boka risk 1 och halkbanan i god tid, annars kan du inte göra provet när du vill.',
    es: 'Para reservar el examen necesitas el permiso de aprendizaje, y las dos partes del curso de riesgos deben estar hechas antes de examinarte. Ejemplo: reserva la parte 1 y la pista de deslizamiento con tiempo, o no podrás examinarte cuando quieras.',
    en: 'To book the test you need a learner permit, and both parts of the risk course must be done before you take the tests. Example: book risk part 1 and the skid pan in good time, or you cannot take the test when you want.' },
  b1_07: {
    sv: 'Riskettan handlar om det som gör förare farliga: alkohol, droger, trötthet och riskbeteenden. Exempel: du får höra hur lite alkohol som behövs för att reaktionen blir sämre, och prata om grupptryck.',
    es: 'La parte 1 del curso de riesgos trata lo que vuelve peligroso a un conductor: alcohol, drogas, cansancio y conductas de riesgo. Ejemplo: aprendes lo poco alcohol que hace falta para reaccionar peor y habláis de la presión de grupo.',
    en: 'Risk part 1 is about what makes drivers dangerous: alcohol, drugs, tiredness and risky behaviour. Example: you learn how little alcohol it takes to slow your reactions and talk about peer pressure.' },
  b1_08: {
    sv: 'Risktvåan (halkbanan) handlar om fart, säkerhet och att köra när det är halt. Du känner själv hur lång bromssträckan blir. Exempel: du bromsar på is i 50 och märker hur långt bilen glider.',
    es: 'La parte 2 (pista de deslizamiento) trata velocidad, seguridad y conducir con firme resbaladizo. Notas tú mismo lo larga que es la frenada. Ejemplo: frenas sobre hielo a 50 y ves cuánto se desliza el coche.',
    en: 'Risk part 2 (the skid pan) is about speed, safety and driving on slippery surfaces. You feel for yourself how long braking takes. Example: you brake on ice at 50 and notice how far the car slides.' },
  b1_09: {
    sv: 'Riskutbildningen gäller tills du får körkortet, men högst fem år. Båda delarna ska vara klara före proven. Exempel: gör du risk 1 som 17-åring och tar körkort som 18-åring gäller den.',
    es: 'El curso de riesgos vale hasta que sacas el carné, pero como máximo cinco años. Las dos partes deben estar hechas antes de los exámenes. Ejemplo: si haces la parte 1 a los 17 y sacas el carné a los 18, vale.',
    en: 'The risk course is valid until you get your licence, but at most five years. Both parts must be done before the tests. Example: if you do part 1 at 17 and pass at 18, it counts.' },
  q8: {
    sv: 'Med B får du alltid dra en lätt släpvagn på högst 750 kg totalvikt. Tyngre släp går bara om bil och släp tillsammans väger högst 3 500 kg. Exempel: en vanlig liten släpkärra är ofta 750 kg eller lättare.',
    es: 'Con el B siempre puedes llevar un remolque ligero de como máximo 750 kg de MMA. Uno más pesado solo si coche + remolque suman como máximo 3 500 kg. Ejemplo: un remolque pequeño normal suele ser de 750 kg o menos.',
    en: 'With B you may always tow a light trailer of at most 750 kg maximum mass. A heavier one only if car plus trailer total at most 3,500 kg. Example: an ordinary small trailer is often 750 kg or less.' },
  b1_67: {
    sv: 'B-körkort gäller bilar med totalvikt högst 3 500 kg. Det är vikten som står i registreringsbeviset, inte vad bilen väger tom. Exempel: en stor skåpbil med totalvikt 3 500 kg får du köra, men inte en med 4 000 kg.',
    es: 'El carné B vale para vehículos de MMA de hasta 3 500 kg. Es el peso del permiso de circulación, no lo que pesa vacío. Ejemplo: puedes llevar una furgoneta grande de 3 500 kg de MMA, pero no una de 4 000 kg.',
    en: 'A B licence covers vehicles with a maximum mass up to 3,500 kg. That is the figure in the registration certificate, not the empty weight. Example: you may drive a big van rated 3,500 kg, but not one rated 4,000 kg.' },
  b9_20: {
    sv: 'Lägg ihop bilens och släpets totalvikt. Är summan högst 3 500 kg räcker B. Här: 2 000 + 1 300 = 3 300. Exempel: med en annan bil på 2 400 kg blir det 3 700, och då räcker inte vanlig B.',
    es: 'Suma la MMA del coche y la del remolque. Si da 3 500 kg o menos, basta con el B. Aquí: 2 000 + 1 300 = 3 300. Ejemplo: con otro coche de 2 400 kg serían 3 700, y el B normal ya no basta.',
    en: 'Add the car’s and the trailer’s maximum mass. If the total is 3,500 kg or less, B is enough. Here: 2,000 + 1,300 = 3,300. Example: with a different car of 2,400 kg it would be 3,700, and plain B is no longer enough.' },
  b1_68: {
    sv: 'B96 är ett tillägg som låter bil och släp tillsammans väga upp till 4 250 kg. Exempel: för att dra en större husvagn med en stor bil kan du behöva B96.',
    es: 'El B96 es una ampliación que permite que coche + remolque pesen juntos hasta 4 250 kg. Ejemplo: para llevar una caravana grande con un coche grande puede que necesites el B96.',
    en: 'B96 is an extension that lets car plus trailer weigh up to 4,250 kg together. Example: to tow a larger caravan with a big car you may need B96.' },
  b9_21: {
    sv: 'Summan blir 2 500 + 1 500 = 4 000 kg. Det är över 3 500 men under 4 250, så B96 räcker (BE går också). Exempel: med vanlig B hade du inte fått dra det här släpet.',
    es: 'La suma es 2 500 + 1 500 = 4 000 kg. Pasa de 3 500 pero no de 4 250, así que basta el B96 (el BE también sirve). Ejemplo: con el B normal no podrías llevar este remolque.',
    en: 'The total is 2,500 + 1,500 = 4,000 kg. That is over 3,500 but under 4,250, so B96 is enough (BE also works). Example: with plain B you could not tow this trailer.' },
  b1_69: {
    sv: 'BE är nästa steg: bilen upp till 3 500 kg och släp med totalvikt upp till 3 500 kg. Exempel: för att dra en tung hästtransport behöver man ofta BE.',
    es: 'El BE es el siguiente paso: coche de hasta 3 500 kg y remolque de hasta 3 500 kg de MMA. Ejemplo: para llevar un remolque de caballos pesado suele hacer falta el BE.',
    en: 'BE is the next step: car up to 3,500 kg and a trailer with a maximum mass up to 3,500 kg. Example: towing a heavy horse trailer often needs BE.' },
  b9_10: {
    sv: 'För A-traktor behövs AM-körkort, traktorkort eller annat körkort som omfattar AM. AM går från 15 år, traktorkort från 16. Exempel: en 15-åring med AM-körkort får köra A-traktor.',
    es: 'Para un tractor A hace falta el carné AM, el de tractor u otro que incluya AM. El AM se saca desde los 15; el de tractor, desde los 16. Ejemplo: alguien de 15 con carné AM puede llevar un tractor A.',
    en: 'An A-tractor needs an AM licence, a tractor licence or another licence that includes AM. AM is from 15, the tractor licence from 16. Example: a 15-year-old with an AM licence may drive an A-tractor.' },
  b9_18: {
    sv: 'Spärrtid är tiden du inte får ett nytt körkort efter att det dragits in. Den kan vara från en månad upp till tre år. Exempel: ju allvarligare brottet är, desto längre blir spärrtiden.',
    es: 'El periodo de suspensión es el tiempo que no puedes tener carné tras la retirada. Puede ir de un mes a tres años. Ejemplo: cuanto más grave la infracción, más largo el periodo.',
    en: 'The disqualification period is how long you cannot get a new licence after it is revoked. It ranges from one month to three years. Example: the more serious the offence, the longer the period.' },
  b10_12: {
    sv: 'Själva plastkortet gäller i tio år och måste förnyas, även om du har rätt att köra. Blanketten kommer automatiskt några månader innan. Exempel: tar du körkort 2027 behöver kortet förnyas 2037.',
    es: 'La tarjeta en sí vale diez años y hay que renovarla, aunque sigas teniendo derecho a conducir. El formulario llega solo unos meses antes. Ejemplo: si sacas el carné en 2027, tendrás que renovar la tarjeta en 2037.',
    en: 'The plastic card itself is valid for ten years and must be renewed, even though your right to drive continues. The form arrives automatically a few months before. Example: pass in 2027 and the card needs renewing in 2037.' },
  b10_13: {
    sv: 'Ett körkort från ett EES-land, t.ex. Spanien, gäller i Sverige så länge det gäller i hemlandet och inte bytts ut. Exempel: din kusin från Spanien flyttar hit med spanskt körkort. Hen får köra på det.',
    es: 'Un carné de un país del EEE, por ejemplo España, vale en Suecia mientras sea válido en su país y no se haya canjeado. Ejemplo: tu primo de España se muda aquí con su carné español. Puede conducir con él.',
    en: 'A licence from an EEA country, for example Spain, is valid in Sweden as long as it is valid at home and has not been exchanged. Example: your cousin from Spain moves here with a Spanish licence. They may drive on it.' },
  b10_14: {
    sv: 'Ett körkort från ett land utanför EES slutar som huvudregel gälla när du varit folkbokförd i Sverige mer än ett år. Det finns undantag. Exempel: en vän flyttar hit från ett land utanför EU. Efter ett år behöver hen oftast ett svenskt körkort.',
    es: 'Un carné de fuera del EEE, por regla general, deja de valer cuando llevas más de un año empadronado en Suecia. Hay excepciones. Ejemplo: un amigo se muda aquí desde un país de fuera de la UE. Tras un año normalmente necesita un carné sueco.',
    en: 'A licence from outside the EEA generally stops being valid once you have been registered as living in Sweden for over a year. There are exceptions. Example: a friend moves here from outside the EU. After a year they usually need a Swedish licence.' },
  q5: {
    sv: 'Föraren ansvarar för att passagerare under 15 år har bälte eller bilbarnstol. Från 15 år ansvarar de själva. Exempel: du skjutsar din lillebror på 10. Det är du som ska se till att han har bältet på.',
    es: 'El conductor responde de que los pasajeros menores de 15 lleven cinturón o silla. Desde los 15, cada uno responde. Ejemplo: llevas a tu hermano de 10. Eres tú quien debe asegurarse de que lleve el cinturón.',
    en: 'The driver is responsible for passengers under 15 wearing a belt or child seat. From 15 they are responsible themselves. Example: you drive your 10-year-old brother. You must make sure he has his belt on.' },
  q6: {
    sv: 'Du får inte hålla mobilen i handen när du kör. Exempel: mobilen ringer. Låt den ringa, eller svara med handsfree om det inte stör körningen. Ta aldrig upp den i handen.',
    es: 'No puedes llevar el móvil en la mano mientras conduces. Ejemplo: suena el móvil. Déjalo sonar, o contesta con manos libres si no afecta a tu conducción. Nunca lo cojas con la mano.',
    en: 'You may not hold your phone while driving. Example: your phone rings. Let it ring, or answer hands-free if it does not affect your driving. Never pick it up.' },
  b2_65: {
    sv: 'Polisen och andra behöriga kontrollanter får stoppa dig för kontroll. Då ska du stanna. Exempel: en person i väst med polismärke vinkar in dig till en vägkontroll. Blinka och kör in där hen visar.',
    es: 'La policía y otros controladores autorizados pueden pararte para un control. Debes parar. Ejemplo: una persona con chaleco e insignia de policía te indica que te detengas en un control. Pon el intermitente y para donde te diga.',
    en: 'The police and other authorised inspectors may stop you for a check. You must stop. Example: a person in a vest with a police badge waves you in to a roadside check. Signal and pull in where they show.' },
  b14_13: {
    sv: 'Bilinspektörer och andra som en myndighet utsett att övervaka trafiken ska du lyda som en polis. Det ska synas tydligt på kläderna. Exempel: en bilinspektör i uniform visar att du ska stanna. Stanna.',
    es: 'Los inspectores de vehículos y otras personas designadas por una autoridad para vigilar el tráfico deben ser obedecidos como un policía. Debe notarse claramente por su ropa. Ejemplo: un inspector uniformado te indica que pares. Para.',
    en: 'Vehicle inspectors and others appointed by an authority to monitor traffic must be obeyed like the police. It must be clear from their clothing. Example: a uniformed vehicle inspector signals you to stop. Stop.' },
  b14_12: {
    sv: 'Om en skylt, markering eller signal säger något annat än den vanliga regeln, är det skylten som gäller. Exempel: högerregeln säger att du har företräde, men det står en väjningsskylt. Då väjer du.',
    es: 'Si una señal, marca vial o semáforo dice algo distinto de la norma general, manda la señal. Ejemplo: por la prioridad a la derecha tendrías preferencia, pero hay una señal de ceda el paso. Cedes.',
    en: 'If a sign, road marking or signal says something different from the general rule, the sign wins. Example: the right-hand rule would give you priority, but there is a give-way sign. You give way.' },
  b13_14: {
    sv: 'Har fordonet inga fungerande blinkers visar du med armen, utsträckt åt det håll du ska svänga. Exempel: på mopeden är blinkersen trasig och du ska svänga vänster. Sträck ut vänster arm i god tid.',
    es: 'Si el vehículo no tiene intermitentes que funcionen, indicas con el brazo extendido hacia donde vas a girar. Ejemplo: al ciclomotor se le ha roto el intermitente y vas a girar a la izquierda. Saca el brazo izquierdo con tiempo.',
    en: 'If the vehicle has no working indicators, signal with your arm stretched out towards your turn. Example: your moped indicator is broken and you are turning left. Stretch out your left arm in good time.' },
  b13_15: {
    sv: 'Blinka i god tid före manövern och sluta så snart den är klar. En blinkers som fortsätter lura andra. Exempel: efter en högersväng fortsätter blinkersen. Den bakom tror att du ska svänga igen. Stäng av den.',
    es: 'Pon el intermitente con tiempo antes de la maniobra y quítalo en cuanto termines. Un intermitente que sigue puesto engaña a los demás. Ejemplo: tras girar a la derecha sigue puesto. El de detrás cree que vas a girar otra vez. Quítalo.',
    en: 'Signal in good time before the manoeuvre and stop as soon as it is done. An indicator left on misleads others. Example: after a right turn the indicator stays on. The driver behind thinks you are turning again. Switch it off.' },
  b16_13: {
    sv: 'Ingen får kliva i eller ur medan bilen rör sig, även om det går sakta. Exempel: i en långsam kö vill kompisen hoppa ur vid skolan. Stanna helt först, eller kör fram till en plats där du får stanna.',
    es: 'Nadie puede subir ni bajar mientras el coche se mueve, aunque vaya despacio. Ejemplo: en una cola lenta tu amigo quiere bajarse junto al instituto. Para del todo antes, o sigue hasta un sitio donde puedas parar.',
    en: 'Nobody may get in or out while the car is moving, even slowly. Example: in a slow queue your friend wants to hop out by school. Stop completely first, or drive on to a place where you may stop.' },
  // ---------- Varningsmärken, väjning och stopp, markeringar (lv 2) ----------
  q9: {
    sv: 'Den upp-och-nedvända triangeln betyder: de på vägen du kör in på kör först. Sakta in i tid och stanna om det behövs. Exempel: du kommer från en sidogata till en större gata med märket. Släpp förbi bilarna där innan du kör ut.',
    es: 'El triángulo invertido significa: los de la vía a la que entras pasan primero. Reduce con tiempo y para si hace falta. Ejemplo: sales de una calle lateral a una más grande con esta señal. Deja pasar a los coches de esa calle antes de salir.',
    en: 'The upside-down triangle means: traffic on the road you are entering goes first. Slow down in time and stop if needed. Example: you come out of a side street onto a bigger street with this sign. Let its cars pass before you pull out.' },
  q10: {
    sv: 'Vid STOPP ska hjulen stå helt stilla, även om vägen ser tom ut. Sedan väjer du som vid väjningsplikt. Exempel: klockan två på natten, ingen bil syns. Du stannar ändå helt vid linjen innan du kör.',
    es: 'En un STOP las ruedas tienen que pararse del todo, aunque la vía parezca vacía. Después cedes el paso como en un ceda el paso. Ejemplo: a las dos de la madrugada no se ve ningún coche. Igualmente paras del todo en la línea antes de seguir.',
    en: 'At STOP the wheels must come to a complete stop, even if the road looks empty. Then you give way as usual. Example: at 2 am there is no car in sight. You still stop completely at the line before going.' },
  b5_01: {
    sv: 'Tavlan "Stopp 200 m" under väjningsmärket förvarnar: om 200 meter kommer ett stoppmärke. Exempel: efter en kurva kommer korsningen med STOPP. Tack vare förvarningen saktar du in i tid.',
    es: 'La placa "Stopp 200 m" bajo el ceda el paso avisa: dentro de 200 metros hay un STOP. Ejemplo: tras una curva llega el cruce con STOP. Gracias al aviso frenas a tiempo.',
    en: 'The plate "Stopp 200 m" under the give-way sign warns you: a STOP sign is 200 metres ahead. Example: after a bend comes the junction with STOP. Thanks to the warning you slow down in time.' },
  b2_23: {
    sv: 'Hajtänderna (en rad trianglar tvärs över körfältet) är väjningslinjen. De visar var du ska vänta om du har väjningsplikt. Exempel: du ser hajtänder före en rondell. Vänta vid dem tills det finns en lucka.',
    es: 'Los "dientes de tiburón" (fila de triángulos pintados) son la línea de ceda el paso. Indican dónde esperar si tienes que ceder. Ejemplo: ves los dientes antes de una rotonda. Espera ahí hasta que haya hueco.',
    en: 'The shark teeth (a row of painted triangles across the lane) are the give-way line. They show where to wait if you must give way. Example: you see shark teeth before a roundabout. Wait there until there is a gap.' },
  b12_02: {
    sv: 'En stor målad triangel med spetsen mot dig är en förvarning: längre fram har du väjningsplikt eller stopplikt. Exempel: du ser triangeln i asfalten. Börja släppa gasen, snart kommer korsningen där du ska väja.',
    es: 'Un triángulo grande pintado con la punta hacia ti es un aviso: más adelante tendrás ceda el paso o STOP. Ejemplo: ves el triángulo en el asfalto. Empieza a levantar el pie; pronto llega el cruce donde cedes.',
    en: 'A big painted triangle pointing at you is an early warning: you will have to give way or stop further on. Example: you see the triangle on the road. Start easing off; the junction where you give way is coming.' },
  b2_24: {
    sv: 'Stopplinjen visar exakt var du ska stanna vid stoppmärke eller rött ljus. Finns ingen linje stannar du före korsningen där du ser bra. Exempel: vid ett rödljus stannar du med fronten precis före den breda vita linjen.',
    es: 'La línea de detención indica exactamente dónde parar en un STOP o con semáforo en rojo. Si no hay línea, paras antes del cruce donde veas bien. Ejemplo: en un semáforo en rojo paras con el morro justo antes de la línea blanca ancha.',
    en: 'The stop line shows exactly where to stop at a STOP sign or red light. With no line, stop before the junction where you can see well. Example: at a red light you stop with your nose just before the wide white line.' },
  b12_01: {
    sv: 'Den breda heldragna linjen tvärs över körfältet är stopplinjen: där stannar du vid stoppmärke eller rött ljus. Exempel: ljuset blir rött. Stanna före linjen, inte på den eller ute i övergångsstället.',
    es: 'La línea continua ancha que cruza el carril es la línea de detención: ahí paras en un STOP o con rojo. Ejemplo: el semáforo se pone rojo. Para antes de la línea, no encima ni en el paso de peatones.',
    en: 'The wide solid line across the lane is the stop line: that is where you stop at a STOP sign or red light. Example: the light turns red. Stop before the line, not on it or in the crossing.' },
  b14_06: {
    sv: 'STOPP SIGNAL före ett trafikljus betyder: när det är rött stannar du vid stopplinjen. Exempel: vid en smal bro med trafikljus ser du skylten. Är det rött, stanna vid linjen och vänta på grönt.',
    es: 'STOPP SIGNAL antes de un semáforo significa: si está en rojo, paras en la línea de detención. Ejemplo: en un puente estrecho con semáforo ves la señal. Si está en rojo, para en la línea y espera el verde.',
    en: 'STOPP SIGNAL before a traffic light means: when it is red, stop at the stop line. Example: at a narrow bridge with lights you see the sign. If it is red, stop at the line and wait for green.' },
  q14: {
    sv: 'Svenska varningsmärken är gula trianglar med röd kant. Gult = "se upp, något kommer". Exempel: ser du en gul triangel, sakta in lite och leta efter det som bilden visar.',
    es: 'Las señales de advertencia suecas son triángulos amarillos con borde rojo. Amarillo = "atención, se acerca algo". Ejemplo: si ves un triángulo amarillo, reduce un poco y busca lo que muestra el dibujo.',
    en: 'Swedish warning signs are yellow triangles with a red border. Yellow = "watch out, something is coming". Example: when you see a yellow triangle, slow a little and look for what the picture shows.' },
  b3_08: {
    sv: 'Den tjocka linjen på märket är din väg. Sidovägarna (tunna) ska väja för dig. Men var ändå beredd om någon inte gör det. Exempel: du kör på en landsväg och ser märket. En bil från en sidoväg ska stanna, men håll koll.',
    es: 'La línea gruesa de la señal es tu vía. Las laterales (finas) deben cederte el paso. Pero prepárate por si alguien no lo hace. Ejemplo: vas por una carretera y ves la señal. Un coche de una lateral debe parar, pero vigílalo.',
    en: 'The thick line on the sign is your road. The side roads (thin) must give way to you. But be ready in case someone does not. Example: on a country road you see the sign. A car from a side road should stop, but keep an eye on it.' },
  q13: {
    sv: 'Vilt rör sig mest i gryning och skymning. Då är det också svårast att se. Exempel: en höstkväll när det mörknar ser du älgmärket. Sakta in och spana längs vägkanterna.',
    es: 'Los animales se mueven más al amanecer y al anochecer, que es cuando peor se ve. Ejemplo: una tarde de otoño al anochecer ves la señal de alces. Reduce y mira bien los bordes.',
    en: 'Wildlife moves most at dawn and dusk, which is also when it is hardest to see. Example: on an autumn evening at dusk you see the moose sign. Slow down and scan the roadsides.' },
  ph_03: {
    sv: 'Älgmärket varnar för djur, och tavlan säger att viltstängslet tar slut om 200 meter. Där kan djuren komma ut på vägen. Exempel: efter skylten saktar du in och spanar extra noga, särskilt i skymningen.',
    es: 'La señal de alce avisa de animales, y la placa dice que la valla se acaba en 200 metros. Ahí pueden salir a la carretera. Ejemplo: tras la señal reduces y miras con más atención, sobre todo al anochecer.',
    en: 'The moose sign warns of animals, and the plate says the wildlife fence ends in 200 metres. That is where they can come onto the road. Example: after the sign you slow down and look extra carefully, especially at dusk.' },
  ph_35: {
    sv: 'När viltstängslet tar slut kan djur gå ut på vägen. I skymning: lägre fart och spana långt fram och åt sidorna, så att du kan stanna för det du ser. Exempel: du ser ögon som lyser vid kanten. Bromsa i tid.',
    es: 'Donde acaba la valla los animales pueden salir. Al anochecer: menos velocidad y mira lejos y a los lados, para poder parar ante lo que veas. Ejemplo: ves unos ojos brillando en el borde. Frena a tiempo.',
    en: 'Where the wildlife fence ends animals can step out. At dusk: lower speed and scan far ahead and to the sides, so you can stop for what you see. Example: you see eyes glowing at the roadside. Brake in time.' },
  q15: {
    sv: 'Märket varnar för ett övergångsställe längre fram, kanske bakom en kurva. Var beredd att stanna för gående. Exempel: du ser märket på en landsväg vid en by. Sakta in, någon kan vara på väg att gå över.',
    es: 'La señal avisa de un paso de peatones más adelante, quizá tras una curva. Prepárate para parar. Ejemplo: ves la señal en una carretera junto a un pueblo. Reduce: alguien puede ir a cruzar.',
    en: 'The sign warns of a zebra crossing ahead, perhaps round a bend. Be ready to stop for pedestrians. Example: you see the sign on a country road near a village. Slow down; someone may be about to cross.' },
  q16: {
    sv: 'Vid vägarbete gäller ofta lägre fart och tillfälliga skyltar. Följ dem och tänk på dem som jobbar. Exempel: efter märket står orange skyltar som flyttar dig till ett annat körfält. Följ dem lugnt.',
    es: 'En obras suele haber menos velocidad y señales provisionales. Síguelas y piensa en quienes trabajan. Ejemplo: tras la señal hay señales naranjas que te desvían a otro carril. Síguelas con calma.',
    en: 'At roadworks there is often a lower limit and temporary signs. Follow them and think of the workers. Example: after the sign, orange signs move you into another lane. Follow them calmly.' },
  b3_01: {
    sv: 'Kryssmärket står precis före spåret. Ett tåg kan varken väja eller stanna snabbt, så tåget går alltid först. Exempel: du ser kryssmärket på en liten väg. Titta och lyssna åt båda håll innan du kör över.',
    es: 'La cruz de San Andrés está justo antes de las vías. Un tren no puede esquivar ni frenar rápido, así que siempre pasa primero. Ejemplo: ves la cruz en un camino pequeño. Mira y escucha a ambos lados antes de cruzar.',
    en: 'The cross sign stands right before the track. A train can neither swerve nor stop quickly, so it always goes first. Example: you see the cross sign on a small road. Look and listen both ways before crossing.' },
  b3_02: {
    sv: 'Utan bommar finns inget som stoppar dig, du måste själv titta och lyssna efter tåg. Sakta in. Exempel: på landet ser du märket med ett lok. Sänk farten så att du kan stanna om ett tåg kommer.',
    es: 'Sin barreras nada te detiene: tienes que mirar y escuchar tú si viene un tren. Reduce. Ejemplo: en el campo ves la señal con una locomotora. Baja la velocidad para poder parar si viene un tren.',
    en: 'With no barriers nothing stops you; you must look and listen for trains yourself. Slow down. Example: in the countryside you see the sign with a locomotive. Slow down so you can stop if a train comes.' },
  b17_01: {
    sv: 'Tavlorna med röda streck räknar ned avståndet till spåret i tredjedelar: tre streck, två, ett. Ett streck = sista tredjedelen kvar. Exempel: du ser tavlan med ett streck. Spåret är nära, var redo att stanna.',
    es: 'Los paneles con rayas rojas cuentan hacia atrás la distancia al paso a nivel en tercios: tres, dos, una. Una raya = último tercio. Ejemplo: ves el panel con una raya. Las vías están cerca: prepárate para parar.',
    en: 'The boards with red stripes count down the distance to the crossing in thirds: three stripes, two, one. One stripe = last third. Example: you see the board with one stripe. The track is close; be ready to stop.' },
  b17_02: {
    sv: 'Tavlan med tre streck under varningsmärket för järnväg betyder att en plankorsning kommer längre fram. Sedan följer två streck och ett streck. Exempel: utanför tätort ser du tre streck. Börja sänka farten.',
    es: 'El panel de tres rayas bajo la señal de tren indica que hay un paso a nivel más adelante. Después vendrán dos rayas y una. Ejemplo: fuera de poblado ves tres rayas. Empieza a reducir.',
    en: 'The board with three stripes under the railway warning sign means a level crossing is coming. Then come two stripes and one. Example: outside a town you see three stripes. Start slowing down.' },
  b19_01: {
    sv: 'Även med bommarna uppe får du inte köra in om du kan bli stående på spåret. Exempel: kön efter korsningen står still. Stanna före spåret tills det finns plats på andra sidan.',
    es: 'Aunque las barreras estén subidas, no puedes entrar si te puedes quedar parado en las vías. Ejemplo: la cola tras el paso a nivel está parada. Para antes de las vías hasta que haya sitio al otro lado.',
    en: 'Even with the barriers up you must not drive in if you could end up stuck on the track. Example: the queue after the crossing is not moving. Stop before the track until there is room on the other side.' },
  b3_03: {
    sv: 'Märket varnar för ett farthinder, t.ex. ett gupp. Sakta in i tid, så slipper du en smäll. Exempel: vid en skola ser du märket. Sänk farten till kanske 30 innan guppet.',
    es: 'La señal avisa de un reductor de velocidad, por ejemplo un resalto. Frena con tiempo y no te llevarás un golpe. Ejemplo: junto a un colegio ves la señal. Baja a unos 30 antes del resalto.',
    en: 'The sign warns of a speed hump. Slow down in time and avoid a jolt. Example: near a school you see the sign. Slow to around 30 before the hump.' },
  b12_05: {
    sv: 'Ett målat rutmönster tvärs över vägen visar ett farthinder, t.ex. ett gupp. Sakta in. Exempel: på en villagata ser du rutorna i asfalten. Bromsa före, inte på guppet.',
    es: 'Un dibujo de cuadros pintado de lado a lado indica un reductor, por ejemplo un resalto. Frena. Ejemplo: en una calle de casas ves los cuadros en el asfalto. Frena antes, no encima.',
    en: 'A painted chequered pattern across the road shows a speed hump. Slow down. Example: on a residential street you see the pattern on the tarmac. Brake before the hump, not on it.' },
  b3_04: {
    sv: 'Märket står där cyklister och mopedister ofta korsar eller kör. Var beredd att sakta in. Exempel: vid en cykelväg som korsar landsvägen ser du märket. Spana efter cyklister från sidorna.',
    es: 'La señal está donde ciclistas y ciclomotores suelen cruzar o circular. Prepárate para frenar. Ejemplo: donde un carril bici cruza la carretera ves la señal. Busca ciclistas que vengan por los lados.',
    en: 'The sign stands where cyclists and mopeds often cross or ride. Be ready to slow down. Example: where a cycle path crosses the country road you see the sign. Look for cyclists coming from the sides.' },
  b3_05: {
    sv: 'Varning för kö: trafiken kan stå still längre fram. Många krockar bakifrån sker i kö. Exempel: i 110 ser du märket. Släpp gasen direkt och var beredd på stillastående bilar efter krönet.',
    es: 'Aviso de retenciones: más adelante el tráfico puede estar parado. Muchos alcances ocurren en colas. Ejemplo: a 110 ves la señal. Levanta el pie ya y prepárate para coches parados tras la cima.',
    en: 'Queue warning: traffic may be stopped ahead. Many rear-end crashes happen in queues. Example: at 110 you see the sign. Ease off at once and expect stationary cars over the crest.' },
  b3_06: {
    sv: 'Märket förvarnar om ett trafikljus som annars kan komma som en överraskning, t.ex. efter en kurva. Exempel: på en landsväg ser du märket före en kurva. Sakta in, ljuset kan vara rött när du ser det.',
    es: 'La señal avisa de un semáforo que si no te pillaría por sorpresa, por ejemplo tras una curva. Ejemplo: en una carretera ves la señal antes de una curva. Reduce: el semáforo puede estar en rojo cuando lo veas.',
    en: 'The sign warns of a traffic light that might otherwise surprise you, for example after a bend. Example: on a country road you see the sign before a bend. Slow down; the light may be red when you see it.' },
  b7_01: {
    sv: 'Märket betyder att den enkelriktade vägen snart blir dubbelriktad. Räkna med mötande. Exempel: efter en lång enkelriktad sträcka ser du märket. Lägg dig till höger, nu kommer bilar emot dig.',
    es: 'La señal indica que la vía de sentido único pronto pasa a ser de doble sentido. Cuenta con tráfico de frente. Ejemplo: tras un tramo largo de sentido único ves la señal. Ponte a la derecha: ahora vendrán coches de frente.',
    en: 'The sign means the one-way road will soon carry traffic both ways. Expect oncoming cars. Example: after a long one-way stretch you see the sign. Keep right; cars will now come towards you.' },
  b7_02: {
    sv: 'Vägen blir smalare längre fram. Sakta in och var beredd att släppa fram mötande. Exempel: före en smal bro ser du märket och en lastbil kommer emot. Vänta tills den har passerat.',
    es: 'La vía se estrecha más adelante. Reduce y prepárate para dejar pasar a los de frente. Ejemplo: antes de un puente estrecho ves la señal y viene un camión. Espera a que pase.',
    en: 'The road gets narrower ahead. Slow down and be ready to let oncoming traffic through. Example: before a narrow bridge you see the sign and a lorry is coming. Wait until it has passed.' },
  b7_03: {
    sv: 'Stark sidvind kan flytta bilen i sidled, och höga, lätta fordon och släp påverkas mest. Sakta in och håll stadigt i ratten. Exempel: med husvagn på en bro ser du märket. Släpp gasen och håll i ordentligt.',
    es: 'El viento lateral fuerte puede desplazar el coche, y los vehículos altos y ligeros y los remolques lo notan más. Reduce y sujeta bien el volante. Ejemplo: con caravana en un puente ves la señal. Levanta el pie y agarra firme.',
    en: 'Strong side wind can push the car sideways, and tall, light vehicles and trailers are affected most. Slow down and hold the wheel firmly. Example: towing a caravan on a bridge you see the sign. Ease off and grip firmly.' },
  b7_04: {
    sv: 'Siffran är backens lutning i procent: 10 % = 10 meter upp eller ned på 100 meter. Exempel: märket visar 12 % nedför. Välj lägre växel och låt motorn bromsa.',
    es: 'El número es la pendiente en porcentaje: 10 % = 10 metros de subida o bajada cada 100 metros. Ejemplo: la señal marca 12 % de bajada. Pon una marcha corta y deja que frene el motor.',
    en: 'The number is the slope in percent: 10 % = 10 metres up or down per 100 metres. Example: the sign shows 12 % downhill. Pick a lower gear and let the engine brake.' },
  b7_05: {
    sv: 'Märket visar en plats där skidåkare ofta korsar eller är på vägen. Exempel: i fjällen ser du märket nära ett skidspår. Sakta in, någon kan glida ut på vägen.',
    es: 'La señal indica un lugar donde suelen cruzar o estar esquiadores. Ejemplo: en la montaña ves la señal junto a una pista de esquí. Reduce: alguien puede salir deslizándose a la carretera.',
    en: 'The sign marks a place where skiers often cross or are on the road. Example: in the mountains you see the sign near a ski track. Slow down; someone may glide onto the road.' },
  b7_06: {
    sv: 'Stenras: stenar kan ha fallit ned på vägen, särskilt efter regn och tö. Exempel: vid en bergvägg ser du märket. Sakta in och var beredd på en sten bakom kurvan.',
    es: 'Desprendimientos: puede haber piedras en la calzada, sobre todo tras lluvia o deshielo. Ejemplo: junto a una pared de roca ves la señal. Reduce y cuenta con una piedra tras la curva.',
    en: 'Falling rocks: stones may have fallen onto the road, especially after rain and thaw. Example: beside a rock face you see the sign. Slow down and expect a stone round the bend.' },
  b7_07: {
    sv: 'Ojämn väg kan få bilen att studsa och tappa grepp. Sakta in. Exempel: på våren efter tjällossning ser du märket. Kör lugnt så att hjulen hela tiden har kontakt med vägen.',
    es: 'Una vía irregular puede hacer que el coche bote y pierda agarre. Reduce. Ejemplo: en primavera, tras el deshielo, ves la señal. Ve tranquilo para que las ruedas no pierdan el contacto.',
    en: 'An uneven road can make the car bounce and lose grip. Slow down. Example: in spring after the thaw you see the sign. Drive calmly so the wheels stay on the road.' },
  b7_08: {
    sv: 'Märket visar flera farliga kurvor, och åt vilket håll den första går. Exempel: märket visar att första kurvan går åt höger. Sakta in före den och räkna med fler efter.',
    es: 'La señal indica varias curvas peligrosas y hacia dónde va la primera. Ejemplo: la señal muestra que la primera curva es a la derecha. Reduce antes y cuenta con más después.',
    en: 'The sign shows several dangerous bends and which way the first one goes. Example: it shows the first bend goes right. Slow down before it and expect more after.' },
  b11_27: {
    sv: 'Märket varnar för en bro som kan öppnas för båtar. Följ signaler och bommar vid bron. Exempel: vid kanalen blinkar rött vid bron. Stanna, bron ska öppnas.',
    es: 'La señal avisa de un puente que se abre para barcos. Sigue las luces y barreras del puente. Ejemplo: en el canal parpadea un rojo en el puente. Para: van a abrirlo.',
    en: 'The sign warns of a bridge that opens for boats. Follow the signals and barriers at the bridge. Example: at the canal a red light flashes at the bridge. Stop; it is about to open.' },
  b11_28: {
    sv: 'Märket varnar för att vägen slutar rakt ut i vattnet, t.ex. vid en kaj eller färja. Extra viktigt i mörker och dimma. Exempel: en mörk kväll vid hamnen ser du märket. Sakta in ordentligt.',
    es: 'La señal avisa de que la vía termina directamente en el agua, por ejemplo en un muelle o un ferry. Muy importante de noche o con niebla. Ejemplo: una noche oscura en el puerto ves la señal. Frena bien.',
    en: 'The sign warns that the road ends straight into water, for example at a quay or ferry. Especially important in darkness and fog. Example: on a dark evening at the harbour you see the sign. Slow right down.' },
  b11_29: {
    sv: 'Stenskott: stenar kan slungas upp från vägen, t.ex. efter ny beläggning. Låg fart och längre avstånd minskar risken för en spräckt ruta. Exempel: grus ligger på vägen efter arbete. Släpp tillbaka från bilen framför.',
    es: 'Gravilla suelta: las ruedas pueden lanzar piedras, por ejemplo tras asfaltar. Ir despacio y con más distancia reduce el riesgo de romper el parabrisas. Ejemplo: hay grava tras unas obras. Aléjate del coche de delante.',
    en: 'Flying stones: chippings can be thrown up from the road, for example after resurfacing. Low speed and a longer gap reduce the risk of a cracked windscreen. Example: there is loose grit after roadworks. Drop back from the car ahead.' },
  b11_30: {
    sv: 'Triangeln med utropstecken betyder "annan fara", en fara som inget annat märke visar. Tavlan under säger vilken. Exempel: tavlan säger "Svag vägkant". Håll dig från kanten.',
    es: 'El triángulo con signo de exclamación significa "otro peligro", uno que ninguna otra señal muestra. La placa de abajo dice cuál. Ejemplo: la placa dice "Svag vägkant" (borde débil). Mantente lejos del borde.',
    en: 'The triangle with an exclamation mark means "other danger", one no other sign shows. The plate below says what. Example: the plate says "Svag vägkant" (weak edge). Keep away from the edge.' },
  ph_14: {
    sv: 'Utropstecknet betyder "annan fara", och tavlan säger vad: svag vägkant. Kanten kan ge vika om du kör ut på den. Exempel: när du möter en bil på vägen på bilden, sakta in hellre än att köra ut på kanten.',
    es: 'El signo de exclamación es "otro peligro", y la placa dice cuál: borde débil. Puede ceder si te subes a él. Ejemplo: si te cruzas con un coche en la vía de la foto, frena antes que salirte al borde.',
    en: 'The exclamation mark means "other danger", and the plate says which: weak road edge. It can give way if you drive on it. Example: meeting a car on the road in the photo, slow down rather than drive onto the edge.' },
  b5_09: {
    sv: 'Tavlan med "800 m" säger hur långt det är till faran som märket varnar för. Exempel: märket för vägarbete har tavlan 800 m. Du har ungefär en halv minut i 90 innan du är där.',
    es: 'La placa "800 m" indica a qué distancia está el peligro del que avisa la señal. Ejemplo: la señal de obras lleva la placa 800 m. A 90 tienes más o menos medio minuto hasta llegar.',
    en: 'The "800 m" plate tells you how far it is to the danger the sign warns about. Example: the roadworks sign has an 800 m plate. At 90 you have about half a minute before you get there.' },
  b5_10: {
    sv: 'Tavlan visar att det är vanligt med personer med nedsatt syn här. De kanske inte ser din bil. Exempel: nära ett center för synskadade ser du tavlan. Kör extra sakta och var beredd att stanna.',
    es: 'La placa indica que aquí suele haber personas con discapacidad visual. Puede que no vean tu coche. Ejemplo: junto a un centro para personas ciegas ves la placa. Ve muy despacio y listo para parar.',
    en: 'The plate shows people with poor sight are common here. They may not see your car. Example: near a centre for visually impaired people you see the plate. Drive extra slowly and be ready to stop.' },
  b15_07: {
    sv: 'Den gula tavlan med tre svarta prickar betyder att många här har nedsatt hörsel. De hör kanske inte din bil. Exempel: tavlan sitter under märket för gående. Räkna med att någon kliver ut utan att höra dig, och tuta inte i onödan.',
    es: 'La placa amarilla con tres puntos negros indica que aquí hay muchas personas con discapacidad auditiva. Puede que no oigan tu coche. Ejemplo: la placa está bajo la señal de peatones. Cuenta con que alguien cruce sin oírte.',
    en: 'The yellow plate with three black dots means many people here have impaired hearing. They may not hear your car. Example: it sits under the pedestrian warning sign. Expect someone to step out without hearing you.' },
  b9_08: {
    sv: 'LGF-skylten (orange triangel med röd kant) betyder långsamtgående fordon, t.ex. en A-traktor som kör högst 30. Exempel: du kommer ikapp en bil med LGF-skylt. Räkna med att den kör sakta och planera en säker omkörning.',
    es: 'La placa LGF (triángulo naranja con borde rojo) significa vehículo lento, por ejemplo un tractor A que va a 30 como máximo. Ejemplo: alcanzas un coche con LGF. Cuenta con que va despacio y planea un adelantamiento seguro.',
    en: 'The LGF plate (orange triangle with red border) means a slow-moving vehicle, for example an A-tractor doing at most 30. Example: you catch up with a car with the LGF plate. Expect it to be slow and plan a safe overtake.' },
  b12_03: {
    sv: 'Cykelboxen framför stopplinjen är till för cyklister och moped klass II, så att de syns och kommer iväg först. Stanna inte i den med bil. Exempel: vid rött står du vid din stopplinje, bakom rutan med cykeln.',
    es: 'La caja ciclista delante de la línea de detención es para bicis y ciclomotores clase II, para que se vean y salgan primero. No pares dentro con el coche. Ejemplo: en rojo te quedas en tu línea, detrás de la caja con la bici.',
    en: 'The cycle box ahead of the stop line is for cyclists and class II mopeds, so they are seen and get away first. Do not stop in it by car. Example: at a red light you wait at your stop line, behind the box with the bicycle.' },
  b12_04: {
    sv: 'En cykelöverfart målas tillsammans med hajtänder (väjningslinje). De visar att du som kör bil ska väja för cyklisterna där. Exempel: du ser cykelmarkeringar och hajtänder vid en överfart. Stanna för cyklisten.',
    es: 'Un paso ciclista con prioridad se pinta junto con dientes de tiburón (línea de ceda el paso). Indican que tú, en coche, cedes a los ciclistas. Ejemplo: ves marcas de bici y dientes de tiburón. Para por el ciclista.',
    en: 'A cycle crossing is painted together with shark teeth (give-way line). They show that you, driving, give way to cyclists there. Example: you see cycle markings and shark teeth at a crossing. Stop for the cyclist.' },
  b12_18: {
    sv: 'En siffra i en ring målad i körbanan upprepar hastighetsgränsen, här 30. Exempel: på en skolgata ser du 30 i asfalten. Det påminner om att gränsen är 30.',
    es: 'Un número en un círculo pintado en la calzada recuerda el límite de velocidad, aquí 30. Ejemplo: en una calle de colegio ves 30 en el asfalto. Te recuerda que el límite es 30.',
    en: 'A number in a ring painted on the road repeats the speed limit, here 30. Example: on a school street you see 30 on the tarmac. It reminds you the limit is 30.' },
  ph_09: {
    sv: 'Två saker gäller samtidigt: den röda ringen med 60 = högst 60, och den gula romben = du kör på huvudled och har företräde mot sidovägarna. Exempel: en bil kommer från en sidoväg. Den ska väja för dig, men håll ändå koll.',
    es: 'Valen dos cosas a la vez: el círculo rojo con 60 = máximo 60, y el rombo amarillo = vas por vía principal y tienes preferencia sobre las laterales. Ejemplo: viene un coche de una lateral. Debe cederte el paso, pero vigílalo.',
    en: 'Two things apply at once: the red ring with 60 = at most 60, and the yellow diamond = you are on a main road with priority over side roads. Example: a car comes from a side road. It must give way to you, but keep an eye on it.' },
  // ---------- Förbuds- och påbudsmärken (lv 2–3) ----------
  b11_04: {
    sv: 'Märket säger hur högt ett fordon får vara. Är ditt fordon högre får du inte köra där, du fastnar. Exempel: med en hög skåpbil på 3,8 m möter du märket 3,5 m före en viadukt. Ta en annan väg.',
    es: 'La señal indica la altura máxima del vehículo. Si el tuyo es más alto, no puedes pasar: te quedarías encajado. Ejemplo: con una furgoneta de 3,8 m llegas a una señal de 3,5 m antes de un paso inferior. Busca otro camino.',
    en: 'The sign says how tall a vehicle may be. If yours is taller you may not go through; you would get stuck. Example: in a 3.8 m tall van you meet a 3.5 m sign before an underpass. Take another route.' },
  b14_03: {
    sv: 'Märket säger hur brett ett fordon får vara. Din bil är smalare än måttet, så du får köra där, men kör försiktigt eftersom det är trångt. Exempel: märket visar 2,2 m och bilen är 2,1 m med speglar. Kör sakta och mitt i.',
    es: 'La señal indica la anchura máxima. Tu coche es más estrecho, así que puedes pasar, pero con cuidado porque es estrecho. Ejemplo: la señal marca 2,2 m y tu coche mide 2,1 m con espejos. Pasa despacio y centrado.',
    en: 'The sign says how wide a vehicle may be. Your car is narrower than that, so you may drive there, but carefully because it is tight. Example: the sign shows 2.2 m and the car is 2.1 m with mirrors. Go slowly and centrally.' },
  b19_06: {
    sv: 'Längdförbudet gäller alla fordon och fordonståg över den längd som står på märket, inte bara lastbilar. Exempel: bil och husvagn tillsammans är 12 m och märket visar 20 m. Då får ni köra.',
    es: 'La prohibición de longitud vale para todos los vehículos y conjuntos más largos de lo que marca la señal, no solo camiones. Ejemplo: coche y caravana juntos miden 12 m y la señal marca 20 m. Podéis pasar.',
    en: 'The length ban applies to all vehicles and combinations longer than the sign shows, not only lorries. Example: car and caravan together are 12 m and the sign shows 20 m. You may go through.' },
  b19_05: {
    sv: 'Märket för bruttovikt gäller vad fordonet faktiskt väger just nu, inte totalvikten i papperen. Exempel: en lastbil som är tom och väger 9 ton får passera ett 12-tonsmärke, men inte när den är fullastad.',
    es: 'La señal de peso real limita lo que el vehículo pesa en ese momento, no la MMA de los papeles. Ejemplo: un camión vacío de 9 toneladas puede pasar una señal de 12 t, pero no cuando va cargado.',
    en: 'The gross weight sign limits what the vehicle actually weighs right now, not the maximum mass on paper. Example: an empty lorry weighing 9 tonnes may pass a 12-tonne sign, but not when fully loaded.' },
  b17_06: {
    sv: 'Märket begränsar hur mycket fordon och fordonståg får väga. 30 ton är mycket, mest för tunga lastbilar. Exempel: en vanlig bil med släp väger runt 2–3 ton och är långt under gränsen.',
    es: 'La señal limita cuánto pueden pesar el vehículo o el conjunto. 30 toneladas es mucho, sobre todo pensado para camiones. Ejemplo: un coche con remolque pesa unas 2–3 toneladas, muy por debajo.',
    en: 'The sign limits how much vehicles and combinations may weigh. 30 tonnes is a lot, mainly aimed at heavy lorries. Example: an ordinary car with a trailer weighs around 2–3 tonnes, well below.' },
  b19_16: {
    sv: 'Tavlan under märket säger att förbudet bara gäller fordon med totalvikt över det angivna, här 3,5 ton. Exempel: din personbil har totalvikt 1,9 ton. Förbudet gäller inte dig.',
    es: 'La placa bajo la señal indica que la prohibición solo vale para vehículos con MMA superior a la indicada, aquí 3,5 t. Ejemplo: tu turismo tiene 1,9 t de MMA. No va contigo.',
    en: 'The plate under the sign says the ban only applies to vehicles with a maximum mass above the figure, here 3.5 tonnes. Example: your car is rated 1.9 tonnes. The ban does not apply to you.' },
  b19_07: {
    sv: 'Märket med lastbil gäller tung lastbil, alltså totalvikt över 3,5 ton. En lätt lastbil omfattas inte om ingen tavla säger det. Exempel: din skåpbil har totalvikt 3,2 ton. Du får köra in.',
    es: 'La señal del camión es para camiones pesados, es decir, de más de 3,5 t de MMA. Una camioneta ligera no está incluida si ninguna placa lo dice. Ejemplo: tu furgoneta tiene 3,2 t de MMA. Puedes entrar.',
    en: 'The lorry sign applies to heavy lorries, meaning a maximum mass over 3.5 tonnes. A light van is not covered unless a plate says so. Example: your van is rated 3.2 tonnes. You may drive in.' },
  b14_01: {
    sv: 'Märket förbjuder motorfordon med fler än två hjul. En motorcykel har två, så den får köra. Exempel: bilar får inte köra in på gatan, men du på motorcykel får.',
    es: 'La señal prohíbe vehículos de motor de más de dos ruedas. Una moto tiene dos, así que puede pasar. Ejemplo: los coches no pueden entrar en la calle, pero tú en moto sí.',
    en: 'The sign bans motor vehicles with more than two wheels. A motorcycle has two, so it may go. Example: cars may not enter the street, but you on a motorcycle may.' },
  b14_02: {
    sv: 'Märket förbjuder fordon med släp av andra slag än släpkärra eller påhängsvagn. En vanlig släpkärra omfattas bara om en tavla säger det. Exempel: du drar en liten släpkärra och ingen tavla finns. Du får köra.',
    es: 'La señal prohíbe vehículos con remolques que no sean remolque ligero de un eje (släpkärra) o semirremolque. Un remolque pequeño normal solo está incluido si una placa lo dice. Ejemplo: llevas un remolque pequeño y no hay placa. Puedes pasar.',
    en: 'The sign bans vehicles with trailers other than a small trailer (släpkärra) or semi-trailer. An ordinary small trailer is only covered if a plate says so. Example: you tow a small trailer and there is no plate. You may go.' },
  b11_10: {
    sv: 'Märket förbjuder cykel och moped klass II. Gäller det också moped klass I står det på en tavla. Exempel: du cyklar och ser märket före en tunnel. Ta en annan väg.',
    es: 'La señal prohíbe bicis y ciclomotores clase II. Si también incluye la clase I, lo dirá una placa. Ejemplo: vas en bici y ves la señal antes de un túnel. Busca otro camino.',
    en: 'The sign bans bicycles and class II mopeds. If it also covers class I mopeds a plate says so. Example: you are cycling and see the sign before a tunnel. Take another route.' },
  b11_11: {
    sv: 'Märket förbjuder alla motorfordon utom moped klass II. Bilar får alltså inte köra där. Exempel: en väg genom ett naturområde har märket. Du får cykla eller gå, men inte köra bil.',
    es: 'La señal prohíbe todos los vehículos de motor salvo los ciclomotores clase II. Los coches no pueden entrar. Ejemplo: un camino por un espacio natural tiene la señal. Puedes ir en bici o andando, pero no en coche.',
    en: 'The sign bans all motor vehicles except class II mopeds. So cars may not drive there. Example: a road through a nature area has the sign. You may cycle or walk, but not drive.' },
  b20_01: {
    sv: 'Märket förbjuder motorcykel och moped klass I. EU-mopeden omfattas alltså. Exempel: du kör EU-moped och ser märket vid ett bostadsområde. Kör en annan väg.',
    es: 'La señal prohíbe motos y ciclomotores clase I. Tu ciclomotor clase I está incluido. Ejemplo: vas en ciclomotor clase I y ves la señal en una urbanización. Ve por otro camino.',
    en: 'The sign bans motorcycles and class I mopeds. So the EU moped is covered. Example: you ride a class I moped and see the sign at a housing area. Take another route.' },
  b19_09: {
    sv: 'Märket förbjuder moped klass II. Ska det gälla klass I också står det på en tavla. Exempel: du kör EU-moped (klass I) och ingen tavla finns. Du får köra.',
    es: 'La señal prohíbe ciclomotores clase II. Si vale también para la clase I, lo indica una placa. Ejemplo: llevas un ciclomotor clase I y no hay placa. Puedes pasar.',
    en: 'The sign bans class II mopeds. If it should cover class I too, a plate says so. Example: you ride a class I moped and there is no plate. You may go.' },
  b19_08: {
    sv: 'Märket förbjuder traktor a och motorredskap klass II. En A-traktor räknas som traktor a. Exempel: du kör A-traktor och ser märket. Du får inte köra där.',
    es: 'La señal prohíbe el tractor a y la maquinaria clase II. Un tractor A cuenta como tractor a. Ejemplo: conduces un tractor A y ves la señal. No puedes pasar.',
    en: 'The sign bans tractor a and class II motor implements. An A-tractor counts as a tractor a. Example: you drive an A-tractor and see the sign. You may not go there.' },
  b19_04: {
    sv: 'Dubbdäcksförbudet gäller motorfordon med dubbdäck, men inte moped klass II om ingen tavla säger det. Exempel: du kör en liten moped klass II med dubbar och ingen tavla finns. Du får köra in.',
    es: 'La prohibición de clavos vale para vehículos de motor con clavos, pero no para ciclomotores clase II si no lo dice una placa. Ejemplo: llevas un ciclomotor clase II con clavos y no hay placa. Puedes entrar.',
    en: 'The studded-tyre ban applies to motor vehicles with studs, but not class II mopeds unless a plate says so. Example: you ride a class II moped with studs and there is no plate. You may drive in.' },
  b17_03: {
    sv: 'Märket förbjuder fordon med farligt gods, de som har orange skyltar. Exempel: en tankbil med orange skyltar ska förbi en tunnel med märket. Den får inte köra in, den tar en annan väg.',
    es: 'La señal prohíbe vehículos con mercancías peligrosas, los que llevan paneles naranjas. Ejemplo: un camión cisterna con paneles naranjas llega a un túnel con la señal. No puede entrar y busca otra ruta.',
    en: 'The sign bans vehicles carrying dangerous goods, the ones with orange plates. Example: a tanker with orange plates reaches a tunnel with the sign. It may not enter and takes another route.' },
  b17_04: {
    sv: 'Märket med pil gäller bara fordon med farligt gods (orange skyltar). Du med vanlig bil behöver inte följa pilen. Exempel: pilen säger höger för farligt gods, men du ska rakt fram. Kör rakt fram.',
    es: 'Esta señal con flecha solo vale para vehículos con mercancías peligrosas (paneles naranjas). Con un coche normal no tienes que seguirla. Ejemplo: la flecha dice derecha para mercancías peligrosas, pero tú vas recto. Sigue recto.',
    en: 'This arrow sign only applies to vehicles with dangerous goods (orange plates). In an ordinary car you need not follow it. Example: the arrow says right for dangerous goods, but you are going straight. Go straight.' },
  b17_05: {
    sv: 'Det orange märket med lastbil visar en rekommenderad väg för fordon med farligt gods. Det är en vägvisning, inget förbud. Exempel: en lastbil med orange skyltar följer de här skyltarna runt stadskärnan.',
    es: 'La señal naranja con camión indica la ruta recomendada para mercancías peligrosas. Es una indicación, no una prohibición. Ejemplo: un camión con paneles naranjas sigue estas señales para rodear el centro.',
    en: 'The orange sign with a lorry shows a recommended route for vehicles with dangerous goods. It is guidance, not a ban. Example: a lorry with orange plates follows these signs round the city centre.' },
  b17_11: {
    sv: 'Märket förbjuder fordon som dras av djur, t.ex. häst och vagn. Ridning förbjuds med ett annat märke. Exempel: du rider och ser märket. Du får fortsätta, men inte med häst och vagn.',
    es: 'La señal prohíbe vehículos tirados por animales, como un carro de caballos. Montar a caballo se prohíbe con otra señal. Ejemplo: vas a caballo y ves la señal. Puedes seguir, pero no con un carro.',
    en: 'The sign bans animal-drawn vehicles, like a horse and cart. Riding is banned by a different sign. Example: you are riding and see the sign. You may carry on, but not with a cart.' },
  b17_13: {
    sv: 'Märket förbjuder terrängmotorfordon, och en snöskoter är ett sådant. Exempel: på vintern vill du köra skoter längs en väg med märket. Det får du inte.',
    es: 'La señal prohíbe vehículos todoterreno de motor, y una moto de nieve lo es. Ejemplo: en invierno quieres ir en moto de nieve por un camino con la señal. No puedes.',
    en: 'The sign bans off-road motor vehicles, and a snowmobile is one. Example: in winter you want to ride a snowmobile along a road with the sign. You may not.' },
  b17_12: {
    sv: 'Märket visar en led för terrängfordon som skoter, men gående får också vara där. Exempel: du går på en vinterpromenad längs skoterleden. Det är tillåtet, men gå åt sidan när en skoter kommer.',
    es: 'La señal indica una ruta para vehículos todoterreno como motos de nieve, pero también pueden ir peatones. Ejemplo: paseas en invierno por la ruta de motos de nieve. Está permitido, pero apártate cuando venga una.',
    en: 'The sign shows a route for off-road vehicles like snowmobiles, but pedestrians may use it too. Example: you take a winter walk along the snowmobile route. That is allowed, but step aside when one comes.' },
  b11_12: {
    sv: 'Märket visar en gemensam bana för gående och cyklister. Moped klass II får köra där om ingen tavla förbjuder det. Exempel: du kör moped klass II på banan. Kör sakta och visa hänsyn mot de gående.',
    es: 'La señal indica una vía compartida para peatones y ciclistas. Los ciclomotores clase II pueden circular si ninguna placa lo prohíbe. Ejemplo: vas en ciclomotor clase II por ella. Ve despacio y con respeto a los peatones.',
    en: 'The sign shows a shared path for pedestrians and cyclists. Class II mopeds may use it unless a plate forbids it. Example: you ride a class II moped on it. Go slowly and be considerate to pedestrians.' },
  b11_13: {
    sv: 'Märket visar en delad bana. Symbolernas placering på märket visar vilken sida som är för vem. Exempel: gubben står till vänster på märket, så du som går håller dig på vänstra delen.',
    es: 'La señal indica una vía dividida. La posición de los símbolos dice qué lado es para quién. Ejemplo: el peatón está a la izquierda en la señal, así que tú, a pie, vas por la parte izquierda.',
    en: 'The sign shows a split path. Where the symbols sit on the sign shows which side is for whom. Example: the walking figure is on the left, so on foot you keep to the left part.' },
  b15_08: {
    sv: 'Tavlan med två pilspetsar mot varandra visar hur bred passagen är. Exempel: tavlan visar 3,5 m vid en smal bro. Din bil får plats, men möter du en lastbil kan ni inte passera samtidigt.',
    es: 'La placa con dos puntas de flecha enfrentadas indica la anchura libre del paso. Ejemplo: la placa marca 3,5 m en un puente estrecho. Tu coche cabe, pero con un camión de frente no cabéis los dos a la vez.',
    en: 'The plate with two arrowheads pointing at each other shows how wide the passage is. Example: it shows 3.5 m at a narrow bridge. Your car fits, but you and a lorry cannot pass at the same time.' },
  b20_02: {
    sv: 'Tullmärket betyder att du ska stanna vid stopplinjen för tullkontroll, även om ingen syns till. Exempel: vid gränsen till Norge finns märket och en linje. Stanna vid linjen även om ingen tulltjänsteman syns till.',
    es: 'La señal de aduana significa que debes parar en la línea para el control aduanero, aunque no se vea a nadie. Ejemplo: en la frontera con Noruega hay la señal y una línea. Para en la línea aunque no se vea a ningún agente.',
    en: 'The customs sign means you must stop at the stop line for customs, even if nobody is visible. Example: at the Norwegian border there is the sign and a line. Stop at the line even if no customs officer is in sight.' },
  // ---------- Förbud, påbud, linjer, vägvisning (lv 3) ----------
  q17: {
    sv: 'Röd rund skylt med vitt streck = du får inte köra in här. Ofta är det den "fel" änden av en enkelriktad gata. Exempel: du ser märket vid en gata som GPS:en vill att du ska ta. Kör inte in, leta en annan väg.',
    es: 'Señal redonda roja con una franja blanca = prohibido entrar. A menudo es el extremo "equivocado" de una calle de sentido único. Ejemplo: ves la señal en la calle por la que te manda el GPS. No entres; busca otro camino.',
    en: 'Round red sign with a white bar = no entry for vehicles. It is often the "wrong" end of a one-way street. Example: you see the sign on the street your satnav wants you to take. Do not enter; find another way.' },
  q24: {
    sv: 'Enkelriktat betyder att alla kör åt samma håll, i pilens riktning. Exempel: du ser den blå skylten med pil åt höger vid en gata. Där får du bara köra åt höger, inte mot pilen.',
    es: 'Sentido único significa que todos van en la misma dirección, la de la flecha. Ejemplo: ves la señal azul con flecha a la derecha en una calle. Solo puedes ir hacia la derecha, no contra la flecha.',
    en: 'One-way means everyone drives in the same direction, the way the arrow points. Example: you see the blue sign with an arrow to the right at a street. You may only go that way, not against the arrow.' },
  q18: {
    sv: 'Siffran i den röda ringen är det högsta du får köra, inte en fart du måste hålla. I regn eller dimma kör du långsammare. Exempel: skylten visar 70, men det regnar kraftigt. Kör kanske 50–60.',
    es: 'El número en el círculo rojo es lo máximo que puedes ir, no la velocidad obligatoria. Con lluvia o niebla vas más despacio. Ejemplo: la señal marca 70, pero llueve mucho. Ve quizá a 50 o 60.',
    en: 'The number in the red ring is the most you may do, not a speed you must hold. In rain or fog you go slower. Example: the sign shows 70 but it is pouring. Maybe do 50–60.' },
  q19: {
    sv: 'Ett rött snedstreck = parkering förbjuden. Du får stanna kort för att någon kliver i eller ur, eller för att lasta, men inte lämna bilen. Exempel: du släpper av mormor vid skylten. Det går bra, men parkera någon annanstans.',
    es: 'Una raya roja = prohibido aparcar. Puedes parar un momento para que alguien suba o baje, o para cargar, pero no dejar el coche. Ejemplo: dejas a la abuela junto a la señal. Está bien, pero aparca en otro sitio.',
    en: 'One red slash = no parking. You may stop briefly for someone to get in or out, or to load, but not leave the car. Example: you drop grandma off by the sign. Fine, but park somewhere else.' },
  q20: {
    sv: 'Ett rött kryss = du får varken stanna eller parkera, inte ens för att släppa av någon. Bara om trafiken tvingar dig, t.ex. i kö. Exempel: kompisen vill hoppa ur vid krysset. Kör vidare till en tillåten plats.',
    es: 'Un aspa roja = ni parar ni aparcar, ni siquiera para dejar a alguien. Solo si el tráfico te obliga, por ejemplo en una cola. Ejemplo: tu amigo quiere bajarse junto a la señal del aspa. Sigue hasta un sitio permitido.',
    en: 'A red cross = no stopping and no parking, not even to drop someone off. Only if traffic forces you, for example in a queue. Example: your friend wants to hop out at the cross sign. Drive on to an allowed place.' },
  q21: {
    sv: 'I Sverige kör man moturs i rondellen: mitten är hela tiden på din vänstra sida. Exempel: du kör in i rondellen. Sväng höger in och kör runt med ön till vänster tills du ska av.',
    es: 'En Suecia se gira en sentido contrario a las agujas del reloj: el centro siempre a tu izquierda. Ejemplo: entras en la rotonda. Gira a la derecha al entrar y rodea con la isleta a tu izquierda hasta tu salida.',
    en: 'In Sweden you go anticlockwise round a roundabout: the centre is always on your left. Example: you enter the roundabout. Turn right into it and go round with the island on your left until your exit.' },
  q22: {
    sv: 'Blå runda skyltar är påbud: de säger vad du måste göra. Röda runda säger vad du inte får göra. Exempel: en blå rund skylt med pil rakt fram betyder att du måste köra rakt fram.',
    es: 'Las señales redondas azules son de obligación: dicen lo que tienes que hacer. Las redondas rojas dicen lo que no puedes hacer. Ejemplo: una señal azul redonda con flecha recta significa que tienes que seguir recto.',
    en: 'Round blue signs are mandatory: they say what you must do. Round red ones say what you must not do. Example: a round blue sign with a straight arrow means you must go straight on.' },
  q23: {
    sv: 'Märket förbjuder sväng till vänster i korsningen där det står. Exempel: du ska till vänster men ser märket. Kör rakt fram och hitta en annan väg, t.ex. tre högersvängar runt kvarteret.',
    es: 'La señal prohíbe girar a la izquierda en ese cruce. Ejemplo: querías girar a la izquierda pero ves la señal. Sigue recto y busca otro camino, por ejemplo tres giros a la derecha alrededor de la manzana.',
    en: 'The sign bans turning left at the junction where it stands. Example: you wanted to turn left but see the sign. Go straight on and find another way, for example three right turns round the block.' },
  b3_11: {
    sv: 'Märket förbjuder U-sväng, alltså att vända i korsningen. Exempel: du märker att du kör åt fel håll. Kör vidare och vänd på ett lämpligt och tillåtet ställe.',
    es: 'La señal prohíbe el cambio de sentido en el cruce. Ejemplo: te das cuenta de que vas en dirección contraria. Sigue y da la vuelta en un sitio adecuado y permitido.',
    en: 'The sign bans U-turns at the junction. Example: you realise you are going the wrong way. Drive on and turn round somewhere suitable and allowed.' },
  b3_09: {
    sv: 'Märket förbjuder omkörning av motorfordon tills ett märke säger att förbudet slutar (eller tavlans sträcka tar slut). Exempel: på en kurvig väg ser du märket. Ligg kvar bakom bilen framför tills förbudet upphör.',
    es: 'La señal prohíbe adelantar a vehículos de motor hasta que otra señal indique el fin (o acabe el tramo de la placa). Ejemplo: en una carretera con curvas ves la señal. Quédate detrás del coche de delante hasta que termine.',
    en: 'The sign bans overtaking motor vehicles until a sign ends the ban (or the plate’s distance runs out). Example: on a winding road you see the sign. Stay behind the car ahead until the ban ends.' },
  b3_10: {
    sv: 'Omkörningsförbudet gäller främst motorfordon. En cyklist får du köra om, men bara om det kan ske säkert. Exempel: förbudet gäller och en cyklist är framför dig. Kör förbi med stort avstånd när du ser att vägen är fri.',
    es: 'La prohibición de adelantar es sobre todo para vehículos de motor. A un ciclista puedes adelantarlo, pero solo si es seguro. Ejemplo: rige la prohibición y hay un ciclista delante. Pásale con mucho espacio cuando veas la vía libre.',
    en: 'The overtaking ban mainly covers motor vehicles. You may pass a cyclist, but only when it is safe. Example: the ban applies and a cyclist is ahead. Pass with a wide gap when you can see the road is clear.' },
  b2_20: {
    sv: 'En heldragen linje får du normalt inte köra över. Undantag finns, t.ex. in till en tomt eller förbi ett hinder, med särskild försiktighet. Exempel: en trasig bil står på din sida. Du får försiktigt passera över linjen när vägen är fri.',
    es: 'Una línea continua normalmente no se puede pisar ni cruzar. Hay excepciones, por ejemplo para entrar en una finca o rodear un obstáculo, con especial cuidado. Ejemplo: hay un coche averiado en tu lado. Puedes cruzar la línea con cuidado cuando la vía esté libre.',
    en: 'You normally may not cross a solid line. There are exceptions, for example turning into a property or passing an obstacle, with special care. Example: a broken-down car is on your side. You may carefully cross the line when the road is clear.' },
  b2_21: {
    sv: 'Ett spärrområde (sneda streck) får du inte köra på, inte ens med ett hjul. Det skiljer ofta körfält åt. Exempel: vid en avfart finns sneda streck mellan fälten. Kör inte över dem för att hinna av.',
    es: 'En una zona cebreada (rayas oblicuas) no puedes entrar, ni con una rueda. Suele separar carriles. Ejemplo: en una salida hay rayas oblicuas entre carriles. No las cruces para llegar a la salida.',
    en: 'You may not drive on a hatched area (diagonal stripes), not even with one wheel. It often separates lanes. Example: at an exit there are diagonal stripes between the lanes. Do not cross them to make the exit.' },
  b2_22: {
    sv: 'En varningslinje har långa streck och korta mellanrum. Den säger: olämpligt att korsa nu, och kanske kommer en heldragen linje snart. Exempel: du tänkte köra om men ser varningslinjen. Vänta.',
    es: 'Una línea de aviso tiene trazos largos y huecos cortos. Dice: no conviene cruzar ahora, y quizá pronto venga una continua. Ejemplo: ibas a adelantar pero ves la línea de aviso. Espera.',
    en: 'A warning line has long dashes and short gaps. It says: not a good place to cross, and a solid line may be coming. Example: you were about to overtake but see the warning line. Wait.' },
  b2_25: {
    sv: 'Gula markeringar används vid tillfälliga arbeten och gäller före de vita. Exempel: vid ett vägarbete går gula linjer snett över de gamla vita. Följ de gula.',
    es: 'Las marcas amarillas se usan en obras temporales y valen por encima de las blancas. Ejemplo: en unas obras las líneas amarillas cruzan en diagonal las blancas antiguas. Sigue las amarillas.',
    en: 'Yellow markings are used for temporary works and override the white ones. Example: at roadworks yellow lines run diagonally across the old white ones. Follow the yellow ones.' },
  b2_26: {
    sv: 'Färgen på vägvisaren visar vilken sorts väg: grönt = motorväg eller motortrafikled, blått = vanlig allmän väg, brunt = turistmål. Exempel: du ser en grön skylt mot Göteborg. Den leder ut på motorvägen.',
    es: 'El color de la señal indica el tipo de vía: verde = autopista o motortrafikled, azul = carretera normal, marrón = destino turístico. Ejemplo: ves una señal verde hacia Gotemburgo. Te lleva a la autopista.',
    en: 'The sign colour shows the kind of road: green = motorway or expressway, blue = ordinary public road, brown = tourist destination. Example: you see a green sign to Gothenburg. It leads onto the motorway.' },
  b2_27: {
    sv: 'Gul botten med röd kant visar vägen till eller längs en enskild väg. Exempel: en sådan skylt pekar mot en sommarstugeby.',
    es: 'Fondo amarillo con borde rojo indica el camino hacia o por una vía privada. Ejemplo: una señal así apunta a un grupo de casas de veraneo.',
    en: 'Yellow background with a red border points to or along a private road. Example: such a sign points to a group of summer cottages.' },
  b2_28: {
    sv: 'Orange skyltar med svart text visar en tillfällig omledning, t.ex. vid ett vägarbete. Exempel: vägen är avstängd och orange skyltar visar en annan väg. Följ dem.',
    es: 'Las señales naranjas con texto negro indican un desvío temporal, por ejemplo por obras. Ejemplo: la carretera está cortada y unas señales naranjas indican otro camino. Síguelas.',
    en: 'Orange signs with black text show a temporary diversion, for example for roadworks. Example: the road is closed and orange signs show another way. Follow them.' },
  b5_11: {
    sv: 'Vit botten med svart text leder till lokala mål, t.ex. sjukhus, skolor och idrottsplatser i en tätort. Exempel: i stan följer du en vit skylt mot "Sjukhus".',
    es: 'Fondo blanco con texto negro lleva a destinos locales, como hospitales, colegios o polideportivos dentro del pueblo. Ejemplo: en la ciudad sigues una señal blanca hacia "Sjukhus" (hospital).',
    en: 'White background with black text leads to local destinations, such as hospitals, schools and sports grounds in town. Example: in town you follow a white sign to "Sjukhus" (hospital).' },
  b5_12: {
    sv: 'Brun botten med vit text leder till turistmål, som sevärdheter och naturområden. Exempel: på semestern följer du en brun skylt till ett slott.',
    es: 'Fondo marrón con texto blanco lleva a destinos turísticos, como monumentos y espacios naturales. Ejemplo: en vacaciones sigues una señal marrón hasta un castillo.',
    en: 'Brown background with white text leads to tourist destinations, like sights and nature areas. Example: on holiday you follow a brown sign to a castle.' },
  b3_12: {
    sv: 'Blått runt märke med cykel = påbjuden cykelbana, för cyklister och normalt moped klass II. Bilar får inte köra där. Exempel: du cyklar och ser märket. Där ska du cykla, inte på bilvägen bredvid.',
    es: 'Señal redonda azul con bici = carril bici obligatorio, para ciclistas y normalmente ciclomotores clase II. Los coches no pueden entrar. Ejemplo: vas en bici y ves la señal. Tienes que ir por ahí, no por la calzada.',
    en: 'Round blue sign with a bicycle = mandatory cycle track, for cyclists and normally class II mopeds. Cars may not use it. Example: you are cycling and see the sign. Ride there, not on the road beside it.' },
  b3_13: {
    sv: 'Blått runt märke med gående = gångbana, bara för gående. Ett övergångsställe har i stället en blå fyrkantig skylt. Exempel: en stig i parken har det runda märket. Där får du inte cykla.',
    es: 'Señal redonda azul con un peatón = senda peatonal, solo para peatones. Un paso de peatones lleva en cambio una señal azul cuadrada. Ejemplo: un camino del parque tiene la señal redonda. No puedes ir en bici.',
    en: 'Round blue sign with a pedestrian = footpath, only for pedestrians. A zebra crossing has a square blue sign instead. Example: a path in the park has the round sign. You may not cycle there.' },
  b7_09: {
    sv: 'Blått runt märke med pil = du får bara köra åt pilens håll. Exempel: vid korsningen visar märket en pil rakt fram. Du får inte svänga, varken höger eller vänster.',
    es: 'Señal redonda azul con flecha = solo puedes ir hacia donde indica. Ejemplo: en el cruce la señal muestra una flecha recta. No puedes girar ni a la derecha ni a la izquierda.',
    en: 'Round blue sign with an arrow = you may only go the way it points. Example: at the junction the sign shows an arrow straight ahead. You may not turn right or left.' },
  b7_10: {
    sv: 'Märket på en refug visar på vilken sida du ska passera, här till höger. Exempel: en refug mitt i vägen har märket med pil snett nedåt höger. Kör på höger sida om refugen.',
    es: 'La señal en una isleta indica por qué lado pasar, aquí por la derecha. Ejemplo: una isleta en medio de la vía tiene la señal con flecha hacia abajo a la derecha. Pasa por la derecha.',
    en: 'The sign on a traffic island shows which side to pass, here the right. Example: an island in the middle of the road has the sign with an arrow down to the right. Keep to the right of it.' },
  ph_07: {
    sv: 'Det blå runda märket med vit pil snett nedåt höger betyder: passera på den sidan. Exempel: vid vägarbetet på bilden kör du till höger om märket, även om det ser ut att finnas plats till vänster.',
    es: 'La señal redonda azul con flecha blanca hacia abajo a la derecha significa: pasa por ese lado. Ejemplo: en las obras de la foto pasas a la derecha de la señal, aunque parezca que hay sitio a la izquierda.',
    en: 'The round blue sign with a white arrow pointing down to the right means: pass on that side. Example: at the roadworks in the photo you keep right of the sign, even if there seems to be room on the left.' },
  b3_14: {
    sv: 'När motorvägen börjar gäller 110, om inget annat står. Ibland är det skyltat 120 eller lägre. Exempel: du kör upp på motorvägen och ser ingen hastighetsskylt. Högst 110.',
    es: 'Al empezar la autopista el límite es 110 si no se indica otra cosa. A veces hay señales de 120 o menos. Ejemplo: entras en la autopista y no ves señal de velocidad. Como máximo 110.',
    en: 'When the motorway starts the limit is 110 unless signed otherwise. Sometimes it is signed 120 or lower. Example: you join the motorway and see no speed sign. At most 110.' },
  b3_15: {
    sv: 'Motorvägen tar slut. Nu kan det komma korsningar, mötande trafik och lägre hastighet. Exempel: efter märket ser du en 80-skylt. Sakta in och räkna med vanliga vägregler.',
    es: 'Se acaba la autopista. Ahora puede haber cruces, tráfico de frente y menos velocidad. Ejemplo: tras la señal ves un 80. Reduce y cuenta con las normas de carretera normal.',
    en: 'The motorway ends. Now there may be junctions, oncoming traffic and lower speeds. Example: after the sign you see an 80 sign. Slow down and expect ordinary road rules.' },
  b3_16: {
    sv: 'Motortrafikled: som en enklare motorväg. Bara snabba motorfordon, och du får inte vända, backa eller stanna utanför markerade platser. Ofta finns mötande trafik. Exempel: du missar avfarten. Kör vidare till nästa.',
    es: 'Motortrafikled: como una autopista sencilla. Solo vehículos rápidos, y no puedes dar la vuelta, ir marcha atrás ni parar fuera de los sitios marcados. A menudo hay tráfico de frente. Ejemplo: te pasas la salida. Sigue hasta la siguiente.',
    en: 'Expressway (motortrafikled): like a simpler motorway. Only fast motor vehicles, and no turning, reversing or stopping outside marked places. There is often oncoming traffic. Example: you miss your exit. Drive on to the next.' },
  b3_17: {
    sv: 'Gångfartsområde: du kör lika sakta som någon går, de gående har företräde och du parkerar bara i markerade rutor. Exempel: du kör in på ett torg med märket. Rulla i promenadtakt och släpp fram folk.',
    es: 'Zona a paso de peatón: vas tan despacio como alguien andando, los peatones tienen preferencia y solo aparcas en plazas marcadas. Ejemplo: entras en una plaza con la señal. Avanza a ritmo de paseo y deja pasar a la gente.',
    en: 'Walking-speed area: you drive as slowly as someone walks, pedestrians have priority and you only park in marked bays. Example: you drive into a square with the sign. Roll at walking pace and let people pass.' },
  b3_18: {
    sv: 'Återvändsväg betyder att vägen inte leder vidare. Du måste vända och köra tillbaka samma väg. Exempel: GPS:en vill att du kör in på en gata med märket. Kolla kartan, där kommer du inte igenom.',
    es: 'Calle sin salida: la vía no continúa. Tienes que dar la vuelta y volver por donde viniste. Ejemplo: el GPS te manda por una calle con la señal. Mira el mapa: por ahí no hay salida.',
    en: 'Dead end means the road does not lead on. You have to turn round and come back. Example: your satnav sends you into a street with the sign. Check the map; you cannot get through there.' },
  b3_19: {
    sv: 'Mötesplatsen är en breddning på en smal väg där bilar kan mötas eller släppa förbi snabbare trafik. Parkera inte där. Exempel: en bil kommer emot dig på en smal grusväg. Den som är närmast mötesplatsen kör in där.',
    es: 'El apartadero es un ensanche en una vía estrecha donde los coches pueden cruzarse o dejar pasar a los más rápidos. No aparques ahí. Ejemplo: viene un coche de frente en un camino estrecho. El que está más cerca del apartadero se mete en él.',
    en: 'A passing place is a widening on a narrow road where cars can meet or let faster traffic by. Do not park there. Example: a car is coming towards you on a narrow gravel road. Whoever is nearest the passing place pulls into it.' },
  b5_02: {
    sv: 'Tavlan "3,5 t" under ett förbudsmärke betyder att förbudet bara gäller fordon som är tyngre än så. Exempel: under förbudsmärket står 3,5 t. Din vanliga bil är lättare, så du får köra.',
    es: 'La placa "3,5 t" bajo una señal de prohibición significa que solo afecta a vehículos más pesados. Ejemplo: bajo la prohibición pone 3,5 t. Tu coche normal pesa menos, así que puedes pasar.',
    en: 'The "3.5 t" plate under a prohibition sign means the ban only applies to vehicles heavier than that. Example: the plate under the ban says 3.5 t. Your ordinary car is lighter, so you may go.' },
  b5_03: {
    sv: 'En symboltavla begränsar märket till det som bilden visar. Lastbilssymbol = märket gäller bara lastbilar. Exempel: ett parkeringsförbud har en lastbilstavla. Med personbil får du parkera där.',
    es: 'Una placa con símbolo limita la señal a lo que muestra el dibujo. Símbolo de camión = solo para camiones. Ejemplo: una prohibición de aparcar lleva placa de camión. Con un turismo puedes aparcar.',
    en: 'A symbol plate limits the sign to what the picture shows. Lorry symbol = the sign only applies to lorries. Example: a no-parking sign has a lorry plate. In a car you may park there.' },
  b5_08: {
    sv: 'Pilen på tavlan visar åt vilket håll faran finns. Exempel: under märket för vägarbete pekar en pil åt höger. Vägarbetet är på vägen till höger i korsningen.',
    es: 'La flecha de la placa indica hacia dónde está el peligro. Ejemplo: bajo la señal de obras hay una flecha a la derecha. Las obras están en la vía de la derecha del cruce.',
    en: 'The arrow on the plate shows which way the danger is. Example: under the roadworks sign an arrow points right. The works are on the road to the right at the junction.' },
  ph_17: {
    sv: 'Däcket med dubbar i en röd ring betyder förbud mot motorfordon med dubbdäck på gatan (utom moped klass II). Exempel: på vintern har du dubbdäck och ska till Hornsgatan. Ta en annan väg.',
    es: 'La rueda con clavos dentro de un círculo rojo prohíbe vehículos de motor con neumáticos de clavos en esa calle (salvo ciclomotores clase II). Ejemplo: en invierno llevas clavos y vas a Hornsgatan. Ve por otra calle.',
    en: 'The studded tyre in a red ring bans motor vehicles with studded tyres on that street (except class II mopeds). Example: in winter you have studs and are heading to Hornsgatan. Take another street.' },
  // ---------- Nyare situationer och övriga ----------
  b21_01: {
    sv: 'Din bil får inte stå så att den döljer ett vägmärke för andra. Exempel: din höga skåpbil skymmer väjningsmärket. Någon kan köra ut utan att veta att de ska väja. Flytta bilen.',
    es: 'Tu coche no puede quedarse tapando una señal a los demás. Ejemplo: tu furgoneta alta tapa el ceda el paso. Alguien podría salir sin saber que debe ceder. Mueve el coche.',
    en: 'Your car must not stand where it hides a road sign from others. Example: your tall van hides the give-way sign. Someone could pull out not knowing they must give way. Move the car.' },
  b21_02: {
    sv: 'Du får inte parkera så att en annan bil blir instängd, inte ens en kort stund. Exempel: grannen kanske måste åka till jobbet just den kvarten. Ställ bilen där ingen blockeras.',
    es: 'No puedes aparcar dejando encerrado a otro coche, ni siquiera un rato. Ejemplo: quizá el vecino tenga que irse a trabajar justo en ese cuarto de hora. Deja el coche donde no bloquee a nadie.',
    en: 'You may not park so another car is shut in, not even briefly. Example: the neighbour might need to leave for work in exactly that quarter of an hour. Park where nobody is blocked.' },
  b21_03: {
    sv: 'Kör inte fram om du blir stående på övergångsstället. Då måste de gående gå runt din bil, ut i trafiken. Exempel: kön har stannat precis efter övergångsstället. Vänta före det.',
    es: 'No avances si te vas a quedar parado encima del paso de peatones. Los peatones tendrían que rodear tu coche por la calzada. Ejemplo: la cola se ha parado justo después del paso. Espera antes.',
    en: 'Do not move up if you will end up stopped on the crossing. Pedestrians would have to walk round your car into traffic. Example: the queue has stopped just past the crossing. Wait before it.' },
  b21_04: {
    sv: 'När du kör ut ur rondellen och det finns en cykelpassage utan signaler ska du köra sakta och låta cyklister som är ute på eller ska ut på den passera. Exempel: en cyklist närmar sig passagen i utfarten. Sakta in och låt hen cykla över.',
    es: 'Al salir de una rotonda con un paso ciclista sin semáforo, debes ir despacio y dejar pasar a los ciclistas que están cruzando o van a cruzar. Ejemplo: un ciclista se acerca al paso en la salida. Reduce y déjale cruzar.',
    en: 'When leaving a roundabout across a cycle passage without signals, drive slowly and let cyclists on it or about to ride onto it pass. Example: a cyclist approaches the passage at the exit. Slow down and let them cross.' },
  b21_05: {
    sv: 'Är du för sjuk för att köra säkert får du inte köra, hur kort resan än är. Feber och yrsel gör dig långsammare och osäkrare. Exempel: du har feber och ska till affären. Be någon annan handla eller beställ hem.',
    es: 'Si estás demasiado enfermo para conducir con seguridad, no puedes conducir, por corto que sea el trayecto. La fiebre y el mareo te hacen más lento e inseguro. Ejemplo: tienes fiebre y quieres ir a la tienda. Pide a alguien que vaya o pide a domicilio.',
    en: 'If you are too ill to drive safely you may not drive, however short the trip. Fever and dizziness make you slower and less sure. Example: you have a fever and want to go to the shop. Ask someone else or order a delivery.' },
  b21_06: {
    sv: 'När det behövs för att undvika fara ska du ge signal, t.ex. tuta, och samtidigt vara beredd att stanna. Exempel: ett barn springer mot vägen utan att titta. Bromsa och tuta kort så att barnet stannar.',
    es: 'Cuando haga falta para evitar un peligro debes avisar, por ejemplo con el claxon, y a la vez estar listo para parar. Ejemplo: un niño corre hacia la carretera sin mirar. Frena y toca el claxon brevemente para que se pare.',
    en: 'When needed to avoid danger you must give a signal, such as the horn, and at the same time be ready to stop. Example: a child runs towards the road without looking. Brake and give a short beep so the child stops.' },
  b21_07: {
    sv: 'Du får inte tvärbromsa utan giltigt skäl om det skapar fara för andra. En ledig parkeringsplats är inget sådant skäl. Exempel: en bil ligger tätt bakom. Kör vidare och leta en annan plats.',
    es: 'No puedes frenar de golpe sin un motivo válido si pones en peligro a otros. Una plaza libre no es ese motivo. Ejemplo: tienes un coche pegado detrás. Sigue y busca otra plaza.',
    en: 'You must not brake suddenly without good reason if it endangers others. A free parking space is not such a reason. Example: a car is close behind you. Drive on and find another space.' },
  b21_08: {
    sv: 'Cyklister och mopedister får köra förbi bilar på höger sida. Därför ska du titta bakåt extra noga innan du svänger höger. Exempel: du står i kö och blinkar höger. Kolla spegeln och över axeln, en cyklist kan komma bakifrån.',
    es: 'Ciclistas y ciclomotores pueden adelantar a los coches por la derecha. Por eso tienes que mirar atrás con mucho cuidado antes de girar a la derecha. Ejemplo: estás en una cola con el intermitente derecho. Mira el espejo y por encima del hombro: puede venir un ciclista.',
    en: 'Cyclists and mopeds may pass cars on the right. So look back extra carefully before turning right. Example: you are in a queue signalling right. Check the mirror and over your shoulder; a cyclist may be coming from behind.' },
  ph_32: {
    sv: 'På en smal grusväg ska du sakta in och hålla till höger när någon kommer emot. På grus greppar däcken sämre och stenar kan flyga. Exempel: en bil dyker upp på grusvägen på bilden. Släpp gasen och lägg dig till höger.',
    es: 'En un camino estrecho de grava debes reducir y mantenerte a la derecha cuando viene alguien. En grava se agarra peor y pueden saltar piedras. Ejemplo: aparece un coche en el camino de la foto. Levanta el pie y ponte a la derecha.',
    en: 'On a narrow gravel road slow down and keep right when someone comes the other way. Gravel grips less and stones can fly. Example: a car appears on the gravel road in the photo. Ease off and move to the right.' },
  ph_33: {
    sv: 'Den gula triangeln med kryss betyder "korsning", där oftast högerregeln gäller. I dis ser du sämre, så sakta in och var beredd att väja för bilar från höger. Exempel: en bil dyker upp ur diset från höger. Den kör först.',
    es: 'El triángulo amarillo con una cruz significa "cruce", donde suele regir la prioridad a la derecha. Con bruma ves peor, así que reduce y prepárate para ceder a los de la derecha. Ejemplo: un coche sale de la bruma por tu derecha. Pasa él primero.',
    en: 'The yellow triangle with a cross means "junction", where the right-hand rule usually applies. In haze you see less, so slow down and be ready to give way to the right. Example: a car appears out of the haze from your right. It goes first.' },
  ph_34: {
    sv: 'Släckta signaler betyder inte att du kan köra utan att titta. Var försiktig, se efter tåg och kör så att du kan stanna före spåret. Kör sedan över utan att stanna på det. Exempel: du saktar in, tittar åt båda håll och kör sedan lugnt över.',
    es: 'Que las luces estén apagadas no significa que puedas pasar sin mirar. Ten cuidado, busca trenes y ve de forma que puedas parar antes de las vías. Luego cruza sin detenerte encima. Ejemplo: reduces, miras a ambos lados y cruzas con calma.',
    en: 'Lights that are off do not mean you can cross without looking. Be careful, look for trains and drive so you can stop before the track. Then cross without stopping on it. Example: you slow down, look both ways, then cross calmly.' },
  b16_21: {
    sv: 'En grupp som går med ledare längs vägen i mörker ska synas som ett fordon: en lampa med vitt eller gult ljus fram och en med rött ljus bak. Exempel: en scoutgrupp går längs vägrenen. Du ser den vita lampan först, sedan den röda.',
    es: 'Un grupo con monitor que camina por la vía de noche debe verse como un vehículo: una luz blanca o amarilla delante y una roja detrás. Ejemplo: un grupo de scouts camina por el arcén. Ves primero la luz blanca y luego la roja.',
    en: 'A group walking with a leader along the road in the dark must be seen like a vehicle: a white or yellow light at the front and a red one at the back. Example: a scout group walks on the shoulder. You see the white light first, then the red.' },
  b18_09: {
    sv: 'Ett fordon utan egna lyktor, t.ex. häst och vagn, ska i mörker ha en lampa med vitt eller gult ljus fram och rött bak, på sidan mot vägens mitt. Exempel: i skymningen ser du ett rött ljus långt fram. Det kan vara en häst och vagn.',
    es: 'Un vehículo sin luces propias, como un carro de caballos, debe llevar de noche una luz blanca o amarilla delante y roja detrás, en el lado hacia el centro de la vía. Ejemplo: al anochecer ves una luz roja a lo lejos. Puede ser un carro de caballos.',
    en: 'A vehicle without its own lamps, like a horse and cart, must show a white or yellow light at the front and red at the back in the dark, on the side facing the middle of the road. Example: at dusk you see a red light far ahead. It may be a horse and cart.' },
  b16_25: {
    sv: 'I dagsljus räcker varselljuset, och då behöver bakljusen inte lysa. Annars, t.ex. i skymning, ska du ha halvljus. Exempel: en solig dag kör du med varselljus. När det börjar mörkna slår du på halvljuset.',
    es: 'De día bastan las luces diurnas, y entonces no hace falta que se enciendan las traseras. Si no, por ejemplo al anochecer, llevas las de cruce. Ejemplo: un día de sol vas con las diurnas. Cuando empieza a oscurecer pones las de cruce.',
    en: 'In daylight running lights are enough, and then the rear lights need not be on. Otherwise, for example at dusk, use dipped beams. Example: on a sunny day you drive with running lights. When it starts getting dark you switch on dipped beams.' },
  b9_03: {
    sv: 'Den som är under 15 år måste ha hjälm på elsparkcykel, och alla rekommenderas hjälm. Exempel: din lillebror på 13 vill hyra en sparkcykel. Han måste ha hjälm.',
    es: 'Los menores de 15 tienen que llevar casco en patinete eléctrico, y se recomienda a todos. Ejemplo: tu hermano de 13 quiere alquilar un patinete. Tiene que llevar casco.',
    en: 'Anyone under 15 must wear a helmet on an e-scooter, and everyone is advised to. Example: your 13-year-old brother wants to rent a scooter. He must wear a helmet.' },
  b9_05: {
    sv: 'En elsparkcykel räknas som cykel om motorn hjälper till högst 20 km/h och har högst 250 watt. Går den fortare räknas den som något annat, t.ex. moped. Exempel: en trimmad sparkcykel som går 35 är inte längre en cykel.',
    es: 'Un patinete eléctrico cuenta como bici si el motor ayuda hasta 20 km/h como máximo y tiene 250 W como máximo. Si va más rápido cuenta como otra cosa, por ejemplo un ciclomotor. Ejemplo: un patinete trucado que va a 35 ya no es una bici.',
    en: 'An e-scooter counts as a bicycle if the motor assists up to 20 km/h at most and has at most 250 watts. If faster, it counts as something else, such as a moped. Example: a tuned scooter doing 35 is no longer a bicycle.' },
  b5_26: {
    sv: 'Följ markeringar och skyltar i rondellen. Finns inga, passar höger fält ofta för de första utfarterna, t.ex. rakt fram. Exempel: du ska ta andra utfarten och inga pilar finns. Lägg dig i höger fält.',
    es: 'Sigue las marcas y señales de la rotonda. Si no hay, el carril derecho suele servir para las primeras salidas, como seguir recto. Ejemplo: vas a la segunda salida y no hay flechas. Ponte en el carril derecho.',
    en: 'Follow the markings and signs in the roundabout. If there are none, the right lane often suits the first exits, such as straight ahead. Example: you are taking the second exit and there are no arrows. Use the right lane.' },
  b16_15: {
    sv: 'En bussfil till höger får även cyklister och moped klass II använda. Exempel: du cyklar och bussfilen ligger längs högerkanten. Du får cykla i den, men håll koll på bussar bakom.',
    es: 'Un carril bus a la derecha también lo pueden usar ciclistas y ciclomotores clase II. Ejemplo: vas en bici y el carril bus va pegado al borde derecho. Puedes usarlo, pero vigila los autobuses que vienen detrás.',
    en: 'A bus lane on the right may also be used by cyclists and class II mopeds. Example: you are cycling and the bus lane runs along the right kerb. You may ride in it, but watch for buses behind.' },
  b16_06: {
    sv: 'Den som en myndighet har utsett att kontrollera fordon får ge dig tecken att stanna, och då ska du stanna. Exempel: vid en vägkontroll vinkar en kontrollant in din bil. Blinka och stanna där hen visar.',
    es: 'Quien una autoridad ha designado para controlar vehículos puede indicarte que pares, y debes hacerlo. Ejemplo: en un control un inspector te hace señas para que te detengas. Pon el intermitente y para donde te indique.',
    en: 'Someone an authority has appointed to check vehicles may signal you to stop, and you must stop. Example: at a roadside check an inspector waves your car in. Signal and stop where they show.' },
  b11_24: {
    sv: 'Kameramärket betyder att en kamera kan övervaka trafikregler, skatter eller avgifter, och att personuppgifter kan registreras. Exempel: vid infarten till en stad med trängselskatt ser du märket. Kameran läser av registreringsskylten.',
    es: 'La señal de cámara indica que una cámara puede vigilar normas de tráfico, impuestos o tasas, y que pueden registrarse datos personales. Ejemplo: al entrar en una ciudad con peaje urbano ves la señal. La cámara lee la matrícula.',
    en: 'The camera sign means a camera may monitor traffic rules, taxes or charges, and personal data may be recorded. Example: entering a city with a congestion charge you see the sign. The camera reads your number plate.' },
  b10_01: {
    sv: 'Trafiksäkerhetskameran mäter farten och tar bara bild om du kör för fort. Exempel: du kör 70 där det är 70. Kameran blixtrar inte. Kör du 80 tas en bild på bil, skylt och förare.',
    es: 'La cámara de velocidad mide la velocidad y solo saca foto si vas demasiado rápido. Ejemplo: vas a 70 donde el límite es 70. No dispara. Si vas a 80, fotografía coche, matrícula y conductor.',
    en: 'The speed camera measures speed and only takes a photo if you are too fast. Example: you do 70 where the limit is 70. No flash. At 80 it photographs the car, plate and driver.' },
  b10_03: {
    sv: 'Det är föraren som får böter, inte ägaren. Därför tar kameran bild på föraren. Exempel: du lånar mammas bil och kör för fort. Det är du som får böterna.',
    es: 'Quien recibe la multa es el conductor, no el propietario. Por eso la cámara fotografía al conductor. Ejemplo: coges el coche de tu madre y vas demasiado rápido. La multa es para ti.',
    en: 'It is the driver who is fined, not the owner. That is why the camera photographs the driver. Example: you borrow your mum’s car and speed. You get the fine.' },
  b14_10: {
    sv: 'Det gröna märket i tunneln visar riktning och avstånd till närmaste nödutgång. De sitter tätt, högst 25 meter isär. Exempel: det brinner framför dig. Följ pilen till den närmaste utgången, bort från röken.',
    es: 'La señal verde del túnel indica dirección y distancia a la salida de emergencia más cercana. Están muy juntas, como mucho a 25 metros. Ejemplo: hay un incendio delante. Sigue la flecha a la salida más cercana, lejos del humo.',
    en: 'The green sign in the tunnel shows the direction and distance to the nearest emergency exit. They are close together, at most 25 metres apart. Example: there is a fire ahead. Follow the arrow to the nearest exit, away from the smoke.' },
  // ---------- Syn, bälte, miljö, tunnel, kameror ----------
  b8_36: {
    sv: 'För B-körkort måste du se minst 0,5 när du använder båda ögonen tillsammans. Glasögon eller linser får hjälpa dig att klara det. Exempel: synundersökningen visar 0,4 utan glasögon men 0,8 med. Då klarar du kravet med glasögon.',
    es: 'Para el carné B tienes que ver al menos 0,5 con los dos ojos juntos. Puedes usar gafas o lentillas para conseguirlo. Ejemplo: en la revisión ves 0,4 sin gafas pero 0,8 con ellas. Cumples el requisito con gafas.',
    en: 'For a B licence you must see at least 0.5 with both eyes together. Glasses or contact lenses may help you reach it. Example: the eye test shows 0.4 without glasses but 0.8 with them. You meet the requirement with glasses.' },
  b8_37: {
    sv: 'Behövde du glasögon eller linser för att klara synkravet får körkortet ett villkor, en sifferkod. Då måste du alltid ha dem när du kör. Exempel: du ska köra till skolan men glömde glasögonen hemma. Gå tillbaka och hämta dem.',
    es: 'Si necesitaste gafas o lentillas para aprobar la vista, el carné lleva una condición, un código numérico. Siempre tienes que llevarlas al conducir. Ejemplo: vas a conducir al instituto y te dejaste las gafas. Vuelve a por ellas.',
    en: 'If you needed glasses or lenses to pass the eyesight requirement, the licence gets a condition, a number code. You must always wear them when driving. Example: you are driving to school but left your glasses at home. Go back and get them.' },
  b10_11: {
    sv: 'Åker du buss och det finns en ledig plats med bälte ska du sitta där och använda bältet. Det gäller alla äldre än tre år. Exempel: på bussen till fjällen finns lediga platser med bälte. Sätt dig och spänn fast dig.',
    es: 'Si vas en autobús y hay un asiento libre con cinturón, debes sentarte ahí y ponértelo. Vale para todos los mayores de tres años. Ejemplo: en el autobús a la montaña hay asientos libres con cinturón. Siéntate y abróchatelo.',
    en: 'On a bus, if there is a free seat with a seat belt, you must sit there and wear it. It applies to everyone over three. Example: on the coach to the mountains there are free seats with belts. Sit down and buckle up.' },
  b8_05: {
    sv: 'Kommunerna bestämmer själva hur länge motorn får gå på tomgång. I Malmö och många andra kommuner är det högst en minut, men inte när du står i kö. Exempel: du väntar på en kompis utanför hennes hus. Stäng av motorn.',
    es: 'Cada municipio decide cuánto tiempo puede estar el motor al ralentí. En Malmö y muchos otros es un minuto como máximo, salvo en una cola. Ejemplo: esperas a una amiga delante de su casa. Apaga el motor.',
    en: 'Each municipality decides how long an engine may idle. In Malmö and many others it is at most one minute, but not when you are in a queue. Example: you wait for a friend outside her house. Switch off the engine.' },
  ph_18: {
    sv: 'Miljözon betyder att bara fordon som klarar zonens miljökrav får köra där. Klass 2 är en av nivåerna. Exempel: innan du kör in i stadskärnan med en gammal bil, kolla på Transportstyrelsens webb om bilen klarar kraven.',
    es: 'Zona ambiental significa que solo pueden entrar vehículos que cumplen sus requisitos ambientales. La clase 2 es uno de los niveles. Ejemplo: antes de entrar al centro con un coche antiguo, mira en la web de Transportstyrelsen si lo cumple.',
    en: 'Environmental zone means only vehicles that meet its environmental requirements may drive there. Class 2 is one of the levels. Example: before driving into the city centre in an old car, check on the Transportstyrelsen website whether it qualifies.' },
  b11_26: {
    sv: 'Siffran på tunnelmärket visar hur lång tunneln är. Märket upprepas varje kilometer och visar då hur mycket som är kvar. Exempel: vid infarten står 2,0 km. Efter en kilometer står ett nytt märke som visar vad som är kvar.',
    es: 'El número de la señal de túnel indica su longitud. La señal se repite cada kilómetro y muestra lo que queda. Ejemplo: a la entrada pone 2,0 km. Tras un kilómetro hay otra señal que indica lo que falta.',
    en: 'The number on the tunnel sign shows how long the tunnel is. The sign repeats every kilometre and then shows how much is left. Example: at the entrance it says 2.0 km. After a kilometre a new sign shows what remains.' },
  b10_02: {
    sv: 'Alla sträckor med trafiksäkerhetskameror är skyltade. Före varje kamera står en skylt med kamerasymbol, ofta ihop med hastighetsgränsen. Exempel: du ser kameraskylten med 80. Titta på hastighetsmätaren.',
    es: 'Todos los tramos con cámaras de velocidad están señalizados. Antes de cada cámara hay una señal con el dibujo de una cámara, a menudo junto al límite. Ejemplo: ves la señal de cámara con un 80. Mira el velocímetro.',
    en: 'All stretches with speed cameras are signed. Before each camera there is a sign with a camera symbol, often with the speed limit. Example: you see the camera sign with 80. Check your speedometer.' },
});
