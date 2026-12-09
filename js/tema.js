'use strict';
var claveTema = 'futbolle-tema';
var botonTema = document.getElementById('boton-tema');
// Devuelve true si el usuario eligio el modo oscuro o si su sistema lo usa por defecto
var leerTemaOscuro = function () {
  var temaGuardado = null;
  try {
    temaGuardado = localStorage.getItem(claveTema);
  } catch (error) {
    temaGuardado = null;
  }
  if (temaGuardado === null) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return temaGuardado === 'oscuro';
};
// Guarda el tema elegido para recordarlo en la proxima visita y avisa si se pudo guardar
var guardarTema = function (oscuro) {
  var tema = 'claro';
  if (oscuro) {
    tema = 'oscuro';
  }
  try {
    localStorage.setItem(claveTema, tema);
    return true;
  } catch (error) {
    return false;
  }
};
// Aplica el modo oscuro o el modo claro a la pagina
var aplicarTema = function (oscuro) {
  if (oscuro) {
    document.body.classList.add('modo-oscuro');
    botonTema.textContent = 'Modo claro';
  } else {
    document.body.classList.remove('modo-oscuro');
    botonTema.textContent = 'Modo oscuro';
  }
};
// Alterna entre el modo oscuro y el modo claro
var manejarClickTema = function () {
  var oscuro = !document.body.classList.contains('modo-oscuro');
  aplicarTema(oscuro);
  guardarTema(oscuro);
};
// Aplica el tema guardado y asigna el evento al boton de tema
var inicializarTema = function () {
  aplicarTema(leerTemaOscuro());
  botonTema.addEventListener('click', manejarClickTema);
};
document.addEventListener('DOMContentLoaded', inicializarTema);
