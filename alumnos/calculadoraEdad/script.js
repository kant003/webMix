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

if (typeof module !== 'undefined') {
    module.exports = { calcularEdad };
}
