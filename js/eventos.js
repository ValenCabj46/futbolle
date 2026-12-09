'use strict';
var formularioInicio = document.getElementById('formulario-inicio');
var inputNombreUsuario = document.getElementById('input-nombre-usuario');
var botonReiniciar = document.getElementById('boton-reiniciar');
var modalBotonCerrar = document.getElementById('modal-boton-cerrar');
var botonHistorialInicio = document.getElementById('boton-historial-inicio');
var botonHistorial = document.getElementById('boton-historial');
var modalHistorialCerrar = document.getElementById('modal-historial-cerrar');
var formularioIntento = document.getElementById('formulario-intento');
var demoraBusqueda = 300;
var temporizadorBusqueda = null;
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
// Activa o desactiva los sonidos al presionar el boton de sonido
var manejarClickSonido = function () {
  alternarSonido();
};
// Comienza una nueva partida con la dificultad elegida
var manejarCambioDificultad = function () {
  iniciarPartida();
};
// Abre el historial de partidas
var manejarClickHistorial = function () {
  abrirModalHistorial();
};
// Cierra el historial de partidas
var manejarClickCerrarHistorial = function () {
  cerrarModalHistorial();
};
// Vuelve a generar el historial con el nuevo orden elegido
var manejarCambioOrden = function () {
  mostrarHistorial();
};
// Cierra el modal al presionar su boton
var manejarClickCerrarModal = function () {
  cerrarModal();
};
// Ejecuta la busqueda con el texto actual del buscador
var ejecutarBusqueda = function () {
  var texto = inputBusqueda.value.trim();
  if (texto.length >= caracteresMinimosBusqueda) {
    buscarSugerencias(texto);
  }
};
// Espera a que el usuario deje de escribir para buscar sugerencias
var manejarInputBusqueda = function () {
  var texto = inputBusqueda.value.trim();
  jugadorSeleccionado = null;
  clearTimeout(temporizadorBusqueda);
  if (texto.length < caracteresMinimosBusqueda) {
    ocultarListaSugerencias();
    return;
  }
  temporizadorBusqueda = setTimeout(ejecutarBusqueda, demoraBusqueda);
};
// Selecciona el jugador sugerido sobre el que se hizo click
var manejarClickSugerencia = function (evento) {
  var elemento = evento.target.closest('.sugerencia');
  if (elemento === null) {
    return;
  }
  seleccionarSugerencia(Number(elemento.getAttribute('data-indice')));
  inputBusqueda.focus();
};
// Oculta las sugerencias al hacer click fuera del buscador
var manejarClickDocumento = function (evento) {
  if (evento.target.closest('.buscador') === null) {
    ocultarListaSugerencias();
  }
};
// Registra el intento sin recargar la pagina
var manejarEnvioIntento = function (evento) {
  evento.preventDefault();
  registrarIntento();
};
// Asigna los manejadores de eventos a los elementos de la pagina
var inicializarEventos = function () {
  formularioInicio.addEventListener('submit', manejarEnvioInicio);
  botonReiniciar.addEventListener('click', manejarClickReiniciar);
  botonSonido.addEventListener('click', manejarClickSonido);
  botonHistorialInicio.addEventListener('click', manejarClickHistorial);
  botonHistorial.addEventListener('click', manejarClickHistorial);
  modalHistorialCerrar.addEventListener('click', manejarClickCerrarHistorial);
  selectorOrden.addEventListener('change', manejarCambioOrden);
  modalBotonCerrar.addEventListener('click', manejarClickCerrarModal);
  modalImagen.addEventListener('error', usarImagenPorDefecto);
  imagenPista.addEventListener('error', usarImagenPorDefecto);
  selectorDificultad.addEventListener('change', manejarCambioDificultad);
  inputBusqueda.addEventListener('input', manejarInputBusqueda);
  listaSugerencias.addEventListener('click', manejarClickSugerencia);
  document.addEventListener('click', manejarClickDocumento);
  formularioIntento.addEventListener('submit', manejarEnvioIntento);
};
document.addEventListener('DOMContentLoaded', inicializarEventos);
