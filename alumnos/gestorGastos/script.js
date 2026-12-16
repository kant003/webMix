const formulario = document.getElementById("formulario");
const listaGastos = document.getElementById("lista-gastos");
const totalTexto = document.getElementById("total");
const contadorTexto = document.getElementById("contador");
const mensajeVacio = document.getElementById("mensaje-vacio");
const filtroCategoria = document.getElementById("filtro-categoria");
const btnVaciar = document.getElementById("btn-vaciar");

let gastos = JSON.parse(localStorage.getItem("mis_gastos")) || [];

function guardar() {
  localStorage.setItem("mis_gastos", JSON.stringify(gastos));
}

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const concepto = document.getElementById("concepto").value.trim();
  const importe = parseFloat(document.getElementById("importe").value);
  const categoria = document.getElementById("categoria").value;

  if (!concepto || isNaN(importe) || importe <= 0) return;

  gastos.unshift({
    id: Date.now(),
    concepto,
    importe,
    categoria,
  });

  guardar();
  formulario.reset();
  mostrarGastos();
});

function eliminarGasto(id) {
  gastos = gastos.filter((gasto) => gasto.id !== id);
  guardar();
  mostrarGastos();
}

btnVaciar.addEventListener("click", function () {
  if (gastos.length === 0) return;
  if (confirm("¿Eliminar todos los gastos?")) {
    gastos = [];
    guardar();
    mostrarGastos();
  }
});

filtroCategoria.addEventListener("change", mostrarGastos);

function mostrarGastos() {
  const categoriaSeleccionada = filtroCategoria.value;
  listaGastos.innerHTML = "";

  // Calcular total general
  const total = gastos.reduce((suma, gasto) => suma + gasto.importe, 0);
  totalTexto.textContent = total.toFixed(2) + " €";

  // Filtrar lista visible
  const gastosFiltrados =
    categoriaSeleccionada === "Todas"
      ? gastos
      : gastos.filter((gasto) => gasto.categoria === categoriaSeleccionada);

  contadorTexto.textContent = gastosFiltrados.length;
  mensajeVacio.style.display = gastosFiltrados.length === 0 ? "block" : "none";

  gastosFiltrados.forEach((gasto) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="info">
        <strong>${gasto.concepto}</strong>
        <span class="etiqueta cat-${gasto.categoria}">${gasto.categoria}</span>
      </div>
      <div class="acciones">
        <span class="importe">${gasto.importe.toFixed(2)} €</span>
        <button class="btn-eliminar" onclick="eliminarGasto(${gasto.id})">Eliminar</button>
      </div>
    `;
    listaGastos.appendChild(li);
  });
}

// Cargar datos al abrir la página
mostrarGastos();