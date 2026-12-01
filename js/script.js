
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
