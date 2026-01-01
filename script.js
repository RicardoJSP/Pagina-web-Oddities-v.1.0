
 // creamos las constantes para seleccionar los elementos del carrusel
const pista = document.querySelector('.pista-carrusel');
const slides = document.querySelectorAll('.slide-carrusel');
const btnAnterior = document.querySelector('.anterior');
const btnSiguiente = document.querySelector('.siguiente');

// definimos variables para el slide actual y el intervalo automático
let slideActual = 0;
let intervaloAutomatico = 0;

// función para mostrar el slide correspondiente
function mostrarSlide(indice){
    if (indice >= slides.length) {
        slideActual = 0;
    }
    else if (indice < 0) { 
        slideActual = slides.length - 1;
    }
    else {
        slideActual = indice;
    }
// calculamos el desplazamiento y aplicamos la transformación
    const desplazamiento = -slideActual * 100;
    pista.style.transform = `translateX(${desplazamiento}%)`;

    slides.forEach(function(slide, i) {
        if (i === slideActual) {
            slide.classList.add("activo");
        } else {
            slide.classList.remove("activo");
        }
    });

    console.log('Mostrando slide:', slideActual);
    console.log('Desplazamiento:', desplazamiento + '%');
}

// función para iniciar el desplazamiento automático
function iniciarAutomatico() {
    clearInterval(intervaloAutomatico);
    intervaloAutomatico = setInterval(function() {
        slideActual = slideActual + 1;
        mostrarSlide(slideActual);
    }, 4000);
}

// añadimos los event listeners a los botones
btnSiguiente.addEventListener('click', function() {
    console.log('Clic en botón siguiente');
    slideActual = slideActual + 1;
    mostrarSlide(slideActual);
    iniciarAutomatico();
});

// evento para el botón anterior
btnAnterior.addEventListener('click', function() {
    console.log('Clic en botón anterior');
    slideActual = slideActual - 1;
    mostrarSlide(slideActual);
    iniciarAutomatico();
});

// iniciamos el carrusel mostrando el primer slide y comenzando el automático
mostrarSlide(slideActual);
iniciarAutomatico();