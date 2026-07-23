import fs from 'fs';
import path from 'path';

const outputDir = path.resolve('src/data/questions');
osEnsureDir(outputDir);

function osEnsureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Load primary school converted questions (390 questions)
const convertedAulaPrimariaPath = path.resolve(
  'examples/aula_primaria/converted_questions_schema.json'
);
let aulaPrimariaQs = [];
if (fs.existsSync(convertedAulaPrimariaPath)) {
  aulaPrimariaQs = JSON.parse(
    fs.readFileSync(convertedAulaPrimariaPath, 'utf8')
  );
}

// 1. Kids 8-9 dataset (Primary school questions)
fs.writeFileSync(
  path.join(outputDir, 'questions_kids_8_9.json'),
  JSON.stringify(aulaPrimariaQs, null, 2),
  'utf8'
);
console.log(
  `Saved ${aulaPrimariaQs.length} questions for Kids (8-9 years) to questions_kids_8_9.json`
);

// 2. Extra Dataset: Kids 6-7 years (Educación Primaria Inicial)
const kids6to7Qs = [
  {
    id: 'k67_1',
    prompt: '¿De qué color es la hierba del campo?',
    options: ['Azul', 'Verde', 'Roja', 'Amarilla'],
    correctAnswerIndex: 1,
    explanation:
      'La hierba es verde gracias a una sustancia llamada clorofila.',
    category: 'ciencia',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['naturaleza', 'colores'],
  },
  {
    id: 'k67_2',
    prompt: '¿Qué animal dice "miau"?',
    options: ['Perro', 'Vaca', 'Gato', 'Oveja'],
    correctAnswerIndex: 2,
    explanation: 'Los gatos maúllan para comunicarse con las personas.',
    category: 'ciencia',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['animales'],
  },
  {
    id: 'k67_3',
    prompt: '¿Cuántos días tiene una semana?',
    options: ['5', '6', '7', '10'],
    correctAnswerIndex: 2,
    explanation:
      'La semana tiene 7 días: Lunes, Martes, Miércoles, Jueves, Viernes, Sábado y Domingo.',
    category: 'historia',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['tiempo', 'calendario'],
  },
  {
    id: 'k67_4',
    prompt: '¿En qué cuento una princesa pierde su zapato de cristal?',
    options: ['Caperucita Roja', 'La Cenicienta', 'Blancanieves', 'Rapunzel'],
    correctAnswerIndex: 1,
    explanation:
      'Cenicienta pierde su zapatilla de cristal al salir corriendo del baile a medianoche.',
    category: 'arte',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['cuentos', 'literatura'],
  },
  {
    id: 'k67_5',
    prompt: '¿Qué deporte se juega dando patadas a un balón para meter gol?',
    options: ['Baloncesto', 'Fútbol', 'Tenis', 'Natación'],
    correctAnswerIndex: 1,
    explanation:
      'El fútbol se juega con los pies y el objetivo es meter la pelota en la portería.',
    category: 'deportes',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['deportes'],
  },
  {
    id: 'k67_6',
    prompt: '¿Cómo se llama el muñeco de nieve de la película Frozen?',
    options: ['Sven', 'Olaf', 'Kristoff', 'Simba'],
    correctAnswerIndex: 1,
    explanation:
      'Olaf es el simpático muñeco de nieve al que le gustan los abrazos calentitos.',
    category: 'entretenimiento',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['cine', 'dibujos'],
  },
  {
    id: 'k67_7',
    prompt: '¿Cuál es el océano o mar que baña las playas?',
    options: ['Agua dulce', 'Agua salada', 'Agua de grifo', 'Zumo de naranja'],
    correctAnswerIndex: 1,
    explanation:
      'El agua del mar es salada porque contiene sales minerales disueltas.',
    category: 'geografia',
    difficulty: 'facil',
    minAge: 6,
    maxAge: 7,
    tags: ['mar', 'naturaleza'],
  },
];

fs.writeFileSync(
  path.join(outputDir, 'questions_kids_6_7.json'),
  JSON.stringify(kids6to7Qs, null, 2),
  'utf8'
);
console.log(
  `Saved ${kids6to7Qs.length} questions for Kids (6-7 years) to questions_kids_6_7.json`
);

