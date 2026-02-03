import { usernameInput, emailInput, passwordInput, } from './constants.js'; 
 
//funcion que limpia los diferentes recuadros del formulario 
 export function clearFormFields() {
    usernameInput.value = '';
    emailInput.value = '';
    passwordInput.value = '';
  };


//funcion para que cargue datos del localStorage al recargar página
export function getItems() {
  
    const user = JSON.parse(localStorage.getItem('user')); // Recupera el objeto, en este caso user, con un getItem

   if (user) {
      const { username, email, password } = user; // Extrae los valores del objeto

      // Rellena los campos con los valores almacenados
      document.getElementById('username').value = username || ''; //en caso de que este vacio el localStorage, se pone una cadena vacia. 
      document.getElementById('email').value = email || '';
      document.getElementById('password').value = password || '';
    }
  };

