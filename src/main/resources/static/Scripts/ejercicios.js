// Espera a que todo el contenido HTML de la página se haya cargado.
// Esto evita errores si el script intenta acceder a elementos del DOM antes de que existan.
//Ejercicio No.1
document.addEventListener('DOMContentLoaded', function() {

    // Busca el formulario con el ID 'formEjercicio1' y lo asigna a una constante.
    const form = document.getElementById('formEjercicio1');

    // Verifica si el formulario existe para evitar errores en otras páginas o secciones.
    if (form) {
        // Añade un "escuchador de eventos" al formulario para el evento 'submit'.
        // Este evento se dispara cuando el usuario hace clic en el botón de tipo "submit".
        form.addEventListener('submit', function(event) {

            // Previene el comportamiento por defecto del formulario, que es recargar la página.
            // Esto es crucial para poder manejar la validación con JavaScript sin interrupciones.
            event.preventDefault();

            // Define cuál es el valor correcto para el ejercicio.
            // En este caso, la segunda opción tiene el 'value' de 'opcion2'.
            const respuestaCorrecta = 'opcion2';

            // Busca el radio button que esté seleccionado dentro del formulario.
            // ':checked' es un selector CSS que identifica el input que ha sido marcado.
            const opcionSeleccionada = document.querySelector('input[name="ejercicio1"]:checked');

            // Busca el div donde se mostrará el resultado (correcto o incorrecto).
            const resultadoDiv = document.getElementById('resultadoEjercicio1');

            // --- Lógica de Validación ---

            // Comprueba si el usuario no ha seleccionado ninguna opción.
            // Si 'opcionSeleccionada' es 'null' (no se encontró ningún checked input), se ejecuta este bloque.
            if (!opcionSeleccionada) {
                // Muestra un mensaje de advertencia en el div de resultados.
                // La clase 'text-warning' de Bootstrap le da un color amarillo.
                resultadoDiv.innerHTML = '<p class="text-warning">Por favor, selecciona una opción.</p>';
                // La función 'return' detiene la ejecución del resto de la función.
                return;
            }

            // Compara el 'value' de la opción seleccionada por el usuario con la respuesta correcta.
            // Si los valores coinciden, significa que la respuesta es correcta.
            if (opcionSeleccionada.value === respuestaCorrecta) {
                // Si es correcta, muestra un mensaje de éxito en color verde.
                // El emoji ✅ hace que el mensaje sea más visual.
                resultadoDiv.innerHTML = '<p class="text-success">¡Respuesta correcta! ✅</p>';
            } else {
                // Si es incorrecta, muestra un mensaje de error en color rojo.
                // También indica cuál era la respuesta correcta, como lo solicitaste.
                // El emoji ❌ hace que el mensaje sea más claro.
                resultadoDiv.innerHTML = '<p class="text-danger">Respuesta incorrecta. ❌ La respuesta correcta era la opción 2.</p>';
            }
        });
    }
});

