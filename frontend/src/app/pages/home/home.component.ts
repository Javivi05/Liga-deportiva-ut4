import { AfterViewInit, Component } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent  implements AfterViewInit{

  noticias = [
    {
        id:0,
        titulo: "Los Tigres FC arrancan con fuerza en la Liga de Fútbol",
        resumen:"El equipo de Los Tigres FC consiguió una victoria contundente en su debut, imponiéndose por 3-1 frente a Leones del Sur.",
        contenido: "Dominaron desde el inicio del partido con una sólida defensa y un ataque efectivo. Destacó Juan Pérez con dos goles y una asistencia. Con este resultado, Los Tigres se colocan líderes en la clasificación y confirman su candidatura al título de la presente temporada."
    },
    {
        id:1,
        titulo: "Gran nivel en el torneo de Baloncesto: Dragones Basketball ganaron en un partido de infarto",
        resumen:"El encuentro entre Dragones Basketball y Panteras terminó 43-31 tras una remontada espectacular en el último cuarto.",
        contenido: "El pabellón vibró con cada jugada. Dragones Basketball liderados por Michael Davis que a base de triples consiguio sacar adelante el partido de su equipo."
    },
    {
        id:2,
        titulo: " El equipo formado por Elena Rodríguez y Sofia Fernández ganan el partido sin ser favoritas",
        resumen:"Sofia Fernández guía a su equipo en el partido para obtener ventaja en el torneo.",
        contenido: "El duelo se resolvió en dos sets: 6-2 y 6-3. Sofia mostró un gran nivel técnico y una mentalidad ganadora. Con este triunfo, hace que su equipo se posicione como uno de los favoritos para representar a la liga en competiciones regionales."
    },
    {
        id:3,
        titulo: "Los Gladiadores BM ganan su primer partido de liga",
        resumen:"Gladiadores BM empiezan su racha triunfal tras derrotar a los Titanes Handball 29-24.",
        contenido: "El equipo mostró una defensa muy sólida y un ataque efectivo liderado por su capitán, Jorge Mendoza, quien anotó 8 goles."
    }
  ]
  indiceActual = 0;  
  contadorTexto = '1 / 4';
  modalTitulo = '';
  modalContenido = '';
  ngAfterViewInit(): void {
    // Elemento del carrusel
    const carousel = document.getElementById('miCarrusel');

    if (carousel) {
      carousel.addEventListener('slid.bs.carousel', (event: any) => {
        this.indiceActual = event.to;
        this.contadorTexto = `${event.to + 1} / ${this.noticias.length}`;
      });
    }
  }
  abrirModal(index: number) {
    const noticia = this.noticias[index];
    this.modalTitulo = noticia.titulo;
    this.modalContenido = noticia.contenido;

    const modalElement = document.getElementById('modalNoticia');
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
  }

}
