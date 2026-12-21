

// ==================================
// AMORIA - INTRO Y CALENDARIO
// ==================================


// ==================================
// ELEMENTOS DE LA INTRO
// ==================================

const intro = document.getElementById("intro");
const videoIntro = document.getElementById("videoIntro");

const iniciarIntro = document.getElementById("iniciarIntro");
const contadorIntro = document.getElementById("contadorIntro");
const saltarIntro = document.getElementById("saltarIntro");

const contenedor = document.querySelector(".contenedor");

let intervaloIntro = null;
let introTerminada = false;


// ==================================
// TRANSICION CINEMATOGRAFICA
// ==================================

function mostrarAmoria() {

    if (introTerminada) return;

    introTerminada = true;

    clearInterval(intervaloIntro);

    // Detener vídeo y música

    videoIntro.pause();

    // Comenzar el desvanecimiento

    intro.classList.add("saliendo");

    // Mostrar AMORIA durante la transición

    contenedor.hidden = false;

    contenedor.classList.add("entrada-amoria");

    // Retirar la intro cuando termine el efecto

    setTimeout(() => {

        intro.hidden = true;

        intro.classList.remove("saliendo");

    }, 2800);

}


// ==================================
// CUENTA REGRESIVA
// ==================================

function iniciarCuentaRegresiva() {

    let segundos = 5;

    contadorIntro.textContent = segundos;

    contadorIntro.classList.remove("desvanecer");

    contadorIntro.hidden = false;

    saltarIntro.hidden = true;

    iniciarIntro.hidden = true;

    clearInterval(intervaloIntro);

    intervaloIntro = setInterval(() => {

        segundos--;

        if (segundos > 0) {

            contadorIntro.textContent = segundos;

            contadorIntro.classList.remove("cambio-numero");

            void contadorIntro.offsetWidth;

            contadorIntro.classList.add("cambio-numero");

        } else {

            clearInterval(intervaloIntro);

            // EL CIRCULO DESAPARECE SUAVEMENTE

            contadorIntro.classList.add("desvanecer");

            setTimeout(() => {

                if (introTerminada) return;

                contadorIntro.hidden = true;

                contadorIntro.classList.remove("desvanecer");

                // APARECE EL BOTON CON ANIMACION

                saltarIntro.hidden = false;

            }, 500);

        }

    }, 1000);

}


// ==================================
// INICIAR REPRODUCCION
// ==================================

function reproducirIntro() {

    iniciarIntro.hidden = true;

    videoIntro.play()
        .then(() => {

            iniciarCuentaRegresiva();

        })
        .catch(() => {

            iniciarIntro.hidden = false;

            iniciarIntro.textContent =
                "TOCAR PARA COMENZAR";

        });

}


// ==================================
// SALTAR INTRO
// ==================================

function saltarLaIntro() {

    mostrarAmoria();

}


// ==================================
// EVENTOS DE LA INTRO
// ==================================

iniciarIntro.addEventListener("click", reproducirIntro);

saltarIntro.addEventListener("click", saltarLaIntro);

videoIntro.addEventListener("ended", mostrarAmoria);

videoIntro.addEventListener("error", () => {

    console.warn(
        "No se pudo cargar la intro. Comprueba que exista media/intro.mp4"
    );

    mostrarAmoria();

});


// ==================================
// INTENTAR INICIAR AUTOMATICAMENTE
// ==================================

reproducirIntro();


// ==================================
// MODO DE PRUEBA
// ==================================

// true  = elegir el día manualmente
// false = utilizar el día real

const modoPrueba = false;

// 1 = lunes
// 2 = martes
// 3 = miércoles
// 4 = jueves
// 5 = viernes

const diaPrueba = 1;


// ==================================
// CONTENIDO DE CADA DIA
// ==================================

