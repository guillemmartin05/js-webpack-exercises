export class User {
    constructor(username, email, password) {
      this.username = username;
      this.email = email;
      this.password = password;
    }
  //metodo que usa regex para validar que formato de mail es ok
    validateEmail() {
      const patronEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      return patronEmail.test(this.email);
    }
  //método que usa regex para validar formato de contraseña
    validatePassword() {
      const patronPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
      return patronPassword.test(this.password);
    }
  
  
  



}