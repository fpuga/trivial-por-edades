# Plan de Implementación: Trivial por Edades (Adaptativo & Multijugador)

Este documento describe la hoja de ruta paso a paso para el desarrollo del juego web **Trivial por Edades**, alineado con las decisiones consensuadas en la fase de investigación y diseño.

---

## 🎯 Resumen de Decisiones de Diseño Acordadas

| Elemento                         | Decisión Acordada                                                                              |
| :------------------------------- | :--------------------------------------------------------------------------------------------- |
| **Estilo Visual & Temas**        | **3 Temas Seleccionables:** Neón Oscuro (por defecto), Claro Educativo y Tablero Retro.        |
| **Público y Edad**               | Jugadores de **6-7, 8-9 (objetivo), 10-11, 12-14 y 18+ años** en la misma partida.             |
| **Selección de Categoría**       | **Configurable por partida:** Ruleta Giratoria Animada, Elección Libre en Tablero o Aleatorio. |
| **Temporizador**                 | **Configurable por partida:** Sin tiempo, 15s, 30s o 45s (+ Comodín de tiempo).                |
| **Condición de Victoria**        | **Configurable por partida:** Modo 6 Quesitos/Estrellas + Pregunta Final O Modo Rondas/Puntos. |
| **Personalización de Jugadores** | Nombre + Edad + Galería de Avatares Animados (León, Búho, Astronauta, etc.) + Color de Ficha.  |
| **Retroalimentación Didáctica**  | Explicación pedagógica obligatoria (`explanation`) tras responder cada pregunta.               |
| **Comodines**                    | **3 comodines por jugador:** ✂️ 50:50, ⏳ +15s Tiempo, 🛡️ Segunda Oportunidad.                 |

---

## 🚀 Fases de Desarrollo

### Fase 1: Arquitectura de Estado, Temas y Configuración de Partida

- Implementar el estado global/local de partida (`useGameState` hook o Context).
- Soporte para los 3 temas visuales mediante clases CSS y tokens Tailwind v4 (Neón, Claro, Retro).
- Pantalla de Bienvenida y Formulario de Configuración de Partida:
  - Número de jugadores (1 a 4).
  - Creación de perfiles (Nombre, Edad, Avatar, Color).
  - Reglas de la partida (Modo de categoría, Temporizador, Condición de victoria).

### Fase 2: Componente de Selección de Categoría (Ruleta & Tablero)

- **Ruleta Animada:** Componente de ruleta giratoria interactiva con aceleración, sonido y freno en la categoría elegida.
- **Tablero de Quesitos/Estrellas:** Visualización de las 6 categorías (`ciencia`, `historia`, `geografia`, `arte`, `deportes`, `entretenimiento`).

### Fase 3: Pantalla de Pregunta y Turno Adaptativo

- Selección de la pregunta del banco estático filtrada por la edad del jugador activo (`getQuestionsForPlayerTurn(age, category)`).
- Tarjeta de pregunta accesible con tipografía clara y botones grandes.
- Temporizador visual animado (barra de tiempo / circular) con aviso sonoro/visual al agotarse.
- Barra de comodines tácticos (50:50, +15s, Segunda Oportunidad).

### Fase 4: Retroalimentación Didáctica, Rachas y Sistema de Puntuación

- Ficha de explicación posterior a la respuesta con botón "Siguiente turno".
- Contador de racha con multiplicadores ($2\times$, $3\times$) y animación de confeti en aciertos.
- Actualización del estado de quesitos/estrellas y puntuaciones.

### Fase 5: Pregunta Final de Maestro, Pantalla de Victoria y Ajustes

- Pregunta final de maestro al conseguir los 6 quesitos.
- Pantalla de podium y resumen final (estadísticas por categoría y medallas conseguidas).
- Menú de ajustes (cambio de tema visual, silenciar sonido, reiniciar).
- Pruebas unitarias de componentes e integración E2E con Playwright.

---

## 🧪 Estrategia de Pruebas

- Pruebas unitarias con Vitest para lógica de turnos, estado de partida y asignación de quesitos.
- Pruebas E2E con Playwright verificando el flujo completo desde la configuración hasta la victoria.
