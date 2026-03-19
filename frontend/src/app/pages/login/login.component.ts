import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  usuario: string = '';
  password: string = '';

  constructor(private router: Router, private authservice: AuthService) {}
  iniciarSesion() {

  if (!this.usuario || !this.password) {
      alert('Por favor, completa todos los campos');
      return;
  }
  
  this.authservice.iniciarSesion(this.usuario, this.password).subscribe({
      next: (response) => {
        console.log('Login correcto:', response);

        // Guardar datos de sesión en localStorage
        localStorage.setItem('usuarioActual', JSON.stringify(response));
        localStorage.setItem('usuario', response.usuario);
        localStorage.setItem('tipo', response.tipo);
        //localStorage.setItem('usuarioActual', JSON.stringify(response));

        // Si tiene equipo se guarda, si no, no
      if (response.equipo) {
        localStorage.setItem('equipo', response.equipo);
      } else {
        localStorage.removeItem('equipo');
      }
        
        //Redirigimos según el tipo de usuario
        if (response.tipo === 'admin') {
          this.router.navigate(['/index-administrador']);
        } else if (response.tipo === 'arbitro') {
          this.router.navigate(['/index-arbitro']);
        } else if (response.tipo === 'capitan') {
          this.router.navigate(['/index-capitan']);
        } else {
          this.router.navigate(['/index-usuario']);
        }
      }, 
      error: (error) => {
        console.error('Error al iniciar sesión:', error);
        if (error.error && error.error.error) {
          alert(error.error.error); // Muestra el mensaje del backend
        } else {
          alert('Usuario o contraseña incorrectos. Intenta de nuevo');
        }
      }
    })

}

}
