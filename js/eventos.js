'use strict';
var formularioInicio = document.getElementById('formulario-inicio');
var inputNombreUsuario = document.getElementById('input-nombre-usuario');
var botonReiniciar = document.getElementById('boton-reiniciar');
var modalBotonCerrar = document.getElementById('modal-boton-cerrar');
// Valida el nombre ingresado y comienza la partida
var manejarEnvioInicio = function (evento) {
  var nombre = inputNombreUsuario.value.trim();
  evento.preventDefault();
  if (!validarNombreUsuario(nombre)) {
    mostrarErrorNombre(true);
    return;
  }
  mostrarErrorNombre(false);
  nombreUsuario = nombre;
  mostrarPantallaJuego(nombreUsuario);
  iniciarPartida();
};
// Comienza una nueva partida sin recargar la pagina
var manejarClickReiniciar = function () {
  iniciarPartida();
};
// Cierra el modal al presionar su boton
var manejarClickCerrarModal = function () {
  cerrarModal();
};
// Asigna los manejadores de eventos a los elementos de la pagina
var inicializarEventos = function () {
  formularioInicio.addEventListener('submit', manejarEnvioInicio);
  botonReiniciar.addEventListener('click', manejarClickReiniciar);
  modalBotonCerrar.addEventListener('click', manejarClickCerrarModal);
};
document.addEventListener('DOMContentLoaded', inicializarEventos);
