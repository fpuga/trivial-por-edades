# ADR 0001: Rango de Edades y Clasificación de Dificultad

## Estado

Aceptado

## Contexto

El juego de Trivial debe estar adaptado principalmente para niños de **8 años**, pero debe permitir jugar a niños de distintas franjas de edad (por ejemplo, 6 a 14 años) y a **adultos (18+)**.

Las diferencias de desarrollo cognitivo y conocimiento escolar entre un niño de 8 años, uno de 11 y un adulto son considerables. Por tanto, clasificar las preguntas con una simple dificultad genérica ("fácil/medio/difícil") es insuficiente si no va ligado al público objetivo.

## Decisiones Tomadas

1. **Rangos de Edad Específicos:**
   - **6 - 7 años:** Primaria Inicial (Preguntas muy visuales, vocabulario básico, conceptos elementales).
   - **8 - 9 años:** Primaria Media (**Enfoque principal del proyecto**: Operaciones sencillas, naturaleza, geografía básica, cuentos, animales, cultura popular infantil).
   - **10 - 11 años:** Primaria Superior (Historia básica, ciencias, anatomía, vocabulario intermedio).
   - **12 - 14 años:** Secundaria / ESO inicial (Conceptos académicos y culturales más complejos).
   - **18+ años:** Adultos (Cultura general amplia, cine, historia de España y del mundo, deportes, literatura sin restricción de nivel escolar).

2. **Dificultad Multidimensional:**
   - Cada pregunta tendrá atribuido un `minAge`, `maxAge`, `category` y `difficulty` (`facil`, `medio`, `dificil`).
   - La dificultad es relativa al rango de edad: una pregunta `facil` para 18+ es muy distinta a una `facil` para 8 años.

3. **Modo de Selección / Jugador:**
   - Al iniciar la partida se selecciona el perfil del jugador (edad del jugador o grupo de edad).
   - Opcionalmente se ofrecerá un **Modo Adaptativo** donde la dificultad de las preguntas sube o baja automáticamente según los aciertos consecutivos.

4. **Contexto Cultural y Lengua:**
   - Aplicación **exclusivamente en castellano**, con referencias culturales, geográficas e históricas contextualizadas para España.
