import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-resultados',
  standalone: false,
  templateUrl: './resultados.component.html',
  styleUrl: './resultados.component.css'
})
export class ResultadosComponent  implements OnInit{

  partidos: any[] = [];
  
  // Partidos filtrados por deporte
  partidosFutbol: any[] = [];
  partidosBaloncesto: any[] = [];
  partidosTenis: any[] = [];
  partidosBalonmano: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.cargarPartidos();
  }

  cargarPartidos(): void {
    this.authService.obtenerPartidos().subscribe({
      next: (data) => {
        this.partidos = data;
        
        // Filtrar por deporte
        this.partidosFutbol = data.filter((p: any) => p.deporte === 'Fútbol');
        this.partidosBaloncesto = data.filter((p: any) => p.deporte === 'Baloncesto');
        this.partidosTenis = data.filter((p: any) => p.deporte === 'Tenis');
        this.partidosBalonmano = data.filter((p: any) => p.deporte === 'Balonmano');
        
        console.log('Partidos cargados:', this.partidos);
      },
      error: (error) => {
        console.error('Error al cargar partidos:', error);
      }
    });
  }

  // Formatear resultado según el deporte
  formatearResultado(partido: any): string {
    if (!partido.resultado) {
      return 'Pendiente';
    }
    
    if (partido.deporte === 'Tenis') {
      return partido.resultado;
    } else {
      return `${partido.resultado.local} - ${partido.resultado.visitante}`;
    }
  }

  // Obtener partidos por jornada
  obtenerPorJornada(partidos: any[], jornada: number): any[] {
    return partidos.filter(p => p.jornada === jornada);
  }

}
