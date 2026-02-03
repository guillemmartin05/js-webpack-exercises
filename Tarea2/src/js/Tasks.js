export class Tasks {
    constructor() {
      this.tasks = [];
    }
  
    // Método para guardar tareas en sessionStorage
    saveTasks() {
      sessionStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
  
    // Método para recoger tareas del sessionStorage
    getTasks() {
      const taskGuardadas = sessionStorage.getItem('tasks');
      if (taskGuardadas) {
        this.tasks = JSON.parse(taskGuardadas);
      }
    }
  
    // Método que añade tareas al array
    addTasks() {
      const taskInput = document.getElementById('task-input');
      const taskText = taskInput.value;
  
      if (taskText === '') {
        alert("El campo está vacío. Añada alguna tarea");
        return;
      }
  
      this.tasks.push(taskText);
      this.saveTasks();
      taskInput.value = '';
      this.renderTasks();
      alert("Se ha añadido una nueva tarea a la lista!");
    }
  
    // Método para renderizar las tareas en el DOM
    renderTasks() {
      const taskListElement = document.getElementById('task-list');
      taskListElement.innerHTML = ''; // Limpiar la lista de tareas actual ya que la queremos actualizar
  
      // Renderizar cada una d las tareas
      this.tasks.forEach((task, index) => {
        const taskHTML = `
          <li>
            ${task}
            <button class="botonEditar" data-index="${index}">Edit</button>
            <button class="botonEliminar" data-index="${index}">Delete</button>
          </li>
        `;
        taskListElement.innerHTML += taskHTML; 
      });
  
      // Asignamos los event listeners después de renderizar las tareas a los botones que se añaden, llamando al metodo que se asigna justo debajo
      this.assignEventListeners();
    }
  
    // metodo para asignar los event listeners a los botones para que cuando los pulsemos  "hagan algo"
    assignEventListeners() {
      // Botones de Editar
      const editButtons = document.querySelectorAll('.botonEditar');
      editButtons.forEach(button => {
        button.addEventListener('click', (event) => {
          const index = event.target.getAttribute('data-index');
          this.editTask(index);
        });
      });
  
      // Botones de Eliminar
      const deleteButtons = document.querySelectorAll('botonEliminar');
      deleteButtons.forEach(button => {
        button.addEventListener('click', (event) => {
          const index = event.target.getAttribute('data-index');
          this.removeTask(index);
        });
      });
    }
  
    // Eliminar tarea. 
    removeTask(index) {
      this.tasks.splice(index, 1); // Eliminar la tarea del array en el índice dado, es decir aquel que seleccionamos
      this.saveTasks(); //guarda cambios en sessionStorage
      this.renderTasks(); 
      alert("Se ha eliminado la tarea.")
    }
  
    // Editar tarea. (no me funciona)
    editTask(index) {
        const tasks = JSON.parse(sessionStorage.getItem('tasks'));
      taskInput.value = this.tasks[index]; 
     
    }
  }
  