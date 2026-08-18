const input = document.getElementById('raza-input');
const buscarBtn = document.getElementById('buscar-btn');
const contenedorResultados = document.getElementById('contenedor-resultados');
const spinnerCargando = document.getElementById('spinner-cargando');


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


async function buscarPerros() {
    estado.raza = input.value.trim();
    const nombreRazaParaUrl = estado.raza.toLowerCase().replaceAll(" ", "/");
    const cantImgs = 9;

    const strLink = "https://dog.ceo/api/breed/" + nombreRazaParaUrl + "/images/random/" + String(cantImgs);

    // remover contenidos del conedor de resultados
    contenedorResultados.replaceChildren();
    // mostrar spinnerCargando
    spinnerCargando.classList.remove("oculto");


    try {
        const respuesta = await fetch(strLink);

        if (!respuesta.ok) {
            throw new Error("La raza '" + estado.raza + "' no fue encontrada (error " + respuesta.status + ")");
        }

        // Es asincrono porque tarda en trasformar el body de la respuesta a json
        const datos = await respuesta.json();
        estado.fotos = datos.message;

        // retardo de 2 segundos
        await new Promise((resolve) => setTimeout(resolve, 2000));

        render();
    } catch (error) {
        console.log("Error al buscar perros:", error.message);
        estado.fotos = [];
        mostrarError("No se pudieron obtener fotos para esa raza, verifica el nombre e intenta de nuevo.");
    } finally {
        spinnerCargando.classList.add("oculto");
    }
}


buscarBtn.addEventListener("click", buscarPerros);
