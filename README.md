# Trivial por Edades

Juego de trivial interactivo y visual en castellano para España, adaptado por rangos de edad (destinado prioritariamente a niños de 8 años, ampliable a otras edades y adultos 18+).

## Estado del Proyecto

Actualmente en **Fase de Investigación y Planificación** de arquitectura y bancos de preguntas.

- 📖 **Informe de Investigación:** [docs/research_aula_primaria.md](docs/research_aula_primaria.md)
- 📝 **ADRs Registrados:**
  - [ADR 0001: Rango de Edades y Clasificación](docs/adr/0001-rango-edades-y-clasificacion.md)
  - [ADR 0002: Esquema de Preguntas y Categorías](docs/adr/0002-esquema-de-preguntas-y-categorias.md)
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
