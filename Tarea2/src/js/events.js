import { Tasks } from './tasks.js';
const tasks = new Tasks(); // Crear una nueva instancia de Tasks

export function setupFormEventHandlers() {
   

tasks.getTasks(); //llamamos al metodo getTasks para que al recargar la pagina, se carguen las tareas que teniamos guardadas en el sessionStorage

  // Añadimos un event para el boton de añadir tarea y cuando lo haga, llamaremos a metodo addtask
  document.getElementById('add-task').addEventListener('click', () => {
    tasks.addTasks();
  });

  // Delegación de eventos para los botones "Delete" y "Edit"
  const taskListElement = document.getElementById('task-list');

  if (taskListElement) {
    taskListElement.addEventListener('click', (event) => {
      if (event.target && event.target.tagName === 'BUTTON') {
        // Si se hace clic en un botón
        if (event.target.textContent === 'Delete') {
          // Eliminamos la tarea
          const taskIndex = event.target.getAttribute('data-index');
          tasks.removeTask(taskIndex);
        }
        else if (event.target.textContent === 'Edit') {
          // para edditar la tarea 
          const taskIndex = event.target.getAttribute('data-index');
          tasks.editTask(taskIndex);
        }
      }
    });
  }

  tasks.renderTasks(); // Aseguramos que las tareas se rendericen al inicio
};
