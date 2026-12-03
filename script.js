

console.log("JavaScript está funcionando");
// Seleccionamos las fotografías
const imagenes = document.querySelectorAll(".imagen-slider");

// Seleccionamos el carrusel y el texto
const carrusel = document.querySelector(".carrusel");
const textoInicio = document.querySelector(".texto-inicio");

// Seleccionamos los botones
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

// Índice de la fotografía actual
let indice = 0;

// Función para mostrar una fotografía
function mostrarImagen(posicion) {

    // Quitamos la clase activa de todas las fotografías
    imagenes.forEach(function(imagen) {
        imagen.classList.remove("activa");
    });

    // Activamos la fotografía seleccionada
    imagenes[posicion].classList.add("activa");

    // Comprobamos si estamos en la primera fotografía
    if (posicion === 0) {
        carrusel.classList.add("portada-activa");
        textoInicio.classList.remove("oculto");
    } else {
        carrusel.classList.remove("portada-activa");
        textoInicio.classList.add("oculto");
    }
}

// Pasar a la siguiente fotografía
function siguienteImagen() {
    indice++;

    if (indice >= imagenes.length) {
        indice = 0;
    }

    mostrarImagen(indice);
}

// Regresar a la fotografía anterior
function anteriorImagen() {
    indice--;

    if (indice < 0) {
        indice = imagenes.length - 1;
    }

    mostrarImagen(indice);
}

// Eventos de los botones
botonSiguiente.addEventListener("click", siguienteImagen);
botonAnterior.addEventListener("click", anteriorImagen);

// Mostrar la primera fotografía al iniciar
mostrarImagen(indice);

// Cambiar automáticamente cada 5 segundos
setInterval(siguienteImagen, 5000);
