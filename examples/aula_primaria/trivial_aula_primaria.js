// ============================================================
// UI STRINGS
// ============================================================
const E = {
  gear: '\u2699\uFE0F',
  game: '\uD83C\uDFAE',
  timer: '\u23F1\uFE0F',
  teams: '\uD83D\uDC65',
  reload: '\uD83D\uDD04',
  celebrate: '\uD83C\uDF89',
  cross: '\u274C',
  cringe: '\uD83D\uDE2C',
  clock: '\u23F0',
  target: '\uD83C\uDFAF',
  warn: '\u26A0\uFE0F',
  crown: '\uD83D\uDC51',
  trophy: '\uD83C\uDFC6',
  gold: '\uD83E\uDD47',
  silver: '\uD83E\uDD48',
  bronze: '\uD83E\uDD49',
  rocket: '\uD83D\uDE80',
  flag: '\uD83C\uDFC1',
  books: '\uD83D\uDCDA',
  folder: '\uD83D\uDDC2\uFE0F',
  right: '\u27A1\uFE0F',
  next4: '\u0034\uFE0F\u20E3',
  next5: '\u0035\uFE0F\u20E3',
  next6: '\u0036\uFE0F\u20E3',
  red: '\uD83D\uDD34',
  blue: '\uD83D\uDD35',
  green: '\uD83D\uDFE2',
  yellow: '\uD83D\uDFE1',
  purple: '\uD83D\uDFE3',
  teal: '\uD83D\uDEA7',
};

const STRINGS = {
  ca: {
    cfgTitle: E.gear + ' Configuraci\u00F3',
    cfgSub: 'Prepara la partida per a la classe',
    modeLabel: E.game + ' Mode de joc',
    modeCicles: 'Per nivells / cicles',
    modeCiclesD: 'Preguntes adaptades al curs',
    modeTema: 'Per tem\u00E0tiques',
    modeTemaD: 'Tria les tem\u00E0tiques que vols',
    timerLabel: E.timer + ' Temporitzador de partida',
    timerCustom: 'O escriu els minuts:',
    timerMin: 'min',
    teamsLabel: E.teams + " Nombre d'equips",
    teamDefault: 'Equip',
    startBtn: 'Jugar! ' + E.game,
    tornDe: 'Torn de',
    rebote: E.reload + ' Rebote! Torn de',
    correct: E.celebrate + ' Correcte! +1 punt',
    wrongBounce: (n) => E.cross + ' Incorrecte! Rebote per a ' + n + '!',
    wrongFinal: E.cringe + ' Incorrecte de nou! Ning\u00FA puntua.',
    nextQ: 'Seg\u00FCent pregunta ' + E.right,
    letters: ['A', 'B', 'C', 'D'],
    endTitle: 'Guanyador!',
    restartBtn: 'Jugar de nou ' + E.reload,
    endConfirm: 'Acabar la partida?',
    selectCurs: 'Selecciona un curs!',
    selectTeams: "Selecciona el nombre d'equips!",
    selectMode: 'Selecciona un mode de joc!',
    selectTema: 'Selecciona almenys una tem\u00E0tica!',
    noPunts: ' punt',
    siPunts: ' punts',
    activeTorn: E.target + ' El teu torn',
    bounceStatus: E.reload + ' Rebote!',
    globalTimerWarning: E.warn + ' \u00DAltims 10 minuts!',
    timeUp: E.clock + ' Temps esgotat!',
    natLabel: 'Medi Natural',
    socLabel: 'Medi Social i Cultural',
    pergunta: (c, t) => 'Pregunta ' + c + ' de ' + t,
  },
  es: {
    cfgTitle: E.gear + ' Configuraci\u00F3n',
    cfgSub: 'Prepara la partida para la clase',
    modeLabel: E.game + ' Modo de juego',
    modeCicles: 'Por niveles / ciclos',
    modeCiclesD: 'Preguntas adaptadas al curso',
    modeTema: 'Por tem\u00E1ticas',
    modeTemaD: 'Elige las tem\u00E1ticas que quieres',
    timerLabel: E.timer + ' Temporizador de partida',
    timerCustom: 'O escribe los minutos:',
    timerMin: 'min',
    teamsLabel: E.teams + ' N\u00FAmero de equipos',
    teamDefault: 'Equipo',
    startBtn: '\u00A1Jugar! ' + E.game,
    tornDe: 'Turno de',
    rebote: E.reload + ' \u00A1Rebote! Turno de',
    correct: E.celebrate + ' \u00A1Correcto! +1 punto',
    wrongBounce: (n) =>
      E.cross + ' \u00A1Incorrecto! \u00A1Rebote para ' + n + '!',
    wrongFinal: E.cringe + ' \u00A1Incorrecto de nuevo! Nadie punt\u00FAa.',
    nextQ: 'Siguiente pregunta ' + E.right,
    letters: ['A', 'B', 'C', 'D'],
    endTitle: '\u00A1Ganador!',
    restartBtn: 'Jugar de nuevo ' + E.reload,
    endConfirm: '\u00BFTerminar la partida?',
    selectCurs: '\u00A1Selecciona un curso!',
    selectTeams: '\u00A1Selecciona el n\u00FAmero de equipos!',
    selectMode: '\u00A1Selecciona un modo de juego!',
    selectTema: '\u00A1Selecciona al menos una tem\u00E1tica!',
    noPunts: ' punto',
    siPunts: ' puntos',
    activeTorn: E.target + ' Tu turno',
    bounceStatus: E.reload + ' \u00A1Rebote!',
    globalTimerWarning: E.warn + ' \u00A1\u00DAltimos 10 minutos!',
    timeUp: E.clock + ' \u00A1Tiempo agotado!',
    natLabel: 'Medio Natural',
    socLabel: 'Medio Social y Cultural',
    pergunta: (c, t) => 'Pregunta ' + c + ' de ' + t,
  },
};
let UI = STRINGS.ca;

// ============================================================
// TOPICS CONFIG
// ============================================================
const TOPICS = [
  // Medi Natural
  {
    id: 'univers',
    group: 'nat',
    icon: '\uD83C\uDF0C',
    color: '#4a90e2',
    ca: "L'Univers",
    es: 'El Universo',
  },
  {
    id: 'planeta',
    group: 'nat',
    icon: '\uD83C\uDF0D',
    color: '#2980b9',
    ca: 'El Planeta Terra',
    es: 'El Planeta Tierra',
  },
  {
    id: 'roques',
    group: 'nat',
    icon: '\uD83D\uDC8E',
    color: '#7f8c8d',
    ca: 'Roques i minerals',
    es: 'Rocas y minerales',
  },
  {
    id: 'essersvius',
    group: 'nat',
    icon: '\uD83D\uDD2C',
    color: '#16a085',
    ca: 'Els \u00E9ssers vius',
    es: 'Los seres vivos',
  },
  {
    id: 'plantes',
    group: 'nat',
    icon: '\uD83C\uDF3F',
    color: '#27ae60',
    ca: 'Les plantes',
    es: 'Las plantas',
  },
  {
    id: 'animals',
    group: 'nat',
    icon: '\uD83E\uDD81',
    color: '#4ecb71',
    ca: 'Els animals',
    es: 'Los animales',
  },
  {
    id: 'humans',
    group: 'nat',
    icon: '\uD83E\uFAC0',
    color: '#9b59b6',
    ca: 'Els humans',
    es: 'Los humanos',
  },
  {
    id: 'materia',
    group: 'nat',
    icon: '\u26A1',
    color: '#f39c12',
    ca: 'Mat\u00E8ria i energia',
    es: 'Materia y energ\u00EDa',
  },
  {
    id: 'forces',
    group: 'nat',
    icon: '\u2699\uFE0F',
    color: '#d35400',
    ca: 'Forces i m\u00E0quines',
    es: 'Fuerzas y m\u00E1quinas',
  },
  // Medi Social
  {
    id: 'paisatges',
    group: 'soc',
    icon: '\uD83C\uDFD4\uFE0F',
    color: '#1abc9c',
    ca: 'Els paisatges',
    es: 'Los paisajes',
  },
  {
    id: 'clima',
    group: 'soc',
    icon: '\uD83C\uDF26\uFE0F',
    color: '#3498db',
    ca: 'El temps i el clima',
    es: 'El tiempo y el clima',
  },
  {
    id: 'historia',
    group: 'soc',
    icon: '\u2694\uFE0F',
    color: '#c0392b',
    ca: 'Hist\u00F2ria',
    es: 'Historia',
  },
  {
    id: 'societat',
    group: 'soc',
    icon: '\uD83C\uDFDB\uFE0F',
    color: '#8e44ad',
    ca: 'Viure en societat',
    es: 'Vivir en sociedad',
  },
];

const TEAM_COLORS = [
  '#ff6b6b',
  '#4a90e2',
  '#4ecb71',
  '#f7c948',
  '#9b59b6',
  '#1abc9c',
];
const TEAM_EMOJIS = [E.red, E.blue, E.green, E.yellow, E.purple, E.teal];

// ============================================================
// QUESTIONS DATABASE
// (30 per topic per language — structure ready for expansion)
// ============================================================
const Q = { ca: {}, es: {} };

// ── UNIVERS ──────────────────────────────────────────────────
Q.ca.univers = [
  {
    q: 'Quin és el planeta més gran del Sistema Solar?',
    o: ['Saturn', 'Neptú', 'Júpiter', 'Urà'],
    a: 2,
  },
  {
    q: 'Quant de temps tarda la Terra en donar una volta al Sol?',
    o: ['24 hores', '1 mes', '365 dies', '7 dies'],
    a: 2,
  },
  {
    q: 'Quin moviment de la Terra provoca el dia i la nit?',
    o: ['Translació', 'Rotació', 'Precesió', 'Nutació'],
    a: 1,
  },
  {
    q: 'Com es diu el nostre sistema planetary?',
    o: ['Via Làctia', 'Sistema Lunar', 'Sistema Solar', 'Univers'],
    a: 2,
  },
  { q: 'Quants planetes té el Sistema Solar?', o: ['7', '8', '9', '10'], a: 1 },
  {
    q: 'Quin planeta té els anells més famosos?',
    o: ['Júpiter', 'Saturn', 'Urà', 'Neptú'],
    a: 1,
  },
  {
    q: "Com es diu l'estrella més propera a la Terra?",
    o: ['Sírius', 'Alpha Centauri', 'El Sol', 'Vega'],
    a: 2,
  },
  {
    q: 'Quin planeta és el més proper al Sol?',
    o: ['Venus', 'Mercuri', 'Mart', 'Terra'],
    a: 1,
  },
  {
    q: 'Quin és el planeta més llunyà del Sol?',
    o: ['Saturn', 'Urà', 'Júpiter', 'Neptú'],
    a: 3,
  },
  {
    q: 'Quant de temps tarda la Terra a girar sobre si mateixa?',
    o: ['12 hores', '24 hores', '48 hores', '7 dies'],
    a: 1,
  },
  {
    q: 'Com es diu la galàxia on es troba el nostre Sistema Solar?',
    o: ['Andròmeda', 'Via Làctia', 'Magallanes', 'Triangulum'],
    a: 1,
  },
  {
    q: 'Quin planeta és conegut com el planeta vermell?',
    o: ['Venus', 'Júpiter', 'Mart', 'Saturn'],
    a: 2,
  },
  { q: 'Quantes llunes té Mart?', o: ['0', '1', '2', '4'], a: 2 },
  {
    q: "Quin és l'objecte del Sistema Solar que no és un planeta però hi orbita?",
    o: ['Cometa', 'Satèl·lit', 'Asteroide', 'Tots els anteriors'],
    a: 3,
  },
  {
    q: 'En quin ordre es troba la Terra des del Sol?',
    o: ['2a', '3a', '4a', '5a'],
    a: 1,
  },
  {
    q: 'Quin planeta té una gran taca vermella?',
    o: ['Mart', 'Saturn', 'Júpiter', 'Venus'],
    a: 2,
  },
  {
    q: 'Com es diu el moviment de la Terra al voltant del Sol?',
    o: ['Rotació', 'Translació', 'Revolució', 'Orbita'],
    a: 1,
  },
  {
    q: 'Quin planeta és el més petit del Sistema Solar?',
    o: ['Plutó', 'Mercuri', 'Mart', 'Venus'],
    a: 1,
  },
  {
    q: 'Quin fenomen es produeix quan la Lluna tapa el Sol completament?',
    o: ['Eclipsi lunar', 'Eclipsi solar', 'Solstici', 'Equinocci'],
    a: 1,
  },
  {
    q: 'Com es diu la zona fosca de la Lluna quan no rep llum solar directa?',
    o: ['Lluna plena', 'Lluna nova', 'Creixent', 'Minvant'],
    a: 1,
  },
  {
    q: "Quants anys llum dista la Via Làctia d'una punta a l'altra?",
    o: ['1.000', '10.000', '100.000', '1.000.000'],
    a: 2,
  },
  {
    q: 'Quin és el planeta més calent del Sistema Solar?',
    o: ['Mercuri', 'Venus', 'Mart', 'Terra'],
    a: 1,
  },
  {
    q: 'Com es diu una roca espacial que cau a la Terra?',
    o: ['Cometa', 'Asteroide', 'Meteorit', 'Satèl·lit'],
    a: 2,
  },
  {
    q: 'Quantes estrelles té la nostra galàxia aproximadament?',
    o: ['Milions', 'Milers de milions', 'Bilions', 'Una sola'],
    a: 1,
  },
  {
    q: "Quin instrument s'utilitza per observar els astres?",
    o: ['Microscopi', 'Telescopi', 'Prismàtics', 'Lupa'],
    a: 1,
  },
  {
    q: "Com es diu la persona que estudia l'Univers?",
    o: ['Biòleg', 'Astrònom', 'Geòleg', 'Físic'],
    a: 1,
  },
  {
    q: 'Quin és el satèl·lit natural de la Terra?',
    o: ['Fobos', 'Europa', 'La Lluna', 'Tità'],
    a: 2,
  },
  { q: 'Quantes fases té la Lluna?', o: ['2', '3', '4', '6'], a: 2 },
  {
    q: 'Quin planet és conegut pel seu color blau intens?',
    o: ['Terra', 'Neptú', 'Urà', 'Venus'],
    a: 1,
  },
  {
    q: "Quin any va arribar l'home a la Lluna per primera vegada?",
    o: ['1959', '1965', '1969', '1972'],
    a: 2,
  },
];

