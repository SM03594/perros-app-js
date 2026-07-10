const input = document.getElementById('raza-input');
const buscarBtn = document.getElementById('buscar-btn');
const contenedorResultados = document.getElementById('contenedor-resultados');

let estado = {
    raza: 'Pastor Belga',
    fotos: []
}


function render () {
    let fotosEstado = estado.fotos;

    fotosEstado.forEach((fotoUrl) => {
        const imagen = document.createElement("img");
        imagen.src = fotoUrl;
        contenedorResultados.appendChild(imagen);
    });

    input.value = estado.raza;
}


function buscar () {
    estado.raza = input.value;
    const strLink = "https://dog.ceo/api/breed/" + estado.raza.toLowerCase() + "/images/random/3";
   
    fetch(strLink)
    .then((respuesta) => {
        if(!respuesta.ok) throw new Error ("Respuesta no esta OK");
        return respuesta.json();
    })
    .then((datos) => {
      estado.fotos = datos.message;
      contenedorResultados.replaceChildren();
      render();
    })
    .catch(() => {
      alert("Llamado a Dog API fue un fracaso");
    });

}


buscarBtn.addEventListener("click", buscar);


