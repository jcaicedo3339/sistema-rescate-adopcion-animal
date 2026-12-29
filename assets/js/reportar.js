
const API_URL = "http://localhost:3000/rescates";

const formulario = document.querySelector("form");

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const datos = {
        titulo: document.getElementById("nombre").value.trim(),
        descripcion: document.getElementById("descripcion").value.trim(),
        categoria: document.getElementById("categoria").value,
        urgencia: document.querySelector('input[name="urgencia"]:checked').value
    };

    // Adaptar las categorías al modelo de MongoDB.
    const categorias = {
        "Perros": "Perro",
        "Gatos": "Gato",
        "Fauna Silvestre": "Silvestre"
    };

    datos.categoria = categorias[datos.categoria];

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || "No se pudo registrar el rescate");
        }

        alert("¡Rescate registrado correctamente!");

        formulario.reset();

    } catch (error) {
        console.error("Error:", error);
        alert("No se pudo registrar el rescate: " + error.message);
    }
});
