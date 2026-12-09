# Futbolle

Juego web para adivinar un jugador de fútbol secreto en 8 intentos, a partir de pistas visuales sobre sus atributos.

Proyecto final individual de la materia **Desarrollo y Arquitecturas Web** (UAI, 2026).

- **Jugar online:** [valencabj46.github.io/futbolle](https://valencabj46.github.io/futbolle/)
- **Repositorio:** [github.com/ValenCabj46/futbolle](https://github.com/ValenCabj46/futbolle)

## Cómo se juega

1. Ingresá tu nombre (mínimo 3 letras) y comenzá la partida.
2. El juego elige un jugador secreto al azar.
3. Buscá un jugador en el buscador, elegilo de la lista de sugerencias y presioná **Adivinar**.
4. Cada intento muestra una pista por atributo:

| Atributo | Pista |
|---|---|
| Nacionalidad, Club y Posición | Verde si coincide, rojo si no |
| Edad, Overall y Altura | Verde si coincide, ▲ si el jugador secreto tiene un valor mayor, ▼ si tiene un valor menor |

5. Ganás si adivinás el jugador dentro de los 8 intentos. Si se terminan los intentos, perdés y se revela el jugador secreto.

## Funcionalidades

### Requerimientos obligatorios

- Jugador secreto aleatorio obtenido del endpoint al iniciar cada partida.
- Buscador con autocompletado dinámico alimentado por el endpoint.
- Tablero de intentos generado dinámicamente con JavaScript.
- Validaciones: nombre de mínimo 3 letras, sin intentos vacíos, sin jugadores inexistentes y sin jugadores repetidos.
- Contador de intentos restantes y temporizador desde el primer intento.
- Mensaje de victoria con la cantidad de intentos y mensaje de derrota con el jugador secreto revelado.
- Reinicio de la partida sin recargar la página.
- Modales en lugar de `alert`, incluidos los errores de conexión con el endpoint.
- Página de contacto con validaciones en JavaScript que abre la aplicación de correo predeterminada.
- Diseño responsive con Flexbox.

### Requerimientos deseados

- Modo oscuro y modo claro, recordado entre visitas.
- Sonidos para aciertos, fallos, victoria y derrota, con opción para desactivarlos.
- Historial de partidas guardado en LocalStorage (jugador, resultado, intentos, fecha y hora, duración, dificultad y puntaje).
- Modal con el historial, ordenable por fecha o por cantidad de intentos.
- Selector de dificultad:
  - **Fácil:** foto del jugador secreto desenfocada, que se aclara con cada intento fallido.
  - **Medio:** se revela una cualidad del jugador (pie hábil, altura, edad y overall) con cada intento fallido.
  - **Difícil:** sin pistas adicionales y sin la pista de Club.
- Sistema de puntaje: `base − (intentos − 1) × 10 + bonus por tiempo`.
  - Base: Fácil 60, Medio 80, Difícil 100.
  - Bonus: +20 si se gana en menos de 60 segundos, +10 si se gana en menos de 120 segundos.
  - Si se pierde, el puntaje es 0. El puntaje mínimo de una partida ganada es 10.

## Tecnologías

- HTML5
- CSS3 (Flexbox y variables CSS)
- JavaScript (ES5, en modo estricto)
- API Fetch y LocalStorage
- GitHub Pages

## Endpoints utilizados

Provistos por la cátedra:

| Método | Endpoint | Uso |
|---|---|---|
| GET | `/api/players/random` | Obtener el jugador secreto |
| GET | `/api/players/search?q=texto&limit=8` | Sugerencias del autocompletado |

URL base: `https://futbolle-daw-uai-2026.onrender.com`

La comparación entre el jugador intentado y el jugador secreto se resuelve en el frontend.

## Estructura del proyecto

```
futbolle/
├── css/
│   ├── estilos.css
│   └── reset.css
├── img/
│   └── jugador-desconocido.svg
├── js/
│   ├── api.js
│   ├── contacto.js
│   ├── eventos.js
│   ├── historial.js
│   ├── interfaz.js
│   ├── juego.js
│   ├── sonido.js
│   └── tema.js
├── sonidos/
│   ├── acierto.wav
│   ├── derrota.wav
│   ├── fallo.wav
│   └── victoria.wav
├── .gitignore
├── contacto.html
├── index.html
└── README.md
```

| Archivo | Responsabilidad |
|---|---|
| `api.js` | Llamadas al endpoint con `fetch` |
| `interfaz.js` | Cambios en la pantalla: modales, textos, tablero y pistas |
| `sonido.js` | Reproducción y activación de los sonidos |
| `historial.js` | Lectura, guardado, orden y visualización del historial |
| `juego.js` | Lógica del juego: estado, validaciones, comparación y puntaje |
| `eventos.js` | Manejadores de eventos e inicialización de la página del juego |
| `tema.js` | Modo oscuro y modo claro |
| `contacto.js` | Validaciones y envío del formulario de contacto |

## Convenciones

- Archivos, carpetas, ids y clases en kebab-case.
- Variables y funciones de JavaScript en camelCase, con funciones anónimas guardadas en variables.
- Todo el código está escrito en español.
- Indentación de 2 espacios.

## Notas

- Las fotos de los jugadores provienen de `cdn.sofifa.net`, que puede bloquear las solicitudes según la red o el navegador. Si una foto no carga, se muestra una imagen de respaldo.
- Los sonidos fueron generados especialmente para este proyecto.
- El endpoint está alojado en un plan gratuito de Render, por lo que la primera consulta puede tardar hasta un minuto.

## Autor

[ValenCabj46](https://github.com/ValenCabj46) - Desarrollo y Arquitecturas Web, UAI 2026.
