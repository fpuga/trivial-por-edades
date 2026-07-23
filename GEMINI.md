# Trivial por Edades (Trivial Infantil Adaptativo)

## Guidelines for AI Agents

- **Clarification & Questioning Protocol:**
  - Cuando tengas dudas sobre cómo proceder, el diseño o las decisiones del proyecto, puedes formularle preguntas al usuario.
  - Al hacer preguntas, **debes incluir siempre tus recomendaciones** y opciones sugeridas en primer lugar para facilitar la toma de decisiones.

## Project Overview

**Trivial por Edades** es una aplicación web e interactiva de preguntas y respuestas (Trivial) orientada a niños (con enfoque primario en 8 años), pero diseñada con un sistema de **clasificación multidimensional de preguntas** (edad recomendada, rango de edad, dificultad y categoría). Esto permite filtrar las preguntas o adaptar dinámicamente la dificultad según el perfil de cada jugador (incluyendo 6-7 años, 8-9 años, 10-11 años, 12-14 años y adultos 18+).

### Key Technologies

- **Frontend Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Testing:** Vitest (Unit & Component), Playwright (E2E)
- **Tooling:** Prettier (Formatter), ESLint (Linter), Husky + lint-staged (Git Hooks), Python (uv) para herramientas de scraping/procesamiento

## Research & Reference Data

- **Plan de Implementación:** [docs/implementation_plan.md](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/implementation_plan.md)
- **Diseño de Juego y Pedagogía:** [docs/game_design_and_pedagogy.md](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/game_design_and_pedagogy.md)
- **Investigación de Referencia (AulaPrimaria):** [docs/research_aula_primaria.md](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/research_aula_primaria.md)
- **Fuentes de Datos y APIs de Preguntas:** [docs/research_question_sources.md](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/research_question_sources.md)
  - Banco extraído (390 preguntas en español): [examples/aula_primaria/questions_es.json](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/examples/aula_primaria/questions_es.json)
  - Banco convertido al esquema `Question`: [examples/aula_primaria/converted_questions_schema.json](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/examples/aula_primaria/converted_questions_schema.json)

## Key Commands

| Action                         | Command                                         | Description                                                    |
| :----------------------------- | :---------------------------------------------- | :------------------------------------------------------------- |
| **Install Dependencies**       | `npm install`                                   | Instala todas las dependencias requeridas.                     |
| **Start Dev Server**           | `npm run dev`                                   | Inicia el servidor de desarrollo en `http://localhost:5173`.   |
| **Build for Production**       | `npm run build`                                 | Compila TypeScript y construye el bundle en `dist`.            |
| **Format Code**                | `npm run format`                                | Formatea el código con Prettier y ordena clases Tailwind.      |
| **Lint Code**                  | `npm run lint`                                  | Ejecuta ESLint en busca de problemas de código.                |
| **Run Unit Tests**             | `npm run test:unit`                             | Ejecuta las pruebas unitarias con Vitest.                      |
| **Run E2E Tests**              | `npm run test:e2e`                              | Ejecuta las pruebas end-to-end con Playwright.                 |
| **Run All Tests**              | `npm test`                                      | Ejecuta unitarias y E2E.                                       |
| **Extraer Datos AulaPrimaria** | `node tools/dump_questions.js`                  | Evalúa el script de AulaPrimaria y extrae JSONs a `examples/`. |
| **Convertir a Esquema**        | `node tools/convert_aula_primaria_to_schema.js` | Mapea las preguntas extraídas al esquema `Question`.           |

## Architecture Decisions (ADRs)

- [ADR 0001: Rango de Edades y Clasificación de Dificultad](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/adr/0001-rango-edades-y-clasificacion.md)
- [ADR 0002: Esquema de Preguntas y Categorías de Contenido](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/adr/0002-esquema-de-preguntas-y-categorias.md)
- [ADR 0003: Modos de Juego y Mecánicas Didácticas](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/adr/0003-modos-de-juego-y-mecanicas-didacticas.md)
- [ADR 0004: Algoritmo de Selección Ponderada y Anti-Bucles en la Ruleta](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/docs/adr/0004-algoritmo-seleccion-ponderada-ruleta.md)

## Question Classification Schema

Las preguntas en el sistema siguen el modelo `Question`:

```typescript
export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  category:
    | 'ciencia'
    | 'historia'
    | 'geografia'
    | 'arte'
    | 'deportes'
    | 'entretenimiento';
  difficulty: 'facil' | 'medio' | 'dificil';
  minAge: number;
  maxAge: number;
  tags?: string[];
}
```
