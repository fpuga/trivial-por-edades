# Trivial por Edades

Juego de trivial interactivo y visual en castellano para España, adaptado por rangos de edad (destinado prioritariamente a niños de 8 años, ampliable a otras edades y adultos 18+).

## Fuente de las Preguntas

El proyecto utiliza y proyecta las siguientes fuentes de datos para alimentar su banco de preguntas:

1. **Banco Semilla Escolar (AulaPrimaria)**
   - **Origen:** [AulaPrimaria Trivial](https://www.aulaprimaria.es/trivial-primaria/)
   - **Descripción:** 390 preguntas en español sobre Ciencias Naturales y Ciencias Sociales, dirigidas a nivel de Educación Primaria (3º a 6º de Primaria, franja de 8-11 años).
   - **Datos en el repositorio:**
     - Datos crudos extraídos: `examples/aula_primaria/questions_es.json`
     - Datos adaptados al esquema de datos `Question`: `examples/aula_primaria/converted_questions_schema.json`
   - **Informe de análisis:** [docs/research_aula_primaria.md](docs/research_aula_primaria.md)

2. **Fuentes Complementarias y Ampliación Progresiva**
   - **APIs de Trivia (OpenTDB, TheTriviaAPI):** Evaluación y adaptación traducida de preguntas para ampliar categorías en franjas de adolescentes (12-14 años) y adultos (18+).
   - **Bancos Locales por Edades:** Organización modular prevista en `src/data/questions/` dividida por franjas de edad (`kids_6_7.json`, `kids_8_9.json`, `kids_10_11.json`, `teens_12_14.json`, `adults_18.json`).
   - **Informe de fuentes:** [docs/research_question_sources.md](docs/research_question_sources.md)

## Estado del Proyecto

Actualmente en **Fase de Investigación y Planificación** de arquitectura y bancos de preguntas.

- 📖 **Plan e Informes de Investigación:**
  - [docs/implementation_plan.md](docs/implementation_plan.md) (Plan de Implementación por Fases)
  - [docs/research_aula_primaria.md](docs/research_aula_primaria.md) (Análisis de AulaPrimaria Trivial)
  - [docs/game_design_and_pedagogy.md](docs/game_design_and_pedagogy.md) (Gamificación y Pedagogía para 8 años)
  - [docs/research_question_sources.md](docs/research_question_sources.md) (Fuentes de Datos y APIs de Preguntas)
- 📝 **ADRs Registrados:**
  - [ADR 0001: Rango de Edades y Clasificación](docs/adr/0001-rango-edades-y-clasificacion.md)
  - [ADR 0002: Esquema de Preguntas y Categorías](docs/adr/0002-esquema-de-preguntas-y-categorias.md)
  - [ADR 0003: Modos de Juego y Mecánicas Didácticas](docs/adr/0003-modos-de-juego-y-mecanicas-didacticas.md)
- 🛠️ **Herramientas Reutilizables:** Ubicadas en `tools/` (extracción y conversión de datos).
- 📁 **Ejemplos y Semillas:** Ubicadas en `examples/aula_primaria/` (390 preguntas escolares extraídas en español).

## Tecnologías

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Vitest** + **React Testing Library**
- **Playwright** (E2E)
- **ESLint** + **Prettier**
- **Python / Node.js** (Herramientas en `tools/`)

## Comandos Principales

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Compilar para producción
- `npm run lint` - Chequeo de linters
- `npm run format` - Formatear código
- `npm run test:unit` - Tests unitarios
- `node tools/dump_questions.js` - Extraer datos de AulaPrimaria
- `node tools/convert_aula_primaria_to_schema.js` - Convertir preguntas extraídas al esquema `Question`
