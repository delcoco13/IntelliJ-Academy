
/* =========================================
   NAVEGACION PRINCIPAL DEL TUTORIAL
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Seleccionar todos los capitulos y la pantalla final
    const capitulos = document.querySelectorAll(".capitulo");

    // Seleccionar los enlaces del menu lateral
    const enlacesMenu = document.querySelectorAll(
        ".menu-lateral nav a"
    );

    // Funcion para comprobar si existe un capitulo
    function existeCapitulo(id) {

        const capitulo = document.getElementById(id);

        return capitulo &&
            capitulo.classList.contains("capitulo");

    }

    // Funcion para mostrar un capitulo
    function mostrarCapitulo(id, actualizarHistorial = true) {

        if (!existeCapitulo(id)) {
            return;
        }

        const capituloSeleccionado = document.getElementById(id);

        // Ocultar todos los capitulos
        capitulos.forEach(function (capitulo) {

            capitulo.style.display = "none";

        });

        // Mostrar solamente el seleccionado
        capituloSeleccionado.style.display = "block";

        // Actualizar el menu lateral
        enlacesMenu.forEach(function (enlace) {

            enlace.classList.remove("activo");
            enlace.removeAttribute("aria-current");

            if (enlace.getAttribute("href") === "#" + id) {

                enlace.classList.add("activo");
                enlace.setAttribute("aria-current", "location");

            }

        });

        // Actualizar la direccion del navegador
        if (actualizarHistorial &&
            window.location.hash !== "#" + id) {

            history.pushState(null, "", "#" + id);

        }

        // Volver al principio de la pagina
        window.scrollTo(0, 0);

    }

    // Seleccionar todos los enlaces de navegacion
    const enlacesNavegacion = document.querySelectorAll(
        ".menu-lateral nav a[href^='#'], " +
        ".navegacion-capitulo a[href^='#'], " +
        ".botones-final-tutorial a[href^='#']"
    );

    // Detectar los clics sobre los enlaces
    enlacesNavegacion.forEach(function (enlace) {

        enlace.addEventListener("click", function (evento) {

            const id = enlace.getAttribute("href").substring(1);

            if (existeCapitulo(id)) {

                evento.preventDefault();

                mostrarCapitulo(id);

            }

        });

    });

    // Mostrar el capitulo indicado en la URL
    const idInicial = window.location.hash.substring(1);

    if (existeCapitulo(idInicial)) {

        mostrarCapitulo(idInicial, false);

    } else {

        history.replaceState(null, "", "#introduccion");

        mostrarCapitulo("introduccion", false);

    }

    // Navegacion mediante atras y adelante del navegador
    window.addEventListener("popstate", function () {

        const id = window.location.hash.substring(1);

        if (existeCapitulo(id)) {

            mostrarCapitulo(id, false);

        } else {

            mostrarCapitulo("introduccion", false);

        }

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


/* =========================================
   SIMULADOR DE DEPURACION - CAPITULO 5
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Seleccionar el simulador
    const simulador = document.getElementById("simulador-debug");

    // Comprobar que existe
    if (!simulador) {
        return;
    }

    // Codigo del archivo Main.java
    const codigoMain = [
        "int numero1 = 10;",
        "int numero2 = 5;",
        "",
        "int suma = calculadora.realizarSuma(numero1, numero2);",
        "int resta = calculadora.restar(numero1, numero2);",
        "int multiplicacion = calculadora.multiplicar(numero1, numero2);",
        "int division = calculadora.dividir(numero1, numero2);"
    ];

    // Codigo del metodo restar
    const codigoRestar = [
        "public int restar(int a, int b) {",
        "    int resultado = a - b;",
        "    return resultado;",
        "}"
    ];

    // Estados de la depuracion
    const estados = [

        // ESTADO 0 - BREAKPOINT

        {
            archivo: "Main.java",
            codigo: codigoMain,
            primeraLinea: 7,
            lineaActiva: 10,

            marcos: [
                "main:10, Main"
            ],

            variables: [
                ["numero1", "10"],
                ["numero2", "5"]
            ],

            explicacion:
                "El programa esta detenido en el breakpoint " +
                "de la linea 10. Las variables numero1 y " +
                "numero2 tienen los valores 10 y 5. " +
                "La suma todavia no se ha realizado.",

            accion: "over",
            terminado: false
        },

        // ESTADO 1 - STEP OVER

        {
            archivo: "Main.java",
            codigo: codigoMain,
            primeraLinea: 7,
            lineaActiva: 11,

            marcos: [
                "main:11, Main"
            ],

            variables: [
                ["numero1", "10"],
                ["numero2", "5"],
                ["suma", "15"]
            ],

            explicacion:
                "Step Over ha ejecutado la suma sin entrar " +
                "en el metodo realizarSuma(). La ejecucion " +
                "ha avanzado a la linea 11 y la variable " +
                "suma tiene el valor 15.",

            accion: "into",
            terminado: false
        },

        // ESTADO 2 - STEP INTO

        {
            archivo: "Calculadora.java",
            codigo: codigoRestar,
            primeraLinea: 12,
            lineaActiva: 13,

            marcos: [
                "restar:13, Calculadora",
                "main:11, Main"
            ],

            variables: [
                ["this", "Calculadora"],
                ["a", "10"],
                ["b", "5"]
            ],

            explicacion:
                "Step Into ha entrado en el metodo restar(). " +
                "Ahora podemos consultar los parametros " +
                "a y b y analizar las instrucciones internas " +
                "del metodo.",

            accion: "out",
            terminado: false
        },

        // ESTADO 3 - STEP OUT

        {
            archivo: "Main.java",
            codigo: codigoMain,
            primeraLinea: 7,
            lineaActiva: 12,

            marcos: [
                "main:12, Main"
            ],

            variables: [
                ["numero1", "10"],
                ["numero2", "5"],
                ["suma", "15"],
                ["resta", "5"]
            ],

            explicacion:
                "Step Out ha terminado la ejecucion del " +
                "metodo restar() y ha regresado a Main.java. " +
                "La variable resta tiene el valor 5 y " +
                "la siguiente operacion es la multiplicacion.",

            accion: "resume",
            terminado: false
        },

        // ESTADO 4 - RESUME PROGRAM

        {
            archivo: "Console",

            explicacion:
                "Resume Program ha ejecutado las instrucciones " +
                "restantes. La calculadora ha mostrado todos " +
                "los resultados y ha finalizado correctamente.",

            accion: null,
            terminado: true
        }

    ];

    // Estado inicial
    let pasoActual = 0;

    // Seleccionar los elementos HTML
    const archivo = document.getElementById("debug-archivo");
    const codigo = document.getElementById("debug-codigo");
    const estadoTexto = document.getElementById("debug-estado");

    const marcos = document.getElementById("debug-marcos");
    const variables = document.getElementById("debug-variables");

    const panelVariables = document.getElementById(
        "debug-panel-variables"
    );

    const explicacion = document.getElementById(
        "debug-explicacion"
    );

    const contador = document.getElementById("debug-contador");
    const progreso = document.getElementById("debug-progreso");

    const botones = simulador.querySelectorAll(".boton-debug");

    const reiniciar = document.getElementById("reiniciar-debug");


    // =====================================
    // MOSTRAR EL CODIGO
    // =====================================

    function mostrarCodigo(estado) {

        // Limpiar el contenido anterior
        codigo.innerHTML = "";

        estado.codigo.forEach(function (texto, indice) {

            const numeroLinea = estado.primeraLinea + indice;

            // Crear la fila
            const fila = document.createElement("div");
            fila.classList.add("linea-debug");

            // Resaltar la linea de ejecucion
            if (numeroLinea === estado.lineaActiva) {
                fila.classList.add("linea-activa");
            }

            // Crear el margen izquierdo
            const margen = document.createElement("span");
            margen.classList.add("margen-debug");

            // Mostrar el breakpoint de Main.java
            if (estado.archivo === "Main.java" &&
                numeroLinea === 10) {

                const breakpoint = document.createElement("span");

                breakpoint.classList.add("breakpoint-debug");

                margen.appendChild(breakpoint);

            }

            // Crear el numero de linea
            const numero = document.createElement("span");

            numero.classList.add("numero-linea-debug");
            numero.textContent = numeroLinea;

            // Crear el texto de la instruccion
            const instruccion = document.createElement("span");

            instruccion.classList.add("texto-linea-debug");
            instruccion.textContent = texto;

            // Añadir los elementos a la fila
            fila.appendChild(margen);
            fila.appendChild(numero);
            fila.appendChild(instruccion);

            // Añadir la fila al editor
            codigo.appendChild(fila);

        });

    }


    // =====================================
    // MOSTRAR PILA DE LLAMADAS
    // =====================================

    function mostrarMarcos(estado) {

        marcos.innerHTML = "";

        estado.marcos.forEach(function (marco) {

            const fila = document.createElement("div");

            fila.classList.add("fila-marco");

            fila.textContent = marco;

            marcos.appendChild(fila);

        });

    }


    // =====================================
    // MOSTRAR VARIABLES
    // =====================================

    function mostrarVariables(estado) {

        variables.innerHTML = "";

        estado.variables.forEach(function (variable) {

            // Crear una fila para la variable
            const fila = document.createElement("div");

            fila.classList.add("fila-variable");

            // Nombre
            const nombre = document.createElement("span");

            nombre.classList.add("nombre-variable");
            nombre.textContent = variable[0];

            // Separador
            const separador = document.createElement("span");

            separador.textContent = "=";

            // Valor
            const valor = document.createElement("span");

            valor.classList.add("valor-variable");
            valor.textContent = variable[1];

            // Añadir elementos
            fila.appendChild(nombre);
            fila.appendChild(separador);
            fila.appendChild(valor);

            variables.appendChild(fila);

        });

    }


    // =====================================
    // MOSTRAR CONSOLA FINAL
    // =====================================

    function mostrarConsola() {

        codigo.innerHTML = "";

        const salida = document.createElement("pre");

        salida.classList.add("salida-debug");

        salida.textContent =
            "Suma: 15\n" +
            "Resta: 5\n" +
            "Multiplicacion: 50\n" +
            "Division: 2\n\n" +
            "Process finished with exit code 0";

        codigo.appendChild(salida);

    }


    // =====================================
    // ACTUALIZAR EL SIMULADOR
    // =====================================

    function actualizarSimulador() {

        // Obtener el estado actual
        const estado = estados[pasoActual];

        // Actualizar informacion general
        archivo.textContent = estado.archivo;

        explicacion.textContent = estado.explicacion;

        contador.textContent =
            "Paso " + (pasoActual + 1) + "/" + estados.length;

        // Actualizar barra de progreso
        const porcentaje =
            ((pasoActual + 1) / estados.length) * 100;

        progreso.style.width = porcentaje + "%";

        // Comprobar si ha terminado
        if (estado.terminado) {

            estadoTexto.textContent = "Finalizado";
            estadoTexto.style.color = "#86efac";

            panelVariables.hidden = true;

            mostrarConsola();

        } else {

            estadoTexto.textContent = "Suspendido";
            estadoTexto.style.color = "#fcd34d";

            panelVariables.hidden = false;

            mostrarCodigo(estado);
            mostrarMarcos(estado);
            mostrarVariables(estado);

        }

        // Activar solamente el siguiente boton
        botones.forEach(function (boton) {

            boton.disabled =
                boton.dataset.accion !== estado.accion;

        });

    }


    // =====================================
    // CONTROLES DEL SIMULADOR
    // =====================================

    botones.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const estado = estados[pasoActual];

            // Comprobar que la accion es correcta
            if (boton.dataset.accion === estado.accion &&
                pasoActual < estados.length - 1) {

                pasoActual++;

                actualizarSimulador();

            }

        });

    });


    // =====================================
    // REINICIAR SIMULACION
    // =====================================

    reiniciar.addEventListener("click", function () {

        pasoActual = 0;

        actualizarSimulador();

    });


    // Mostrar el estado inicial
    actualizarSimulador();

});


/* =========================================
   BOTON FLOTANTE PARA VOLVER ARRIBA
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const boton = document.getElementById("volver-arriba");
    const footer = document.querySelector("footer");

    if (!boton) {
        return;
    }

    // Mostrar, ocultar y posicionar el boton

    function actualizarBoton() {

        if (window.scrollY > 400) {

            boton.classList.add("visible");

        } else {

            boton.classList.remove("visible");

        }

        // Margen inferior segun el tamaño de pantalla

        const margen = window.innerWidth <= 650 ? 20 : 30;

        // Evitar que el boton invada el footer

        if (footer) {

            const posicionFooter =
                footer.getBoundingClientRect().top;

            const espacioFooter =
                window.innerHeight - posicionFooter;

            boton.style.bottom =
                Math.max(margen, espacioFooter + margen) + "px";

        } else {

            boton.style.bottom = margen + "px";

        }

    }

    // Detectar el desplazamiento de la pagina

    window.addEventListener("scroll", actualizarBoton);

    // Detectar cambios en el tamaño de la ventana

    window.addEventListener("resize", actualizarBoton);

    // Volver al principio de la pagina

    boton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    actualizarBoton();

});
