# Informe de Investigación: Fuentes de Datos de Preguntas para Trivial

## 1. Objetivo

Evaluar alternativas de fuentes de preguntas (APIs, datasets abiertos, bancos educativos y repositorios) para nutrir el juego **Trivial por Edades**, manteniendo el enfoque en el contexto cultural de España y la clasificación multidimensional (edad, categoría y dificultad).

---

## 2. Fuentes e Ideas Analizadas

### A. Banco AulaPrimaria (Semilla Escolar 8-11 años) - _Disponible y Lista_

- **Volumen:** 390 preguntas en español divididas en 13 temáticas.
- **Ventaja:** Preguntas ya redactadas en castellano, perfectamente adaptadas al nivel de 3º-6º de Primaria (ciencias de la naturaleza, geografía, historia básica).
- **Ubicación en Repo:** [examples/aula_primaria/converted_questions_schema.json](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/examples/aula_primaria/converted_questions_schema.json).

### B. APIs de Trivia Abiertas (OpenTDB & TheTriviaAPI)

- **Ventajas:** Miles de preguntas categorizadas (Historia, Ciencia, Entretenimiento, Deportes).
- **Limitación:** La API pública entrega el contenido principalmente en inglés.
- **Uso Potencial:** Extracción puntual de preguntas y traducción adaptada para completar categorías de adultos (18+) y adolescentes (12-14 años).

### C. Repositorios Abiertos en GitHub (Datasets JSON)

- Exposición de colecciones estáticas en JSON procedentes de proyectos de trivia y educación.
- **Uso Potencial:** Incorporar bancos locales específicos para geografía de España, cine infantil, deportes y cultura pop.

### D. Banco Estático Modular por Archivos JSON en el Proyecto

- Organizar el banco de datos del repositorio en archivos estáticos por franjas de edad y categorías:
  - `src/data/questions/kids_6_7.json`
  - `src/data/questions/kids_8_9.json` (Semilla primaria)
  - `src/data/questions/kids_10_11.json`
  - `src/data/questions/teens_12_14.json`
  - `src/data/questions/adults_18.json`

---

## 3. Recomendación Técnica

1. **Fase Inicial:** Arrancar el desarrollo del juego utilizando como base principal el conjunto de **390 preguntas ya convertidas** de AulaPrimaria (enfoque 8-11 años).
2. **Ampliación Progresiva:** Crear archivos JSON locales adicionales para las franjas de 6-7 años y 18+ (adultos) para completar la matriz de edades sin depender de servicios externos en tiempo de ejecución.
