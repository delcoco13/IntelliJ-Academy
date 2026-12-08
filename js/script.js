
document.addEventListener("DOMContentLoaded", function () {

    // Seleccionamos todos los capítulos del tutorial
    const capitulos = document.querySelectorAll(".capitulo");

    // Seleccionamos los enlaces del menú lateral
    const enlacesMenu = document.querySelectorAll(
        ".menu-lateral nav a"
    );

    // Función para mostrar un capítulo
    function mostrarCapitulo(id) {

        // Comprobamos que el capítulo existe
        const capituloSeleccionado = document.getElementById(id);

        if (!capituloSeleccionado ||
            !capituloSeleccionado.classList.contains("capitulo")) {
            return;
        }

        // Ocultamos todos los capítulos
        capitulos.forEach(function (capitulo) {
            capitulo.style.display = "none";
        });

        // Mostramos solamente el seleccionado
        capituloSeleccionado.style.display = "block";

        // Quitamos el estilo activo de todos los enlaces
        enlacesMenu.forEach(function (enlace) {
            enlace.classList.remove("activo");
            enlace.removeAttribute("aria-current");
        });

        // Marcamos como activo el enlace correspondiente
        enlacesMenu.forEach(function (enlace) {

            if (enlace.getAttribute("href") === "#" + id) {
                enlace.classList.add("activo");
                enlace.setAttribute("aria-current", "location");
            }

        });

        // Actualizamos la dirección del navegador
        history.replaceState(null, "", "#" + id);

        // Volvemos al principio de la página
        window.scrollTo(0, 0);
    }

    // Cuando se pulsa un enlace del menú
    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function (evento) {

            evento.preventDefault();

            // Obtenemos el ID del capítulo
            const id = enlace.getAttribute("href").substring(1);

            mostrarCapitulo(id);

        });

    });

    // Cuando se pulsa Anterior o Siguiente
    const botonesNavegacion = document.querySelectorAll(
        ".navegacion-capitulo a[href^='#']"
    );

    botonesNavegacion.forEach(function (boton) {

        boton.addEventListener("click", function (evento) {

            evento.preventDefault();

            const id = boton.getAttribute("href").substring(1);

            mostrarCapitulo(id);

        });

    });

    // Mostramos el capítulo indicado en la URL
    // o el primero si no se ha seleccionado ninguno
    const idInicial = window.location.hash.substring(1);

    if (idInicial &&
        document.getElementById(idInicial)?.classList.contains("capitulo")) {
        mostrarCapitulo(idInicial);
    } else {
        mostrarCapitulo("introduccion");
    }

    // Permitimos navegar con atrás y adelante del navegador
    window.addEventListener("popstate", function () {

        const id = window.location.hash.substring(1);

        mostrarCapitulo(
            document.getElementById(id)?.classList.contains("capitulo")
                ? id
                : "introduccion"
        );

    });

});


/* =========================================
   INTERFAZ INTERACTIVA - CAPITULO 3
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Seleccionar el explorador interactivo
    const explorador = document.querySelector(
        ".explorador-interfaz"
    );

    // Comprobar que existe
    if (!explorador) {
        return;
    }

    // Informacion de cada zona
    const zonas = {

        1: {
            titulo: "1. Barra de herramientas",
            descripcion:
                "Permite acceder a los menus principales, " +
                "ejecutar programas, depurar codigo y " +
                "configurar el entorno de desarrollo."
        },

        2: {
            titulo: "2. Explorador de proyectos",
            descripcion:
                "Muestra los archivos y carpetas que forman " +
                "nuestro proyecto. Desde esta zona podemos " +
                "abrir, crear y organizar archivos."
        },

        3: {
            titulo: "3. Editor de codigo",
            descripcion:
                "Es la zona principal de trabajo. Permite " +
                "escribir, modificar y consultar el codigo " +
                "fuente de nuestros programas."
        },

        4: {
            titulo: "4. Consola de ejecucion",
            descripcion:
                "Muestra los resultados del programa, " +
                "los mensajes, los posibles errores y " +
                "el codigo de salida del proceso."
        },

        5: {
            titulo: "5. Barra de estado",
            descripcion:
                "Proporciona informacion sobre la posicion " +
                "del cursor, la codificacion del archivo " +
                "y otras caracteristicas del entorno."
        },

        6: {
            titulo: "6. Ventanas de herramientas",
            descripcion:
                "Permiten acceder a diferentes herramientas " +
                "del IDE, como la terminal, Git, la consola " +
                "de ejecucion y el explorador de proyectos."
        }

    };

    // Seleccionar los botones y textos
    const puntos = explorador.querySelectorAll(
        ".punto-interfaz"
    );

    const opciones = explorador.querySelectorAll(
        ".opcion-zona"
    );

    const titulo = document.getElementById("titulo-zona");

    const descripcion = document.getElementById(
        "descripcion-zona"
    );

    // Funcion para seleccionar una zona
    function mostrarZona(numero) {

        if (!zonas[numero]) {
            return;
        }

        // Cambiar el titulo y la descripcion
        titulo.textContent = zonas[numero].titulo;
        descripcion.textContent = zonas[numero].descripcion;

        // Actualizar los puntos de la imagen
        puntos.forEach(function (punto) {

            if (punto.dataset.zona === numero) {
                punto.classList.add("seleccionado");
                punto.setAttribute("aria-pressed", "true");
            } else {
                punto.classList.remove("seleccionado");
                punto.setAttribute("aria-pressed", "false");
            }

        });

        // Actualizar los botones inferiores
        opciones.forEach(function (opcion) {

            if (opcion.dataset.zona === numero) {
                opcion.classList.add("seleccionado");
                opcion.setAttribute("aria-pressed", "true");
            } else {
                opcion.classList.remove("seleccionado");
                opcion.setAttribute("aria-pressed", "false");
            }

        });

    }

    // Detectar los clics sobre la imagen
    puntos.forEach(function (punto) {

        punto.addEventListener("click", function () {

            const numero = punto.dataset.zona;

            mostrarZona(numero);

        });

    });

    // Detectar los clics sobre los botones inferiores
    opciones.forEach(function (opcion) {

        opcion.addEventListener("click", function () {

            const numero = opcion.dataset.zona;

            mostrarZona(numero);

        });

    });

    // Mostrar la primera zona al iniciar
    mostrarZona("1");

});


/* =========================================
   NAVEGACION INTERNA - CAPITULO 4
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Seleccionar las tarjetas de operaciones
    const tarjetas = document.querySelectorAll(
        ".tarjeta-operacion"
    );

    // Recorrer todas las tarjetas
    tarjetas.forEach(function (tarjeta) {

        // Detectar cuando el usuario pulsa una tarjeta
        tarjeta.addEventListener("click", function () {

            // Obtener el identificador del apartado
            const destino = tarjeta.dataset.destino;

            // Buscar el apartado correspondiente
            const apartado = document.getElementById(destino);

            // Comprobar que el apartado existe
            if (apartado) {

                // Desplazar la pagina hasta el apartado
                apartado.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

});

