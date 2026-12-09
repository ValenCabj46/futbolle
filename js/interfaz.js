'use strict';
var seccionInicio = document.getElementById('seccion-inicio');
var seccionJuego = document.getElementById('seccion-juego');
var errorNombreUsuario = document.getElementById('error-nombre-usuario');
var textoNombreUsuario = document.getElementById('texto-nombre-usuario');
var textoIntentosRestantes = document.getElementById('texto-intentos-restantes');
var textoTiempo = document.getElementById('texto-tiempo');
var textoCargando = document.getElementById('texto-cargando');
var inputBusqueda = document.getElementById('input-busqueda');
var botonAdivinar = document.getElementById('boton-adivinar');
var listaSugerencias = document.getElementById('lista-sugerencias');
var errorIntento = document.getElementById('error-intento');
var tableroIntentos = document.getElementById('tablero-intentos');
var modal = document.getElementById('modal');
var modalTitulo = document.getElementById('modal-titulo');
var modalMensaje = document.getElementById('modal-mensaje');
var modalImagen = document.getElementById('modal-imagen');
var imagenPorDefecto = 'img/jugador-desconocido.svg';
var selectorDificultad = document.getElementById('selector-dificultad');
var pistaFoto = document.getElementById('pista-foto');
var imagenPista = document.getElementById('imagen-pista');
var pistaCualidades = document.getElementById('pista-cualidades');
var valoresCualidades = document.getElementsByClassName('valor-cualidad');
// Muestra u oculta un elemento agregando o quitando la clase oculto
var cambiarVisibilidad = function (elemento, visible) {
  if (visible) {
    elemento.classList.remove('oculto');
  } else {
    elemento.classList.add('oculto');
  }
};
// Muestra el modal con el titulo, el mensaje y opcionalmente una imagen
var mostrarModal = function (titulo, mensaje, imagen) {
  modalTitulo.textContent = titulo;
  modalMensaje.textContent = mensaje;
  if (imagen) {
    modalImagen.src = imagen;
    cambiarVisibilidad(modalImagen, true);
  } else {
    cambiarVisibilidad(modalImagen, false);
  }
  cambiarVisibilidad(modal, true);
};
// Reemplaza una foto por la imagen por defecto si no se pudo cargar
var usarImagenPorDefecto = function (evento) {
  var imagen = evento.target;
  if (imagen.getAttribute('src') !== imagenPorDefecto) {
    imagen.src = imagenPorDefecto;
  }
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
// Convierte una cantidad de segundos al formato mm:ss
var formatearTiempo = function (segundos) {
  var minutos = Math.floor(segundos / 60);
  var resto = segundos % 60;
  return ('0' + minutos).slice(-2) + ':' + ('0' + resto).slice(-2);
};
// Muestra el tiempo transcurrido de la partida
var mostrarTiempo = function (segundos) {
  textoTiempo.textContent = formatearTiempo(segundos);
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
// Crea el elemento de la lista que representa a un jugador sugerido
var crearElementoSugerencia = function (jugador, indice) {
  var elemento = document.createElement('li');
  var nombre = document.createElement('p');
  var detalle = document.createElement('p');
  elemento.className = 'sugerencia';
  elemento.setAttribute('data-indice', indice);
  nombre.className = 'sugerencia-nombre';
  nombre.textContent = jugador.name;
  detalle.className = 'sugerencia-detalle';
  detalle.textContent = jugador.club + ' - ' + jugador.nationality;
  elemento.appendChild(nombre);
  elemento.appendChild(detalle);
  return elemento;
};
// Genera la lista de sugerencias del autocompletado
var mostrarListaSugerencias = function (jugadores) {
  var i;
  var elementoVacio;
  listaSugerencias.textContent = '';
  if (jugadores.length === 0) {
    elementoVacio = document.createElement('li');
    elementoVacio.className = 'sugerencia-vacia';
    elementoVacio.textContent = 'No se encontraron jugadores';
    listaSugerencias.appendChild(elementoVacio);
  }
  for (i = 0; i < jugadores.length; i++) {
    listaSugerencias.appendChild(crearElementoSugerencia(jugadores[i], i));
  }
  cambiarVisibilidad(listaSugerencias, true);
};
// Vacia y oculta la lista de sugerencias
var ocultarListaSugerencias = function () {
  listaSugerencias.textContent = '';
  cambiarVisibilidad(listaSugerencias, false);
};
// Borra el texto del buscador y oculta las sugerencias
var limpiarBuscador = function () {
  inputBusqueda.value = '';
  ocultarListaSugerencias();
};
// Muestra el mensaje de error del intento o lo oculta si el mensaje esta vacio
var mostrarErrorIntento = function (mensaje) {
  errorIntento.textContent = mensaje;
  cambiarVisibilidad(errorIntento, mensaje !== '');
};
// Crea una celda del tablero con su color y su flecha segun el resultado
var crearCelda = function (celda) {
  var elemento = document.createElement('p');
  var flecha;
  elemento.className = 'celda celda-' + celda.estado;
  elemento.textContent = celda.texto;
  if (celda.estado === 'mayor' || celda.estado === 'menor') {
    flecha = document.createElement('span');
    flecha.className = 'flecha';
    flecha.textContent = '▼';
    if (celda.estado === 'mayor') {
      flecha.textContent = '▲';
    }
    elemento.appendChild(flecha);
  }
  return elemento;
};
// Agrega al tablero una fila con el resultado de un intento
var agregarFilaIntento = function (celdas) {
  var fila = document.createElement('div');
  var i;
  fila.className = 'fila-intento';
  for (i = 0; i < celdas.length; i++) {
    fila.appendChild(crearCelda(celdas[i]));
  }
  tableroIntentos.appendChild(fila);
};
// Borra todas las filas del tablero
var limpiarTablero = function () {
  tableroIntentos.textContent = '';
};
// Muestra u oculta las pistas de foto y de cualidades segun la dificultad
var mostrarPistasDificultad = function (dificultad) {
  cambiarVisibilidad(pistaFoto, dificultad === 'facil');
  cambiarVisibilidad(pistaCualidades, dificultad === 'medio');
};
// Carga la foto que se usa como pista
var cargarImagenPista = function (url) {
  imagenPista.src = url;
};
// Aplica a la foto de pista el nivel de desenfoque indicado
var cambiarDesenfoque = function (nivel) {
  imagenPista.className = 'imagen-pista desenfoque-' + nivel;
};
// Muestra el valor de una cualidad o la oculta con signos de pregunta
var mostrarCualidad = function (indice, texto, revelada) {
  var elemento = valoresCualidades[indice];
  if (revelada) {
    elemento.textContent = texto;
    elemento.classList.add('valor-revelado');
  } else {
    elemento.textContent = '???';
    elemento.classList.remove('valor-revelado');
  }
};
