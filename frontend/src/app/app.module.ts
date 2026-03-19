import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { ResultadosComponent } from './pages/resultados/resultados.component';
import { ClasificacionesComponent } from './pages/clasificaciones/clasificaciones.component';
import { EquiposComponent } from './pages/equipos/equipos.component';
import { ArbitrosComponent } from './pages/arbitros/arbitros.component';
import { JugadoresComponent } from './pages/jugadores/jugadores.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { IndexAdministradorComponent } from './pages/index-administrador/index-administrador.component';
import { IndexArbitroComponent } from './pages/index-arbitro/index-arbitro.component';
import { IndexUsuarioComponent } from './pages/index-usuario/index-usuario.component';
import { IndexCapitanComponent } from './pages/index-capitan/index-capitan.component';
import { provideHttpClient } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ResultadosComponent,
    ClasificacionesComponent,
    EquiposComponent,
    ArbitrosComponent,
    JugadoresComponent,
    ContactoComponent,
    LoginComponent,
    RegistroComponent,
    IndexAdministradorComponent,
    IndexArbitroComponent,
    IndexUsuarioComponent,
    IndexCapitanComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule { }
