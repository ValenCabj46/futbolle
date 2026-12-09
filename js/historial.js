'use strict';
var claveHistorial = 'futbolle-historial';
var modalHistorial = document.getElementById('modal-historial');
var selectorOrden = document.getElementById('selector-orden');
var textoHistorialVacio = document.getElementById('texto-historial-vacio');
var contenedorTablaHistorial = document.getElementById('contenedor-tabla-historial');
var cuerpoTablaHistorial = document.getElementById('cuerpo-tabla-historial');
// Lee del LocalStorage la lista de partidas guardadas
var leerHistorial = function () {
  var datos;
  try {
    datos = localStorage.getItem(claveHistorial);
    if (datos === null) {
      return [];
    }
    return JSON.parse(datos);
  } catch (error) {
    return [];
  }
};
// Agrega una partida al historial guardado en el LocalStorage
var guardarPartida = function (partida) {
  var historial = leerHistorial();
  historial.push(partida);
  try {
    localStorage.setItem(claveHistorial, JSON.stringify(historial));
    return true;
  } catch (error) {
    return false;
  }
};
// Ordena dos partidas de la mas reciente a la mas antigua
var compararPorFecha = function (partidaA, partidaB) {
  return partidaB.fecha - partidaA.fecha;
};
// Ordena dos partidas de menos a mas intentos y, si empatan, por fecha
var compararPorIntentos = function (partidaA, partidaB) {
  if (partidaA.intentos !== partidaB.intentos) {
    return partidaA.intentos - partidaB.intentos;
  }
  return compararPorFecha(partidaA, partidaB);
};
// Devuelve una copia del historial ordenada segun el criterio elegido
var ordenarHistorial = function (historial, criterio) {
  var copia = historial.slice();
  if (criterio === 'intentos') {
    copia.sort(compararPorIntentos);
  } else {
    copia.sort(compararPorFecha);
  }
  return copia;
};
// Agrega un cero adelante a los numeros de un solo digito
var completarDosDigitos = function (numero) {
  return ('0' + numero).slice(-2);
};
// Convierte una fecha guardada en milisegundos al formato dd/mm/aaaa hh:mm
var formatearFecha = function (milisegundos) {
  var fecha = new Date(milisegundos);
  return completarDosDigitos(fecha.getDate()) + '/' + completarDosDigitos(fecha.getMonth() + 1) + '/' + fecha.getFullYear() + ' ' + completarDosDigitos(fecha.getHours()) + ':' + completarDosDigitos(fecha.getMinutes());
};
// Crea una celda de la tabla del historial con el texto indicado
var crearCeldaHistorial = function (texto, clase) {
  var celda = document.createElement('td');
  celda.className = clase;
  celda.textContent = texto;
  return celda;
};
// Devuelve el valor guardado o un guion si la partida es anterior a ese dato
var obtenerValorOGuion = function (valor) {
  if (valor === undefined) {
    return '-';
  }
  return valor;
};
// Crea la fila de la tabla que representa a una partida
var crearFilaHistorial = function (partida) {
  var fila = document.createElement('tr');
  var claseResultado = 'celda-historial resultado-perdio';
  var textoResultado = 'Perdió';
  if (partida.gano) {
    claseResultado = 'celda-historial resultado-gano';
    textoResultado = 'Ganó';
  }
  fila.appendChild(crearCeldaHistorial(formatearFecha(partida.fecha), 'celda-historial'));
  fila.appendChild(crearCeldaHistorial(partida.nombre, 'celda-historial'));
  fila.appendChild(crearCeldaHistorial(obtenerValorOGuion(partida.dificultad), 'celda-historial'));
  fila.appendChild(crearCeldaHistorial(textoResultado, claseResultado));
  fila.appendChild(crearCeldaHistorial(partida.intentos, 'celda-historial'));
  fila.appendChild(crearCeldaHistorial(formatearTiempo(partida.duracion), 'celda-historial'));
  fila.appendChild(crearCeldaHistorial(obtenerValorOGuion(partida.puntaje), 'celda-historial'));
  return fila;
};
// Genera la tabla del historial con el orden elegido
var mostrarHistorial = function () {
  var historial = ordenarHistorial(leerHistorial(), selectorOrden.value);
  var i;
  cuerpoTablaHistorial.textContent = '';
  cambiarVisibilidad(textoHistorialVacio, historial.length === 0);
  cambiarVisibilidad(contenedorTablaHistorial, historial.length > 0);
  for (i = 0; i < historial.length; i++) {
    cuerpoTablaHistorial.appendChild(crearFilaHistorial(historial[i]));
  }
};
// Abre el modal con la lista de partidas jugadas
var abrirModalHistorial = function () {
  mostrarHistorial();
  cambiarVisibilidad(modalHistorial, true);
};
// Cierra el modal del historial
var cerrarModalHistorial = function () {
  cambiarVisibilidad(modalHistorial, false);
};
