'use strict';
var intentosMaximos = 8;
var letrasMinimasNombre = 3;
var caracteresMinimosBusqueda = 2;
var nombreUsuario = '';
var jugadorSecreto = null;
var intentosRealizados = [];
var partidaTerminada = false;
var textoBuscado = '';
var sugerenciasActuales = [];
var jugadorSeleccionado = null;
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
// Muestra las sugerencias recibidas si corresponden al texto actual del buscador
var mostrarSugerencias = function (jugadores) {
  if (inputBusqueda.value.trim() !== textoBuscado) {
    return;
  }
  sugerenciasActuales = jugadores;
  mostrarListaSugerencias(jugadores);
};
// Informa que no se pudieron obtener las sugerencias
var manejarErrorBusqueda = function () {
  ocultarListaSugerencias();
  mostrarModal('Error de conexión', 'No se pudieron cargar las sugerencias de jugadores. Revisá tu conexión e intentá de nuevo.');
};
// Pide al endpoint los jugadores que coinciden con el texto escrito
var buscarSugerencias = function (texto) {
  textoBuscado = texto;
  pedirJugadoresPorNombre(texto).then(mostrarSugerencias).catch(manejarErrorBusqueda);
};
// Guarda el jugador elegido en el autocompletado y lo escribe en el buscador
var seleccionarSugerencia = function (indice) {
  jugadorSeleccionado = sugerenciasActuales[indice];
  inputBusqueda.value = jugadorSeleccionado.name;
  ocultarListaSugerencias();
};
// Compara un atributo de texto y devuelve la celda correcta o incorrecta
var crearCeldaTexto = function (valorIntento, valorSecreto) {
  var celda = {
    texto: valorIntento,
    estado: 'incorrecto'
  };
  if (valorIntento === valorSecreto) {
    celda.estado = 'correcto';
  }
  return celda;
};
// Compara un atributo numerico e indica si el valor secreto es mayor o menor
var crearCeldaNumero = function (valorIntento, valorSecreto, unidad) {
  var celda = {
    texto: valorIntento + unidad,
    estado: 'correcto'
  };
  if (valorSecreto > valorIntento) {
    celda.estado = 'mayor';
  } else if (valorSecreto < valorIntento) {
    celda.estado = 'menor';
  }
  return celda;
};
// Compara todos los atributos del jugador intentado contra el jugador secreto
var compararJugadores = function (intento, secreto) {
  return [
    {
      texto: intento.name,
      estado: 'nombre'
    },
    crearCeldaTexto(intento.nationality, secreto.nationality),
    crearCeldaTexto(intento.club, secreto.club),
    crearCeldaTexto(intento.position, secreto.position),
    crearCeldaNumero(intento.age, secreto.age, ''),
    crearCeldaNumero(intento.overall, secreto.overall, ''),
    crearCeldaNumero(intento.heightCm, secreto.heightCm, ' cm')
  ];
};
// Obtiene el jugador elegido o el que coincide exactamente con el texto escrito
var obtenerJugadorIntento = function () {
  var texto = inputBusqueda.value.trim().toLowerCase();
  var i;
  if (jugadorSeleccionado !== null) {
    return jugadorSeleccionado;
  }
  for (i = 0; i < sugerenciasActuales.length; i++) {
    if (sugerenciasActuales[i].name.toLowerCase() === texto) {
      return sugerenciasActuales[i];
    }
  }
  return null;
};
// Indica si el jugador ya fue usado como intento en la partida actual
var fueIntentado = function (jugador) {
  var i;
  for (i = 0; i < intentosRealizados.length; i++) {
    if (intentosRealizados[i].name === jugador.name) {
      return true;
    }
  }
  return false;
};
// Valida el intento, lo compara con el jugador secreto y lo agrega al tablero
var registrarIntento = function () {
  var texto = inputBusqueda.value.trim();
  var jugador;
  if (partidaTerminada || jugadorSecreto === null) {
    return;
  }
  if (texto === '') {
    mostrarErrorIntento('Escribí y seleccioná un jugador antes de adivinar.');
    return;
  }
  jugador = obtenerJugadorIntento();
  if (jugador === null) {
    mostrarErrorIntento('Ese jugador no existe. Elegilo desde la lista de sugerencias.');
    return;
  }
  if (fueIntentado(jugador)) {
    mostrarErrorIntento('Ya intentaste con ese jugador en esta partida.');
    return;
  }
  mostrarErrorIntento('');
  intentosRealizados.push(jugador);
  agregarFilaIntento(compararJugadores(jugador, jugadorSecreto));
  actualizarIntentosRestantes(intentosMaximos - intentosRealizados.length);
  jugadorSeleccionado = null;
  limpiarBuscador();
};
// Reinicia el estado de la partida y pide un nuevo jugador secreto
var iniciarPartida = function () {
  jugadorSecreto = null;
  intentosRealizados = [];
  partidaTerminada = false;
  sugerenciasActuales = [];
  jugadorSeleccionado = null;
  limpiarBuscador();
  limpiarTablero();
  mostrarErrorIntento('');
  actualizarIntentosRestantes(intentosMaximos);
  habilitarBuscador(false);
  mostrarCargando(true);
  pedirJugadorAleatorio().then(guardarJugadorSecreto).catch(manejarErrorJugadorSecreto);
};
