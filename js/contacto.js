'use strict';
var correoDestino = 'valentinopollo11@gmail.com';
var caracteresMinimosMensaje = 6;
var formularioContacto = document.getElementById('formulario-contacto');
var inputNombreContacto = document.getElementById('input-nombre-contacto');
var inputEmailContacto = document.getElementById('input-email-contacto');
var inputMensajeContacto = document.getElementById('input-mensaje-contacto');
var errorNombreContacto = document.getElementById('error-nombre-contacto');
var errorEmailContacto = document.getElementById('error-email-contacto');
var errorMensajeContacto = document.getElementById('error-mensaje-contacto');
// Muestra u oculta el mensaje de error de un campo
var mostrarErrorCampo = function (elementoError, visible) {
  if (visible) {
    elementoError.classList.remove('oculto');
  } else {
    elementoError.classList.add('oculto');
  }
};
// Verifica que el nombre tenga solo letras, numeros y espacios
var validarNombreContacto = function (nombre) {
  return /^[a-z0-9áéíóúüñ ]+$/i.test(nombre);
};
// Verifica que el email tenga un formato valido
var validarEmailContacto = function (email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
};
// Verifica que el mensaje tenga mas de 5 caracteres
var validarMensajeContacto = function (mensaje) {
  return mensaje.length >= caracteresMinimosMensaje;
};
// Abre la aplicacion de correo predeterminada con los datos del formulario
var abrirCorreo = function (nombre, email, mensaje) {
  var asunto = 'Consulta de ' + nombre + ' desde Futbolle';
  var cuerpo = mensaje + '\n\n' + nombre + ' (' + email + ')';
  window.location.href = 'mailto:' + correoDestino + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
};
// Valida todos los campos y, si son correctos, abre el correo
var manejarEnvioContacto = function (evento) {
  var nombre = inputNombreContacto.value.trim();
  var email = inputEmailContacto.value.trim();
  var mensaje = inputMensajeContacto.value.trim();
  var nombreValido = validarNombreContacto(nombre);
  var emailValido = validarEmailContacto(email);
  var mensajeValido = validarMensajeContacto(mensaje);
  evento.preventDefault();
  mostrarErrorCampo(errorNombreContacto, !nombreValido);
  mostrarErrorCampo(errorEmailContacto, !emailValido);
  mostrarErrorCampo(errorMensajeContacto, !mensajeValido);
  if (nombreValido && emailValido && mensajeValido) {
    abrirCorreo(nombre, email, mensaje);
    formularioContacto.reset();
  }
};
// Asigna los manejadores de eventos de la pagina de contacto
var inicializarContacto = function () {
  formularioContacto.addEventListener('submit', manejarEnvioContacto);
};
document.addEventListener('DOMContentLoaded', inicializarContacto);
