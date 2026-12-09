'use strict';
var seccionInicio = document.getElementById('seccion-inicio');
var seccionJuego = document.getElementById('seccion-juego');
var errorNombreUsuario = document.getElementById('error-nombre-usuario');
var textoNombreUsuario = document.getElementById('texto-nombre-usuario');
var textoIntentosRestantes = document.getElementById('texto-intentos-restantes');
var textoCargando = document.getElementById('texto-cargando');
var inputBusqueda = document.getElementById('input-busqueda');
var botonAdivinar = document.getElementById('boton-adivinar');
var modal = document.getElementById('modal');
var modalTitulo = document.getElementById('modal-titulo');
var modalMensaje = document.getElementById('modal-mensaje');
// Muestra u oculta un elemento agregando o quitando la clase oculto
var cambiarVisibilidad = function (elemento, visible) {
  if (visible) {
    elemento.classList.remove('oculto');
  } else {
    elemento.classList.add('oculto');
  }
};
// Muestra el modal con el titulo y el mensaje indicados
var mostrarModal = function (titulo, mensaje) {
  modalTitulo.textContent = titulo;
  modalMensaje.textContent = mensaje;
  cambiarVisibilidad(modal, true);
};
// Oculta el modal
var cerrarModal = function () {
  cambiarVisibilidad(modal, false);
};
// Muestra el mensaje de error del nombre de usuario
var mostrarErrorNombre = function (visible) {
  cambiarVisibilidad(errorNombreUsuario, visible);
};
// Cambia de la pantalla de inicio a la pantalla del juego
var mostrarPantallaJuego = function (nombreUsuario) {
  textoNombreUsuario.textContent = nombreUsuario;
  cambiarVisibilidad(seccionInicio, false);
  cambiarVisibilidad(seccionJuego, true);
};
// Actualiza el contador de intentos restantes
var actualizarIntentosRestantes = function (cantidad) {
  textoIntentosRestantes.textContent = cantidad;
};
// Muestra u oculta el texto de carga del jugador secreto
var mostrarCargando = function (visible) {
  cambiarVisibilidad(textoCargando, visible);
};
// Habilita o deshabilita el buscador y el boton de adivinar
var habilitarBuscador = function (habilitado) {
  inputBusqueda.disabled = !habilitado;
  botonAdivinar.disabled = !habilitado;
};
