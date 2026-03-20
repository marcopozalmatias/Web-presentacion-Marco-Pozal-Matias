/**
 * Ejecuta el script principal después de que el contenido del DOM se haya cargado completamente.
 * Esto asegura que todos los elementos del HTML están disponibles para ser manipulados.
 */
document.addEventListener('DOMContentLoaded', () => {

    /**
     * --- MÓDULO DE NAVEGACIÓN SUAVE (SMOOTH SCROLL) ---
     * Gestiona el desplazamiento animado al hacer clic en los enlaces del menú.
     */
    // Selecciona todos los enlaces del menú que apuntan a anclas internas de la página.
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');

    // Itera sobre cada enlace para añadirle un detector de eventos.
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Previene el comportamiento de salto instantáneo por defecto del ancla.
            e.preventDefault();

            // Obtiene el identificador del destino desde el atributo href del enlace.
            const targetId = this.getAttribute('href');
            // Localiza el elemento de destino en el documento.
            const targetElement = document.querySelector(targetId);

            // Si el elemento de destino existe, realiza un desplazamiento suave hacia él.
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth', // Especifica que el desplazamiento debe ser animado.
                    block: 'start'      // Alinea la parte superior del elemento con la parte superior de la vista.
                });
            }
        });
    });

    /**
     * --- MÓDULO DE GESTIÓN DE MODALES ---
     * Controla la apertura y cierre de todas las ventanas emergentes (modales).
     * Utiliza un sistema genérico basado en atributos `data-modal`.
     */
    // Selecciona todos los elementos que pueden disparar la apertura de un modal.
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modales = document.querySelectorAll('.modal');
    const cerrarModales = document.querySelectorAll('.cerrar-modal');

    // Añade un evento de clic a cada disparador de modal.
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.classList.add('visible'); // Muestra el modal añadiendo la clase 'visible'.
                
                // Lógica específica si el modal abierto es el del juego.
                if (modalId === 'modal-juego-pc') {
                    // Asegura que el contenedor de la descripción esté visible.
                    document.getElementById('descripcion-componente-container').style.display = 'block';
                    // Reinicia e inicia el juego.
                    iniciarJuego();
                }
            }
        });
    });

    // Añade un evento de clic a cada botón de cierre de modal.
    cerrarModales.forEach(btn => {
        btn.addEventListener('click', () => {
            // Cierra el modal más cercano al botón de cierre pulsado.
            btn.closest('.modal').classList.remove('visible');
        });
    });

    // Añade un evento para cerrar el modal si se hace clic fuera del contenido.
    window.addEventListener('click', (event) => {
        modales.forEach(modal => {
            // Comprueba si el clic fue directamente sobre el fondo del modal.
            if (event.target == modal) {
                modal.classList.remove('visible');
            }
        });
    });

    /**
     * --- MÓDULO DE ANIMACIÓN POR SCROLL (INTERSECTION OBSERVER) ---
     * Anima la aparición de las secciones a medida que el usuario se desplaza por la página.
     * Es una técnica moderna y de alto rendimiento para la detección de visibilidad.
     */
    // Crea un observador que vigila cuándo los elementos entran en la ventana gráfica.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el elemento es visible...
            if (entry.isIntersecting) {
                // ...añade la clase 'visible' para activar la animación CSS.
                entry.target.classList.add('visible');
                // Deja de observar el elemento para que la animación no se repita.
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // La animación se dispara cuando el 10% del elemento es visible.
    });

    // Selecciona todos los elementos con la clase 'animar-aparecer' y los observa.
    const elementsToAnimate = document.querySelectorAll('.animar-aparecer');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });

    /**
     * --- MÓDULO DE ENLACES EXTERNOS ---
     * Gestiona los clics en tarjetas de proyecto que enlazan a otras páginas o subdominios.
     */
    document.addEventListener('click', function(e) {
        // Busca el ancestro más cercano con la clase 'juego-link'.
        const gameLink = e.target.closest('.juego-link');

        if (gameLink) {
            e.preventDefault(); // Previene la navegación por defecto.
            const url = gameLink.dataset.url; // Obtiene la URL del atributo de datos.
            if (url) {
                window.location.href = url; // Redirige a la nueva URL.
            }
        }
    });

    /**
     * ===================================================================
     * --- LÓGICA DEL JUEGO DE COMPONENTES DE PC (MODAL) ---
     * ===================================================================
     */

    // Estructura de datos que contiene las preguntas y respuestas del juego.
    const preguntasJuegoPC = [
        {
            descripcion: 'Soy la memoria de acceso aleatorio. Almaceno temporalmente los datos que tu ordenador está usando ahora mismo para que pueda acceder a ellos rápidamente. ¿Qué soy?',
            opciones: ['Tarjeta Gráfica', 'CPU / Procesador', 'Memoria RAM', 'Disco Duro'],
            respuestaCorrecta: 'Memoria RAM'
        },
        {
            descripcion: 'Soy el cerebro del ordenador. Ejecuto instrucciones y realizo los cálculos necesarios para que todo el sistema funcione. ¿Qué soy?',
            opciones: ['Placa Base', 'Fuente de Alimentación', 'CPU / Procesador', 'Memoria RAM'],
            respuestaCorrecta: 'CPU / Procesador'
        },
        {
            descripcion: 'Me especializo en procesar y renderizar gráficos. Soy esencial para los videojuegos y el diseño 3D, liberando a la CPU de esa carga de trabajo. ¿Qué soy?',
            opciones: ['Memoria RAM', 'Tarjeta Gráfica', 'Disipador', 'SSD'],
            respuestaCorrecta: 'Tarjeta Gráfica'
        },
        {
            descripcion: 'Soy el circuito principal que conecta todos los componentes del ordenador, permitiendo que se comuniquen entre sí. Todo se conecta a mí. ¿Qué soy?',
            opciones: ['Tarjeta de Red', 'Placa Base', 'Caja / Torre', 'Fuente de Alimentación'],
            respuestaCorrecta: 'Placa Base'
        }
    ];

    // Referencias a los elementos del DOM utilizados en el juego.
    const descripcionComponenteContainer = document.getElementById('descripcion-componente-container');
    const descripcionComponente = document.getElementById('descripcion-componente');
    const opcionesContainer = document.getElementById('opciones-respuesta-container');
    const resultadoJuego = document.getElementById('resultado-juego');
    const botonSiguiente = document.getElementById('boton-siguiente-pregunta');

    // Variables para mantener el estado actual del juego.
    let preguntaActualIndex = 0; // Índice de la pregunta actual.
    let puntuacion = 0; // Puntuación del jugador.

    /**
     * Inicia o reinicia el juego, restableciendo las variables de estado.
     */
    function iniciarJuego() {
        preguntaActualIndex = 0;
        puntuacion = 0;
        botonSiguiente.style.display = 'none';
        descripcionComponenteContainer.style.display = 'block';
        mostrarPregunta();
    }

    /**
     * Muestra la pregunta actual en la interfaz de usuario.
     * Limpia el estado anterior y genera los nuevos botones de opción.
     */
    function mostrarPregunta() {
        // Resetea el texto de resultado y los botones de opciones.
        resultadoJuego.textContent = '';
        opcionesContainer.innerHTML = '';
        botonSiguiente.style.display = 'none';

        // Obtiene la pregunta actual del array.
        const pregunta = preguntasJuegoPC[preguntaActualIndex];
        // Asigna el texto de la descripción al elemento correspondiente.
        descripcionComponente.textContent = pregunta.descripcion;

        // Crea dinámicamente un botón para cada opción de respuesta.
        pregunta.opciones.forEach(opcion => {
            const botonOpcion = document.createElement('button');
            botonOpcion.textContent = opcion;
            // Asigna el evento de clic para procesar la respuesta del usuario.
            botonOpcion.addEventListener('click', () => seleccionarRespuesta(opcion, botonOpcion));
            opcionesContainer.appendChild(botonOpcion);
        });
    }

    /**
     * Procesa la respuesta seleccionada por el usuario.
     * @param {string} opcionSeleccionada - El texto de la opción que el usuario ha elegido.
     * @param {HTMLElement} botonPulsado - El elemento de botón que fue pulsado.
     */
    function seleccionarRespuesta(opcionSeleccionada, botonPulsado) {
        const pregunta = preguntasJuegoPC[preguntaActualIndex];
        const esCorrecta = opcionSeleccionada === pregunta.respuestaCorrecta;

        // Deshabilita todos los botones para evitar múltiples respuestas.
        Array.from(opcionesContainer.children).forEach(boton => {
            boton.disabled = true;
            // Resalta siempre la respuesta correcta en verde.
            if (boton.textContent === pregunta.respuestaCorrecta) {
                boton.classList.add('correcta');
            }
        });

        if (esCorrecta) {
            puntuacion++;
            resultadoJuego.textContent = '¡Correcto!';
            resultadoJuego.style.color = '#28a745';
        } else {
            // Si la respuesta es incorrecta, resalta la opción elegida en rojo.
            botonPulsado.classList.add('incorrecta');
            resultadoJuego.textContent = 'Incorrecto.';
            resultadoJuego.style.color = '#dc3545';
        }

        // Muestra el botón para continuar a la siguiente pregunta.
        botonSiguiente.style.display = 'inline-block';
    }

    /**
     * Carga la siguiente pregunta o finaliza el juego si no hay más.
     */
    function siguientePregunta() {
        preguntaActualIndex++; // Avanza al siguiente índice de pregunta.
        if (preguntaActualIndex < preguntasJuegoPC.length) {
            mostrarPregunta();
        } else {
            terminarJuego();
        }
    }

    /**
     * Finaliza el juego y muestra la puntuación final.
     */
    function terminarJuego() {
        // Oculta los elementos del juego y muestra la puntuación.
        descripcionComponenteContainer.style.display = 'none';
        opcionesContainer.innerHTML = '';
        botonSiguiente.style.display = 'none';
        
        resultadoJuego.innerHTML = `Juego Terminado<br>Tu puntuación: ${puntuacion} de ${preguntasJuegoPC.length}`;
        resultadoJuego.style.color = '#00aaff';
    }

    // Asigna el evento de clic al botón 'Siguiente'.
    botonSiguiente.addEventListener('click', siguientePregunta);

});