Q.ca.planeta = [
  {
    q: 'Com es diu la capa exterior sòlida de la Terra?',
    o: ['Mantell', 'Nucli', 'Escorça terrestre', 'Hidrosfera'],
    a: 2,
  },
  {
    q: 'Quin percentatge de la superfície terrestre és aigua?',
    o: ['50%', '60%', '70%', '80%'],
    a: 2,
  },
  {
    q: 'Com es diu el moviment de les plaques tectòniques?',
    o: ['Erosió', 'Deriva continental', 'Sedimentació', 'Vulcanisme'],
    a: 1,
  },
  {
    q: "Quins són els tres estats de la matèria de l'aigua a la Terra?",
    o: [
      'Sòlid, líquid, gasós',
      'Sòlid, líquid, plasma',
      'Líquid, gasós, plasma',
      'Sòlid, gasós, plasma',
    ],
    a: 0,
  },
  { q: 'Quants continents té la Terra?', o: ['4', '5', '6', '7'], a: 3 },
  {
    q: 'Com es diu la capa de la Terra formada per gasos?',
    o: ['Hidrosfera', 'Litosfera', 'Biosfera', 'Atmosfera'],
    a: 3,
  },
  {
    q: "Quin gas és el majoritari a l'atmosfera terrestre?",
    o: ['Oxigen', 'Diòxid de carboni', 'Nitrogen', 'Argó'],
    a: 2,
  },
  {
    q: 'Com es diu el pol de la Terra que sempre apunta cap al nord?',
    o: ['Pol Sud', 'Pol Nord', 'Equador', 'Meridià'],
    a: 1,
  },
  { q: 'Quantes capes principals té la Terra?', o: ['2', '3', '4', '5'], a: 1 },
  {
    q: 'Quin és el continent més gran del món?',
    o: ['Amèrica', 'Àfrica', 'Àsia', 'Antàrtida'],
    a: 2,
  },
  {
    q: 'On es troben els volcans i els terratrèmols principalment?',
    o: [
      'En el centre dels continents',
      'A les vores de les plaques tectòniques',
      'Als pols',
      'En el fons dels oceans',
    ],
    a: 1,
  },
  {
    q: 'Com es diu la línia imaginària que divideix la Terra en dos hemisferis?',
    o: ['Meridià de Greenwich', 'Tròpic de Càncer', 'Equador', 'Cercle Polar'],
    a: 2,
  },
  {
    q: "Com es diu l'oceà més gran del planeta?",
    o: ['Atlàntic', 'Índic', 'Àrtic', 'Pacífic'],
    a: 3,
  },
  {
    q: 'Quina és la muntanya més alta de la Terra?',
    o: ['Mont Blanc', 'Everest', 'Aconcagua', 'Kilimanjaro'],
    a: 1,
  },
  {
    q: 'Quin fenomen natural produeix els terratrèmols?',
    o: [
      "L'erosió",
      'El moviment de plaques tectòniques',
      'Les marees',
      'El vent',
    ],
    a: 1,
  },
  {
    q: "Com es diu el procés pel qual l'aigua puja a l'atmosfera?",
    o: ['Condensació', 'Precipitació', 'Evaporació', 'Infiltració'],
    a: 2,
  },
  {
    q: 'Quin és el riu més llarg del món?',
    o: ['Amazones', 'Nil', 'Yangtsé', 'Misisipi'],
    a: 1,
  },
  {
    q: 'On es troba el punt més profund dels oceans?',
    o: [
      'Oceà Atlàntic',
      'Oceà Índic',
      'Fossa de les Mariannes',
      'Mar Mediterrani',
    ],
    a: 2,
  },
  {
    q: "Quin tipus d'energia prové del calor interior de la Terra?",
    o: ['Solar', 'Eòlica', 'Geotèrmica', 'Hidroelèctrica'],
    a: 2,
  },
  {
    q: 'Com es diu la roca fosa del interior de la Terra?',
    o: ['Granit', 'Magma', 'Basalt', 'Pissarra'],
    a: 1,
  },
  {
    q: "Quin percentatge de l'aigua de la Terra és dolça?",
    o: ['3%', '10%', '25%', '50%'],
    a: 0,
  },
  {
    q: 'Com es diu el procés natural de desgast de les roques?',
    o: ['Sedimentació', 'Volcànic', 'Erosió', 'Tectònic'],
    a: 2,
  },
  {
    q: "Quin oceà banya les costes d'Espanya per l'est?",
    o: ['Atlàntic', 'Pacífic', 'Mediterrani', 'Índic'],
    a: 2,
  },
  {
    q: "Com es diu la capa d'ozó?",
    o: ['Troposfera', 'Estratosfera', 'Mesosfera', 'Termosfera'],
    a: 1,
  },
  {
    q: 'Quina força manté els objectes a la superfície terrestre?',
    o: ['Magnetisme', 'Gravetat', 'Fricció', 'Tensió'],
    a: 1,
  },
  {
    q: 'Com es diuen les zones gelades als pols?',
    o: ['Deserts', 'Sabanes', 'Calottes polars', 'Tundres'],
    a: 2,
  },
  {
    q: 'Quin és el continent més petit del món?',
    o: ['Europa', 'Oceania', 'Antàrtida', 'Amèrica del Nord'],
    a: 1,
  },
  {
    q: "Com es diu el moviment de l'aigua entre l'atmosfera i la superfície terrestre?",
    o: [
      "Cicle de l'aigua",
      'Cicle del carboni',
      'Cicle del nitrogen',
      'Cicle del fòsfor',
    ],
    a: 0,
  },
  { q: 'Quants oceans hi ha al planeta?', o: ['3', '4', '5', '6'], a: 2 },
  {
    q: 'On es produeix la fotosíntesi a la Terra?',
    o: [
      "A l'interior de la terra",
      'Als oceans i boscos',
      'Als deserts',
      'Als pols',
    ],
    a: 1,
  },
];

Q.ca.roques = [
  {
    q: 'Com es classifiquen les roques segons el seu origen?',
    o: [
      'Dures, toves i líquides',
      'Ígnies, sedimentàries i metamòrfiques',
      'Minerals, pedres i cristalls',
      'Terres, sorres i argiles',
    ],
    a: 1,
  },
  {
    q: 'Com es formen les roques ígnies?',
    o: [
      'Per sedimentació',
      'Per pressió i calor',
      'Per refredament del magma',
      'Per erosió',
    ],
    a: 2,
  },
  {
    q: "Quina roca s'utilitza molt en construcció i és de color gris?",
    o: ['Granit', 'Marbre', 'Basalt', 'Pissarra'],
    a: 0,
  },
  {
    q: 'Com es diu la ciència que estudia les roques i minerals?',
    o: ['Biologia', 'Geologia', 'Química', 'Física'],
    a: 1,
  },
  {
    q: 'Quin mineral és el més dur conegut?',
    o: ['Or', 'Ferro', 'Diamant', 'Quars'],
    a: 2,
  },
  {
    q: 'Com es formen les roques sedimentàries?',
    o: [
      'Per erupció volcànica',
      'Per acumulació de sediments',
      'Per pressió i calor extrems',
      'Per refredament ràpid',
    ],
    a: 1,
  },
  {
    q: 'Quin mineral brilla com un mirall i és molt comú?',
    o: ['Mica', 'Or', 'Plata', 'Coure'],
    a: 0,
  },
  {
    q: 'Com es diu la pedra que es forma als estalagmites?',
    o: ['Granit', 'Calcita', 'Basalt', 'Quars'],
    a: 1,
  },
  {
    q: "Quina roca prové directament d'una erupció volcànica?",
    o: ['Marbre', 'Pissarra', 'Basalt', 'Calcàries'],
    a: 2,
  },
  {
    q: 'Quin mineral és molt utilitzat per fer joies i és brillant?',
    o: ['Ferro', 'Alumini', 'Or', 'Coure'],
    a: 2,
  },
  {
    q: 'Com es diuen les roques formades per pressió i calor extrems?',
    o: ['Ígnies', 'Sedimentàries', 'Metamòrfiques', 'Volcàniques'],
    a: 2,
  },
  {
    q: 'Quin mineral és molt important per a la salut dels ossos?',
    o: ['Ferro', 'Calci', 'Potassi', 'Magnesi'],
    a: 1,
  },
  {
    q: 'On es troben normalment les roques sedimentàries?',
    o: [
      "A l'interior de volcans",
      'En el fons del mar o llacs',
      'A les muntanyes altes',
      'Als deserts',
    ],
    a: 1,
  },
  {
    q: 'Quin mineral és el principal component de la sorra de la platja?',
    o: ['Feldspat', 'Calcita', 'Quars', 'Mica'],
    a: 2,
  },
  {
    q: 'Com es diu el procés de formació de roques al llarg del temps?',
    o: ['Cicle de les roques', 'Erosió', 'Sedimentació', 'Cristal·lització'],
    a: 0,
  },
  {
    q: "Quina és la roca més abundant a l'escorça terrestre?",
    o: ['Basalt', 'Granit', 'Calcària', 'Pissarra'],
    a: 1,
  },
  {
    q: 'Quin mineral és utilitzat per fer llapis?',
    o: ['Grafit', 'Quars', 'Feldspat', 'Calcita'],
    a: 0,
  },
  {
    q: "Com es diuen els forats profunds on s'extreuen minerals?",
    o: ['Pedreres', 'Mines', 'Pous', 'Galeries'],
    a: 1,
  },
  {
    q: 'Quin tipus de roca pot contenir fòssils?',
    o: ['Ígnies', 'Metamòrfiques', 'Sedimentàries', 'Volcàniques'],
    a: 2,
  },
  {
    q: "Quin mineral brillant i vermell s'utilitza en joieria?",
    o: ['Rubí', 'Esmeralda', 'Topazi', 'Ametista'],
    a: 0,
  },
  {
    q: 'Com es diu la roca que es forma quan el magma es refreda lentament?',
    o: ['Basalt', 'Obsidiana', 'Granit', 'Pumita'],
    a: 2,
  },
  {
    q: "Quin mineral és un bon conductor de l'electricitat?",
    o: ['Quars', 'Coure', 'Calcita', 'Mica'],
    a: 1,
  },
  {
    q: 'Com es diuen els minerals que brillen en la foscor?',
    o: ['Fluorescents', 'Radioactius', 'Luminescents', 'Translúcids'],
    a: 0,
  },
  {
    q: "Quin tipus de terreny és molt bo per a l'agricultura?",
    o: ['Roca volcànica', 'Sorra', 'Argila i humus', 'Pedra calcària'],
    a: 2,
  },
  {
    q: "Com es diu la pedra molt lleuera que flota a l'aigua?",
    o: ['Basalt', 'Pumita', 'Obsidiana', 'Granit'],
    a: 1,
  },
  {
    q: 'Quin mineral és el component principal del guix?',
    o: ['Quars', 'Calcita', 'Guix (sulfat de calci)', 'Mica'],
    a: 2,
  },
  {
    q: "Com es diuen els minerals de colors que s'utilitzen per fer joies?",
    o: ['Metalls', 'Gemmes o pedres precioses', 'Silicats', 'Carbonats'],
    a: 1,
  },
  {
    q: "Quin tipus de roca es forma sota gran pressió sense necessitat de fondre's?",
    o: ['Ígnia', 'Sedimentària', 'Metamòrfica', 'Volcànica'],
    a: 2,
  },
  {
    q: "Quin mineral és tan suau que es ralla amb l'ungla?",
    o: ['Diamant', 'Quars', 'Talc', 'Feldspat'],
    a: 2,
  },
  {
    q: "Com es diu l'estudi dels fòssils?",
    o: ['Geologia', 'Paleontologia', 'Biologia', 'Arqueologia'],
    a: 1,
  },
];

Q.ca.essersvius = [
  {
    q: 'Quins dels següents NO és un ésser viu?',
    o: ['Fong', 'Bacteri', 'Pedra', 'Planta'],
    a: 2,
  },
  {
    q: 'Com es diu la unitat bàsica de tots els éssers vius?',
    o: ['Àtom', 'Molècula', 'Cèl·lula', 'Teixit'],
    a: 2,
  },
  {
    q: 'Quins éssers vius fabriquen el seu propi aliment?',
    o: ['Animals', 'Fongs', 'Plantes', 'Bacteris'],
    a: 2,
  },
  { q: 'Quants regnes de la vida hi ha?', o: ['3', '4', '5', '6'], a: 2 },
  {
    q: 'Com es diu el procés de reproducció sense parella?',
    o: ['Sexual', 'Asexual', 'Híbrida', 'Binària'],
    a: 1,
  },
  {
    q: "Quin és l'ésser viu unicel·lular més comú?",
    o: ['Ameba', 'Llevat', 'Bacteri', 'Alga'],
    a: 2,
  },
  {
    q: 'Quina és la característica que diferencia els éssers vius dels no vius?',
    o: [
      'Tenir color',
      'Néixer, créixer, reproduir-se i morir',
      'Tenir forma',
      "Moure's",
    ],
    a: 1,
  },
  {
    q: "Com es diu l'estudi dels éssers vius?",
    o: ['Geologia', 'Física', 'Biologia', 'Química'],
    a: 2,
  },
  {
    q: "Quin grup d'éssers vius no té cèl·lules pròpies?",
    o: ['Bacteris', 'Fongs', 'Virus', 'Plantes'],
    a: 2,
  },
  {
    q: 'Com es diuen els éssers vius formats per una sola cèl·lula?',
    o: ['Pluricel·lulars', 'Unicel·lulars', 'Multicel·lulars', 'Acèl·lulars'],
    a: 1,
  },
  {
    q: 'Quines funcions vitals tenen tots els éssers vius?',
    o: [
      'Nutrició, relació i reproducció',
      'Menjar, dormir i créixer',
      'Respirar, caminar i parlar',
      'Nedar, volar i córrer',
    ],
    a: 0,
  },
  {
    q: "Com es diu el procés de canvi d'un ésser viu al llarg del seu cicle vital?",
    o: ['Mutació', 'Evolució', 'Creixement', 'Metamorfosi'],
    a: 2,
  },
  {
    q: "Quin grup d'éssers vius no pot fabricar el seu aliment?",
    o: ['Plantes', 'Algues', 'Fongs', 'Cianobacteris'],
    a: 2,
  },
  {
    q: "Com es diuen els éssers vius que viuen a expenses d'un altre?",
    o: ['Simbiòtics', 'Comensals', 'Paràsits', 'Predadors'],
    a: 2,
  },
  {
    q: 'Quin tipus de cèl·lula no té nucli definit?',
    o: ['Eucariota', 'Procariota', 'Animal', 'Vegetal'],
    a: 1,
  },
  {
    q: "Com es diu la teoria que explica l'origen dels éssers vius actuals?",
    o: [
      'Teoria de la gravetat',
      "Teoria de l'evolució",
      'Teoria atòmica',
      'Teoria del Big Bang',
    ],
    a: 1,
  },
  {
    q: "Quin científic va proposar la teoria de l'evolució?",
    o: ['Newton', 'Einstein', 'Darwin', 'Pasteur'],
    a: 2,
  },
  {
    q: 'Com es diuen els éssers vius que es nodreixen de matèria orgànica en descomposició?',
    o: ['Productors', 'Consumidors', 'Descomponedors', 'Paràsits'],
    a: 2,
  },
  {
    q: 'Quina part de la cèl·lula conté la informació genètica?',
    o: ['Membrana', 'Citoplasma', 'Nucli', 'Mitocondri'],
    a: 2,
  },
  {
    q: 'Com es diu la reproducció en la qual intervenen dos organismes?',
    o: ['Asexual', 'Sexual', 'Gemació', 'Fragmentació'],
    a: 1,
  },
  {
    q: 'Quin grup inclou bacteris, fongs, plantes i animals?',
    o: ['Ecosistema', 'Bioesfera', 'Comunitat', 'Regnes de la vida'],
    a: 3,
  },
  {
    q: 'Com es diu la cadena alimentària quan representa totes les relacions tròfiques?',
    o: [
      'Cadena tròfica',
      'Xarxa tròfica',
      'Piràmide alimentària',
      'Cicle de la vida',
    ],
    a: 1,
  },
  {
    q: 'Quin ésser viu pot sobreviure en condicions extremes com el gel o el desert?',
    o: ['Elefant', 'Tardígrad', 'Lleó', 'Àguila'],
    a: 1,
  },
  {
    q: "Com es diu el lloc on viuen naturalment els éssers vius d'una espècie?",
    o: ['Nínxol', 'Hàbitat', 'Bioma', 'Ecosistema'],
    a: 1,
  },
  {
    q: "Quin procés permet als éssers vius obtenir energia de l'aliment?",
    o: ['Fotosíntesi', 'Respiració cel·lular', 'Digestió', 'Absorció'],
    a: 1,
  },
  {
    q: 'Com es diu la relació entre dos éssers vius en la qual tots dos en surten beneficiats?',
    o: ['Parasitisme', 'Comensalisme', 'Mutualisme', 'Depredació'],
    a: 2,
  },
  {
    q: 'Quin instrument permet veure cèl·lules i microorganismes?',
    o: ['Telescopi', 'Microscopi', 'Prismàtics', 'Lupa'],
    a: 1,
  },
  {
    q: 'Com es diu la informació hereditària que es transmet de pares a fills?',
    o: ['Citoplasma', 'Proteïna', 'Gen / ADN', 'Membrana'],
    a: 2,
  },
  {
    q: "Quin tipus d'ésser viu produeix oxigen com a subproducte de la fotosíntesi?",
    o: ['Animals', 'Fongs', 'Plantes', 'Bacteris anaerobis'],
    a: 2,
  },
  {
    q: 'Com es diu el conjunt de tots els éssers vius del planeta?',
    o: ['Ecosistema', 'Biosfera', 'Bioma', 'Comunitat'],
    a: 1,
  },
];

