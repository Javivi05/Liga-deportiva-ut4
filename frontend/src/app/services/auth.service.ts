import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl; // URL del backend

  constructor(private http: HttpClient) { }

  // Método para registrar usuario
  registrarUsuario(usuario: string, password: string, tipo: string): Observable<any> {
    const body = { usuario, password, tipo };
    return this.http.post(`${this.apiUrl}/registro`, body);
  }

  // Método para iniciar sesión
  iniciarSesion(usuario: string, password: string): Observable<any> {
    const body = { usuario, password };
    return this.http.post(`${this.apiUrl}/login`, body);
  }

  // Método para cerrar sesión
  cerrarSesion() : void {
    localStorage.removeItem('usuario');
    localStorage.removeItem('tipo');
  }

  // Método para verificar si hay sesión activa
  estaAutenticado(): boolean {
    return localStorage.getItem('usuario') !== null;
  }

  // Obtener usuario actual
  getUsuario(): string | null {
    return localStorage.getItem('usuario');
  }

  // Obtener tipo de usuario
  getTipoUsuario(): string | null {
    return localStorage.getItem('tipo');
  }

  // Método para obtener todos los equipos
  obtenerEquipos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/equipos`);
  }

  // Método para obtener todos los partidos
  obtenerPartidos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/partidos`);
  }

  // Método para obtener todos los árbitros
  obtenerArbitros(): Observable<any> {
    return this.http.get(`${this.apiUrl}/arbitros`);
  }

  // Crear partido (POST)
  crearPartido(partidoData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/partidos/crear`, partidoData);
  }

  // Actualizar partido (PUT)
  actualizarPartido(idPartido: string, datosActualizados: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/partidos/${idPartido}`, datosActualizados);
  }

  // Obtener partidos de un árbitro (para el punto 10b)
  obtenerPartidosArbitro(arbitroId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/partidos/arbitro/${arbitroId}`);
  }

  // Obtener partidos de un equipo (para el punto 10c)
  obtenerPartidosEquipo(nombreEquipo: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/partidos/equipo/${nombreEquipo}`);
  }

  // Obtener información de un usuario
  obtenerUsuario(nombreUsuario: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuario/${nombreUsuario}`);
  }

}
