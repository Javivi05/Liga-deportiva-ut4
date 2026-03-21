import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { JugadoresComponent } from './jugadores.component';
import { JugadorService, Jugador } from '../../services/jugador.service';

describe('JugadoresComponent', () => {
  let component: JugadoresComponent;
  let fixture: ComponentFixture<JugadoresComponent>;
  let httpMock: HttpTestingController;

  const jugadoresMock: Jugador[] = [
    { id: 1, nombre: 'Carlos García', posicion: 'Delantero', dorsal: 9, club_id: 1 },
    { id: 2, nombre: 'Luis Martínez', posicion: 'Portero', dorsal: 1, club_id: 1 },
    { id: 3, nombre: 'Pedro Sánchez', posicion: 'Defensa', dorsal: 5, club_id: 2 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [JugadoresComponent],
      imports: [HttpClientTestingModule, FormsModule],
      providers: [JugadorService]
    }).compileComponents();

    fixture = TestBed.createComponent(JugadoresComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    fixture.detectChanges();
    const req = httpMock.expectOne('http://localhost:8000/api/jugadores');
    req.flush(jugadoresMock);
    expect(component).toBeTruthy();
  });

  it('should cargar jugadores al iniciar', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8000/api/jugadores');
    expect(req.request.method).toBe('GET');
    req.flush(jugadoresMock);

    expect(component.jugadores.length).toBe(3);
    expect(component.cargando).toBeFalse();
  });

  it('should filtrar jugadores por nombre', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8000/api/jugadores');
    req.flush(jugadoresMock);

    component.textoBusqueda = 'Carlos';
    expect(component.jugadoresFiltrados.length).toBe(1);
    expect(component.jugadoresFiltrados[0].nombre).toBe('Carlos García');
  });

  it('should mostrar todos los jugadores si la busqueda esta vacia', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8000/api/jugadores');
    req.flush(jugadoresMock);

    component.textoBusqueda = '';
    expect(component.jugadoresFiltrados.length).toBe(3);
  });

  it('should manejar error al cargar jugadores', () => {
    fixture.detectChanges();

    const req = httpMock.expectOne('http://localhost:8000/api/jugadores');
    req.flush('Error del servidor', { status: 500, statusText: 'Server Error' });

    expect(component.error).toBe('Error al cargar los jugadores');
    expect(component.cargando).toBeFalse();
  });
});
