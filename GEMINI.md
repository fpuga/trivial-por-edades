# Trivial por Edades (Trivial Infantil Adaptativo)

## Project Overview

**Trivial por Edades** es una aplicación web e interactiva de preguntas y respuestas (Trivial) orientada a niños (con enfoque primario en 8 años), pero diseñada con un sistema de **clasificación multidimensional de preguntas** (edad recomendada, rango de edad, dificultad y categoría). Esto permite filtrar las preguntas o adaptar dinámicamente la dificultad según el perfil de cada jugador.

### Key Technologies

- **Frontend Framework:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Testing:** Vitest (Unit & Component), Playwright (E2E)
- **Tooling:** Prettier (Formatter), ESLint (Linter), Husky + lint-staged (Git Hooks)

## Key Commands

| Action                   | Command             | Description                                                  |
| :----------------------- | :------------------ | :----------------------------------------------------------- |
| **Install Dependencies** | `npm install`       | Instala todas las dependencias requeridas.                   |
| **Start Dev Server**     | `npm run dev`       | Inicia el servidor de desarrollo en `http://localhost:5173`. |
| **Build for Production** | `npm run build`     | Compila TypeScript y construye el bundle en `dist`.          |
| **Format Code**          | `npm run format`    | Formatea el código con Prettier y ordena clases Tailwind.    |
| **Lint Code**            | `npm run lint`      | Ejecuta ESLint en busca de problemas de código.              |
| **Run Unit Tests**       | `npm run test:unit` | Ejecuta las pruebas unitarias con Vitest.                    |
| **Run E2E Tests**        | `npm run test:e2e`  | Ejecuta las pruebas end-to-end con Playwright.               |
| **Run All Tests**        | `npm test`          | Ejecuta unitarias y E2E.                                     |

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

Esto permite:

1. Filtrar preguntas adecuadas para niños de 8 años (e.g. `minAge <= 8 && maxAge >= 8`).
2. Ajustar la dificultad según el rendimiento del jugador (modo adaptativo).
3. Seleccionar preguntas por temáticas o categorías específicas.
