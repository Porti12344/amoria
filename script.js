
// ==================================
// AMORIA - PANEL DE PERSONALIZACION
// ==================================

// 1. ESCRIBE TU FRASE
const fraseDelDia = "Mi dulce Allie...";

// 2. NOMBRE DE LA PELICULA
const nombrePelicula = "The Notebook";

// 3. ELIGE EL FONDO
// Por ahora solo tenemos lluvia.
// Después añadiremos sakura y rosas.

const ambiente = "lluvia";

// 4. VIDEO QUE APARECERA AL PULSAR
const videoDelDia = "media/pelicula.mp4";


/* ==================================
   NO NECESITAS MODIFICAR LO DE ABAJO
   ================================== */

// Fondos disponibles
const fondos = {
    lluvia: "media/lluvia.mp4"
};


// Mostrar frase y película
const elementoFrase = document.getElementById("frase");
const elementoPelicula = document.getElementById("pelicula");

if (elementoFrase) {
    elementoFrase.textContent = "«" + fraseDelDia + "»";
}

if (elementoPelicula) {
    elementoPelicula.textContent = "— " + nombrePelicula;
}


// Seleccionar fondo
const fondo = document.getElementById("fondo");
const fuenteFondo = document.getElementById("fondoFuente");

if (fondo && fuenteFondo) {
    fuenteFondo.src = fondos[ambiente] || fondos.lluvia;
    fondo.load();

    fondo.play().catch(() => {
        console.log("El navegador no inició el fondo automáticamente.");
    });
}


// Preparar video principal
const video = document.getElementById("videoPrincipal");

if (video) {
    video.src = videoDelDia;
    video.load();
}


// Mostrar video al pulsar
function mostrarVideo() {

    const zona = document.getElementById("zonaVideo");
    const boton = document.getElementById("boton");

    if (!zona || !boton || !video) return;

    zona.classList.add("visible");
    boton.setAttribute("aria-expanded", "true");
    boton.style.display = "none";

    video.play().catch(() => {
        console.log("Puedes iniciar el video manualmente.");
    });
}
