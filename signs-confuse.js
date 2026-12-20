// Körkort Family – which signs are easy to mix up (ChatGPT audit, Dec 20 2026).
// A sign recognition question ("What does this sign mean?") takes its three wrong answers from the
// signs that share a group with the right one: same shape, same symbol or a meaning that is close
// (warning vs obligation, start vs end, parking vs stopping, vehicle type). Every option is the real
// name of another Swedish sign, so exactly one answer is right.
// A sign can sit in several groups; its pool is all of them together. A new sign with no group falls
// back to signs of the same category (core.js), so add it to a group here when you add it.
(function () {
  const G = [
    // Give way, stop, priority
    ['yield', 'stop', 'warnSide', 'warnCross', 'cycleCross'],
    ['plMultiYield', 'plMultiStop', 'plRoadShape', 'yield', 'stop'],
    ['main', 'mainEnd', 'warnSide', 'warnCross', 'yield'],
    ['yieldOnc', 'oncYield', 'warnTwoWay', 'meeting', 'warnNarrow'],
    ['customs', 'stopReason', 'stop', 'noStop'],
    // People, bikes, horses, animals
    ['warnPed', 'warnPeople', 'warnKids', 'crossing', 'noWalk', 'footPath'],
    ['warnCycle', 'cycleCross', 'cyclePath', 'noCycle', 'cycleRoute', 'noMoped2'],
    ['cyclePath', 'footPath', 'sharedPath', 'splitPath', 'bridleway', 'mandEnd'],
    ['warnHorse', 'noRiding', 'bridleway', 'warnCart', 'noHorseCart'],
    ['moose', 'warnHorse', 'warnCart', 'warnSki'],
    // Railway, tram, signals
    ['kryss', 'warnTrain', 'warnGates', 'warnTram', 'trainDist', 'warnSignals'],
    ['warnSignals', 'warnQueue', 'warnCross', 'warnTrain', 'warnOther'],
    // Road surface, works, shape of the road
    ['warnWork', 'workEnd', 'warnUneven', 'warnChips', 'warnRocks', 'warnSlip'],
    ['warnSlip', 'warnUneven', 'warnBump', 'warnChips', 'warnEdge', 'warnRocks'],
    ['warnCurve', 'warnCurves', 'warnRound', 'warnSteep', 'warnHill', 'warnWind'],
    ['warnSteep', 'warnHill', 'warnQuay', 'warnBridge', 'warnTunnel'],
    ['warnQuay', 'warnBridge', 'warnTunnel', 'tunnel', 'warnEdge'],
    ['warnNarrow', 'warnTwoWay', 'laneDrop', 'laneEnds', 'merge', 'warnEdge'],
    ['warnSlow', 'warnCart', 'warnQueue', 'warnBump'],
    ['warnPlane', 'warnWind', 'warnOther', 'warnRocks', 'warnSki'],
    ['powerLine', 'warnOther', 'warnPlane', 'maxHeight', 'warnWind'],
    ['warnRound', 'round', 'mandDir', 'keepRight'],
    // Who may drive here
    ['noEntry', 'noVeh', 'noMotor', 'oneway', 'deadEnd'],
    ['noVeh', 'noMotor', 'noWheels3', 'noMc', 'noMoped2', 'noCycle'],
    ['noLorry', 'noTrailer', 'noTractor', 'noDanger', 'noWheels3', 'lorryNoOvertake'],
    ['noHorseCart', 'noRiding', 'noTractor', 'noOffroad'],
    ['noOffroad', 'offroadRoute', 'noTractor', 'noStuds', 'noMotor'],
    ['noStuds', 'noMotor', 'noLorry', 'noTrailer'],
    ['noDanger', 'dangerDir', 'dangerRoute', 'noTrailer'],
    // Speed, overtaking, turning
    ['speed30', 'speed70', 'tempEnd', 'recSpeed', 'recSpeedEnd', 'recMax', 'minGap'],
    ['noOvertake', 'overtakeEnd', 'lorryNoOvertake', 'lorryNoOvertakeEnd', 'noUturn'],
    ['noLeft', 'noUturn', 'mandDir', 'turnPlace', 'noEntry'],
    ['mandDir', 'keepRight', 'round', 'oneway', 'dangerDir'],
    // Parking and stopping
    ['noPark', 'noStop', 'noParkOdd', 'noParkEven', 'datePark', 'parking'],
    ['parking', 'plFee', 'plDisc', 'plMaxTime', 'plTicket', 'plResidents', 'plLayout', 'plCharge', 'reserved'],
    ['reserved', 'reservedEnd', 'noPark', 'busStop', 'turnPlace'],
    ['busLane', 'busStop', 'mandEnd', 'laneClosed', 'reserved'],
    // Size and weight limits
    ['maxHeight', 'maxWidth', 'maxLength', 'maxWeight', 'maxTrainWt', 'maxAxle', 'loadClass', 'minGap'],
    ['plWidth', 'plWeight', 'maxWidth', 'maxWeight'],
    // Kinds of road and areas
    ['motorway', 'motorwayEnd', 'motortraf', 'mtrafEnd', 'toll'],
    ['townStart', 'townEnd', 'gangfart', 'gangfartEnd', 'pedStreet', 'pedStreetEnd'],
    ['zone', 'zoneEnd', 'envZone', 'envZoneEnd', 'gangfart', 'townStart'],
    ['camera', 'toll', 'plFee', 'zone'],
    ['deadEnd', 'turnPlace', 'meeting', 'oneway', 'emergBay'],
    ['meeting', 'emergBay', 'restArea', 'busStop', 'parking'],
    ['tunnel', 'warnTunnel', 'exitDoor', 'exitRoute', 'rescuePoint', 'emergBay'],
    ['laneAdd', 'laneDrop', 'laneEnds', 'laneClosed', 'merge'],
    ['fuel', 'charging', 'restArea', 'hospital', 'plCharge', 'rescuePoint'],
    // Extra plates
    ['plDisabled', 'plBlind', 'plDeaf', 'plResidents', 'plCar'],
    ['plCar', 'plTrailer', 'noTrailer', 'plWeight']
  ];
  const C = {};
  for (const g of G) for (const a of g) { C[a] = C[a] || new Set(); for (const b of g) if (b !== a) C[a].add(b); }
  window.KF_SIGN_CONFUSE = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, [...v]]));
})();
