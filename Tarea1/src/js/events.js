import { User } from './User.js';
import { usernameInput, emailInput, passwordInput, signupForm } from './constants.js';
import { clearFormFields} from './form.js';
import { getItems} from './form.js'

export function setupFormEventHandlers() {

  getItems(); //llamando a esta funcion, recupera los items almacenados en localStorage y los rellena en los diferentes recuadros

  // Se encarga de manejar cuando el usuario da al boton de sign up, el evento 'submit'
  signupForm.addEventListener('submit', function (event) {
    
// Obtener los valores del formulario
const username = usernameInput.value
const email = emailInput.value;
const password = passwordInput.value;

//crea el objeto user con los inputs del usuario
const newUser = new User(username, email, password);

    console.log(`Validando email: ${email}`);

    // llama al metodo para validar mail y usamos el if para que en caso de que no cumpla, salte alert
    if (!newUser.validateEmail()) {
      alert("Email en formato inválido. Por favor, vuelva a intentarlo.");
      return;
    }

    // llama al metodo para validar contraseña y usamos el if para que en caso de que no cumpla, salte alert
    if (!newUser.validatePassword()) {
      alert("Contraseña en formato inválido. Por favor, vuelva a intentarlo.");
      return;
    }

    // En caso de pasar dos verificaciones, se guarda así en localStorage
    localStorage.setItem('user', JSON.stringify({ username, email, password }));

    // Muestra mensaje de que se ha enviado con éxito el formulario
    alert("¡Formulario enviado con éxito!");

    //despues de aceptar el anterior alert, se vacian los recuadros usando esta funcion
    clearFormFields();
  
  });

  //evento reset
  signupForm.addEventListener('reset', function (event) {

    //se limpian recuadros
    clearFormFields();

    //se elimina los datos
    localStorage.removeItem('user');
    alert("Formulario reseteado.");
  

 
});
}




















