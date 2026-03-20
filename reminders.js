// Espera a que todo el contenido del HTML se haya cargado antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', () => {
    // Obtiene referencias a los elementos del HTML con los que vamos a interactuar.
    const taskInput = document.getElementById('task-input'); // El campo para escribir la tarea.
    const addTaskBtn = document.getElementById('add-task-btn'); // El botón para añadir la tarea.
    const taskList = document.getElementById('task-list'); // La lista (ul) donde se mostrarán las tareas.

    // Carga las tareas guardadas en el almacenamiento local del navegador (localStorage).
    // Si no hay tareas guardadas, inicializa 'tasks' como un array vacío.
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Función para guardar el array 'tasks' en el localStorage.
    // JSON.stringify convierte el array de objetos JavaScript a un string en formato JSON para poder guardarlo.
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Función para "dibujar" o renderizar las tareas en la lista del HTML.
    const renderTasks = () => {
        // Primero, vacía la lista actual para no duplicar tareas al renderizar.
        taskList.innerHTML = '';
        // Recorre cada tarea en el array 'tasks'. 'task' es el objeto de la tarea, 'index' es su posición.
        tasks.forEach((task, index) => {
            // Crea un nuevo elemento de lista (<li>) por cada tarea.
            const li = document.createElement('li');
            // Le asigna la clase CSS 'task-item' para que tenga el estilo definido.
            li.className = 'task-item';
            // Si la tarea está marcada como completada...
            if (task.completed) {
                // ...le añade la clase 'completed' para que se vea tachada.
                li.classList.add('completed');
            }

            // Crea un elemento <span> para mostrar el texto de la tarea.
            const span = document.createElement('span');
            // Asigna el texto de la tarea al span.
            span.textContent = task.text;
            // Añade un evento para que al hacer clic en el texto, se marque/desmarque como completada.
            span.addEventListener('click', () => {
                toggleTaskCompletion(index);
            });

            // Crea un botón para eliminar la tarea.
            const deleteBtn = document.createElement('button');
            // Le pone el texto "Eliminar".
            deleteBtn.textContent = 'Eliminar';
            // Le asigna la clase CSS 'delete-btn'.
            deleteBtn.className = 'delete-btn';
            // Añade un evento para que al hacer clic, se elimine la tarea.
            deleteBtn.addEventListener('click', () => {
                deleteTask(index);
            });

            // Añade el <span> (texto de la tarea) dentro del <li>.
            li.appendChild(span);
            // Añade el botón de eliminar dentro del <li>.
            li.appendChild(deleteBtn);
            // Finalmente, añade el <li> (la tarea completa) a la lista <ul> en el HTML.
            taskList.appendChild(li);
        });
    };

    // Función para añadir una nueva tarea.
    const addTask = () => {
        // Obtiene el texto del campo de input y quita espacios en blanco al principio y al final.
        const text = taskInput.value.trim();
        // Si hay texto (no está vacío)...
        if (text) {
            // ...añade un nuevo objeto de tarea al array 'tasks'.
            tasks.push({ text: text, completed: false });
            // Limpia el campo de input para que el usuario pueda escribir otra tarea.
            taskInput.value = '';
            // Guarda el array de tareas actualizado en el localStorage.
            saveTasks();
            // Vuelve a renderizar la lista de tareas para que aparezca la nueva.
            renderTasks();
        }
    };

    // Función para eliminar una tarea.
    const deleteTask = (index) => {
        // Elimina 1 elemento del array 'tasks' en la posición 'index'.
        tasks.splice(index, 1);
        // Guarda el array de tareas actualizado en el localStorage.
        saveTasks();
        // Vuelve a renderizar la lista para que desaparezca la tarea eliminada.
        renderTasks();
    };

    // Función para cambiar el estado de completado de una tarea.
    const toggleTaskCompletion = (index) => {
        // Invierte el valor de 'completed' de la tarea (si es 'true' lo pone a 'false' y viceversa).
        tasks[index].completed = !tasks[index].completed;
        // Guarda el array de tareas actualizado en el localStorage.
        saveTasks();
        // Vuelve a renderizar la lista para que se muestre el cambio (tachado o no).
        renderTasks();
    };

    // Asigna la función 'addTask' al evento 'click' del botón de añadir.
    addTaskBtn.addEventListener('click', addTask);
    // Añade un evento para que si el usuario pulsa "Enter" en el campo de input, también se añada la tarea.
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Llama a renderTasks() una vez al principio para mostrar las tareas que ya estaban guardadas.
    renderTasks();
});
