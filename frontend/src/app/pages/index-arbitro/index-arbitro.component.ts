import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-index-arbitro',
  standalone: false,
  templateUrl: './index-arbitro.component.html',
  styleUrl: './index-arbitro.component.css'
})
export class IndexArbitroComponent implements OnInit{

  usuarioActual: any = null;
  partidosAsignados: any[] = []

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

    //Cargar partidos del árbitro usando su _id
    this.authService.obtenerPartidosArbitro(this.usuarioActual._id).subscribe({
      next: (response) => {
        this.partidosAsignados = response.partidos;
        console.log('Partidos cargados:', this.partidosAsignados);
      },
      error: (error) => {
        console.error('Error al cargar partidos:', error);
      }
    });
  }

}