const semana = {

    1: {
        frase: "Mi dulce Allie, no pude dormir porque sé que lo nuestro ha terminado. Ya no tengo ningún resentimiento, porque sé que lo nuestro fue real. Y si algún día, en nuestras nuevas vidas, nos llegamos a encontrar, te veré con gusto y recordaré el tiempo que pasamos en verano bajo los árboles, aprendiendo uno del otro y sobre el amor.",

        pelicula: "The Notebook",

        ambiente: "media/lluvia.mp4",

        video: "media/pelicula_lunes.mp4"
    },

    2: {
        frase: "Pero, sobre todo, odio no poder odiarte, porque no te odio, ni siquiera un poco, ni siquiera nada.",

        pelicula: "10 cosas que odio de ti",

        ambiente: "media/sakura.mp4",

        video: "media/pelicula_martes.mp4"
    },

    3: {
        frase: "Te mereces a alguien que te ame con cada latido de su corazón, alguien que esté ahí siempre para ti y que ame cada parte de ti.",

        pelicula: "Los imprevistos del amor",

        ambiente: "media/atardecer.mp4",

        video: "media/pelicula_miercoles.mp4"
    },

 
4: {
    frase: "El amor siempre es paciente y noble, nunca es celoso, el amor no es presumido o vanidoso, no es cruel o egoísta, nunca se ofende o se resiente.",

    pelicula: "Un paseo para recordar",

    ambiente: "media/noche.mp4",

    video: "media/pelicula_jueves.mp4"
},


    5: {
        frase: "Este lugar, que antes solo guardaba dolor, se convirtió en un lugar cálido y luminoso. Gracias a ti, fui verdaderamente feliz.",

        pelicula: "Pinceladas de amor",

        ambiente: "media/cielo.mp4",

        video: "media/pelicula_viernes.mp4"
    },

};


// ==================================
// SELECCIONAR EL DIA
// ==================================

const diaReal = new Date().getDay();

const hoy = modoPrueba ? diaPrueba : diaReal;

const contenido = semana[hoy];


// ==================================
// ELEMENTOS DE LA PAGINA
// ==================================

const elementoFrase = document.getElementById("frase");

const elementoPelicula = document.getElementById("pelicula");

const fondo = document.getElementById("fondo");

const fuenteFondo = document.getElementById("fondoFuente");

const video = document.getElementById("videoPrincipal");

const boton = document.getElementById("boton");

const zona = document.getElementById("zonaVideo");


// ==================================
// OCULTAR VIDEO DEL DIA
// ==================================

function ocultarVideo() {

    boton.hidden = true;

    zona.hidden = true;

    boton.setAttribute("aria-expanded", "false");

    video.pause();

    video.removeAttribute("src");

    video.load();

}


// ==================================
// MOSTRAR CONTENIDO DEL DIA
// ==================================

if (contenido) {

    // FRASE Y PELICULA

    elementoFrase.textContent =
        "«" + contenido.frase + "»";

    elementoPelicula.textContent =
        "— " + contenido.pelicula;


    // ==================================
    // FONDO DEL DIA
    // ==================================

    if (contenido.ambiente) {

        fuenteFondo.src = contenido.ambiente;

        fondo.load();

        fondo.play().catch(() => {

            console.log("El navegador no inició el fondo.");

        });

    }


    // ==================================
    // VIDEO DEL DIA
    // ==================================

    ocultarVideo();

    if (contenido.video) {

        video.src = contenido.video;

        video.load();

        boton.hidden = false;

    }

} else {

    // ==================================
    // SABADO Y DOMINGO
    // ==================================

    if (hoy === 6) {

        elementoFrase.textContent =
            "PREPARANDO UNA SORPRESA...";

    } else {

        elementoFrase.textContent =
            "VOLVEMOS EL LUNES";

    }

    elementoPelicula.textContent = "";

    ocultarVideo();

    // NO MOSTRAR EL FONDO DE OTRO DIA

    fuenteFondo.removeAttribute("src");

    fondo.load();

}


// ==================================
// COMPROBAR ERRORES DEL VIDEO DIARIO
// ==================================

video.addEventListener("error", () => {

    console.warn(
        "No se pudo cargar el video. Comprueba el nombre y la ubicación del archivo."
    );

    ocultarVideo();

});


// ==================================
// MOSTRAR VIDEO AL PULSAR
// ==================================

function mostrarVideo() {

    if (!video.getAttribute("src")) {

        return;

    }

    zona.hidden = false;

    zona.classList.add("visible");

    boton.setAttribute("aria-expanded", "true");

    boton.hidden = true;

    video.play().catch(() => {

        console.log(
            "Puedes iniciar el video manualmente con los controles."
        );

    });

}


// ==================================
// CONECTAR BOTON DEL VIDEO DIARIO
// ==================================

boton.addEventListener("click", mostrarVideo);
