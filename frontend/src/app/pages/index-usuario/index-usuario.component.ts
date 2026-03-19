import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-index-usuario',
  standalone: false,
  templateUrl: './index-usuario.component.html',
  styleUrl: './index-usuario.component.css'
})
export class IndexUsuarioComponent implements OnInit{

  usuarioActual: any = null;
  partidosEquipo: any[] = []
  
  constructor(private authService: AuthService) {}
  
  ngOnInit(): void {
      this.cargarDatos();
  }
  
  cargarDatos(): void {
    //Obtener usuario desde localStorage
    const usuarioGuardado = localStorage.getItem('usuarioActual');
      
    if (!usuarioGuardado) {
      alert('Error: No se encontró información del usuario');
      return;
    }
  
    this.usuarioActual = JSON.parse(usuarioGuardado);
  
    //Cargar partidos del usuario usando su equipo
    this.authService.obtenerPartidosEquipo(this.usuarioActual.equipo).subscribe({
       next: (response) => {
        this.partidosEquipo = response.partidos;
        console.log('Partidos cargados:', this.partidosEquipo);
      },
      error: (error) => {
        console.error('Error al cargar partidos:', error);
      }
    });
  }

}
