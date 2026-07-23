import fs from 'fs';
import path from 'path';

const inputQuestionsPath = path.resolve(
  'examples/aula_primaria/questions_es.json'
);
const inputTopicsPath = path.resolve('examples/aula_primaria/topics.json');
const outputSchemaPath = path.resolve(
  'examples/aula_primaria/converted_questions_schema.json'
);

if (!fs.existsSync(inputQuestionsPath) || !fs.existsSync(inputTopicsPath)) {
  console.error('Input files not found. Run dump_questions.js first.');
  process.exit(1);
}

const rawQuestions = JSON.parse(fs.readFileSync(inputQuestionsPath, 'utf8'));
const rawTopics = JSON.parse(fs.readFileSync(inputTopicsPath, 'utf8'));

const topicToCategoryMap = {
  univers: 'ciencia',
  planeta: 'ciencia',
  roques: 'ciencia',
  essersvius: 'ciencia',
  plantes: 'ciencia',
  animals: 'ciencia',
  humans: 'ciencia',
  materia: 'ciencia',
  forces: 'ciencia',
  paisatges: 'geografia',
  clima: 'geografia',
  historia: 'historia',
  societat: 'historia',
};

const convertedQuestions = [];
let idCounter = 1;

for (const [topicId, questionList] of Object.entries(rawQuestions)) {
  const category = topicToCategoryMap[topicId] || 'ciencia';

  questionList.forEach((qObj) => {
    convertedQuestions.push({
      id: `ap_${topicId}_${idCounter++}`,
      prompt: qObj.q,
      options: qObj.o,
      correctAnswerIndex: qObj.a,
      explanation: `Esta pregunta pertenece a la temática de ${topicId} en Ciencias.`,
      category: category,
      difficulty: 'medio',
      minAge: 8,
      maxAge: 11,
      tags: [topicId, 'aula_primaria', 'primaria'],
    });
  });
}

fs.writeFileSync(
  outputSchemaPath,
  JSON.stringify(convertedQuestions, null, 2),
  'utf8'
);

console.log(
  `Converted ${convertedQuestions.length} questions to standardized Question schema!`
);
console.log(`Saved to ${outputSchemaPath}`);
