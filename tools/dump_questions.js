import fs from 'fs';
import path from 'path';

const jsPath = path.resolve('examples/aula_primaria/trivial_aula_primaria.js');
const outputDir = path.resolve('examples/aula_primaria');

const jsContent = fs.readFileSync(jsPath, 'utf8');

// We can extract TOPICS, STRINGS, and Q using Node's Function constructor or VM context
try {
  // Mock window or browser objects if needed
  const sandboxCode = `
    const dummyEl = {
      addEventListener: () => {},
      removeEventListener: () => {},
      setAttribute: () => {},
      removeAttribute: () => {},
      appendChild: () => {},
      classList: { add: () => {}, remove: () => {}, contains: () => false, toggle: () => {} },
      style: {},
      innerText: '',
      innerHTML: '',
      value: ''
    };
    let document = {
      querySelector: () => dummyEl,
      querySelectorAll: () => [dummyEl],
      getElementById: () => dummyEl,
      createElement: () => dummyEl,
      body: dummyEl,
      addEventListener: () => {}
    };
    let window = {
      addEventListener: () => {},
      removeEventListener: () => {},
      document
    };
    let setInterval = () => 0;
    let clearInterval = () => {};
    let setTimeout = () => 0;
    let clearTimeout = () => {};

    ${jsContent}
    return { TOPICS, Q, STRINGS, TEAM_COLORS, TEAM_EMOJIS };
  `;

  const getGlobals = new Function(sandboxCode);
  const data = getGlobals();

  console.log('Successfully evaluated game JS code!');
  console.log(`Topics count: ${data.TOPICS.length}`);
  console.log(`Languages in Q: ${Object.keys(data.Q)}`);

  // Write TOPICS
  fs.writeFileSync(
    path.join(outputDir, 'topics.json'),
    JSON.stringify(data.TOPICS, null, 2),
    'utf8'
  );

  // Write Q.es
  if (data.Q.es) {
    const esTopics = Object.keys(data.Q.es);
    let totalEs = 0;
    esTopics.forEach((t) => {
      totalEs += data.Q.es[t].length;
    });
    console.log(
      `Spanish topics count: ${esTopics.length}, Total Spanish questions: ${totalEs}`
    );

    fs.writeFileSync(
      path.join(outputDir, 'questions_es.json'),
      JSON.stringify(data.Q.es, null, 2),
      'utf8'
    );
  }

  // Write Q.ca
  if (data.Q.ca) {
    const caTopics = Object.keys(data.Q.ca);
    let totalCa = 0;
    caTopics.forEach((t) => {
      totalCa += data.Q.ca[t].length;
    });
    console.log(
      `Catalan topics count: ${caTopics.length}, Total Catalan questions: ${totalCa}`
    );

    fs.writeFileSync(
      path.join(outputDir, 'questions_ca.json'),
      JSON.stringify(data.Q.ca, null, 2),
      'utf8'
    );
  }

  // Generate a detailed breakdown summary
  const summary = {
    totalTopics: data.TOPICS.length,
    topics: data.TOPICS.map((t) => ({
      id: t.id,
      group: t.group,
      icon: t.icon,
      color: t.color,
      name_es: t.es,
      name_ca: t.ca,
      questions_count_es:
        data.Q.es && data.Q.es[t.id] ? data.Q.es[t.id].length : 0,
      questions_count_ca:
        data.Q.ca && data.Q.ca[t.id] ? data.Q.ca[t.id].length : 0,
    })),
    total_spanish_questions: data.Q.es
      ? Object.values(data.Q.es).reduce((acc, arr) => acc + arr.length, 0)
      : 0,
    total_catalan_questions: data.Q.ca
      ? Object.values(data.Q.ca).reduce((acc, arr) => acc + arr.length, 0)
      : 0,
  };

  fs.writeFileSync(
    path.join(outputDir, 'summary.json'),
    JSON.stringify(summary, null, 2),
    'utf8'
  );

  console.log(`Summary written to ${path.join(outputDir, 'summary.json')}`);
} catch (err) {
  console.error('Error evaluating JS code:', err);
}
