'use strict';
var intentosMaximos = 8;
var letrasMinimasNombre = 3;
var caracteresMinimosBusqueda = 2;
var nombreUsuario = '';
var jugadorSecreto = null;
var intentosRealizados = [];
var partidaTerminada = false;
var textoBuscado = '';
var sugerenciasActuales = [];
var jugadorSeleccionado = null;
// Verifica que el nombre tenga como minimo la cantidad de letras requerida
var validarNombreUsuario = function (nombre) {
  var letras = nombre.match(/[a-záéíóúüñ]/gi);
  return letras !== null && letras.length >= letrasMinimasNombre;
};
// Guarda el jugador secreto recibido y habilita el buscador
var guardarJugadorSecreto = function (jugador) {
  jugadorSecreto = jugador;
  mostrarCargando(false);
  habilitarBuscador(true);
};
// Informa que no se pudo obtener el jugador secreto
var manejarErrorJugadorSecreto = function () {
  mostrarCargando(false);
  mostrarModal('Error de conexión', 'No se pudo obtener el jugador secreto. Revisá tu conexión y presioná Reiniciar partida para volver a intentar.');
};
// Muestra las sugerencias recibidas si corresponden al texto actual del buscador
var mostrarSugerencias = function (jugadores) {
  if (inputBusqueda.value.trim() !== textoBuscado) {
    return;
  }
  sugerenciasActuales = jugadores;
  mostrarListaSugerencias(jugadores);
};
// Informa que no se pudieron obtener las sugerencias
var manejarErrorBusqueda = function () {
  ocultarListaSugerencias();
  mostrarModal('Error de conexión', 'No se pudieron cargar las sugerencias de jugadores. Revisá tu conexión e intentá de nuevo.');
};
// Pide al endpoint los jugadores que coinciden con el texto escrito
var buscarSugerencias = function (texto) {
  textoBuscado = texto;
  pedirJugadoresPorNombre(texto).then(mostrarSugerencias).catch(manejarErrorBusqueda);
};
// Guarda el jugador elegido en el autocompletado y lo escribe en el buscador
var seleccionarSugerencia = function (indice) {
  jugadorSeleccionado = sugerenciasActuales[indice];
  inputBusqueda.value = jugadorSeleccionado.name;
  ocultarListaSugerencias();
};
// Reinicia el estado de la partida y pide un nuevo jugador secreto
var iniciarPartida = function () {
  jugadorSecreto = null;
  intentosRealizados = [];
  partidaTerminada = false;
  sugerenciasActuales = [];
  jugadorSeleccionado = null;
  limpiarBuscador();
  actualizarIntentosRestantes(intentosMaximos);
  habilitarBuscador(false);
  mostrarCargando(true);
  pedirJugadorAleatorio().then(guardarJugadorSecreto).catch(manejarErrorJugadorSecreto);
};
