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
    estado.fotos = [
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWfRARlC8nt5oKTwf5TqPo0ElRsg1gBQ8u7qDBN5O-zEEzb-Dqqao2Dsxlm9Aqewmnecf67as7xrt0yPChd6_GXQsdbcdMYP_GMOM0DIix2UTYECmJy29x3GWfDOaDOCV-ulaZSt1hnDU/s1035/dogs_pastor_belga.malinois_158583761_279396643540311_4632891582213368513_n.jpg" ,
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjAlHPbi8b5vk6ja2kjfQwiu858uXRAKSRNlJWhObWiVliGZuI7ji5MhKkRdPTpj39fwh5z8hkPnXDu6beVCnQOzVYG9GsRaCq26w_qxTG0rxfdYMqKcAl-2rqbouGQlRQbJvWg2I48d5s/s600/dogs_pastor_belga.malinois_144271002_123133203009540_3905579526407754753_n.jpg" ,
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgX1T_oqTg1AlIekMtHjd3afP5RkzOJOGnyWwXBaX5p4ecqUKdHFEVsc6fS-krXt5MUZfwhe14BO3lZil5eXcUI-DWZlkIW49sdfeRmTivmBsds_vjtyynf-_YJDYWM-IJFawNWMWUGXWE/s810/dogs_pastor_belga.malinois_150021411_3681613578587507_3227487611559132117_n.jpg"
    ]

    contenedorResultados.replaceChildren();

    render();
}


buscarBtn.addEventListener("click", buscar);


