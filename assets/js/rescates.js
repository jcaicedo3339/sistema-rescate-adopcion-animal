

const API_URL = "http://localhost:3000/rescates";

const tabla = document.querySelector("tbody");

async function cargarRescates() {
    tabla.innerHTML = "<tr><td colspan='6'>Cargando rescates...</td></tr>";

    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudieron consultar los rescates");
        }

        const resultado = await respuesta.json();

        tabla.innerHTML = "";

        if (resultado.datos.length === 0) {
            tabla.innerHTML = "<tr><td colspan='6'>No hay rescates registrados.</td></tr>";
            return;
        }

        resultado.datos.forEach((rescate, indice) => {
            const fila = document.createElement("tr");

            const valores = [
                indice + 1,
                rescate.titulo,
                rescate.categoria,
                rescate.urgencia,
                rescate.estado
            ];

            valores.forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            // Columna de acciones
            const celdaAcciones = document.createElement("td");

            const botonEditar = document.createElement("button");
            botonEditar.textContent = "Editar";
            botonEditar.type = "button";

            botonEditar.addEventListener("click", () => {
                editarRescate(rescate);
            });

            const botonEliminar = document.createElement("button");
            botonEliminar.textContent = "Eliminar";
            botonEliminar.type = "button";

            botonEliminar.addEventListener("click", () => {
                eliminarRescate(rescate._id);
            });

            celdaAcciones.appendChild(botonEditar);
            celdaAcciones.appendChild(document.createTextNode(" "));
            celdaAcciones.appendChild(botonEliminar);

            fila.appendChild(celdaAcciones);
            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error("Error:", error);
        tabla.innerHTML = "<tr><td colspan='6'>Error al cargar los rescates.</td></tr>";
    }
}

// Editar un rescate
async function editarRescate(rescate) {
    const titulo = prompt("Nombre del caso:", rescate.titulo);

    if (titulo === null) return;

    const descripcion = prompt("Descripción:", rescate.descripcion);

    if (descripcion === null) return;

    const categoria = prompt(
        "Categoría (Perro, Gato, Silvestre):",
        rescate.categoria
    );

    if (categoria === null) return;

    const urgencia = prompt(
        "Urgencia (Alta, Media, Baja):",
        rescate.urgencia
    );

    if (urgencia === null) return;

    const estado = prompt(
        "Estado (Rescatado, En Tratamiento, En Adopción, Adoptado):",
        rescate.estado
    );

    if (estado === null) return;

    const datos = {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        categoria: categoria.trim(),
        urgencia: urgencia.trim(),
        estado: estado.trim()
    };

    try {
        const respuesta = await fetch(`${API_URL}/${rescate._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || "No se pudo actualizar el rescate");
        }

        alert("¡Rescate actualizado correctamente!");

        cargarRescates();

    } catch (error) {
        console.error("Error:", error);
        alert("Error al actualizar: " + error.message);
    }
}

// Eliminar un rescate
async function eliminarRescate(id) {
    const confirmar = confirm("¿Estás seguro de eliminar este rescate?");

    if (!confirmar) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || "No se pudo eliminar el rescate");
        }

        alert("¡Rescate eliminado correctamente!");

        cargarRescates();

    } catch (error) {
        console.error("Error:", error);
        alert("Error al eliminar: " + error.message);
    }
}

cargarRescates();
