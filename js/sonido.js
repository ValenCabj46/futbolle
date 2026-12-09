'use strict';
var sonidoActivado = true;
var botonSonido = document.getElementById('boton-sonido');
var sonidos = {
  acierto: document.getElementById('sonido-acierto'),
  fallo: document.getElementById('sonido-fallo'),
  victoria: document.getElementById('sonido-victoria'),
  derrota: document.getElementById('sonido-derrota')
};
// Evita que un sonido bloqueado por el navegador genere un error en la consola
var ignorarErrorSonido = function () {
  return false;
};
// Reproduce desde el principio el sonido indicado si el sonido esta activado
var reproducirSonido = function (nombre) {
  var audio = sonidos[nombre];
  var reproduccion;
  if (!sonidoActivado) {
    return;
  }
  audio.currentTime = 0;
  reproduccion = audio.play();
  if (reproduccion !== undefined) {
    reproduccion.catch(ignorarErrorSonido);
  }
};
// Activa o desactiva los sonidos del juego
var alternarSonido = function () {
  sonidoActivado = !sonidoActivado;
  if (sonidoActivado) {
    botonSonido.textContent = 'Sonido: activado';
  } else {
    botonSonido.textContent = 'Sonido: desactivado';
  }
};
