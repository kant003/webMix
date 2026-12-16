'use strict';

function esFechaValida(fechaNacimiento) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaNacimiento)) {
        return false;
    }

    const [anio, mes, dia] = fechaNacimiento.split('-').map(Number);
    const fecha = new Date(0);
    fecha.setFullYear(anio, mes - 1, dia);
    fecha.setHours(0, 0, 0, 0);

    return fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;
}

function calcularEdad(fechaNacimiento, fechaActual = new Date()) {
    if (!esFechaValida(fechaNacimiento)) {
        return { error: 'Introduce una fecha de nacimiento válida.' };
    }

    const nacimiento = new Date(`${fechaNacimiento}T00:00:00`);
    const actual = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), fechaActual.getDate());

    if (nacimiento > actual) {
        return { error: 'La fecha de nacimiento no puede ser futura.' };
    }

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

    const hoy = new Date();
    inputFecha.max = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const edad = calcularEdad(inputFecha.value);

        if (edad.error) {
            spanAnios.textContent = '-';
            spanMeses.textContent = '-';
            spanDias.textContent = '-';
            mensaje.textContent = edad.error;
            mensaje.classList.add('error');
            return;
        }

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
