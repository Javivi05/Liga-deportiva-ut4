import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { JugadorService, Jugador } from './jugador.service';

describe('JugadorService', () => {
  let service: JugadorService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:8000/api/jugadores';

  const jugadoresMock: Jugador[] = [
    { id: 1, nombre: 'Carlos García', posicion: 'Delantero', dorsal: 9, club_id: 1 },
    { id: 2, nombre: 'Luis Martínez', posicion: 'Portero', dorsal: 1, club_id: 1 },
    { id: 3, nombre: 'Pedro Sánchez', posicion: 'Defensa', dorsal: 5, club_id: 2 },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [JugadorService]
    });
    service = TestBed.inject(JugadorService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all jugadores', () => {
    service.getJugadores().subscribe(jugadores => {
      expect(jugadores.length).toBe(3);
      expect(jugadores).toEqual(jugadoresMock);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(jugadoresMock);
  });

  it('should get a jugador by id', () => {
    const jugadorMock = jugadoresMock[0];

    service.getJugador(1).subscribe(jugador => {
      expect(jugador).toEqual(jugadorMock);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(jugadorMock);
  });

  it('should create a jugador', () => {
    const nuevoJugador: Jugador = { nombre: 'Antonio López', posicion: 'Centrocampista', dorsal: 8, club_id: 1 };
    const jugadorCreado: Jugador = { id: 4, ...nuevoJugador };

    service.createJugador(nuevoJugador).subscribe(jugador => {
      expect(jugador).toEqual(jugadorCreado);
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush(jugadorCreado);
  });

  it('should update a jugador', () => {
    const jugadorActualizado: Jugador = { id: 1, nombre: 'Carlos Actualizado', posicion: 'Delantero', dorsal: 9, club_id: 1 };

    service.updateJugador(1, jugadorActualizado).subscribe(jugador => {
      expect(jugador).toEqual(jugadorActualizado);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(jugadorActualizado);
  });

  it('should delete a jugador', () => {
    service.deleteJugador(1).subscribe(response => {
      expect(response).toBeTruthy();
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({ message: 'Jugador eliminado correctamente' });
  });
});