// 3. Extra Dataset: Adults 18+ (Cultura General, España, Historia, Arte, Deportes, Cine)
const adultQs = [
  {
    id: 'ad_1',
    prompt: '¿En qué año se aprobó la Constitución Española actual?',
    options: ['1975', '1978', '1982', '1976'],
    correctAnswerIndex: 1,
    explanation:
      'La Constitución Española fue ratificada en referéndum el 6 de diciembre de 1978.',
    category: 'historia',
    difficulty: 'medio',
    minAge: 18,
    maxAge: 99,
    tags: ['historia_espana', 'constitucion'],
  },
  {
    id: 'ad_2',
    prompt: '¿Quién escribió la obra clásica "El Quijote"?',
    options: [
      'Lope de Vega',
      'Miguel de Cervantes',
      'Francisco de Quevedo',
      'Federico García Lorca',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Miguel de Cervantes Saavedra publicó la primera parte de "Don Quijote de la Mancha" en 1605.',
    category: 'arte',
    difficulty: 'facil',
    minAge: 18,
    maxAge: 99,
    tags: ['literatura', 'espana'],
  },
  {
    id: 'ad_3',
    prompt: '¿Cuál es el río más largo de la Península Ibérica?',
    options: ['Ebro', 'Duero', 'Tajo', 'Guadalquivir'],
    correctAnswerIndex: 2,
    explanation:
      'El río Tajo es el más largo de la Península Ibérica (1.007 km), desembocando en Lisboa.',
    category: 'geografia',
    difficulty: 'medio',
    minAge: 18,
    maxAge: 99,
    tags: ['geografia_espana', 'rios'],
  },
  {
    id: 'ad_4',
    prompt: '¿Qué científico formuló la Teoría de la Relatividad General?',
    options: [
      'Isaac Newton',
      'Albert Einstein',
      'Niels Bohr',
      'Galileo Galilei',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Albert Einstein publicó la Teoría de la Relatividad General en 1915.',
    category: 'ciencia',
    difficulty: 'medio',
    minAge: 18,
    maxAge: 99,
    tags: ['fisica', 'ciencia'],
  },
  {
    id: 'ad_5',
    prompt:
      '¿En qué año ganó la Selección Española de Fútbol el Mundial de Sudáfrica?',
    options: ['2006', '2008', '2010', '2012'],
    correctAnswerIndex: 2,
    explanation:
      'España ganó su primer Mundial de Fútbol el 11 de julio de 2010 gracias al gol de Iniesta.',
    category: 'deportes',
    difficulty: 'facil',
    minAge: 18,
    maxAge: 99,
    tags: ['deportes', 'futbol', 'espana'],
  },
  {
    id: 'ad_6',
    prompt:
      '¿Qué director español ganó el Óscar a la mejor película extranjera por "Todo sobre mi madre"?',
    options: [
      'Alejandro Amenábar',
      'Pedro Almodóvar',
      'Fernando Trueba',
      'Carlos Saura',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Pedro Almodóvar ganó el Óscar a Mejor Película de Habla No Inglesa en el año 2000.',
    category: 'entretenimiento',
    difficulty: 'medio',
    minAge: 18,
    maxAge: 99,
    tags: ['cine', 'espana', 'oscars'],
  },
  {
    id: 'ad_7',
    prompt: '¿Cuál es el elemento químico con el símbolo "Au"?',
    options: ['Plata', 'Cobre', 'Oro', 'Aluminio'],
    correctAnswerIndex: 2,
    explanation:
      'El símbolo "Au" proviene del latín "aurum", que significa "aurora resplandeciente".',
    category: 'ciencia',
    difficulty: 'facil',
    minAge: 18,
    maxAge: 99,
    tags: ['quimica', 'tabla_periodica'],
  },
  {
    id: 'ad_8',
    prompt:
      '¿En qué museo madrileño se encuentra expuesto el cuadro "Las Meninas" de Velázquez?',
    options: [
      'Museo Reina Sofía',
      'Museo del Prado',
      'Museo Thyssen-Bornemisza',
      'Museo Sorolla',
    ],
    correctAnswerIndex: 1,
    explanation:
      'El Museo del Prado de Madrid alberga "Las Meninas", obra maestra de Diego Velázquez pintada en 1656.',
    category: 'arte',
    difficulty: 'facil',
    minAge: 18,
    maxAge: 99,
    tags: ['pintura', 'museos', 'madrid'],
  },
  {
    id: 'ad_9',
    prompt: '¿Cuál es el pico más alto de España?',
    options: ['Mulhacén', 'Aneto', 'Teide', 'Picos de Europa'],
    correctAnswerIndex: 2,
    explanation:
      'El Teide (Tenerife) es el pico más alto de España con 3.715 metros de altitud sobre el nivel del mar.',
    category: 'geografia',
    difficulty: 'facil',
    minAge: 18,
    maxAge: 99,
    tags: ['geografia_espana', 'montanas'],
  },
  {
    id: 'ad_10',
    prompt:
      '¿En qué batalla fue derrotado definitivamente Napoleón Bonaparte en 1815?',
    options: [
      'Batalla de Austerlitz',
      'Batalla de Waterloo',
      'Batalla de Trafalgar',
      'Batalla de Leipzig',
    ],
    correctAnswerIndex: 1,
    explanation:
      'Napoleón fue derrotado por las tropas aliadas dirigidas por el Duque de Wellington en Waterloo.',
    category: 'historia',
    difficulty: 'medio',
    minAge: 18,
    maxAge: 99,
    tags: ['historia_universal', 'napoleon'],
  },
];

fs.writeFileSync(
  path.join(outputDir, 'questions_adults_18.json'),
  JSON.stringify(adultQs, null, 2),
  'utf8'
);
console.log(
  `Saved ${adultQs.length} questions for Adults (18+ years) to questions_adults_18.json`
);

// 4. Create an index file exporting all question pools
const indexContent = `// Auto-generated question datasets index
import kids6to7 from './questions_kids_6_7.json';
import kids8to9 from './questions_kids_8_9.json';
import adults18 from './questions_adults_18.json';
import type { Question } from '../../types/question';

export const allQuestions: Question[] = [
  ...(kids6to7 as Question[]),
  ...(kids8to9 as Question[]),
  ...(adults18 as Question[])
];

export function getQuestionsForAge(age: number): Question[] {
  return allQuestions.filter(q => age >= q.minAge && age <= q.maxAge);
}

export function getQuestionsForPlayerTurn(age: number, category?: string): Question[] {
  let pool = getQuestionsForAge(age);
  if (category) {
    pool = pool.filter(q => q.category === category);
  }
  return pool;
}
`;

fs.writeFileSync(path.join(outputDir, 'index.ts'), indexContent, 'utf8');
console.log('Created src/data/questions/index.ts registry');
