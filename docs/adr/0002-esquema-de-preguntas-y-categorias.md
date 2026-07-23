# ADR 0002: Esquema de Preguntas y Categorías de Contenido

## Estado

Aceptado

## Contexto

Revisada la aplicación de referencia [AulaPrimaria Trivial](https://www.aulaprimaria.es/trivial-primaria/), se observa que su banco de preguntas está orientado al currículo escolar de ciencias naturales y sociales de primaria. Para crear un juego de Trivial completo para todas las edades, necesitamos una estructura de categorías más diversa que abarque entretenimiento, deportes, arte y retos de lógica.

## Decisiones Tomadas

1. **Categorías del Trivial:**
   - `ciencia` (Ciencia y Naturaleza 🔬)
   - `historia` (Historia y Descubrimientos ⚔️)
   - `geografia` (Geografía y Lugares 🗺️)
   - `arte` (Arte, Literatura y Lengua 🎨)
   - `deportes` (Deportes y Ocio ⚽)
   - `entretenimiento` (Cine, Música, Dibujos Animados y Videojuegos 🎬)

2. **Modelo de Datos de Pregunta:**

```typescript
export interface Question {
  id: string;
  prompt: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  category: CategoryId;
  difficulty: 'facil' | 'medio' | 'dificil';
  minAge: number;
  maxAge: number;
  tags?: string[];
}
```

3. **Aprovechamiento de Datos Investigados:**
   - Se han extraído 390 preguntas en español de AulaPrimaria en `examples/aula_primaria/questions_es.json`.
   - Se ha creado el script reutilizable `tools/convert_aula_primaria_to_schema.js` para transformar dicho banco al formato `Question` estándar del proyecto como semilla de preguntas escolares (8-11 años).
