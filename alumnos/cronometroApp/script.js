const pantalla = document.getElementById('pantalla');
const btnIniciar = document.getElementById('btnIniciar');
const btnPausar = document.getElementById('btnPausar');
const btnVuelta = document.getElementById('btnVuelta');
const btnReiniciar = document.getElementById('btnReiniciar');
const listaVueltas = document.getElementById('listaVueltas');

let tiempoInicio = 0;
let tiempoAcumulado = 0;
let intervalo = null;
let numeroVuelta = 0;

function formatearTiempo(ms) {
  const horas = Math.floor(ms / 3600000);
  const minutos = Math.floor((ms % 3600000) / 60000);
  const segundos = Math.floor((ms % 60000) / 1000);
  const centesimas = Math.floor((ms % 1000) / 10);

  return (
    String(horas).padStart(2, '0') + ':' +
    String(minutos).padStart(2, '0') + ':' +
    String(segundos).padStart(2, '0') + '.' +
    String(centesimas).padStart(2, '0')
  );
}

function actualizarPantalla() {
  const tiempoActual = Date.now() - tiempoInicio + tiempoAcumulado;
  pantalla.textContent = formatearTiempo(tiempoActual);
}

btnIniciar.addEventListener('click', () => {
  if (intervalo) return;

  tiempoInicio = Date.now();
  intervalo = setInterval(actualizarPantalla, 10);

  btnIniciar.disabled = true;
  btnPausar.disabled = false;
  btnVuelta.disabled = false;
});

btnPausar.addEventListener('click', () => {
  if (!intervalo) return;

  clearInterval(intervalo);
  intervalo = null;
  tiempoAcumulado += Date.now() - tiempoInicio;

  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnVuelta.disabled = true;
});

btnVuelta.addEventListener('click', () => {
  if (!intervalo) return;

  numeroVuelta++;
  const tiempoActual = Date.now() - tiempoInicio + tiempoAcumulado;

  const item = document.createElement('li');
  item.innerHTML = `<span>Vuelta ${numeroVuelta}</span><span>${formatearTiempo(tiempoActual)}</span>`;
  listaVueltas.prepend(item);
});

btnReiniciar.addEventListener('click', () => {
  clearInterval(intervalo);
  intervalo = null;
  tiempoInicio = 0;
  tiempoAcumulado = 0;
  numeroVuelta = 0;

  pantalla.textContent = '00:00:00.00';
  listaVueltas.innerHTML = '';

  btnIniciar.disabled = false;
  btnPausar.disabled = true;
  btnVuelta.disabled = true;
});