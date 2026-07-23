# ADR 0004: Algoritmo de Selección Ponderada Adaptativa y Anti-Bucles en la Ruleta

## Estado

Aceptado

## Contexto

Durante las pruebas de jugabilidad con la ruleta de categorías puramente aleatoria (distribución uniforme $1/6$), se identificaron dos problemas principales en la dinámica del juego:

1. **Partidas excesivamente largas al buscar el último quesito:** Cuando a un jugador le quedan pocas categorías por completar (por ejemplo, 1 o 2 quesitos de 6), la probabilidad puramente uniforme hace que el juego dependa en exceso de la suerte para caer en la casilla deseada, alargando la partida de forma frustrante para los niños.
2. **Sensación de sesgo por repetición en bucle ($A \rightarrow B \rightarrow A \rightarrow B$):** Al no haber memoria de las categorías seleccionadas en turnos inmediatamente anteriores, podían salir categorías idénticas o alternadas constantemente entre turnos seguidos, generando una percepción de "ruleta trucada" o falta de variedad.

## Decisiones Tomadas

1. **Bonificación de Quesitos Faltantes (`PENDING_WEDGE_WEIGHT_MULTIPLIER = 2.0`):**
   - Para el jugador activo en su turno, cada categoría que **aún no ha sido conseguida** (quesito/estrella pendiente) recibe un peso multiplicador de **$2.0\times$** respecto a las ya conseguidas ($1.0\times$).
   - Esto acelera el ritmo de juego hacia el final de la partida manteniendo el interés didáctico.

2. **Penalización Anti-Bucles de Historial Reciente (`RECENT_CATEGORY_PENALTY_1ST` y `2ND`):**
   - La categoría seleccionada en el turno inmediatamente anterior ($t-1$) reduce su peso con un factor de **$0.25\times$** ($25\%$ del peso normal).
   - La categoría seleccionada hace dos turnos ($t-2$) reduce su peso con un factor de **$0.50\times$** ($50\%$ del peso normal).
   - Esta memoria de 2 turnos impide la alternancia continua en bucle entre dos temáticas.

3. **Muestreo Aleatorio Ponderado (_Weighted Random Sampling_):**
   - El cálculo del peso total $W = \sum w_i$ se efectúa en [src/data/rouletteWeights.ts](file:///home/fpuga/development/try/mini-learning-games/trivial-por-edades/src/data/rouletteWeights.ts).
   - La animación visual de la ruleta gira y se detiene exactamente en el sector correspondiente a la categoría elegida por el algoritmo ponderado.

4. **Configuración Centralizada de Parámetros:**
   - Todos los multiplicadores se definen en el objeto centralizado `ROULETTE_WEIGHT_CONFIG` para permitir ajustes sencillos sin tocar la lógica de renderizado o estado del juego.

## Consecuencias

- **Positivas:** Partidas más dinámicas y equilibradas, menor tiempo medio para completar la partida en niños, mayor diversidad de temáticas por sesión y eliminación de la percepción de bucles repetitivos.
- **Negativas:** La ruleta no es una ruleta física 100% uniforme, pero el beneficio en diversión y pedagogía compensa ampliamente la diferencia.
