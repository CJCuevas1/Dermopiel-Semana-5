
// Capturar elementos mediante ID
const formulario = document.getElementById('registro-form');
const listaElementos = document.getElementById('lista-elementos');
const contadorTotal = document.getElementById('contador-total');
const alertContainer = document.getElementById('alert-container');

let totalRegistros = 0;

// Escuchar el evento 'submit'
formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita recargar página

    const nombreVal = document.getElementById('nombre').value.trim();
    const descripcionVal = document.getElementById('descripcion').value.trim();
    const categoriaVal = document.getElementById('categoria').value;

    // Validación
    if (nombreVal === '' || descripcionVal === '' || categoriaVal === '') {
        mostrarAlerta('Por favor, rellene todos los campos.', 'danger');
        return;
    }

    alertContainer.innerHTML = '';

    // Crear tarjeta dinámica
    const columna = document.createElement('div');
    columna.className = 'col-12';
    columna.innerHTML = `
        <div class="card h-100 border-start border-primary border-4 shadow-sm mb-2">
            <div class="card-body d-flex justify-content-between align-items-start">
                <div>
                    <h5 class="card-title mb-1 text-dark fw-bold">${nombreVal}</h5>
                    <span class="badge bg-primary mb-2">${categoriaVal}</span>
                    <p class="card-text text-muted small mb-0">${descripcionVal}</p>
                </div>
                <button class="btn btn-outline-danger btn-sm btn-eliminar">Eliminar</button>
            </div>
        </div>
    `;

    // Botón eliminar individual
    const botonEliminar = columna.querySelector('.btn-eliminar');
    botonEliminar.addEventListener('click', function() {
        columna.remove();
        totalRegistros--;
        contadorTotal.textContent = totalRegistros;
        mostrarAlerta('Cita eliminada.', 'warning');
    });

    listaElementos.appendChild(columna);
    totalRegistros++;
    contadorTotal.textContent = totalRegistros;

    formulario.reset();
    mostrarAlerta('¡Cita agendada con éxito!', 'success');
});

function mostrarAlerta(mensaje, tipo) {
    alertContainer.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show py-2 px-3 small mb-3" role="alert">
            ${mensaje}
            <button type="button" class="btn-close py-2" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
}