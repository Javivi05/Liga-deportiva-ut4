import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JugadoresComponent } from './pages/jugadores/jugadores.component';
import { ArbitrosComponent } from './pages/arbitros/arbitros.component';
import { EquiposComponent } from './pages/equipos/equipos.component';
import { HomeComponent } from './pages/home/home.component';
import { ResultadosComponent } from './pages/resultados/resultados.component';
import { ClasificacionesComponent } from './pages/clasificaciones/clasificaciones.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { LoginComponent } from './pages/login/login.component';
import { IndexAdministradorComponent } from './pages/index-administrador/index-administrador.component';
import { IndexArbitroComponent } from './pages/index-arbitro/index-arbitro.component';
import { IndexCapitanComponent } from './pages/index-capitan/index-capitan.component';
import { IndexUsuarioComponent } from './pages/index-usuario/index-usuario.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'equipos', component: EquiposComponent },
  { path: 'jugadores', component: JugadoresComponent},
  { path: 'arbitros', component: ArbitrosComponent },
  { path: 'resultados', component: ResultadosComponent},
  { path: 'clasificaciones', component: ClasificacionesComponent},
  { path: 'contacto', component:ContactoComponent},
  { path: 'registro', component:RegistroComponent},
  { path: 'login', component:LoginComponent},
  { path: 'index-administrador', component: IndexAdministradorComponent },
  { path: 'index-arbitro', component: IndexArbitroComponent },
  { path: 'index-usuario', component: IndexUsuarioComponent },
  { path: 'index-capitan', component: IndexCapitanComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
