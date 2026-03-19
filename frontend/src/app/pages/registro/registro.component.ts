import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; 

@Component({
  selector: 'app-registro',
  standalone: false,
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  usuario: string = '';
  password: string = '';
  tipo: string= '';
  confirmarPassword: string = '';

  constructor(private router: Router, private authservice: AuthService) {}
  registrarse(){
    if (!this.usuario || !this.password || !this.confirmarPassword || !this.tipo) {
      alert('Por favor, completa todos los campos');
      return;
    }

    if (this.password !== this.confirmarPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    if (this.password.length < 6) {
    alert('La contraseña debe tener al menos 6 caracteres');
    return;
    }
  
    this.authservice.registrarUsuario(this.usuario, this.password, this.tipo).subscribe({
      next: (response) => {
        console.log('Usuario registrado:', response);
        alert('Registro exitoso. Ahora puedes iniciar sesión');
        this.router.navigate(['/login']);
      }, 
      error: (error) => {
        console.error('Error al registrar:', error);
        if (error.error && error.error.error) {
          alert(error.error.error); // Muestra el mensaje del backend
        } else {
          alert('Error al registrar usuario. Intenta de nuevo');
        }
      }
    })

  }

}