Q.ca.plantes = [
  {
    q: "Quina part de la planta absorbeix l'aigua del sòl?",
    o: ['Les fulles', 'Les flors', 'Les arrels', 'Les branques'],
    a: 2,
  },
  {
    q: 'Quina part de la planta fa la fotosíntesi?',
    o: ['Les arrels', 'Les fulles', 'Les flors', 'Les llavors'],
    a: 1,
  },
  {
    q: 'Com es diu el procés pel qual les plantes fabriquen el seu aliment?',
    o: ['Respiració', 'Fotosíntesi', 'Nutrició', 'Germinació'],
    a: 1,
  },
  {
    q: 'Quin gas absorbeixen les plantes durant la fotosíntesi?',
    o: ['Oxigen', 'Nitrogen', 'Diòxid de carboni', "Vapor d'aigua"],
    a: 2,
  },
  {
    q: 'Quin gas alliberen les plantes durant la fotosíntesi?',
    o: ['Diòxid de carboni', 'Nitrogen', 'Oxigen', 'Metà'],
    a: 2,
  },
  {
    q: 'Com es diuen les plantes que perden les fulles a la tardor?',
    o: ['Perennifòlies', 'Caduques', 'Xeròfites', 'Hidròfites'],
    a: 1,
  },
  {
    q: 'Quin animal pol·linitza moltes flors?',
    o: ['Formiga', 'Abella', 'Cargol', 'Llimac'],
    a: 1,
  },
  {
    q: 'Com es diu la substància verda de les fulles?',
    o: ['Glucosa', 'Clorofil·la', 'Saba', 'Proteïna'],
    a: 1,
  },
  {
    q: 'Quin tipus de planta no té flors ni llavors?',
    o: ['Angiosperma', 'Gimnosperma', 'Falguera', 'Cactus'],
    a: 2,
  },
  {
    q: 'Com es diu la part de la planta que protegeix la llavor?',
    o: ['Pètal', 'Sèpal', 'Fruit', 'Tija'],
    a: 2,
  },
  {
    q: 'Quina part de la planta transporta la saba?',
    o: ['Les arrels', 'Les fulles', 'La tija', 'Les flors'],
    a: 2,
  },
  {
    q: 'Com es diu la llavor quan comença a créixer?',
    o: ['Germinació', 'Floració', 'Fecundació', 'Pol·linització'],
    a: 0,
  },
  {
    q: 'Quines plantes viuen en llocs amb poca aigua?',
    o: ['Hidròfites', 'Xeròfites', 'Mesòfites', 'Epífites'],
    a: 1,
  },
  {
    q: "Quin nutrients absorbeixen les arrels a part de l'aigua?",
    o: [
      'Oxigen i glucosa',
      'Minerals del sòl',
      'Diòxid de carboni',
      'Llum solar',
    ],
    a: 1,
  },
  {
    q: 'Com es diuen les plantes sense tija, arrels ni fulles verdaderes?',
    o: ['Molses', 'Falgueres', 'Coníferes', 'Cactus'],
    a: 0,
  },
  {
    q: 'On es troben les llavors de les plantes amb flor?',
    o: ['A les arrels', 'A les fulles', 'Al fruit', 'A la tija'],
    a: 2,
  },
  {
    q: "Com es diu el transport de pol·len d'una flor a una altra?",
    o: ['Germinació', 'Fecundació', 'Pol·linització', 'Floració'],
    a: 2,
  },
  {
    q: 'Quin tipus de planta no té arrels ni fulles i viu adherida a roques?',
    o: ['Molsa', 'Falguera', 'Líquen', 'Alga'],
    a: 2,
  },
  {
    q: 'Quina és la funció principal de les flors?',
    o: [
      'Fer fotosíntesi',
      'Absorbir aigua',
      'Reproduir-se',
      'Transportar saba',
    ],
    a: 2,
  },
  {
    q: 'Com es diuen les plantes amb llavors nues, com el pi?',
    o: ['Angiospermes', 'Gimnospermes', 'Pteridòfits', 'Briòfits'],
    a: 1,
  },
  {
    q: "Com es diu el conjunt d'arrels d'una planta?",
    o: ['Tija', 'Rizoma', 'Sistema radicular', 'Bulb'],
    a: 2,
  },
  {
    q: 'Quin organel de la cèl·lula vegetal fa la fotosíntesi?',
    o: ['Mitocondri', 'Nucli', 'Cloroplast', 'Vacúol'],
    a: 2,
  },
  {
    q: 'Quina substància fabriquen les plantes durant la fotosíntesi?',
    o: ['Proteïna', 'Glucosa', 'Lípids', 'Vitamines'],
    a: 1,
  },
  {
    q: "Com es diuen les plantes que viuen a l'aigua?",
    o: ['Xeròfites', 'Mesòfites', 'Hidròfites', 'Epífites'],
    a: 2,
  },
  {
    q: "Quin tipus d'arrel s'enfila als murs, com la d'heura?",
    o: ['Pivot', 'Fasciculada', 'Adventícia', 'Aèria'],
    a: 2,
  },
  {
    q: 'Com es diu el moviment de les plantes cap a la llum?',
    o: ['Gravitropisme', 'Fototropisme', 'Tigmotropisme', 'Hidrotropisme'],
    a: 1,
  },
  {
    q: 'Quina planta carnívora és la més coneguda?',
    o: ['Venus atrapamosques', 'Drosera', 'Nèpenthes', 'Sarracènia'],
    a: 0,
  },
  {
    q: "Quin paper juguen les arrels en prevenció de l'erosió?",
    o: [
      'Cap paper',
      "Eviten que el sòl s'erosioni",
      'Absorbeixen llum',
      'Produeixen oxigen',
    ],
    a: 1,
  },
  {
    q: 'Com es diu la saba que porta nutrients des de les fulles a la resta de la planta?',
    o: ['Saba bruta', 'Saba elaborada', 'Saba mineral', 'Saba pura'],
    a: 1,
  },
  {
    q: "Quin any de vida té en general un arbre mil·lenari com l'olivera?",
    o: ['100 anys', '500 anys', 'Més de 1000 anys', '50 anys'],
    a: 2,
  },
];

Q.ca.animals = [
  {
    q: 'Quins animals són de sang calenta?',
    o: [
      'Peixos i rèptils',
      'Mamífers i ocells',
      'Amfibis i peixos',
      'Rèptils i ocells',
    ],
    a: 1,
  },
  {
    q: "Quin és l'únic mamífer capaç de volar?",
    o: ['El pingüí', 'El ratpenat', 'El colom', 'La llúdria'],
    a: 1,
  },
  {
    q: 'Com respiren els peixos?',
    o: ['Per pulmons', 'Per la pell', 'Per brànquies', 'Per tràquees'],
    a: 2,
  },
  {
    q: "Quin grup d'animals fa metamorfosi?",
    o: ['Mamífers', 'Ocells', 'Amfibis', 'Rèptils'],
    a: 2,
  },
  {
    q: 'Com es diu el rèptil més gran del món?',
    o: [
      'Llangardaix gegant',
      'Cocodril marí',
      'Dragó de Komodo',
      'Pitó reticulada',
    ],
    a: 1,
  },
  {
    q: 'Els ornitorrincs i les equidnes són mamífers que...',
    o: [
      'Fan metamorfosi',
      'Ponen ous',
      'Produeixen llet sense glàndules',
      'Tenen brànquies',
    ],
    a: 1,
  },
  {
    q: 'Quin mamífer marí és el més gran de tots?',
    o: ['El dofí', "L'orquet", 'La balena blava', 'El tauró balena'],
    a: 2,
  },
  {
    q: 'Com es diuen els animals que mengen tant plantes com animals?',
    o: ['Herbívors', 'Carnívors', 'Omnívors', 'Paràsits'],
    a: 2,
  },
  {
    q: 'Quin animal és conegut per canviar de color?',
    o: ['Tortuga', 'Camaleó', 'Llangardaix', 'Salamandra'],
    a: 1,
  },
  {
    q: 'Quina és la característica principal dels amfibis?',
    o: [
      "Pell coberta d'escates",
      "Viuen tant a l'aigua com a terra",
      'Volen sempre',
      'Són tots venenosos',
    ],
    a: 1,
  },
  {
    q: "Com es diu el grup d'animals sense columna vertebral?",
    o: ['Vertebrats', 'Invertebrats', 'Amfibis', 'Rèptils'],
    a: 1,
  },
  {
    q: 'Quin insecte fa la mel?',
    o: ['Papallona', 'Formiga', 'Abella', 'Vespa'],
    a: 2,
  },
  {
    q: "Com es diuen les cries dels mamífers que es desenvolupen dins d'una bossa?",
    o: ['Ovípars', 'Marsupials', 'Vivípars', 'Amniotes'],
    a: 1,
  },
  {
    q: 'Quin animal té el coll més llarg del món?',
    o: ['Elefant', 'Jirafa', 'Camell', 'Hipopòtam'],
    a: 1,
  },
  {
    q: "Com es diuen els animals que neixen d'un ou?",
    o: ['Vivípars', 'Ovípars', 'Ovovivípars', 'Marsupials'],
    a: 1,
  },
  {
    q: "Quin és l'animal terrestre més ràpid del món?",
    o: ['Lleó', 'Guepard', 'Cavall', 'Antílop'],
    a: 1,
  },
  {
    q: "Com es diu el grup d'animals artròpodes amb 8 potes?",
    o: ['Insectes', 'Miríàpodes', 'Aràcnids', 'Crustacis'],
    a: 2,
  },
  {
    q: 'Quin animal té la gestació més llarga?',
    o: ['Lleó', 'Elefant', 'Balena', 'Jirafa'],
    a: 1,
  },
  {
    q: 'Com es diuen els animals que viuen al mar però respiren aire?',
    o: ['Peixos', 'Mamífers marins', 'Mol·luscs', 'Equinoderms'],
    a: 1,
  },
  {
    q: 'Quin animal és conegut per la seva trompa llarga?',
    o: ['Hipopòtam', 'Rinoceront', 'Elefant', 'Tapir'],
    a: 2,
  },
  {
    q: 'Com es diuen les plomes que cobreixen el cos dels ocells?',
    o: ['Escates', 'Pèl', 'Plomatge', 'Cutícula'],
    a: 2,
  },
  {
    q: "Quin és l'animal amb la vista més aguda?",
    o: ['Lleó', 'Àguila', 'Falcó peregrí', 'Guepard'],
    a: 1,
  },
  {
    q: "Com es diuen els animals que dormen tot l'hivern?",
    o: ['Migradors', 'Hibernadors', 'Noctàmbuls', 'Estivadors'],
    a: 1,
  },
  { q: 'Quants potes té un insecte?', o: ['4', '6', '8', '10'], a: 1 },
  {
    q: 'Quin animal construeix dics als rius?',
    o: ['Llontra', 'Castor', "Llebre d'aigua", 'Llúdria'],
    a: 1,
  },
  {
    q: 'Com es diu el so que fan les abelles?',
    o: ['Brum brum', 'Zumzeig', 'Ronc', 'Xiulet'],
    a: 1,
  },
  {
    q: 'Quin rèptil pot regenerar la cua perduda?',
    o: ['Cocodril', 'Serp', 'Llangardaix', 'Tortuga'],
    a: 2,
  },
  {
    q: 'Com es diu la ciència que estudia els animals?',
    o: ['Botànica', 'Zoologia', 'Ecologia', 'Etologia'],
    a: 1,
  },
  {
    q: "Quin és l'animal no volador més gran del món?",
    o: ['Pingüí gegant', 'Estruç', 'Nandú', 'Casuari'],
    a: 1,
  },
  {
    q: "Com es diuen els animals que es mouen d'un lloc a un altre segons les estacions?",
    o: ['Hibernadors', 'Migradors', 'Nòmades', 'Sedentaris'],
    a: 1,
  },
];

