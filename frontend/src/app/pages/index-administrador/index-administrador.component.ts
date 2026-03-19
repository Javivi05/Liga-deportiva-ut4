import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-index-administrador',
  standalone: false,
  templateUrl: './index-administrador.component.html',
  styleUrl: './index-administrador.component.css'
})
export class IndexAdministradorComponent {

  constructor(private authservice: AuthService, private fb: FormBuilder) {}

  partidos: any[] = [];
  equipos: any[] = [];
  arbitros: any[] = [];

  formCrearPartido!: FormGroup;
  formEditarPartido!: FormGroup;

  equiposFiltrados: any[] = [];
  arbitrosFiltrados: any[] = [];

  partidoSeleccionado: any = null;

  ngOnInit(): void {

    // Bloqueo de acceso sin sesión
    const usuario = localStorage.getItem('usuario');
    const tipo = localStorage.getItem('tipo');

    if (!usuario || tipo !== 'admin') {
      window.location.href = '/login';
      return;
    }

    this.cargarDatos();
    this.inicializarFormularios();
  }

  cargarDatos(): void {
    this.cargarPartidos();
    this.cargarEquipos();
    this.cargarArbitros();
  }

  cargarPartidos(): void {
    this.authservice.obtenerPartidos().subscribe({
      next: (data) => this.partidos = data
    });
  }

  cargarEquipos(): void {
    this.authservice.obtenerEquipos().subscribe({
      next: (data) => this.equipos = data
    });
  }

  cargarArbitros(): void {
    this.authservice.obtenerArbitros().subscribe({
      next: (data) => this.arbitros = data
    });
  }

  // Inicializar Formularios
  inicializarFormularios() {
    this.formCrearPartido = this.fb.group({
      deporte: ['', Validators.required],
      equipoLocal: ['', Validators.required],
      equipoVisitante: ['', Validators.required],
      arbitroId: ['', Validators.required],
      jornada: ['', Validators.required],
      fecha: ['', Validators.required],
      ubicacion: ['', Validators.required]
    });

    this.formEditarPartido = this.fb.group({
      jornada: ['', Validators.required],
      fecha: ['', Validators.required],
      ubicacion: ['', Validators.required],
      arbitroId: ['', Validators.required],
      estado: ['', Validators.required],
      resultadoTenis: [''],
      resultadoLocal: [0],
      resultadoVisitante: [0]
    });
  }

  // MODAL CREAR PARTIDO
  crearPartido() {
    //resetear formularios y filtros
    this.formCrearPartido.reset();
    this.equiposFiltrados = [];
    this.arbitrosFiltrados= [];

    const modal = new bootstrap.Modal(document.getElementById('modalCrearPartido'));
    modal.show();
  }

  onDeporteChange() {
    const dep = this.formCrearPartido.value.deporte;
    this.equiposFiltrados = this.equipos.filter(e => e.deporte === dep);
    this.arbitrosFiltrados = this.arbitros.filter(a => a.datosArbitro.deporte === dep);
  }

  submitCrearPartido() {
  if (!this.formCrearPartido.valid) return;

  const nuevo = {
    jornada: +this.formCrearPartido.value.jornada,
    deporte: this.formCrearPartido.value.deporte,
    equipoLocal: this.formCrearPartido.value.equipoLocal,
    equipoVisitante: this.formCrearPartido.value.equipoVisitante,
    resultado: null,
    estado: 'pendiente',
    arbitroId: this.formCrearPartido.value.arbitroId,
    fecha: this.formCrearPartido.value.fecha,
    ubicacion: this.formCrearPartido.value.ubicacion
  };

  // Enviar al backend
  this.authservice.crearPartido(nuevo).subscribe({
    next: (res) => {
      console.log('Partido creado:', res);
      this.cargarPartidos(); // Recargar lista desde MongoDB
      this.cerrarModales();
    },
    error: (err) => {
      console.error('Error:', err);
      alert('Error al crear partido');
    }
  });
}

  // MODAL EDITAR PARTIDO
  abrirModalEditarPartido(partido: any) {
    this.partidoSeleccionado = partido;

    const modal = new bootstrap.Modal(document.getElementById('modalEditarPartido'));

    this.formEditarPartido.patchValue({
      jornada: partido.jornada,
      fecha: partido.fecha?.slice(0, 10),
      ubicacion: partido.ubicacion,
      arbitroId: partido.arbitroId,
      estado: partido.estado
    });

    if (partido.deporte === 'Tenis') {
      this.formEditarPartido.patchValue({ resultadoTenis: partido.resultado });
    } else {
      this.formEditarPartido.patchValue({
        resultadoLocal: partido.resultado?.local ?? 0,
        resultadoVisitante: partido.resultado?.visitante ?? 0
      });
    }

    modal.show();
  }

  guardarCambios() {
  if (!this.formEditarPartido.valid || !this.partidoSeleccionado) return;

  // Preparar solo los campos que se pueden actualizar
  const datosActualizados: any = {
    jornada: +this.formEditarPartido.value.jornada,
    fecha: this.formEditarPartido.value.fecha,
    ubicacion: this.formEditarPartido.value.ubicacion,
    arbitroId: this.formEditarPartido.value.arbitroId,
    estado: this.formEditarPartido.value.estado
  };

  // Añadir resultado según el deporte
  if (this.partidoSeleccionado.deporte === 'Tenis') {
    datosActualizados.resultado = this.formEditarPartido.value.resultadoTenis;
  } else {
    datosActualizados.resultado = {
      local: +this.formEditarPartido.value.resultadoLocal,
      visitante: +this.formEditarPartido.value.resultadoVisitante
    };
  }

  // Enviar al backend (sin el _id en el body)
  this.authservice.actualizarPartido(this.partidoSeleccionado._id, datosActualizados).subscribe({
    next: () => {
      console.log('Partido actualizado');
      this.cargarPartidos(); // Recargar desde MongoDB
      this.cerrarModales();
    },
    error: (err) => {
      console.error('Error al actualizar:', err);
      alert('Error al actualizar partido');
    }
  });
}

  // CERRAR MODALES
  cerrarModales() {
    const m1 = document.getElementById('modalCrearPartido');
    const m2 = document.getElementById('modalEditarPartido');

    if (m1) bootstrap.Modal.getInstance(m1)?.hide();
    if (m2) bootstrap.Modal.getInstance(m2)?.hide();
  }

  formatearResultado(partido: any): string {
    if (partido.deporte === 'Tenis') {
      return partido.resultado;
    }
    return `${partido.resultado.local} - ${partido.resultado.visitante}`;
  }
}
