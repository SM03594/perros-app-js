const input = document.getElementById('raza-input');
const buscarBtn = document.getElementById('buscar-btn');
const contenedorResultados = document.getElementById('contenedor-resultados');


let estado = {
    raza: 'Pastor Belga',
    fotos: []
};


function render() {
    contenedorResultados.replaceChildren();

    estado.fotos.forEach((fotoUrl) => {
        const imagen = document.createElement("img");
        imagen.src = fotoUrl;
        contenedorResultados.appendChild(imagen);
    });

    input.value = estado.raza;
}


function mostrarError(mensaje) {
    contenedorResultados.replaceChildren();

    const parrafoError = document.createElement("p");
    parrafoError.textContent = mensaje;
    parrafoError.classList.add("mensaje-error");
    contenedorResultados.appendChild(parrafoError);
}


function buscarPerros() {
    const cantImgs = 6;
    estado.raza = input.value.trim();

    const strLink = "https://dog.ceo/api/breed/" + estado.raza.toLowerCase() + "/images/random/" + String(cantImgs);

    fetch(strLink)
        .then((respuesta) => {
            if (!respuesta.ok) {
                throw new Error("La raza '" + estado.raza + "' no fue encontrada (error " + respuesta.status + ")");
            }
            return respuesta.json();
        })
        .then((datos) => {
            estado.fotos = datos.message;
            render();
        })
        .catch((error) => {
            console.log("Error al buscar perros:", error.message);
            estado.fotos = [];
            mostrarError("No se pudieron obtener fotos para esa raza, verifica el nombre e intenta de nuevo.");
        });
}


buscarBtn.addEventListener("click", buscarPerros);
