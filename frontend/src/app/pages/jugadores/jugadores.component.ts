import { Component, OnInit } from '@angular/core';
import { JugadorService, Jugador } from '../../services/jugador.service';

@Component({
  selector: 'app-jugadores',
  standalone: false,
  templateUrl: './jugadores.component.html',
  styleUrl: './jugadores.component.css'
})
export class JugadoresComponent implements OnInit {

  jugadores: Jugador[] = [];
  textoBusqueda = '';
  cargando = false;
  error = '';

  constructor(private jugadorService: JugadorService) {}

  ngOnInit(): void {
    this.cargarJugadores();
  }

  cargarJugadores(): void {
    this.cargando = true;
    this.jugadorService.getJugadores().subscribe({
      next: (data) => {
        this.jugadores = data;
        this.cargando = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los jugadores';
        this.cargando = false;
      }
    });
  }

  get jugadoresFiltrados(): Jugador[] {
    if (this.textoBusqueda === '') {
      return this.jugadores;
    } else {
      return this.jugadores.filter(jugador =>
        jugador.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase())
      );
    }
  }
}