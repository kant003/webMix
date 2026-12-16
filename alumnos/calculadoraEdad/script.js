'use strict';

function calcularEdad(fechaNacimiento, fechaActual = new Date()) {
    const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
    const actual = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), fechaActual.getDate());

    let años = actual.getFullYear() - nacimiento.getFullYear();
    let meses = actual.getMonth() - nacimiento.getMonth();
    let días = actual.getDate() - nacimiento.getDate();

    if (días < 0) {
        meses--;
        días += new Date(actual.getFullYear(), actual.getMonth(), 0).getDate();
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    return { años, meses, días };
}

if (typeof document !== 'undefined') {
    const formulario = document.getElementById('formulario-edad');
    const inputFecha = document.getElementById('fecha-nacimiento');
    const mensaje = document.getElementById('mensaje');
    const spanAnios = document.getElementById('anios');
    const spanMeses = document.getElementById('meses');
    const spanDias = document.getElementById('dias');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const edad = calcularEdad(inputFecha.value);

        spanAnios.textContent = edad.años;
        spanMeses.textContent = edad.meses;
        spanDias.textContent = edad.días;
        mensaje.textContent = 'Edad calculada correctamente.';
        mensaje.classList.remove('error');
    });
}

if (typeof module !== 'undefined') {
    module.exports = { calcularEdad };
}
