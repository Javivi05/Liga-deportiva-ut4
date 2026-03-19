import { Component } from '@angular/core';

@Component({
  selector: 'app-jugadores',
  standalone: false,
  templateUrl: './jugadores.component.html',
  styleUrl: './jugadores.component.css'
})
export class JugadoresComponent {

   jugadores  = [
    {nombre: 'Juan Pérez', edad: 14, deporte: 'Fútbol', equipo: 'Los Tigres'},
    {nombre: 'Marcus White', edad: 16, deporte: 'Baloncesto', equipo: 'Panteras BC'},
    {nombre: 'Laura Sánchez' , edad: 15, deporte: 'Tenis', equipo: 'Tennis Club'},
    {nombre: 'Jorge Mendoza' , edad: 12, deporte: 'Balonmano', equipo: 'Gladiadores BM'},
    {nombre: 'Michael Davis' , edad: 13, deporte: 'Baloncesto', equipo: 'Dragones Basketball'},
    {nombre: 'Elena Rodríguez' , edad: 15, deporte: 'Tenis', equipo: 'Raquetas de Oro'},
    {nombre: 'Mario Gil' , edad: 14, deporte: 'Fútbol', equipo: 'Leones del Sur'},
    {nombre: 'Álvaro Cruz' , edad: 16, deporte: 'Balonmano', equipo: 'Titanes Handball'}
   ]
   textoBusqueda = '';
   get jugadoresFiltrados() {
    // Si el texto está vacío, devuelve todos
    if(this.textoBusqueda==''){
      return this.jugadores;
    } else{
      // Si no, filtra el array usando .filter() y dentro del filter, verificar si el nombre.toLowerCase() incluye textoBusqueda.toLowerCase()
        return this.jugadores.filter(jugador => jugador.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase()));
    }
  }

}
