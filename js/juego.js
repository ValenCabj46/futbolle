'use strict';
var intentosMaximos = 8;
var letrasMinimasNombre = 3;
var caracteresMinimosBusqueda = 2;
var desenfoqueMaximo = 8;
var intentosParaCualidades = [1, 3, 5, 7];
var dificultad = 'facil';
var puntosBase = {
  facil: 60,
  medio: 80,
  dificil: 100
};
var puntosPorIntentoExtra = 10;
var puntajeMinimo = 10;
var nombresDificultad = {
  facil: 'Fácil',
  medio: 'Medio',
  dificil: 'Difícil'
};
var nombreUsuario = '';
var jugadorSecreto = null;
var intentosRealizados = [];
var partidaTerminada = false;
var textoBuscado = '';
var sugerenciasActuales = [];
var jugadorSeleccionado = null;
var temporizadorPartida = null;
var tiempoInicio = 0;
var segundosTranscurridos = 0;
// Verifica que el nombre tenga como minimo la cantidad de letras requerida
var validarNombreUsuario = function (nombre) {
  var letras = nombre.match(/[a-záéíóúüñ]/gi);
  return letras !== null && letras.length >= letrasMinimasNombre;
};
// Traduce el pie habil del jugador del ingles al idioma del juego
var traducirPie = function (pie) {
  if (pie === 'Left') {
    return 'Izquierdo';
  }
  return 'Derecho';
};
// Devuelve los textos de las cualidades que se revelan en dificultad media
var obtenerTextosCualidades = function (jugador) {
  return [
    traducirPie(jugador.preferredFoot),
    jugador.heightCm + ' cm',
    jugador.age + ' años',
    String(jugador.overall)
  ];
};
// Actualiza la foto desenfocada y las cualidades segun los intentos fallidos
var actualizarPistas = function (revelarTodo) {
  var fallos = intentosRealizados.length;
  var nivelDesenfoque = Math.max(desenfoqueMaximo - fallos, 0);
  var textos;
  var i;
  mostrarPistasDificultad(dificultad);
  if (jugadorSecreto === null) {
    cambiarDesenfoque(desenfoqueMaximo);
    for (i = 0; i < intentosParaCualidades.length; i++) {
      mostrarCualidad(i, '', false);
    }
    return;
  }
  if (revelarTodo) {
    nivelDesenfoque = 0;
  }
  cambiarDesenfoque(nivelDesenfoque);
  textos = obtenerTextosCualidades(jugadorSecreto);
  for (i = 0; i < intentosParaCualidades.length; i++) {
    mostrarCualidad(i, textos[i], revelarTodo || fallos >= intentosParaCualidades[i]);
  }
};
// Guarda el jugador secreto recibido y habilita el buscador
var guardarJugadorSecreto = function (jugador) {
  jugadorSecreto = jugador;
  cargarImagenPista(jugador.photo);
  actualizarPistas(false);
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
// Compara el club salvo en dificultad dificil, donde no se da esa pista
var crearCeldaClub = function (valorIntento, valorSecreto) {
  if (dificultad === 'dificil') {
    return {
      texto: '?',
      estado: 'sin-pista'
    };
  }
  return crearCeldaTexto(valorIntento, valorSecreto);
};
// Compara todos los atributos del jugador intentado contra el jugador secreto
var compararJugadores = function (intento, secreto) {
  return [
    {
      texto: intento.name,
      estado: 'nombre'
    },
    crearCeldaTexto(intento.nationality, secreto.nationality),
    crearCeldaClub(intento.club, secreto.club),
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
// Calcula los segundos transcurridos desde el primer intento y los muestra
var actualizarTemporizador = function () {
  segundosTranscurridos = Math.floor((Date.now() - tiempoInicio) / 1000);
  mostrarTiempo(segundosTranscurridos);
};
// Comienza a contar el tiempo de la partida
var iniciarTemporizador = function () {
  tiempoInicio = Date.now();
  temporizadorPartida = setInterval(actualizarTemporizador, 1000);
};
// Detiene el conteo del tiempo de la partida
var detenerTemporizador = function () {
  clearInterval(temporizadorPartida);
  temporizadorPartida = null;
};
// Devuelve la cantidad de intentos con la palabra en singular o plural
var describirIntentos = function (cantidad) {
  if (cantidad === 1) {
    return '1 intento';
  }
  return cantidad + ' intentos';
};
// Devuelve los puntos extra segun el tiempo que se tardo en ganar
var calcularBonusTiempo = function (segundos) {
  if (segundos < 60) {
    return 20;
  }
  if (segundos < 120) {
    return 10;
  }
  return 0;
};
// Calcula el puntaje de la partida segun la dificultad, los intentos y el tiempo
var calcularPuntaje = function (gano, intentos, segundos, nivel) {
  var puntaje;
  if (!gano) {
    return 0;
  }
  puntaje = puntosBase[nivel] - (intentos - 1) * puntosPorIntentoExtra + calcularBonusTiempo(segundos);
  return Math.max(puntaje, puntajeMinimo);
};
// Finaliza la partida y muestra el mensaje de victoria o de derrota
var terminarPartida = function (gano) {
  var mensaje;
  var puntaje;
  actualizarTemporizador();
  detenerTemporizador();
  partidaTerminada = true;
  habilitarBuscador(false);
  actualizarPistas(true);
  puntaje = calcularPuntaje(gano, intentosRealizados.length, segundosTranscurridos, dificultad);
  guardarPartida({
    nombre: nombreUsuario,
    gano: gano,
    intentos: intentosRealizados.length,
    fecha: Date.now(),
    duracion: segundosTranscurridos,
    dificultad: nombresDificultad[dificultad],
    puntaje: puntaje
  });
  if (gano) {
    mensaje = nombreUsuario + ', adivinaste a ' + jugadorSecreto.name + ' en ' + describirIntentos(intentosRealizados.length) + ' y ' + formatearTiempo(segundosTranscurridos) + ' de juego. Puntaje: ' + puntaje + ' puntos.';
    mostrarModal('¡Ganaste!', mensaje, jugadorSecreto.photo);
    reproducirSonido('victoria');
  } else {
    mensaje = 'Se terminaron los intentos. El jugador secreto era ' + jugadorSecreto.name + ' (' + jugadorSecreto.club + ', ' + jugadorSecreto.nationality + '). Puntaje: 0 puntos.';
    mostrarModal('Perdiste', mensaje, jugadorSecreto.photo);
    reproducirSonido('derrota');
  }
};
// Indica si al menos un atributo del intento coincide con el jugador secreto
var tieneAciertos = function (celdas) {
  var i;
  for (i = 0; i < celdas.length; i++) {
    if (celdas[i].estado === 'correcto') {
      return true;
    }
  }
  return false;
};
// Valida el intento, lo compara con el jugador secreto y lo agrega al tablero
var registrarIntento = function () {
  var texto = inputBusqueda.value.trim();
  var jugador;
  var celdas;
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
  if (intentosRealizados.length === 0) {
    iniciarTemporizador();
  }
  intentosRealizados.push(jugador);
  celdas = compararJugadores(jugador, jugadorSecreto);
  agregarFilaIntento(celdas);
  actualizarIntentosRestantes(intentosMaximos - intentosRealizados.length);
  jugadorSeleccionado = null;
  limpiarBuscador();
  if (jugador.id === jugadorSecreto.id) {
    terminarPartida(true);
  } else if (intentosRealizados.length === intentosMaximos) {
    terminarPartida(false);
  } else if (tieneAciertos(celdas)) {
    actualizarPistas(false);
    reproducirSonido('acierto');
  } else {
    actualizarPistas(false);
    reproducirSonido('fallo');
  }
};
// Reinicia el estado de la partida y pide un nuevo jugador secreto
var iniciarPartida = function () {
  detenerTemporizador();
  segundosTranscurridos = 0;
  mostrarTiempo(0);
  dificultad = selectorDificultad.value;
  jugadorSecreto = null;
  intentosRealizados = [];
  partidaTerminada = false;
  sugerenciasActuales = [];
  jugadorSeleccionado = null;
  limpiarBuscador();
  limpiarTablero();
  mostrarErrorIntento('');
  cargarImagenPista(imagenPorDefecto);
  actualizarPistas(false);
  actualizarIntentosRestantes(intentosMaximos);
  habilitarBuscador(false);
  mostrarCargando(true);
  pedirJugadorAleatorio().then(guardarJugadorSecreto).catch(manejarErrorJugadorSecreto);
};