Q.ca.humans = [
  {
    q: "Quin és l'òrgan principal de l'aparell circulatori?",
    o: ['El pulmó', 'El cor', 'El fetge', 'El ronyó'],
    a: 1,
  },
  { q: 'Quants sentits té el cos humà?', o: ['3', '4', '5', '6'], a: 2 },
  {
    q: "Quin és l'os més llarg del cos humà?",
    o: ['Cúbit', 'Fèmur', 'Tíbia', 'Húmer'],
    a: 1,
  },
  {
    q: 'Quantes vèrtebres té la columna vertebral humana?',
    o: ['24', '33', '40', '28'],
    a: 1,
  },
  {
    q: 'Quin òrgan filtra la sang i produeix orina?',
    o: ['Fetge', 'Pulmó', 'Ronyó', 'Pàncrees'],
    a: 2,
  },
  {
    q: 'Quants ossos té el cos humà adult?',
    o: ['106', '206', '306', '406'],
    a: 1,
  },
  {
    q: "Quin és l'òrgan més gran del cos humà?",
    o: ['El fetge', "L'estómac", 'La pell', 'El cervell'],
    a: 2,
  },
  {
    q: 'Com es diu la substància vermella que porta oxigen a la sang?',
    o: ['Hemoglobina', 'Glucosa', 'Hormona', 'Adrenalina'],
    a: 0,
  },
  {
    q: 'Quin sistema del cos controla tots els moviments i pensaments?',
    o: ['Digestiu', 'Circulatori', 'Nerviós', 'Muscular'],
    a: 2,
  },
  { q: 'Quantes cambres té el cor humà?', o: ['2', '3', '4', '5'], a: 2 },
  {
    q: 'Com es diu el procés de transformació dels aliments en nutrients?',
    o: ['Respiració', 'Digestió', 'Circulació', 'Excreció'],
    a: 1,
  },
  {
    q: "Quin és el sentit que utilitza l'orella?",
    o: ['Vista', 'Olfacte', 'Oïda', 'Gust'],
    a: 2,
  },
  {
    q: 'Com es diu el múscul que ens ajuda a respirar?',
    o: ['Bíceps', 'Diafragma', 'Quadríceps', 'Trapezi'],
    a: 1,
  },
  { q: 'Quantes dents de llet té un nen?', o: ['16', '20', '24', '28'], a: 1 },
  {
    q: 'Quin òrgan produeix la bilis per ajudar a la digestió?',
    o: ['Pàncrees', 'Estómac', 'Fetge', 'Intestí'],
    a: 2,
  },
  {
    q: 'Com es diu la capa exterior del cos que ens protegeix?',
    o: ['Dermis', 'Pell', 'Múscul', 'Teixit'],
    a: 1,
  },
  {
    q: 'Quin sentit utilitzen els receptors de la llengua?',
    o: ['Vista', 'Tacte', 'Gust', 'Olfacte'],
    a: 2,
  },
  { q: 'Quants pulmóns té el cos humà?', o: ['1', '2', '3', '4'], a: 1 },
  {
    q: 'Com es diuen els vasos sanguinis que porten sang del cor als teixits?',
    o: ['Venes', 'Artèries', 'Capil·lars', 'Limfàtics'],
    a: 1,
  },
  {
    q: 'Quin òrgan produeix insulina?',
    o: ['Fetge', 'Ronyó', 'Pàncrees', 'Tiroides'],
    a: 2,
  },
  {
    q: "Com es diu l'aparell que permet la reproducció humana?",
    o: ['Circulatori', 'Reproductor', 'Excretor', 'Nerviós'],
    a: 1,
  },
  {
    q: 'Quantes costelles té el cos humà?',
    o: ['10 parells', '12 parells', '14 parells', '8 parells'],
    a: 1,
  },
  {
    q: 'Quin és el sentit relacionat amb el nas?',
    o: ['Gust', 'Tacte', 'Olfacte', 'Oïda'],
    a: 2,
  },
  {
    q: "Com es diu la part del cervell que controla l'equilibri?",
    o: ['Cerebel', 'Còrtex', 'Bulb', 'Hipotàlem'],
    a: 0,
  },
  {
    q: 'Quants litres de sang té aproximadament un adult?',
    o: ['3 litres', '5 litres', '8 litres', '10 litres'],
    a: 1,
  },
  {
    q: 'Quin és el glòbul que combaten les infeccions?',
    o: ['Glòbul vermell', 'Plaqueta', 'Glòbul blanc', 'Hemoglobina'],
    a: 2,
  },
  {
    q: 'Com es diu la unió de dos ossos?',
    o: ['Lligament', 'Articulació', 'Tendó', 'Cartílag'],
    a: 1,
  },
  {
    q: 'Quin vitamin produeix la pell quan li dóna el sol?',
    o: ['Vitamina A', 'Vitamina B', 'Vitamina C', 'Vitamina D'],
    a: 3,
  },
  {
    q: "Com es diu l'aparell que transforma l'aliment en energia?",
    o: ['Circulatori', 'Nerviós', 'Digestiu', 'Excretor'],
    a: 2,
  },
  {
    q: 'Quants cromosomes té una cèl·lula humana normal?',
    o: ['23', '46', '48', '44'],
    a: 1,
  },
];

Q.ca.materia = [
  {
    q: 'Quins són els tres estats de la matèria?',
    o: [
      'Sòlid, líquid, plasma',
      'Sòlid, líquid, gasós',
      'Sòlid, gasós, energia',
      'Líquid, gasós, plasma',
    ],
    a: 1,
  },
  {
    q: "Com es diu el canvi d'estat de sòlid a líquid?",
    o: ['Evaporació', 'Condensació', 'Fusió', 'Solidificació'],
    a: 2,
  },
  {
    q: "Quin és l'element químic més abundant a l'univers?",
    o: ['Oxigen', 'Hidrogen', 'Carboni', 'Heli'],
    a: 1,
  },
  {
    q: 'Com es diu la unitat bàsica de la matèria?',
    o: ['Molècula', 'Àtom', 'Cèl·lula', 'Ió'],
    a: 1,
  },
  {
    q: "Quin tipus d'energia és la llum del sol?",
    o: ['Química', 'Nuclear', 'Radiant/solar', 'Cinètica'],
    a: 2,
  },
  {
    q: 'Com es diu el canvi de líquid a gas?',
    o: ['Condensació', 'Fusió', 'Solidificació', 'Evaporació'],
    a: 3,
  },
  {
    q: "Quin material condueix millor l'electricitat?",
    o: ['Plàstic', 'Fusta', 'Metall', 'Vidre'],
    a: 2,
  },
  {
    q: "Com es diu la propietat que fa que els imants s'atreguin?",
    o: ['Electricitat', 'Magnetisme', 'Gravetat', 'Fricció'],
    a: 1,
  },
  {
    q: 'Quin color absorbeix més calor?',
    o: ['Blanc', 'Groc', 'Verd', 'Negre'],
    a: 3,
  },
  {
    q: 'Com es diu el canvi de gas a líquid?',
    o: ['Evaporació', 'Condensació', 'Fusió', 'Solidificació'],
    a: 1,
  },
  {
    q: "Quin tipus d'energia s'emmagatzema als aliments?",
    o: ['Cinètica', 'Elèctrica', 'Química', 'Lumínica'],
    a: 2,
  },
  {
    q: "Com es diu l'energia del moviment?",
    o: ['Potencial', 'Cinètica', 'Química', 'Tèrmica'],
    a: 1,
  },
  {
    q: 'Quin material és aïllant de la calor?',
    o: ['Metall', 'Vidre', 'Llana', 'Coure'],
    a: 2,
  },
  {
    q: 'Com es diu la transferència de calor per contacte directe?',
    o: ['Convecció', 'Radiació', 'Conducció', 'Irradiació'],
    a: 2,
  },
  {
    q: "Quin tipus d'ona és el so?",
    o: ['Electromagnètica', 'Mecànica', 'Lluminosa', 'Radiant'],
    a: 1,
  },
  {
    q: 'Quin color de la llum té la freqüència més alta?',
    o: ['Vermell', 'Groc', 'Verd', 'Violat'],
    a: 3,
  },
  {
    q: "Com es diu l'energia emmagatzemada per la posició d'un objecte?",
    o: ['Cinètica', 'Potencial', 'Química', 'Tèrmica'],
    a: 1,
  },
  {
    q: "Quin és l'estat de la matèria on les molècules estan més separades?",
    o: ['Sòlid', 'Líquid', 'Gasós', 'Plasma'],
    a: 2,
  },
  {
    q: 'Com es diu la propietat de la matèria que mesura la quantitat de massa per unitat de volum?',
    o: ['Pes', 'Densitat', 'Pressió', 'Volum'],
    a: 1,
  },
  {
    q: "Quin tipus d'energia produeix el Sol?",
    o: ['Geotèrmica', 'Nuclear i radiant', 'Química', 'Cinètica'],
    a: 1,
  },
  {
    q: "Com es diu la llei que diu que l'energia no es crea ni es destrueix?",
    o: [
      'Llei de Newton',
      "Conservació de l'energia",
      'Llei de Boyle',
      'Llei de Faraday',
    ],
    a: 1,
  },
  {
    q: 'Quin material és transparent a la llum?',
    o: ['Fusta', 'Pedra', 'Vidre', 'Ferro'],
    a: 2,
  },
  {
    q: "Com es diu l'efecte d'un prisma sobre la llum blanca?",
    o: ['Reflexió', 'Refracció i dispersió', 'Absorció', 'Difracció'],
    a: 1,
  },
  {
    q: 'Quin gas es forma quan es crema carboni?',
    o: ['Oxigen', 'Nitrogen', 'Diòxid de carboni', 'Metà'],
    a: 2,
  },
  {
    q: "Com es diu la mesura de la quantitat de matèria d'un cos?",
    o: ['Pes', 'Massa', 'Volum', 'Densitat'],
    a: 1,
  },
  {
    q: "Quin és l'efecte del fred sobre la matèria líquida?",
    o: ["S'evapora", "S'expandeix", 'Es solidifica', 'Es dissol'],
    a: 2,
  },
  {
    q: "Com es diu el fenomen pel qual la llum canvia de direcció al passar d'un medi a un altre?",
    o: ['Reflexió', 'Refracció', 'Difracció', 'Polarització'],
    a: 1,
  },
  {
    q: "Quin és l'estat de la matèria amb forma pròpia i volum definit?",
    o: ['Gasós', 'Líquid', 'Sòlid', 'Plasma'],
    a: 2,
  },
  {
    q: "Com es diu l'energia alliberada en les reaccions nuclears?",
    o: ['Química', 'Cinètica', 'Nuclear', 'Tèrmica'],
    a: 2,
  },
  {
    q: 'Quin instrument mesura la temperatura?',
    o: ['Baròmetre', 'Termòmetre', 'Higròmetre', 'Anemòmetre'],
    a: 1,
  },
];

Q.ca.forces = [
  {
    q: 'Com es diu la força que fa que els objectes caiguin cap a terra?',
    o: ['Magnetisme', 'Gravetat', 'Fricció', 'Tensió'],
    a: 1,
  },
  {
    q: 'Quin simple màquina multiplica la força aplicada?',
    o: ['Roda', 'Palanca', 'Pla inclinat', 'Totes les anteriors'],
    a: 3,
  },
  {
    q: 'Com es diu la resistència al moviment entre dues superfícies?',
    o: ['Gravetat', 'Fricció', 'Tensió', 'Pressió'],
    a: 1,
  },
  {
    q: 'Quin tipus de palanca té el punt de recolzament entre la força i la resistència?',
    o: ['1r grau', '2n grau', '3r grau', '4t grau'],
    a: 0,
  },
  {
    q: 'Quin instrument mesura la força?',
    o: ['Baròmetre', 'Dinamòmetre', 'Termòmetre', 'Voltímetre'],
    a: 1,
  },
  {
    q: 'Com es diu la unitat de força en el sistema internacional?',
    o: ['Kilogram', 'Newton', 'Joule', 'Watt'],
    a: 1,
  },
  {
    q: 'Quin tipus de màquina simple és una rampa?',
    o: ['Palanca', 'Politja', 'Pla inclinat', 'Roda i eix'],
    a: 2,
  },
  {
    q: 'Com es diu la força que actua sobre un objecte submergit en un fluid?',
    o: ['Gravetat', 'Pressió', 'Empenta o flotació', 'Tensió'],
    a: 2,
  },
  {
    q: 'Quin científic va descobrir la llei de la gravetat?',
    o: ['Einstein', 'Galileu', 'Newton', 'Arquimedes'],
    a: 2,
  },
  {
    q: 'Com es diu la màquina que converteix energia elèctrica en moviment?',
    o: ['Generador', 'Motor elèctric', 'Transformador', 'Alternador'],
    a: 1,
  },
  {
    q: 'Quin tipus de força fa que un imant atragi el ferro?',
    o: ['Elèctrica', 'Magnètica', 'Gravitatòria', 'Nuclear'],
    a: 1,
  },
  {
    q: 'Com es diu el principi que descriu el comportament dels objectes submergits?',
    o: [
      'Principi de Newton',
      "Principi d'Arquimedes",
      'Principi de Pascal',
      'Llei de Boyle',
    ],
    a: 1,
  },
  {
    q: "Quin és l'efecte de la llei d'acció-reacció?",
    o: [
      'Tota força té una força oposada igual',
      "Les forces s'anul·len",
      'Tota força accelera',
      'Les forces es multipliquen',
    ],
    a: 0,
  },
  {
    q: 'Com es diu la màquina que facilita hissar objectes pesats?',
    o: ['Palanca', 'Pla inclinat', 'Politja', 'Cargol'],
    a: 2,
  },
  {
    q: "Quin tipus d'energia té un objecte en moviment?",
    o: ['Potencial', 'Cinètica', 'Química', 'Tèrmica'],
    a: 1,
  },
  {
    q: 'Com es diu la força que manté els planetes en òrbita?',
    o: ['Magnètica', 'Nuclear', 'Gravitatòria', 'Elèctrica'],
    a: 2,
  },
  {
    q: 'Quin efecte té la fricció sobre el moviment?',
    o: ["L'accelera", 'El frena', 'No el canvia', "L'inverteix"],
    a: 1,
  },
  {
    q: 'Com es diu la màquina simple que consisteix en una barra rígida amb un punt de suport?',
    o: ['Pla inclinat', 'Cargol', 'Palanca', 'Politja'],
    a: 2,
  },
  {
    q: "Quin és l'efecte d'aplicar una força a un objecte en repòs?",
    o: ['Continua en repòs', "S'accelera", 'Es deforma', 'Desapareix'],
    a: 1,
  },
  {
    q: 'Com es diuen les forces que actuen en la mateixa direcció però en sentits contraris?',
    o: [
      'Forces iguals',
      'Forces oposades',
      'Forces paral·leles',
      'Forces centrífugues',
    ],
    a: 1,
  },
  {
    q: 'Quin tipus de palanca és unes estisores?',
    o: ['1r grau', '2n grau', '3r grau', 'Cap grau'],
    a: 0,
  },
  {
    q: "Com es diu l'energia que té un objecte per la seva posició elevada?",
    o: ['Cinètica', 'Tèrmica', 'Potencial gravitatòria', 'Nuclear'],
    a: 2,
  },
  {
    q: "Quin instrument s'utilitza per mesurar la pressió de l'aire?",
    o: ['Termòmetre', 'Baròmetre', 'Higròmetre', 'Anemòmetre'],
    a: 1,
  },
  {
    q: 'Com es diu la força de fregament que actua sobre un objecte que llisca?',
    o: [
      'Fricció estàtica',
      'Fricció dinàmica',
      'Tensió superficial',
      'Pressió',
    ],
    a: 1,
  },
  {
    q: 'Quin principi explica per que un avió vola?',
    o: ['Newton', 'Arquimedes', 'Bernoulli', 'Pascal'],
    a: 2,
  },
  {
    q: "Com es diu la capacitat d'un cos per realitzar un treball?",
    o: ['Força', 'Pressió', 'Energia', 'Potència'],
    a: 2,
  },
  {
    q: 'Quin tipus de roda és un engranatge?',
    o: ['Roda simple', 'Roda dentada', 'Politja', 'Cargol'],
    a: 1,
  },
  {
    q: 'Com es diu la unitat de treball i energia?',
    o: ['Newton', 'Watt', 'Joule', 'Pascal'],
    a: 2,
  },
  {
    q: 'Quin efecte té la gravetat sobre els objectes en caiguda lliure?',
    o: [
      'Els frena',
      'Els accelera uniformement',
      'No els afecta',
      'Els fa girar',
    ],
    a: 1,
  },
  {
    q: 'Com es diu la màquina que transforma el moviment giratori en lineal o al revés?',
    o: ['Palanca', 'Cargol', 'Manivela', 'Pla inclinat'],
    a: 2,
  },
];

