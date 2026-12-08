'use strict';
var urlBaseApi = 'https://futbolle-daw-uai-2026.onrender.com/api/players';
var limiteSugerencias = 8;
// Convierte la respuesta del servidor a JSON o lanza un error si fallo la peticion
var convertirRespuestaJson = function (respuesta) {
  if (!respuesta.ok) {
    throw new Error('Error del servidor: ' + respuesta.status);
  }
  return respuesta.json();
};
// Pide al endpoint un jugador aleatorio para usar como jugador secreto
var pedirJugadorAleatorio = function () {
  return fetch(urlBaseApi + '/random').then(convertirRespuestaJson);
};
// Pide al endpoint los jugadores cuyo nombre contiene el texto buscado
var pedirJugadoresPorNombre = function (texto) {
  var url = urlBaseApi + '/search?q=' + encodeURIComponent(texto) + '&limit=' + limiteSugerencias;
  return fetch(url).then(convertirRespuestaJson);
};