//Ejercicio No.2
document.addEventListener('DOMContentLoaded', function() {

    // Busca el formulario con el ID 'formEjercicio1' y lo asigna a una constante.
    const form = document.getElementById('formEjercicio2');

    // Verifica si el formulario existe para evitar errores en otras páginas o secciones.
    if (form) {
        // Añade un "escuchador de eventos" al formulario para el evento 'submit'.
        // Este evento se dispara cuando el usuario hace clic en el botón de tipo "submit".
        form.addEventListener('submit', function(event) {

            // Previene el comportamiento por defecto del formulario, que es recargar la página.
            // Esto es crucial para poder manejar la validación con JavaScript sin interrupciones.
            event.preventDefault();

            // Define cuál es el valor correcto para el ejercicio.
            // En este caso, la segunda opción tiene el 'value' de 'opcion2'.
            const respuestaCorrecta = 'opcion1';

            // Busca el radio button que esté seleccionado dentro del formulario.
            // ':checked' es un selector CSS que identifica el input que ha sido marcado.
            const opcionSeleccionada = document.querySelector('input[name="ejercicio2"]:checked');

            // Busca el div donde se mostrará el resultado (correcto o incorrecto).
            const resultadoDiv = document.getElementById('resultadoEjercicio2');

            // --- Lógica de Validación ---

            // Comprueba si el usuario no ha seleccionado ninguna opción.
            // Si 'opcionSeleccionada' es 'null' (no se encontró ningún checked input), se ejecuta este bloque.
            if (!opcionSeleccionada) {
                // Muestra un mensaje de advertencia en el div de resultados.
                // La clase 'text-warning' de Bootstrap le da un color amarillo.
                resultadoDiv.innerHTML = '<p class="text-warning">Por favor, selecciona una opción.</p>';
                // La función 'return' detiene la ejecución del resto de la función.
                return;
            }

            // Compara el 'value' de la opción seleccionada por el usuario con la respuesta correcta.
            // Si los valores coinciden, significa que la respuesta es correcta.
            if (opcionSeleccionada.value === respuestaCorrecta) {
                // Si es correcta, muestra un mensaje de éxito en color verde.
                // El emoji ✅ hace que el mensaje sea más visual.
                resultadoDiv.innerHTML = '<p class="text-success">¡Respuesta correcta! ✅</p>';
            } else {
                // Si es incorrecta, muestra un mensaje de error en color rojo.
                // También indica cuál era la respuesta correcta, como lo solicitaste.
                // El emoji ❌ hace que el mensaje sea más claro.
                resultadoDiv.innerHTML = '<p class="text-danger">Respuesta incorrecta. ❌ La respuesta correcta era la opción 1.</p>';
            }
        });
    }
});

//Ejercicio No.3
document.addEventListener('DOMContentLoaded', function() {

    // Busca el formulario con el ID 'formEjercicio1' y lo asigna a una constante.
    const form = document.getElementById('formEjercicio3');

    // Verifica si el formulario existe para evitar errores en otras páginas o secciones.
    if (form) {
        // Añade un "escuchador de eventos" al formulario para el evento 'submit'.
        // Este evento se dispara cuando el usuario hace clic en el botón de tipo "submit".
        form.addEventListener('submit', function(event) {

            // Previene el comportamiento por defecto del formulario, que es recargar la página.
            // Esto es crucial para poder manejar la validación con JavaScript sin interrupciones.
            event.preventDefault();

            // Define cuál es el valor correcto para el ejercicio.
            // En este caso, la segunda opción tiene el 'value' de 'opcion2'.
            const respuestaCorrecta = 'opcion3';

            // Busca el radio button que esté seleccionado dentro del formulario.
            // ':checked' es un selector CSS que identifica el input que ha sido marcado.
            const opcionSeleccionada = document.querySelector('input[name="ejercicio3"]:checked');

            // Busca el div donde se mostrará el resultado (correcto o incorrecto).
            const resultadoDiv = document.getElementById('resultadoEjercicio3');

            // --- Lógica de Validación ---

            // Comprueba si el usuario no ha seleccionado ninguna opción.
            // Si 'opcionSeleccionada' es 'null' (no se encontró ningún checked input), se ejecuta este bloque.
            if (!opcionSeleccionada) {
                // Muestra un mensaje de advertencia en el div de resultados.
                // La clase 'text-warning' de Bootstrap le da un color amarillo.
                resultadoDiv.innerHTML = '<p class="text-warning">Por favor, selecciona una opción.</p>';
                // La función 'return' detiene la ejecución del resto de la función.
                return;
            }

            // Compara el 'value' de la opción seleccionada por el usuario con la respuesta correcta.
            // Si los valores coinciden, significa que la respuesta es correcta.
            if (opcionSeleccionada.value === respuestaCorrecta) {
                // Si es correcta, muestra un mensaje de éxito en color verde.
                // El emoji ✅ hace que el mensaje sea más visual.
                resultadoDiv.innerHTML = '<p class="text-success">¡Respuesta correcta! ✅</p>';
            } else {
                // Si es incorrecta, muestra un mensaje de error en color rojo.
                // También indica cuál era la respuesta correcta, como lo solicitaste.
                // El emoji ❌ hace que el mensaje sea más claro.
                resultadoDiv.innerHTML = '<p class="text-danger">Respuesta incorrecta. ❌ La respuesta correcta era la opción 3.</p>';
            }
        });
    }
});