Q.ca.paisatges = [
  {
    q: 'Quin tipus de paisatge ha estat modificat per les persones?',
    o: [
      'Paisatge natural',
      'Paisatge lunar',
      'Paisatge humanitzat',
      'Paisatge volcànic',
    ],
    a: 2,
  },
  {
    q: "Com es diu el curs d'aigua que desemboca al mar?",
    o: ['Llac', 'Riu', 'Embassament', 'Font'],
    a: 1,
  },
  {
    q: "Com es diu la forma de relleu envoltada d'aigua per tots els costats?",
    o: ['Península', 'Continent', 'Illa', 'Golf'],
    a: 2,
  },
  {
    q: 'Quin tipus de clima hi ha als pols?',
    o: ['Tropical', 'Mediterrani', 'Polar', 'Desèrtic'],
    a: 2,
  },
  {
    q: 'Com es diu el gran continent de gel que hi ha al pol Sud?',
    o: ['Àrtic', 'Groenlàndia', 'Antàrtida', 'Sibèria'],
    a: 2,
  },
  {
    q: 'Quins tipus de relleu hi ha?',
    o: [
      'Plana, vall, muntanya',
      'Sorra, pedra, herba',
      'Mar, riu, llac',
      'Desert, selva, sabana',
    ],
    a: 0,
  },
  {
    q: 'Com es diu la terra que entra al mar formant un triangle?',
    o: ['Illa', 'Delta', 'Promontori', 'Golf'],
    a: 1,
  },
  {
    q: 'Quin és el desert més gran del món?',
    o: ['Sahara', 'Atacama', 'Gobi', 'Àrab'],
    a: 0,
  },
  {
    q: 'Com es diu la zona de baixa altitud entre muntanyes?',
    o: ['Cim', 'Vall', 'Vessant', 'Coll'],
    a: 1,
  },
  {
    q: 'Quin tipus de bosc hi ha a les zones tropicals?',
    o: ['Bosc de coníferes', 'Selva tropical', 'Bosc caducifoli', 'Estepa'],
    a: 1,
  },
  {
    q: 'Com es diu la terra que entra al mar formant un apèndix però unida al continent?',
    o: ['Illa', 'Cap', 'Península', 'Delta'],
    a: 2,
  },
  {
    q: "Quin és el relleu format per roques en forma d'arc?",
    o: ['Escarpa', 'Arc', 'Penya-segat', 'Cova'],
    a: 1,
  },
  {
    q: "Com es diu l'estudi del relleu terrestre?",
    o: ['Geologia', 'Orografia', 'Hidrografia', 'Climatologia'],
    a: 1,
  },
  {
    q: 'Quin tipus de paisatge domina a les zones àrides?',
    o: ['Selva', 'Prat', 'Desert', 'Tundra'],
    a: 2,
  },
  {
    q: 'Com es diu la distància al nivell del mar?',
    o: ['Latitud', 'Longitud', 'Altitud', 'Profunditat'],
    a: 2,
  },
  {
    q: 'Quin fenomen forma els penya-segats costaners?',
    o: ['El vent', "L'erosió marina", "L'activitat volcànica", 'Els glaciars'],
    a: 1,
  },
  {
    q: 'Com es diu el tros de terra pla i elevat?',
    o: ['Vall', 'Plana', 'Altiplà o meseta', 'Coll'],
    a: 2,
  },
  {
    q: 'Quin tipus de vegetació hi ha a la Mediterrània?',
    o: ['Selva plujosa', 'Matoll mediterrani', 'Tundra', 'Sabana'],
    a: 1,
  },
  {
    q: 'Com es diu la línia que uneix punts de la mateixa altitud en un mapa?',
    o: ['Meridià', 'Paral·lel', 'Corba de nivell', 'Isogona'],
    a: 2,
  },
  {
    q: 'Quin tipus de costa és la que té penya-segats alts?',
    o: ['Costa baixa', 'Costa alta', 'Costa deltaica', 'Costa arenosa'],
    a: 1,
  },
  {
    q: 'Com es diu la zona de transició entre dos ecosistemes?',
    o: ['Bioma', 'Ecotò', 'Hàbitat', 'Nínxol'],
    a: 1,
  },
  {
    q: "Quin és el riu més llarg d'Europa?",
    o: ['Rin', 'Danubi', 'Volga', 'Sena'],
    a: 2,
  },
  {
    q: 'Com es diu la mapa que mostra el relleu?',
    o: ['Plànol', 'Mapa polític', 'Mapa físic', 'Mapa climàtic'],
    a: 2,
  },
  {
    q: 'Quin tipus de sol hi ha als paisatges desèrtics?',
    o: [
      'Sol fèrtil',
      'Sol sorrenc i àrid',
      'Sol argilós humit',
      'Sol volcànic ric',
    ],
    a: 1,
  },
  {
    q: 'Com es diuen les formes de relleu creades pels glaciars?',
    o: ['Badlands', 'Morenes i valls glacials', 'Deltes', 'Dolines'],
    a: 1,
  },
  {
    q: "Quin tipus de paisatge caracteritza les zones al voltant de l'equador?",
    o: ['Tundra', 'Selva tropical', 'Desert', 'Estepa'],
    a: 1,
  },
  {
    q: "Com es diu el punt més alt d'una muntanya?",
    o: ['Coll', 'Cim', 'Cresta', 'Vessant'],
    a: 1,
  },
  {
    q: 'Quin és el continent amb major diversitat de paisatges?',
    o: ['Europa', 'Àsia', 'Àfrica', 'Amèrica del Sud'],
    a: 1,
  },
  {
    q: 'Com es diu el camp dedicat al cultiu de cereals?',
    o: ['Bosc', 'Conreu de secà', 'Prat', 'Vinya'],
    a: 1,
  },
  {
    q: "Quin tipus de paisatge domina el centre d'Espanya?",
    o: ['Costa litoral', 'Meseta', 'Muntanya alpina', 'Delta'],
    a: 1,
  },
];

Q.ca.clima = [
  {
    q: "Com es diu l'instrument que mesura la temperatura?",
    o: ['Baròmetre', 'Termòmetre', 'Higròmetre', 'Anemòmetre'],
    a: 1,
  },
  {
    q: 'Quin instrument mesura la velocitat del vent?',
    o: ['Termòmetre', 'Baròmetre', 'Anemòmetre', 'Higròmetre'],
    a: 2,
  },
  {
    q: 'Com es diu el fenomen en el qual les temperatures globals augmenten?',
    o: [
      'Pluja àcida',
      'Efecte hivernacle',
      'Escalfament global',
      "Forat de la capa d'ozó",
    ],
    a: 2,
  },
  {
    q: 'Quin tipus de precipitació és la més comuna?',
    o: ['Neu', 'Pluja', 'Calamarsa', 'Boira'],
    a: 1,
  },
  {
    q: 'Com es diu el vent fort i fred que bufa del nord a Catalunya?',
    o: ['Gregal', 'Tramuntana', 'Llevant', 'Garbí'],
    a: 1,
  },
  {
    q: 'Quin clima té Espanya a la zona costanera mediterrània?',
    o: ['Oceànic', 'Continental', 'Mediterrani', 'Desèrtic'],
    a: 2,
  },
  {
    q: "Com es diu l'instrument que mesura la humitat de l'aire?",
    o: ['Termòmetre', 'Baròmetre', 'Anemòmetre', 'Higròmetre'],
    a: 3,
  },
  {
    q: 'Quin és el fenomen de precipitació sòlida?',
    o: ['Pluja', 'Boira', 'Neu', 'Roada'],
    a: 2,
  },
  {
    q: "Com es diu l'estudi del temps atmosfèric?",
    o: ['Climatologia', 'Meteorologia', 'Ecologia', 'Geologia'],
    a: 1,
  },
  {
    q: "Quin gas contribueix més a l'efecte hivernacle?",
    o: ['Oxigen', 'Nitrogen', 'Diòxid de carboni', 'Argó'],
    a: 2,
  },
  {
    q: 'Com es diu la diferència entre el temps i el clima?',
    o: [
      'No hi ha diferència',
      'El temps és puntual, el clima és a llarg termini',
      'El clima és puntual, el temps és a llarg termini',
      'Són el mateix',
    ],
    a: 1,
  },
  {
    q: 'Quin instrument mesura la pressió atmosfèrica?',
    o: ['Termòmetre', 'Baròmetre', 'Higròmetre', 'Pluviòmetre'],
    a: 1,
  },
  {
    q: "Com es diu el fenomen pel qual l'aire calent puja?",
    o: ['Convecció', 'Conducció', 'Radiació', 'Inversió tèrmica'],
    a: 0,
  },
  {
    q: "Quin és el clima de les zones properes a l'equador?",
    o: ['Polar', 'Temperat', 'Tropical', 'Continental'],
    a: 2,
  },
  {
    q: "Com es diu la capa de l'atmosfera on es produeix el temps?",
    o: ['Estratosfera', 'Troposfera', 'Mesosfera', 'Termosfera'],
    a: 1,
  },
  {
    q: 'Quin fenomen provoca les pluges torrencials a la costa mediterrània?',
    o: ['Tramuntana', 'Llevant', 'Gota freda', 'Anticicló'],
    a: 2,
  },
  {
    q: 'Com es diu la mesura de la quantitat de pluja caiguda?',
    o: ['Temperatura', 'Humitat', 'Precipitació', 'Pressió'],
    a: 2,
  },
  {
    q: 'Quin tipus de vent porta humitat del mar cap a terra?',
    o: ['Vent de terra', 'Brisa marina', 'Tramuntana', 'Gregal'],
    a: 1,
  },
  {
    q: "Com es diu l'escalfament anormal del Pacífic que afecta el clima mundial?",
    o: ['La Niña', 'El Niño', 'La Tramuntana', "L'Anticicló"],
    a: 1,
  },
  {
    q: 'Quin tipus de núvol és pla i en forma de capes?',
    o: ['Cúmul', 'Estrat', 'Nimbe', 'Cirrus'],
    a: 1,
  },
  {
    q: 'Com es diu el vent local que bufa de dia del mar cap a terra?',
    o: ['Tramuntana', 'Mestral', 'Brisa marina', 'Garbí'],
    a: 2,
  },
  {
    q: 'Quin és el clima de les zones polars?',
    o: ['Tropical', 'Mediterrani', 'Polar o glacial', 'Continental'],
    a: 2,
  },
  {
    q: "Com es diu la mesura de vapor d'aigua a l'aire?",
    o: ['Temperatura', 'Humitat relativa', 'Pressió', 'Precipitació'],
    a: 1,
  },
  {
    q: 'Quin fenomen natural produeix llamps i trons?',
    o: ['Huracà', 'Torb', 'Tempesta elèctrica', 'Cicló'],
    a: 2,
  },
  {
    q: "Com es diu el canvi de clima a llarg termini produït per l'activitat humana?",
    o: ['Efecte hivernacle', 'Canvi climàtic', 'Pluja àcida', 'Desertificació'],
    a: 1,
  },
  {
    q: "Quin és el mes més fred a l'hemisferi nord?",
    o: ['Novembre', 'Desembre', 'Gener', 'Febrer'],
    a: 2,
  },
  {
    q: "Com es diuen les masses d'aire fred que provenen del nord?",
    o: [
      'Anticiclons',
      'Borrasques àrtiques',
      'Fronts freds',
      'Inversions tèrmiques',
    ],
    a: 2,
  },
  {
    q: "Quin és el fenomen pel qual l'aire s'escalfa i ascendeix creant núvols?",
    o: ['Inversió tèrmica', 'Convecció tèrmica', 'Subsidència', 'Advecció'],
    a: 1,
  },
  {
    q: "Com es diu l'instrument que recull i mesura la pluja?",
    o: ['Higròmetre', 'Anemòmetre', 'Pluviòmetre', 'Baròmetre'],
    a: 2,
  },
  {
    q: 'Quin tipus de clima és el de les illes Canàries?',
    o: ['Continental', 'Oceànic', 'Subtropical', 'Mediterrani'],
    a: 2,
  },
];

Q.ca.historia = [
  {
    q: 'Com es diu el sistema de govern on el poder el té el poble?',
    o: ['Monarquia', 'Democràcia', 'Oligarquia', 'Dictadura'],
    a: 1,
  },
  {
    q: 'A quina civilització pertanyien els faraons?',
    o: ['Grega', 'Romana', 'Egípcia', 'Mesopotàmica'],
    a: 2,
  },
  {
    q: 'Com es diu el poble que va habitar la Península Ibèrica abans dels romans?',
    o: ['Els grecs', 'Els fenicis', 'Els ibers', 'Els celtes'],
    a: 2,
  },
  {
    q: 'Qui va ser el primer explorador que va arribar a Amèrica el 1492?',
    o: [
      'Vasco de Gama',
      'Hernán Cortés',
      'Cristòfor Colom',
      'Amerigo Vespucci',
    ],
    a: 2,
  },
  {
    q: 'En quina època es van construir les pirèmides egípcies?',
    o: ['Edat Moderna', 'Edat Mitja', 'Edat Antiga', 'Edat Contemporània'],
    a: 2,
  },
  {
    q: "Com es diu el mur construït per l'Imperi Romà al nord de Britania?",
    o: ['Mur de Berlín', 'Muralla de la Xina', "Mur d'Adrià", 'Mur de Trajà'],
    a: 2,
  },
  {
    q: "Quin any va caure l'Imperi Romà d'Occident?",
    o: ['476 dC', '1492 dC', '1066 dC', '800 dC'],
    a: 0,
  },
  {
    q: "Com es diu l'escriptura dels antics egipcis?",
    o: ['Cuneïforme', 'Jeroglífics', 'Alfabet fenici', 'Runes'],
    a: 1,
  },
  {
    q: 'Quina cultura va inventar la roda?',
    o: ['Grega', 'Egípcia', 'Mesopotàmica', 'Romana'],
    a: 2,
  },
  {
    q: "Com es diuen els guerrers japonesos de l'Edat Mitja?",
    o: ['Ninges', 'Samuaris', 'Xoguns', 'Ronins'],
    a: 1,
  },
  {
    q: 'Quin any va arribar Colom a Amèrica?',
    o: ['1492', '1500', '1488', '1510'],
    a: 0,
  },
  {
    q: 'Com es diu la revolució que va transformar la producció artesanal en industrial?',
    o: [
      'Revolució Francesa',
      'Revolució Industrial',
      'Revolució Americana',
      'Revolució Agrícola',
    ],
    a: 1,
  },
  {
    q: 'Qui va ser el líder de la Revolució Americana?',
    o: [
      'Abraham Lincoln',
      'George Washington',
      'Benjamin Franklin',
      'Thomas Jefferson',
    ],
    a: 1,
  },
  {
    q: 'En quin any va esclatar la Primera Guerra Mundial?',
    o: ['1905', '1914', '1918', '1939'],
    a: 1,
  },
  {
    q: "Com es diu l'escriptura dels antics mesopotàmics?",
    o: ['Jeroglífics', 'Runes', 'Cuneïforme', 'Alfabet'],
    a: 2,
  },
  {
    q: 'Quin any va caure el Mur de Berlín?',
    o: ['1985', '1989', '1991', '1993'],
    a: 1,
  },
  {
    q: "Com es diuen les persones que van construir les catedrals gòtiques a l'Edat Mitja?",
    o: ['Esclaus', "Artesans i mestres d'obra", 'Cavallers', 'Monjos'],
    a: 1,
  },
  {
    q: 'Qui va ser el primer home a posar el peu a la Lluna?',
    o: ['Yuri Gagarin', 'Buzz Aldrin', 'Neil Armstrong', 'John Glenn'],
    a: 2,
  },
  {
    q: 'En quin any va acabar la Segona Guerra Mundial?',
    o: ['1943', '1944', '1945', '1946'],
    a: 2,
  },
  {
    q: "Com es diu el sistema econòmic i social de l'Edat Mitja basat en la terra?",
    o: ['Capitalisme', 'Socialisme', 'Feudalisme', 'Mercantilisme'],
    a: 2,
  },
  {
    q: "Qui va ser el dictador de l'Alemanya nazi?",
    o: ['Stalin', 'Mussolini', 'Hitler', 'Franco'],
    a: 2,
  },
  {
    q: 'Com es diu la gran expedició de Vasco de Gama?',
    o: [
      'Va arribar a Amèrica',
      'Va circumnavegar el món',
      "Va arribar a l'Índia per mar",
      'Va descobrir Austràlia',
    ],
    a: 2,
  },
  {
    q: 'En quin continent es van desenvolupar les primeres civilitzacions?',
    o: ['Europa', 'Àsia i Àfrica (Mesopotàmia i Egipte)', 'Amèrica', 'Oceania'],
    a: 1,
  },
  {
    q: 'Com es diu la cèlebre batalla del 1066 que va canviar Anglaterra?',
    o: [
      "Batalla d'Hastings",
      'Batalla de Waterloo',
      'Batalla de Maratón',
      'Batalla de Troia',
    ],
    a: 0,
  },
  {
    q: "Quin va ser el primer satèl·lit artificial llançat a l'espai?",
    o: ['Apollo 11', 'Explorer 1', 'Sputnik', 'Vostok'],
    a: 2,
  },
  {
    q: 'Com es diu la civilització que va crear els Jocs Olímpics?',
    o: ['Romana', 'Grega', 'Egípcia', 'Persa'],
    a: 1,
  },
  {
    q: 'Quin any va esclatar la Revolució Francesa?',
    o: ['1776', '1789', '1800', '1815'],
    a: 1,
  },
  {
    q: "Com es diu el sistema d'esclavitud als EUA que va abolir Lincoln?",
    o: ['Feudalisme', 'Esclavitud', 'Colonialisme', 'Imperialisme'],
    a: 1,
  },
  {
    q: 'Qui va ser el gran general cartaginès que va travessar els Alps amb elefants?',
    o: ['Escipió', 'Anníbal', 'Cèsar', 'Pompeu'],
    a: 1,
  },
  {
    q: 'En quin any va proclamar-se la República a Espanya per primera vegada?',
    o: ['1868', '1873', '1931', '1936'],
    a: 1,
  },
];

