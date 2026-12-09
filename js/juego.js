'use strict';
var intentosMaximos = 8;
var letrasMinimasNombre = 3;
var nombreUsuario = '';
var jugadorSecreto = null;
var intentosRealizados = [];
var partidaTerminada = false;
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
// Reinicia el estado de la partida y pide un nuevo jugador secreto
var iniciarPartida = function () {
  jugadorSecreto = null;
  intentosRealizados = [];
  partidaTerminada = false;
  actualizarIntentosRestantes(intentosMaximos);
  habilitarBuscador(false);
  mostrarCargando(true);
  pedirJugadorAleatorio().then(guardarJugadorSecreto).catch(manejarErrorJugadorSecreto);
};
