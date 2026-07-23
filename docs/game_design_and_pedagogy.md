# Investigación de Diseño de Juego y Mecánicas Pedagógicas

## 1. Contexto Cognitivo y Pedagógico (Niños de 8 Años)

A los 8 años (3º de Educación Primaria en España), los niños experimentan un hito clave en su desarrollo:

- **Mayor autonomía de lectura:** Pueden comprender preguntas escritas sin sobrecarga cognitiva si el texto es claro y breve.
- **Pensamiento lógico y deductivo:** Disfrutan relacionando conceptos de ciencias, geografía y vocabulario.
- **Tolerancia a la frustración y refuerzo positivo:** El error debe tratarse como un momento de aprendizaje ("¡Vaya! Pero... ¿sabías que...?"), nunca como un castigo rígido.

---

## 2. Pilares de Gamificación e Interfaz Visual

### A. Realimentación Inmediata Didáctica

- No limitar la respuesta a un tick verde o cruz roja.
- Presentar un **Dato Curioso / Explicación Didáctica breve** tras responder, convirtiendo el fallo en aprendizaje activo.

### B. Sistema de Rachas y Multiplicadores

- **Racha de Aciertos (Streak):** Acumular 3 o más respuestas consecutivas multiplica la puntuación ($2\times$, $3\times$) y activa animaciones de confeti y fuegos artificiales visuales.

### C. Comodines (Poderes Especiales)

Para añadir gestión táctica y evitar el bloqueo:

1. **50:50 (Tijeras):** Elimina 2 respuestas incorrectas.
2. **Tiempo Extra (Reloj Mágico):** Añade +15 segundos al cronómetro.
3. **Escudo / Segunda Oportunidad:** Permite fallar una vez sin perder la racha ni la puntuación.

### D. Recompensas Visuales y Coleccionables

- **Medallas e Insignias:** Desbloqueables por logros ("Explorador del Espacio", "Historiador Experto", "Racha Imparable").
- **Mecánica del Trivial (Quesitos/Estrellas):** Conseguir la estrella o quesito de cada una de las 6 categorías para completar la partida.

---

## 3. Modos de Juego Propuestos

### 1. Modo Partida Clásica por Equipos / Familia (Multi-Edad)

- De **1 a 4 jugadores/equipos**.
- **Adaptabilidad dinámica por turno:** Al crear la partida, cada jugador especifica su perfil de edad (ej. Marcos: 8 años, Papá: 38 años). Cuando le toca el turno a Marcos, el motor selecciona preguntas clasificadas para 8 años; en el turno del adulto, selecciona preguntas de 18+.

### 2. Modo Reto Solo / Aventura de Nivel

- Modo individual donde el niño avanza mapa a mapa respondiendo rondas temáticas de 5 preguntas, ganando estrellas (1 a 3 estrellas según aciertos).

### 3. Modo Maratón / Contrarreloj (Partida Rápida)

- Responder tantas preguntas correctas como sea posible antes de que se agote el tiempo global de 2 minutos.

---

## 4. Principios de UX/UI Accesible para Niños

- **Botones Grandes y Accesibles:** Objetivos táctiles mínimos de 48px con alto contraste y respuesta al hover/tap.
- **Iconografía Clara:** Acompañar el texto de cada opción o categoría con iconos descriptivos (Lucide React).
- **Tipografía Clara y Legible:** Fuentes sans-serif limpias con jerarquía visual bien marcada.
- **Audio y Efectos (Opcionales):** Audio SFX desactivable mediante un botón flotante de silencio.