Q.ca.societat = [
  {
    q: 'Com es diu el sistema de govern on el rei o reina hereta el poder?',
    o: ['Democràcia', 'República', 'Monarquia', 'Aristocràcia'],
    a: 2,
  },
  {
    q: "Quins són els tres poders de l'Estat?",
    o: [
      'Rei, president i jutge',
      'Legislatiu, executiu i judicial',
      'Govern, oposició i jutjats',
      'Exèrcit, policia i justícia',
    ],
    a: 1,
  },
  {
    q: 'Com es diu el document que recull els drets i deures dels ciutadans?',
    o: ['Llei ordinària', 'Constitució', "Estatut d'autonomia", 'Reglament'],
    a: 1,
  },
  {
    q: 'Quants anys cal tenir per votar a Espanya?',
    o: ['16', '18', '21', '25'],
    a: 1,
  },
  {
    q: "Com es diu l'organisme internacional creat per mantenir la pau?",
    o: ['OTAN', 'Unió Europea', 'Nacions Unides', 'UNESCO'],
    a: 2,
  },
  {
    q: "Quin és el document que acredita la identitat d'una persona?",
    o: ['Passaport', 'DNI', 'Carnet de conduir', 'Targeta sanitaria'],
    a: 1,
  },
  {
    q: "Com es diu la llei fonamental d'un país?",
    o: ['Reglament', 'Decret', 'Constitució', 'Estatut'],
    a: 2,
  },
  {
    q: 'Quin organisme governa la Unió Europea?',
    o: [
      'El Parlament Europeu i la Comissió Europea',
      'Només el Parlament',
      'Només el Consell',
      "El president d'Alemanya",
    ],
    a: 0,
  },
  {
    q: "Com es diu l'impost que paguen els ciutadans per finançar serveis públics?",
    o: ['Multa', 'Impost', 'Deute', 'Crèdit'],
    a: 1,
  },
  {
    q: 'Quin dret permet als ciutadans expressar les seves opinions lliurement?',
    o: [
      'Dret al vot',
      "Llibertat d'expressió",
      "Dret a l'habitatge",
      'Dret a la salut',
    ],
    a: 1,
  },
  {
    q: "Com es diu el cap de l'Estat a Espanya?",
    o: [
      'President del govern',
      'Rei o Reina',
      "Ministre de l'interior",
      'President del Senat',
    ],
    a: 1,
  },
  {
    q: 'Quantes comunitats autònomes té Espanya?',
    o: ['15', '17', '19', '21'],
    a: 1,
  },
  {
    q: "Com es diu l'organisme que fa les lleis a Espanya?",
    o: [
      'El Govern',
      'Les Corts Generals',
      'El Tribunal Suprem',
      'La Casa Reial',
    ],
    a: 1,
  },
  {
    q: "Quin dret bàsic garanteix l'educació gratuïta?",
    o: [
      'Dret a la salut',
      "Dret a l'educació",
      'Dret al treball',
      'Dret a la propietat',
    ],
    a: 1,
  },
  {
    q: "Com es diu la persona que representa l'Estat en un altre país?",
    o: ['Ministre', 'Cònsol', 'Ambaixador', 'Delegat'],
    a: 2,
  },
  {
    q: "Quants membres té el Congrés dels Diputats d'Espanya?",
    o: ['200', '350', '400', '500'],
    a: 1,
  },
  {
    q: "Com es diu l'acord entre dos o més països?",
    o: ['Llei', 'Tractat', 'Reglament', 'Decret'],
    a: 1,
  },
  {
    q: 'Quin és el paper dels sindicats?',
    o: [
      'Fer lleis',
      'Defensar els drets dels treballadors',
      'Gestionar hospitals',
      'Controlar els bancs',
    ],
    a: 1,
  },
  {
    q: 'Com es diu el dret que permet a tothom tenir un judici just?',
    o: [
      'Dret al vot',
      "Llibertat d'expressió",
      'Tutela judicial efectiva',
      'Dret a la propietat',
    ],
    a: 2,
  },
  {
    q: 'Quin organisme gestiona els conflictes entre ciutadans a Espanya?',
    o: ['El Parlament', 'Els Jutjats i Tribunals', 'El Govern', 'La Policia'],
    a: 1,
  },
  {
    q: 'Com es diu el document que reconeix els drets humans a nivell mundial?',
    o: [
      'Constitució espanyola',
      'Tractat de Maastricht',
      'Declaració Universal dels Drets Humans',
      'Carta Magna',
    ],
    a: 2,
  },
  {
    q: 'Quin any va entrar Espanya a la Unió Europea?',
    o: ['1975', '1978', '1986', '1992'],
    a: 2,
  },
  {
    q: "Com es diu l'òrgan que controla si les lleis respecten la Constitució?",
    o: [
      'Tribunal Suprem',
      'Tribunal Constitucional',
      'Audiència Nacional',
      "Consell d'Estat",
    ],
    a: 1,
  },
  {
    q: 'Quin dret permet als treballadors deixar de treballar col·lectivament?',
    o: [
      'Dret al vot',
      'Dret de vaga',
      "Dret a l'habitatge",
      "Dret a l'educació",
    ],
    a: 1,
  },
  {
    q: 'Com es diu la moneda de la Unió Europea?',
    o: ['Dòlar', 'Franc', 'Euro', 'Libra'],
    a: 2,
  },
  {
    q: 'Quants diputats al Parlament Europeu té Espanya aproximadament?',
    o: ['20', '40', '59', '80'],
    a: 2,
  },
  {
    q: 'Com es diu el dret a no ser discriminat per raça, sexe o religió?',
    o: [
      'Dret al treball',
      "Principi d'igualtat",
      'Dret a la propietat',
      'Llibertat de circulació',
    ],
    a: 1,
  },
  {
    q: "Quin organisme s'encarrega de la salut pública a Catalunya?",
    o: [
      'Ajuntament',
      'Diputació',
      'Generalitat de Catalunya',
      "Govern d'Espanya",
    ],
    a: 2,
  },
  {
    q: "Com es diu l'elecció periòdica en la qual els ciutadans trien els seus representants?",
    o: ['Referèndum', 'Eleccions', 'Plebiscit', 'Consulta'],
    a: 1,
  },
  {
    q: "Quin és el màxim òrgan judicial d'Espanya?",
    o: [
      'Audiència Nacional',
      'Tribunal Constitucional',
      'Tribunal Suprem',
      'Jutjat de Pau',
    ],
    a: 2,
  },
];

// ── SPANISH VERSIONS (abbreviated for key topics — same structure) ──
Q.es.univers = Q.ca.univers.map((q) => ({ ...q })); // Will be translated below
Q.es.planeta = Q.ca.planeta.map((q) => ({ ...q }));
Q.es.roques = Q.ca.roques.map((q) => ({ ...q }));
Q.es.essersvius = Q.ca.essersvius.map((q) => ({ ...q }));
Q.es.plantes = Q.ca.plantes.map((q) => ({ ...q }));
Q.es.animals = Q.ca.animals.map((q) => ({ ...q }));
Q.es.humans = Q.ca.humans.map((q) => ({ ...q }));
Q.es.materia = Q.ca.materia.map((q) => ({ ...q }));
Q.es.forces = Q.ca.forces.map((q) => ({ ...q }));
Q.es.paisatges = Q.ca.paisatges.map((q) => ({ ...q }));
Q.es.clima = Q.ca.clima.map((q) => ({ ...q }));
Q.es.historia = Q.ca.historia.map((q) => ({ ...q }));
Q.es.societat = Q.ca.societat.map((q) => ({ ...q }));

