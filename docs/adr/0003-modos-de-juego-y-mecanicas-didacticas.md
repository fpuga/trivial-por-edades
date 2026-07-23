# ADR 0003: Modos de Juego y Mecánicas Didácticas

## Estado

Aceptado

## Contexto

Tras investigar las mejores prácticas de gamificación pedagógica para niños de 8 años y juegos en familia, se requiere definir las mecánicas centrales del juego de Trivial y cómo interactúan las distintas franjas de edad en una misma partida.

## Decisiones Tomadas

1. **Modo Familiar Multijugador con Preguntas Adaptadas por Turno:**
   - En partidas multijugador, cada jugador registra su perfil (Nombre + Edad o Grupo de Edad).
   - El sistema ajusta el nivel de la pregunta según el perfil del jugador en turno (ej. pregunta nivel 8 años para el niño, nivel adulto para los padres).

2. **Sistema de Comodines Limitados:**
   - Cada jugador dispone de 3 comodines por partida: **50:50**, **Tiempo Extra** y **Segunda Oportunidad**.

3. **Explicación Pedagógica Obligatoria:**
   - Tras responder cada pregunta, la interfaz mostrará una ficha con la solución correcta y un dato didáctico (`explanation`) para fijar el aprendizaje.

4. **Sistema de Recompensas e Insignias:**
   - Seguimiento de rachas de aciertos con multiplicadores ($2\times$, $3\times$).
   - Obtención de "Quesitos/Estrellas" por categoría para ganar la partida.
