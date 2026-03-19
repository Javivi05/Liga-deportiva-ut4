import { Component } from '@angular/core';

@Component({
  selector: 'app-arbitros',
  standalone: false,
  templateUrl: './arbitros.component.html',
  styleUrl: './arbitros.component.css'
})
export class ArbitrosComponent {

  arbitros  = [
    {nombre: 'Carlos Méndez', edad: 42, deporte: 'Fútbol', partidosArbitrados: 20},
    {nombre: 'Javier Ortega', edad: 40, deporte: 'Baloncesto', partidosArbitrados: 17},
    {nombre: 'Claudia Martín' , edad: 34, deporte: 'Tenis', partidosArbitrados: 12},
    {nombre: 'Sergio Ruiz' , edad: 31, deporte: 'Balonmano', partidosArbitrados: 24},
    {nombre: 'Laura Fernández' , edad: 43, deporte: 'Baloncesto', partidosArbitrados: 11},
    {nombre: 'Andrés García' , edad: 46, deporte: 'Tenis', partidosArbitrados: 14},
    {nombre: 'María López' , edad: 37, deporte: 'Fútbol', partidosArbitrados: 19},
    {nombre: 'Patricia Romero' , edad: 31, deporte: 'Balonmano', partidosArbitrados: 10}
   ]
   textoBusqueda = '';
   get arbitrosFiltrados() {
    // Si el texto está vacío, devuelve todos
    if(this.textoBusqueda==''){
      return this.arbitros;
    } else{
      // Si no, filtra el array usando .filter() y dentro del filter, verificar si el nombre.toLowerCase() incluye textoBusqueda.toLowerCase()
        return this.arbitros.filter(arbitro => arbitro.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase()));
    }
  }

}