// Spanish translations for all questions
const ES_TRANSLATIONS = {
  univers: [
    {
      q: '¿Cuál es el planeta más grande del Sistema Solar?',
      o: ['Saturno', 'Neptuno', 'Júpiter', 'Urano'],
    },
    {
      q: '¿Cuánto tiempo tarda la Tierra en dar una vuelta al Sol?',
      o: ['24 horas', '1 mes', '365 días', '7 días'],
    },
    {
      q: '¿Qué movimiento de la Tierra provoca el día y la noche?',
      o: ['Traslación', 'Rotación', 'Precesión', 'Nutación'],
    },
    {
      q: '¿Cómo se llama nuestro sistema planetario?',
      o: ['Vía Láctea', 'Sistema Lunar', 'Sistema Solar', 'Universo'],
    },
    {
      q: '¿Cuántos planetas tiene el Sistema Solar?',
      o: ['7', '8', '9', '10'],
    },
    {
      q: '¿Qué planeta tiene los anillos más famosos?',
      o: ['Júpiter', 'Saturno', 'Urano', 'Neptuno'],
    },
    {
      q: '¿Cómo se llama la estrella más cercana a la Tierra?',
      o: ['Sirio', 'Alpha Centauri', 'El Sol', 'Vega'],
    },
    {
      q: '¿Qué planeta es el más cercano al Sol?',
      o: ['Venus', 'Mercurio', 'Marte', 'Tierra'],
    },
    {
      q: '¿Cuál es el planeta más alejado del Sol?',
      o: ['Saturno', 'Urano', 'Júpiter', 'Neptuno'],
    },
    {
      q: '¿Cuánto tiempo tarda la Tierra en girar sobre sí misma?',
      o: ['12 horas', '24 horas', '48 horas', '7 días'],
    },
    {
      q: '¿Cómo se llama la galaxia donde está nuestro Sistema Solar?',
      o: ['Andrómeda', 'Vía Láctea', 'Magallanes', 'Triangulum'],
    },
    {
      q: '¿Qué planeta es conocido como el planeta rojo?',
      o: ['Venus', 'Júpiter', 'Marte', 'Saturno'],
    },
    { q: '¿Cuántas lunas tiene Marte?', o: ['0', '1', '2', '4'] },
    {
      q: '¿Qué objeto del Sistema Solar no es un planeta pero orbita en él?',
      o: ['Cometa', 'Satélite', 'Asteroide', 'Todos los anteriores'],
    },
    {
      q: '¿En qué orden se encuentra la Tierra desde el Sol?',
      o: ['2ª', '3ª', '4ª', '5ª'],
    },
    {
      q: '¿Qué planeta tiene una gran mancha roja?',
      o: ['Marte', 'Saturno', 'Júpiter', 'Venus'],
    },
    {
      q: '¿Cómo se llama el movimiento de la Tierra alrededor del Sol?',
      o: ['Rotación', 'Traslación', 'Revolución', 'Órbita'],
    },
    {
      q: '¿Qué planeta es el más pequeño del Sistema Solar?',
      o: ['Plutón', 'Mercurio', 'Marte', 'Venus'],
    },
    {
      q: '¿Qué fenómeno ocurre cuando la Luna tapa el Sol completamente?',
      o: ['Eclipse lunar', 'Eclipse solar', 'Solsticio', 'Equinoccio'],
    },
    {
      q: '¿Cómo se llama la fase de la Luna cuando no recibe luz solar directa?',
      o: ['Luna llena', 'Luna nueva', 'Creciente', 'Menguante'],
    },
    {
      q: '¿Cuántos años luz mide la Vía Láctea de un extremo al otro?',
      o: ['1.000', '10.000', '100.000', '1.000.000'],
    },
    {
      q: '¿Cuál es el planeta más caliente del Sistema Solar?',
      o: ['Mercurio', 'Venus', 'Marte', 'Tierra'],
    },
    {
      q: '¿Cómo se llama una roca espacial que cae a la Tierra?',
      o: ['Cometa', 'Asteroide', 'Meteorito', 'Satélite'],
    },
    {
      q: '¿Cuántas estrellas tiene nuestra galaxia aproximadamente?',
      o: ['Millones', 'Miles de millones', 'Billones', 'Una sola'],
    },
    {
      q: '¿Qué instrumento se usa para observar los astros?',
      o: ['Microscopio', 'Telescopio', 'Prismáticos', 'Lupa'],
    },
    {
      q: '¿Cómo se llama la persona que estudia el Universo?',
      o: ['Biólogo', 'Astrónomo', 'Geólogo', 'Físico'],
    },
    {
      q: '¿Cuál es el satélite natural de la Tierra?',
      o: ['Fobos', 'Europa', 'La Luna', 'Titán'],
    },
    { q: '¿Cuántas fases tiene la Luna?', o: ['2', '3', '4', '6'] },
    {
      q: '¿Qué planeta es conocido por su color azul intenso?',
      o: ['Tierra', 'Neptuno', 'Urano', 'Venus'],
    },
    {
      q: '¿En qué año llegó el hombre a la Luna por primera vez?',
      o: ['1959', '1965', '1969', '1972'],
    },
  ],
  animals: [
    {
      q: '¿Qué animales son de sangre caliente?',
      o: [
        'Peces y reptiles',
        'Mamíferos y aves',
        'Anfibios y peces',
        'Reptiles y aves',
      ],
    },
    {
      q: '¿Cuál es el único mamífero capaz de volar?',
      o: ['El pingüino', 'El murciélago', 'La paloma', 'La nutria'],
    },
    {
      q: '¿Cómo respiran los peces?',
      o: ['Por pulmones', 'Por la piel', 'Por branquias', 'Por tráqueas'],
    },
    {
      q: '¿Qué grupo de animales hace metamorfosis?',
      o: ['Mamíferos', 'Aves', 'Anfibios', 'Reptiles'],
    },
    {
      q: '¿Cómo se llama el reptil más grande del mundo?',
      o: [
        'Lagarto gigante',
        'Cocodrilo marino',
        'Dragón de Komodo',
        'Pitón reticulada',
      ],
    },
    {
      q: 'Los ornitorrincos y las equidnas son mamíferos que...',
      o: [
        'Hacen metamorfosis',
        'Ponen huevos',
        'Producen leche sin glándulas',
        'Tienen branquias',
      ],
    },
    {
      q: '¿Qué mamífero marino es el más grande de todos?',
      o: ['El delfín', 'La orca', 'La ballena azul', 'El tiburón ballena'],
    },
    {
      q: '¿Cómo se llaman los animales que comen tanto plantas como animales?',
      o: ['Herbívoros', 'Carnívoros', 'Omnívoros', 'Parásitos'],
    },
    {
      q: '¿Qué animal es conocido por cambiar de color?',
      o: ['Tortuga', 'Camaleón', 'Lagarto', 'Salamandra'],
    },
    {
      q: '¿Cuál es la característica principal de los anfibios?',
      o: [
        'Piel cubierta de escamas',
        'Viven tanto en el agua como en tierra',
        'Siempre vuelan',
        'Son todos venenosos',
      ],
    },
    {
      q: '¿Cómo se llama el grupo de animales sin columna vertebral?',
      o: ['Vertebrados', 'Invertebrados', 'Anfibios', 'Reptiles'],
    },
    {
      q: '¿Qué insecto produce la miel?',
      o: ['Mariposa', 'Hormiga', 'Abeja', 'Avispa'],
    },
    {
      q: '¿Cómo se llaman las crías de mamíferos que se desarrollan en una bolsa?',
      o: ['Ovíparos', 'Marsupiales', 'Vivíparos', 'Amniotas'],
    },
    {
      q: '¿Qué animal tiene el cuello más largo del mundo?',
      o: ['Elefante', 'Jirafa', 'Camello', 'Hipopótamo'],
    },
    {
      q: '¿Cómo se llaman los animales que nacen de un huevo?',
      o: ['Vivíparos', 'Ovíparos', 'Ovovivíparos', 'Marsupiales'],
    },
    {
      q: '¿Cuál es el animal terrestre más rápido del mundo?',
      o: ['León', 'Guepardo', 'Caballo', 'Antílope'],
    },
    {
      q: '¿Cómo se llama el grupo de artrópodos con 8 patas?',
      o: ['Insectos', 'Miriápodos', 'Arácnidos', 'Crustáceos'],
    },
    {
      q: '¿Qué animal tiene la gestación más larga?',
      o: ['León', 'Elefante', 'Ballena', 'Jirafa'],
    },
    {
      q: '¿Cómo se llaman los animales que viven en el mar pero respiran aire?',
      o: ['Peces', 'Mamíferos marinos', 'Moluscos', 'Equinodermos'],
    },
    {
      q: '¿Qué animal es conocido por su larga trompa?',
      o: ['Hipopótamo', 'Rinoceronte', 'Elefante', 'Tapir'],
    },
    {
      q: '¿Cómo se llaman las plumas que cubren el cuerpo de las aves?',
      o: ['Escamas', 'Pelo', 'Plumaje', 'Cutícula'],
    },
    {
      q: '¿Cuál es el animal con la vista más aguda?',
      o: ['León', 'Águila', 'Halcón peregrino', 'Guepardo'],
    },
    {
      q: '¿Cómo se llaman los animales que duermen todo el invierno?',
      o: ['Migradores', 'Hibernadores', 'Noctámbulos', 'Estivadores'],
    },
    { q: '¿Cuántas patas tiene un insecto?', o: ['4', '6', '8', '10'] },
    {
      q: '¿Qué animal construye diques en los ríos?',
      o: ['Nutria', 'Castor', 'Liebre de agua', 'Turón'],
    },
    {
      q: '¿Cómo se llama el sonido que hacen las abejas?',
      o: ['Brum brum', 'Zumbido', 'Ronroneo', 'Silbido'],
    },
    {
      q: '¿Qué reptil puede regenerar la cola perdida?',
      o: ['Cocodrilo', 'Serpiente', 'Lagarto', 'Tortuga'],
    },
    {
      q: '¿Cómo se llama la ciencia que estudia los animales?',
      o: ['Botánica', 'Zoología', 'Ecología', 'Etología'],
    },
    {
      q: '¿Cuál es el ave no voladora más grande del mundo?',
      o: ['Pingüino gigante', 'Avestruz', 'Ñandú', 'Casuario'],
    },
    {
      q: '¿Cómo se llaman los animales que se mueven según las estaciones?',
      o: ['Hibernadores', 'Migradores', 'Nómadas', 'Sedentarios'],
    },
  ],
  historia: [
    {
      q: '¿Cómo se llama el sistema de gobierno donde el poder lo tiene el pueblo?',
      o: ['Monarquía', 'Democracia', 'Oligarquía', 'Dictadura'],
    },
    {
      q: '¿A qué civilización pertenecían los faraones?',
      o: ['Griega', 'Romana', 'Egipcia', 'Mesopotámica'],
    },
    {
      q: '¿Cómo se llama el pueblo que habitó la Península Ibérica antes de los romanos?',
      o: ['Los griegos', 'Los fenicios', 'Los íberos', 'Los celtas'],
    },
    {
      q: '¿Quién fue el primer explorador que llegó a América en 1492?',
      o: [
        'Vasco de Gama',
        'Hernán Cortés',
        'Cristóbal Colón',
        'Américo Vespucio',
      ],
    },
    {
      q: '¿En qué época se construyeron las pirámides egipcias?',
      o: ['Edad Moderna', 'Edad Media', 'Edad Antigua', 'Edad Contemporánea'],
    },
    {
      q: '¿Cómo se llama el muro construido por el Imperio Romano al norte de Britania?',
      o: [
        'Muro de Berlín',
        'Muralla China',
        'Muro de Adriano',
        'Muro de Trajano',
      ],
    },
    {
      q: '¿En qué año cayó el Imperio Romano de Occidente?',
      o: ['476 dC', '1492 dC', '1066 dC', '800 dC'],
    },
    {
      q: '¿Cómo se llama la escritura de los antiguos egipcios?',
      o: ['Cuneiforme', 'Jeroglíficos', 'Alfabeto fenicio', 'Runas'],
    },
    {
      q: '¿Qué cultura inventó la rueda?',
      o: ['Griega', 'Egipcia', 'Mesopotámica', 'Romana'],
    },
    {
      q: '¿Cómo se llaman los guerreros japoneses de la Edad Media?',
      o: ['Ninjas', 'Samuráis', 'Shogunes', 'Rōnin'],
    },
    {
      q: '¿En qué año llegó Colón a América?',
      o: ['1492', '1500', '1488', '1510'],
    },
    {
      q: '¿Cómo se llama la revolución que transformó la producción artesanal en industrial?',
      o: [
        'Revolución Francesa',
        'Revolución Industrial',
        'Revolución Americana',
        'Revolución Agrícola',
      ],
    },
    {
      q: '¿Quién fue el líder de la Revolución Americana?',
      o: [
        'Abraham Lincoln',
        'George Washington',
        'Benjamín Franklin',
        'Thomas Jefferson',
      ],
    },
    {
      q: '¿En qué año estalló la Primera Guerra Mundial?',
      o: ['1905', '1914', '1918', '1939'],
    },
    {
      q: '¿Cómo se llama la escritura de los antiguos mesopotámicos?',
      o: ['Jeroglíficos', 'Runas', 'Cuneiforme', 'Alfabeto'],
    },
    {
      q: '¿En qué año cayó el Muro de Berlín?',
      o: ['1985', '1989', '1991', '1993'],
    },
    {
      q: '¿Cómo se llaman las personas que construyeron las catedrales góticas?',
      o: ['Esclavos', 'Artesanos y maestros de obra', 'Caballeros', 'Monjes'],
    },
    {
      q: '¿Quién fue el primer hombre en pisar la Luna?',
      o: ['Yuri Gagarin', 'Buzz Aldrin', 'Neil Armstrong', 'John Glenn'],
    },
    {
      q: '¿En qué año acabó la Segunda Guerra Mundial?',
      o: ['1943', '1944', '1945', '1946'],
    },
    {
      q: '¿Cómo se llama el sistema económico y social de la Edad Media basado en la tierra?',
      o: ['Capitalismo', 'Socialismo', 'Feudalismo', 'Mercantilismo'],
    },
    {
      q: '¿Quién fue el dictador de la Alemania nazi?',
      o: ['Stalin', 'Mussolini', 'Hitler', 'Franco'],
    },
    {
      q: '¿Qué hizo Vasco de Gama en su gran expedición?',
      o: [
        'Llegó a América',
        'Circunnavegó el mundo',
        'Llegó a la India por mar',
        'Descubrió Australia',
      ],
    },
    {
      q: '¿En qué continente se desarrollaron las primeras civilizaciones?',
      o: [
        'Europa',
        'Asia y África (Mesopotamia y Egipto)',
        'América',
        'Oceanía',
      ],
    },
    {
      q: '¿Cómo se llama la célebre batalla de 1066 que cambió Inglaterra?',
      o: [
        'Batalla de Hastings',
        'Batalla de Waterloo',
        'Batalla de Maratón',
        'Batalla de Troya',
      ],
    },
    {
      q: '¿Cuál fue el primer satélite artificial lanzado al espacio?',
      o: ['Apollo 11', 'Explorer 1', 'Sputnik', 'Vostok'],
    },
    {
      q: '¿Cómo se llama la civilización que creó los Juegos Olímpicos?',
      o: ['Romana', 'Griega', 'Egipcia', 'Persa'],
    },
    {
      q: '¿En qué año estalló la Revolución Francesa?',
      o: ['1776', '1789', '1800', '1815'],
    },
    {
      q: '¿Cómo se llama el sistema de esclavitud en EE.UU. que abolió Lincoln?',
      o: ['Feudalismo', 'Esclavitud', 'Colonialismo', 'Imperialismo'],
    },
    {
      q: '¿Quién fue el gran general cartaginés que cruzó los Alpes con elefantes?',
      o: ['Escipión', 'Aníbal', 'César', 'Pompeyo'],
    },
    {
      q: '¿En qué año se proclamó la República en España por primera vez?',
      o: ['1868', '1873', '1931', '1936'],
    },
  ],
};

// Apply Spanish translations
Object.keys(ES_TRANSLATIONS).forEach((topicId) => {
  ES_TRANSLATIONS[topicId].forEach((t, i) => {
    if (Q.es[topicId] && Q.es[topicId][i]) {
      Q.es[topicId][i].q = t.q;
      Q.es[topicId][i].o = t.o;
    }
  });
});

// For topics without explicit ES translation, use CA (teacher can update later)
// The structure is ready for expansion

// ============================================================
// STATE
// ============================================================
let state = {
  lang: 'ca',
  mode: null,
  curs: null,
  selectedTopics: [],
  timerMinutes: 0,
  teams: [],
  currentTeamIdx: 0,
  currentQ: 0,
  answered: false,
  bounceMode: false,
  originalTeamIdx: 0,
  questions: [],
  gameTimerInterval: null,
  qTimerInterval: null,
  gameSecondsLeft: 0,
  qSecondsLeft: 15,
  urgentMode: false,
};

