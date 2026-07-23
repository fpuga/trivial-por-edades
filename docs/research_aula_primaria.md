# Informe de Investigación: AulaPrimaria Trivial

## 1. Resumen Ejecutivo

Se ha analizado la aplicación web de trivia interactiva alojada en [https://www.aulaprimaria.es/trivial-primaria/](https://www.aulaprimaria.es/trivial-primaria/).

Toda la lógica del juego y el banco completo de preguntas están embebidos en un único script inline en el HTML del sitio web. Se han desarrollado herramientas automatizadas en `tools/` para descargar, evaluar y extraer todo el conjunto de datos y recursos.

## 2. Descubrimientos Clave

### Ubicación del Código y Datos

- **Ubicación del script:** Inline `<script>` (línea ~10 del parser, de 86.4 KB de tamaño).
- **Estructura del Banco de Preguntas (`const Q`):**
  - Contiene dos idiomas: Catalán (`Q.ca`) y Español (`Q.es`).
  - Dividido en 13 temáticas.
  - Cada temática posee exactamente **30 preguntas**.
  - **Total de preguntas en español extraídas:** 390 preguntas.
  - **Total de preguntas en catalán extraídas:** 390 preguntas.

### Temáticas Incluidas (Categorías AulaPrimaria)

1. **Ciencias Naturales (`nat`):**
   - El Universo (`univers`)
   - El Planeta Tierra (`planeta`)
   - Rocas y minerales (`roques`)
   - Los seres vivos (`essersvius`)
   - Las plantas (`plantes`)
   - Los animales (`animals`)
   - Los humanos (`humans`)
   - Materia y energía (`materia`)
   - Fuerzas y máquinas (`forces`)
2. **Ciencias Sociales (`soc`):**
   - Los paisajes (`paisatges`)
   - El tiempo y el clima (`clima`)
   - Historia (`historia`)
   - Vivir en sociedad (`societat`)

### Formato Original de Pregunta

```js
{
  q: '¿Cuál es el planeta más grande del Sistema Solar?',
  o: ['Saturno', 'Neptuno', 'Júpiter', 'Urano'],
  a: 2
}
```

## 3. Comparativa y Oportunidades de Mejora para Nuestro Proyecto

| Aspecto                    | AulaPrimaria                                                             | Nuestra Propuesta (Trivial por Edades)                                                               |
| :------------------------- | :----------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| **Clasificación por Edad** | No tiene etiqueta de edad por pregunta (todo es para primaria genérica). | Preguntas etiquetadas con `minAge` y `maxAge` (6-7, 8-9, 10-11, 12-14, 18+).                         |
| **Dificultad**             | Sin nivel explícito de dificultad.                                       | Dificultad asignada (`facil`, `medio`, `dificil`) con modo adaptativo opcional.                      |
| **Variedad de Categorías** | Solo ciencias naturales y ciencias sociales.                             | 6 categorías completas: Ciencia, Historia/Geografía, Arte/Lengua, Deportes, Entretenimiento, Lógica. |
| **Explicación Educativa**  | No incluye explicación tras responder.                                   | Campo `explanation` opcional con datos curiosos y aprendizaje activo.                                |
| **Idioma y Contexto**      | Bilingüe CA/ES.                                                          | Exclusivamente en español adaptado al contexto cultural de España.                                   |

## 4. Herramientas Creadas en `tools/`

- `tools/inspect_page.py`: Inspección de scripts e iframes vía `uv` y BeautifulSoup.
- `tools/extract_aula_primaria.py`: Descarga y almacenamiento de HTML y JS de AulaPrimaria en `examples/aula_primaria/`.
- `tools/dump_questions.js`: Evaluación del script en entorno Node y extracción de JSONs (`questions_es.json`, `topics.json`, `summary.json`).
- `tools/convert_aula_primaria_to_schema.js`: Conversión del banco de 390 preguntas al esquema estándar `Question`.
