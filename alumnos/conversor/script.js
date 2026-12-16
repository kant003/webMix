const inputCantidad = document.getElementById("cantidad");
const selectOrigen = document.getElementById("unidad-origen");
const selectDestino = document.getElementById("unidad-destino");
const botonConvertir = document.getElementById("btn-convertir");
const cajaResultado = document.getElementById("resultado");

// Guardamos cuánto vale cada unidad en metros
const valoresEnMetros = {
    metros: 1,
    kilometros: 1000,
    centimetros: 0.01,
    milimetros: 0.001,
    millas: 1609.34
};

botonConvertir.addEventListener("click", function () {
    const valor = parseFloat(inputCantidad.value);
    const origen = selectOrigen.value;
    const destino = selectDestino.value;

    if (isNaN(valor)) {
        cajaResultado.textContent = "Por favor, escribe un número válido.";
        return;
    }

    // 1. Pasamos a metros multiplicando
    const enMetros = valor * valoresEnMetros[origen];

    // 2. Pasamos a la unidad final dividiendo
    let resultadoFinal = enMetros / valoresEnMetros[destino];

    resultadoFinal = Number(resultadoFinal.toFixed(4));
    cajaResultado.textContent = `${valor} ${origen} = ${resultadoFinal} ${destino}`;
});