// ============================================================
// SCREEN NAV
// ============================================================
function showScreen(id) {
  document
    .querySelectorAll('.screen')
    .forEach((s) => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
}

// ============================================================
// LANGUAGE
// ============================================================
function selectLang(lang) {
  state.lang = lang;
  UI = STRINGS[lang];
  applyUIStrings();
  showScreen('config');
}

function applyUIStrings() {
  const L = UI;
  document.getElementById('cfg-title').textContent = L.cfgTitle;
  document.getElementById('cfg-sub').textContent = L.cfgSub;
  document.getElementById('cfg-mode-label').textContent = L.modeLabel;
  document.getElementById('ml-cicles').textContent = L.modeCicles;
  document.getElementById('ml-cicles-d').textContent = L.modeCiclesD;
  document.getElementById('ml-tematiques').textContent = L.modeTema;
  document.getElementById('ml-tematiques-d').textContent = L.modeTemaD;
  document.getElementById('cfg-timer-label').textContent = L.timerLabel;
  document.getElementById('cfg-timer-custom').textContent = L.timerCustom;
  document.getElementById('cfg-timer-min').textContent = L.timerMin;
  document.getElementById('cfg-teams-label').textContent = L.teamsLabel;
  document.getElementById('btn-start-game').textContent = L.startBtn;
  // Update curs labels if cicle mode
  if (state.mode === 'cicles') renderCursButtons();
  // Only rebuild tematic selector if that mode is active
  if (state.mode === 'tematiques') buildTematicSelector();
}

// ============================================================
// CONFIG: MODE
// ============================================================
function selectMode(mode) {
  state.mode = mode;
  document
    .getElementById('mode-cicles')
    .classList.toggle('selected', mode === 'cicles');
  document
    .getElementById('mode-tematiques')
    .classList.toggle('selected', mode === 'tematiques');
  document
    .getElementById('sub-cicles')
    .classList.toggle('hidden', mode !== 'cicles');
  document
    .getElementById('sub-tematiques')
    .classList.toggle('hidden', mode !== 'tematiques');
  if (mode === 'tematiques') {
    buildTematicSelector();
  }
}

function renderCursButtons() {
  // Buttons are static; no label change needed for ca/es
}

function selectCurs(n) {
  state.curs = n;
  document
    .querySelectorAll('#curs-btns .btn-select')
    .forEach((b, i) => b.classList.toggle('selected', i === n - 1));
}

// ============================================================
// CONFIG: TEMATIC
// ============================================================
function buildTematicSelector() {
  const container = document.getElementById('tematic-selector');
  const lang = state.lang;
  const natLabel = UI.natLabel;
  const socLabel = UI.socLabel;
  const nat = TOPICS.filter((t) => t.group === 'nat');
  const soc = TOPICS.filter((t) => t.group === 'soc');
  let html = `<div class="tematic-group-label">${natLabel}</div><div class="tematic-chips">`;
  nat.forEach((t) => {
    const name = lang === 'ca' ? t.ca : t.es;
    html += `<div class="tematic-chip" id="chip-${t.id}" style="border-color:${t.color}44;color:${t.color};" onclick="toggleTopic('${t.id}')">${t.icon} ${name}</div>`;
  });
  html += `</div><div class="tematic-group-label">${socLabel}</div><div class="tematic-chips">`;
  soc.forEach((t) => {
    const name = lang === 'ca' ? t.ca : t.es;
    html += `<div class="tematic-chip" id="chip-${t.id}" style="border-color:${t.color}44;color:${t.color};" onclick="toggleTopic('${t.id}')">${t.icon} ${name}</div>`;
  });
  html += `</div>`;
  container.innerHTML = html;
  // Re-apply selected state
  state.selectedTopics.forEach((id) => {
    const chip = document.getElementById('chip-' + id);
    if (chip) {
      const t = TOPICS.find((x) => x.id === id);
      chip.classList.add('selected');
      chip.style.background = t.color;
      chip.style.color = '#fff';
    }
  });
}

function toggleTopic(id) {
  const chip = document.getElementById('chip-' + id);
  const t = TOPICS.find((x) => x.id === id);
  if (state.selectedTopics.includes(id)) {
    state.selectedTopics = state.selectedTopics.filter((x) => x !== id);
    chip.classList.remove('selected');
    chip.style.background = '';
    chip.style.color = t.color;
  } else {
    state.selectedTopics.push(id);
    chip.classList.add('selected');
    chip.style.background = t.color;
    chip.style.color = '#fff';
  }
}

// ============================================================
// CONFIG: TIMER
// ============================================================
function setTimer(min) {
  state.timerMinutes = min;
  document
    .querySelectorAll('#timer-presets .btn-select')
    .forEach((b) => b.classList.remove('selected'));
  const presets = [0, 15, 20, 30, 45, 60];
  const idx = presets.indexOf(min);
  if (idx !== -1)
    document
      .querySelectorAll('#timer-presets .btn-select')
      [idx].classList.add('selected');
  document.getElementById('timer-custom').value = min > 0 ? min : '';
}

function setTimerCustom(val) {
  const min = parseInt(val) || 0;
  state.timerMinutes = min;
  document
    .querySelectorAll('#timer-presets .btn-select')
    .forEach((b) => b.classList.remove('selected'));
  const presets = [0, 15, 20, 30, 45, 60];
  const idx = presets.indexOf(min);
  if (idx !== -1)
    document
      .querySelectorAll('#timer-presets .btn-select')
      [idx].classList.add('selected');
}

// ============================================================
// CONFIG: TEAMS
// ============================================================
function selectNumTeams(n) {
  state.numTeams = n;
  document
    .querySelectorAll('#teams-btns .btn-select')
    .forEach((b, i) => b.classList.toggle('selected', i === n - 2));
  const container = document.getElementById('team-inputs-container');
  container.classList.remove('hidden');
  container.innerHTML = '';
  for (let i = 0; i < n; i++) {
    container.innerHTML += `
      <div class="team-input-row mt8">
        <div class="team-color-dot" style="background:${TEAM_COLORS[i]};"></div>
        <input class="team-input" id="team-input-${i}" type="text"
          placeholder="${UI.teamDefault} ${i + 1}" value="${UI.teamDefault} ${i + 1}">
      </div>`;
  }
}

// ============================================================
// START GAME
// ============================================================
function startGame() {
  if (!state.mode) {
    alert(UI.selectMode);
    return;
  }
  if (state.mode === 'cicles' && !state.curs) {
    alert(UI.selectCurs);
    return;
  }
  if (state.mode === 'tematiques' && state.selectedTopics.length === 0) {
    alert(UI.selectTema);
    return;
  }
  if (!state.numTeams) {
    alert(UI.selectTeams);
    return;
  }

  // Teams
  state.teams = [];
  for (let i = 0; i < state.numTeams; i++) {
    const inp = document.getElementById('team-input-' + i);
    state.teams.push({
      name: inp
        ? inp.value.trim() || `${UI.teamDefault} ${i + 1}`
        : `${UI.teamDefault} ${i + 1}`,
      score: 0,
      color: TEAM_COLORS[i],
      emoji: TEAM_EMOJIS[i],
    });
  }

  // Build question pool
  let topicIds = [];
  if (state.mode === 'cicles') {
    topicIds = TOPICS.map((t) => t.id);
  } else {
    topicIds = state.selectedTopics;
  }

  let pool = [];
  topicIds.forEach((id) => {
    const qs = Q[state.lang][id];
    if (qs && qs.length > 0)
      pool.push(...qs.map((q) => ({ ...q, topicId: id })));
  });

  if (pool.length === 0) {
    alert(
      state.lang === 'ca'
        ? 'No hi ha preguntes per a la selecció actual.'
        : 'No hay preguntas para la selección actual.'
    );
    return;
  }

  // Shuffle
  pool = pool.sort(() => Math.random() - 0.5);

  // Enrich with topic meta
  state.questions = pool.map((q) => {
    const t = TOPICS.find((x) => x.id === q.topicId);
    return {
      ...q,
      topicLabel: state.lang === 'ca' ? t.ca : t.es,
      topicIcon: t.icon,
      topicColor: t.color,
    };
  });

  state.currentTeamIdx = 0;
  state.currentQ = 0;
  state.answered = false;
  state.bounceMode = false;
  state.urgentMode = false;

  // Start game timer
  clearInterval(state.gameTimerInterval);
  clearInterval(state.qTimerInterval);
  if (state.timerMinutes > 0) {
    state.gameSecondsLeft = state.timerMinutes * 60;
    document.getElementById('global-timer').classList.remove('hidden');
    updateGlobalTimerDisplay();
    state.gameTimerInterval = setInterval(tickGameTimer, 1000);
  } else {
    document.getElementById('global-timer').classList.add('hidden');
  }

  buildScoreboard();
  renderQuestion();
  showScreen('game');
}

// ============================================================
// GLOBAL TIMER
// ============================================================
function tickGameTimer() {
  state.gameSecondsLeft--;
  updateGlobalTimerDisplay();
  const gt = document.getElementById('global-timer');
  const tenMin = 10 * 60;
  if (state.gameSecondsLeft <= 60) {
    gt.className = 'global-timer danger';
  } else if (state.gameSecondsLeft <= tenMin) {
    gt.className = 'global-timer warning';
    if (!state.urgentMode) {
      state.urgentMode = true;
      // Start per-question countdown from now on
    }
  }
  if (state.gameSecondsLeft <= 0) {
    clearInterval(state.gameTimerInterval);
    clearInterval(state.qTimerInterval);
    showEndScreen(true);
  }
}

function updateGlobalTimerDisplay() {
  const m = Math.floor(state.gameSecondsLeft / 60);
  const s = state.gameSecondsLeft % 60;
  document.getElementById('global-timer-text').textContent =
    `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ============================================================
// PER-QUESTION TIMER (activates when < 10 min left)
// ============================================================
function startQTimer() {
  clearInterval(state.qTimerInterval);
  if (!state.urgentMode) {
    document.getElementById('q-timer-display').classList.remove('active');
    return;
  }
  state.qSecondsLeft = 30;
  const display = document.getElementById('q-timer-display');
  const num = document.getElementById('q-timer-num');
  const bar = document.getElementById('q-timer-bar');
  display.classList.add('active');
  display.classList.remove('urgent');
  num.textContent = state.qSecondsLeft;
  bar.style.width = '100%';
  bar.className = 'q-timer-bar';

  state.qTimerInterval = setInterval(() => {
    if (state.answered) return;
    state.qSecondsLeft--;
    num.textContent = state.qSecondsLeft;
    const pct = (state.qSecondsLeft / 30) * 100;
    bar.style.width = pct + '%';
    if (state.qSecondsLeft <= 5) {
      bar.className = 'q-timer-bar low';
      display.classList.add('urgent');
    } else if (state.qSecondsLeft <= 8) {
      bar.className = 'q-timer-bar mid';
    }
    if (state.qSecondsLeft <= 0) {
      clearInterval(state.qTimerInterval);
      // Auto-fail: mark as timeout
      autoTimeoutQuestion();
    }
  }, 1000);
}

function autoTimeoutQuestion() {
  if (state.answered) return;
  state.answered = true;
  const buttons = document.querySelectorAll('.answer-btn');
  const q = state.questions[state.currentQ];
  buttons.forEach((b) => (b.disabled = true));
  buttons[q.a].classList.add('correct');
  const fb = document.getElementById('feedback-banner');
  fb.className = 'feedback-banner visible wrong';
  document.getElementById('feedback-icon').textContent = E.clock;
  document.getElementById('feedback-text').textContent =
    state.lang === 'ca' ? 'Temps esgotat!' : '¡Tiempo agotado!';
  state.currentTeamIdx = (state.originalTeamIdx + 1) % state.teams.length;
  document.getElementById('btn-next').classList.add('visible');
  updateScoreboard(false);
}

// ============================================================
// RENDER QUESTION
// ============================================================
function renderQuestion() {
  if (state.currentQ >= state.questions.length) {
    showEndScreen();
    return;
  }
  const q = state.questions[state.currentQ];
  state.answered = false;
  state.bounceMode = false;
  state.originalTeamIdx = state.currentTeamIdx;

  document.getElementById('progress-text').textContent = UI.pergunta(
    state.currentQ + 1,
    state.questions.length
  );
  document.getElementById('topbar-info').textContent = UI.pergunta(
    state.currentQ + 1,
    state.questions.length
  );

  // Dots (max 30 shown)
  const counter = document.getElementById('q-counter');
  counter.innerHTML = '';
  const showDots = Math.min(state.questions.length, 30);
  for (let i = 0; i < showDots; i++) {
    const d = document.createElement('div');
    d.className =
      'q-dot' +
      (i < state.currentQ ? ' done' : i === state.currentQ ? ' current' : '');
    counter.appendChild(d);
  }

  const badge = document.getElementById('topic-badge');
  badge.textContent = q.topicIcon + ' ' + q.topicLabel;
  badge.style.background = q.topicColor + '22';
  badge.style.color = q.topicColor;
  badge.style.borderColor = q.topicColor + '66';

  const card = document.getElementById('question-card');
  card.style.borderTopColor = q.topicColor;
  document.getElementById('question-text').textContent = q.q;

  const grid = document.getElementById('answers-grid');
  grid.innerHTML = '';
  q.o.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.innerHTML = `<div class="answer-letter">${UI.letters[i]}</div>${opt}`;
    btn.onclick = () => selectAnswer(i);
    grid.appendChild(btn);
  });

  document.getElementById('feedback-banner').className = 'feedback-banner';
  const btnNext = document.getElementById('btn-next');
  btnNext.className = 'btn-next';
  btnNext.textContent = UI.nextQ;

  updateTurnIndicator();
  updateScoreboard();
  startQTimer();
}

function updateTurnIndicator() {
  const team = state.teams[state.currentTeamIdx];
  document.getElementById('turn-label').textContent = state.bounceMode
    ? UI.rebote
    : UI.tornDe;
  document.getElementById('turn-text').textContent = team.name;
  document.getElementById('turn-dot').style.background = team.color;
}

// ============================================================
// SELECT ANSWER
// ============================================================
function selectAnswer(idx) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.qTimerInterval);
  document.getElementById('q-timer-display').classList.remove('active');

  const q = state.questions[state.currentQ];
  const buttons = document.querySelectorAll('.answer-btn');
  const fb = document.getElementById('feedback-banner');

  buttons.forEach((b) => (b.disabled = true));

  if (idx === q.a) {
    buttons[idx].classList.add('correct');
    state.teams[state.currentTeamIdx].score++;
    fb.className = 'feedback-banner visible correct';
    document.getElementById('feedback-icon').textContent = E.celebrate;
    document.getElementById('feedback-text').textContent = UI.correct;
    updateScoreboard(true);
    document.getElementById('btn-next').classList.add('visible');
    state.currentTeamIdx = (state.currentTeamIdx + 1) % state.teams.length;
  } else {
    buttons[idx].classList.add('wrong');
    buttons[q.a].classList.add('correct');

    if (!state.bounceMode) {
      state.bounceMode = true;
      const nextTeam = (state.currentTeamIdx + 1) % state.teams.length;
      state.currentTeamIdx = nextTeam;
      fb.className = 'feedback-banner visible bounce';
      document.getElementById('feedback-icon').textContent = E.reload;
      document.getElementById('feedback-text').textContent = UI.wrongBounce(
        state.teams[nextTeam].name
      );

      // Re-enable all buttons except the wrong one (including the correct one)
      buttons.forEach((b, i) => {
        if (i !== idx) {
          b.disabled = false;
          b.classList.remove('correct', 'wrong');
        }
      });
      buttons[idx].disabled = true;
      state.answered = false;

      updateTurnIndicator();
      updateScoreboard();
      startQTimer();
    } else {
      fb.className = 'feedback-banner visible wrong';
      document.getElementById('feedback-icon').textContent = E.cringe;
      document.getElementById('feedback-text').textContent = UI.wrongFinal;
      state.currentTeamIdx = (state.originalTeamIdx + 1) % state.teams.length;
      document.getElementById('btn-next').classList.add('visible');
      updateScoreboard(false);
    }
  }
}

function nextQuestion() {
  state.currentQ++;
  renderQuestion();
}

// ============================================================
// SCOREBOARD
// ============================================================
function buildScoreboard() {
  const sb = document.getElementById('scoreboard');
  sb.className = 'scoreboard' + (state.teams.length > 3 ? ' multi' : '');
  sb.innerHTML = '';
  state.teams.forEach((team, i) => {
    sb.innerHTML += `
      <div class="team-card" id="tc-${i}">
        <div class="team-avatar" style="background:${team.color};">${team.emoji}</div>
        <div class="team-info">
          <div class="team-name">${team.name}</div>
          <div class="team-status" id="ts-${i}">-</div>
        </div>
        <div class="team-score" id="score-${i}" style="color:${team.color};">0</div>
        <div class="turn-crown" id="crown-${i}"></div>
      </div>`;
  });
  // Set crown emoji after DOM is built
  state.teams.forEach((_, i) => {
    const c = document.getElementById('crown-' + i);
    if (c) c.textContent = E.crown;
  });
}

function updateScoreboard(scoreChanged) {
  state.teams.forEach((team, i) => {
    const card = document.getElementById('tc-' + i);
    const scoreEl = document.getElementById('score-' + i);
    const statusEl = document.getElementById('ts-' + i);
    if (!card) return;
    scoreEl.textContent = team.score;
    card.classList.remove('active-turn', 'bounce-turn');
    if (i === state.currentTeamIdx && !state.answered) {
      card.classList.add(state.bounceMode ? 'bounce-turn' : 'active-turn');
      statusEl.textContent = state.bounceMode ? UI.bounceStatus : UI.activeTorn;
    } else {
      statusEl.textContent =
        team.score + (team.score === 1 ? UI.noPunts : UI.siPunts);
    }
    if (
      scoreChanged &&
      i ===
        (state.currentTeamIdx === 0
          ? state.teams.length - 1
          : state.currentTeamIdx - 1)
    ) {
      scoreEl.classList.remove('score-animate');
      void scoreEl.offsetWidth;
      scoreEl.classList.add('score-animate');
    }
  });
}

// ============================================================
// END SCREEN
// ============================================================
function showEndScreen(timeUp) {
  clearInterval(state.gameTimerInterval);
  clearInterval(state.qTimerInterval);
  const sorted = [...state.teams].sort((a, b) => b.score - a.score);
  document.getElementById('end-title').textContent = timeUp
    ? UI.timeUp
    : UI.endTitle;
  document.getElementById('winner-name').textContent = sorted[0].name;
  document.getElementById('winner-name').style.color = sorted[0].color;
  const medals = [E.gold, E.silver, E.bronze, '4', '5', '6'];
  document.getElementById('final-scores').innerHTML = sorted
    .map(
      (t, i) => `
    <div class="final-score-row">
      <div class="final-rank">${medals[i]}</div>
      <div class="final-name" style="color:${t.color};">${t.emoji} ${t.name}</div>
      <div class="final-pts" style="color:${t.color};">${t.score}</div>
    </div>`
    )
    .join('');
  document.getElementById('btn-restart').textContent = UI.restartBtn;
  showScreen('end');
  launchConfetti();
}

function restartGame() {
  clearInterval(state.gameTimerInterval);
  clearInterval(state.qTimerInterval);
  state = {
    lang: state.lang,
    mode: null,
    curs: null,
    selectedTopics: [],
    timerMinutes: 0,
    teams: [],
    currentTeamIdx: 0,
    currentQ: 0,
    answered: false,
    bounceMode: false,
    originalTeamIdx: 0,
    questions: [],
    gameTimerInterval: null,
    qTimerInterval: null,
    gameSecondsLeft: 0,
    qSecondsLeft: 15,
    urgentMode: false,
    numTeams: null,
  };
  UI = STRINGS[state.lang];
  showScreen('intro');
}

// ============================================================
// CONFETTI
// ============================================================
function launchConfetti() {
  const c = document.getElementById('confetti');
  c.innerHTML = '';
  const colors = [
    '#f7c948',
    '#ff6b6b',
    '#4ecb71',
    '#4a90e2',
    '#9b59b6',
    '#1abc9c',
    '#ff9f43',
  ];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = Math.random() * 10 + 6 + 'px';
    p.style.height = Math.random() * 10 + 6 + 'px';
    p.style.animationDuration = Math.random() * 2 + 1.5 + 's';
    p.style.animationDelay = Math.random() * 1.5 + 's';
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.appendChild(p);
  }
}

// Init
setTimer(0);
