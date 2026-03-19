import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  constructor(public authService: AuthService,private router: Router) {}

  cerrarSesion(): void {
    this.authService.cerrarSesion();
    alert('Sesión cerrada correctamente');
    this.router.navigate(['/login']);
  }

}
