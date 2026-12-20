import { Component, HostListener, Input } from '@angular/core';
import { Persona } from 'src/app/modelos/persona';
import { AuthService } from 'src/app/servicios/auth.service';

// Barra lateral del diseño iPortfolio. En pantallas chicas se esconde
// y se abre con el botón redondo de arriba a la derecha (sin jQuery).
@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {
  @Input() persona: Persona | null = null;

  public isLoggedIn$ = this.auth.isLoggedIn$;
  public abierta = window.innerWidth >= 1200;

  public secciones = [
    { id: 'inicio', texto: 'Inicio', icono: 'bi-house-door' },
    { id: 'sobre-mi', texto: 'Sobre mí', icono: 'bi-person' },
    { id: 'trayectoria', texto: 'Trayectoria', icono: 'bi-file-earmark-text' },
    { id: 'skills', texto: 'Skills', icono: 'bi-bar-chart' },
    { id: 'projects', texto: 'Proyectos', icono: 'bi-code-slash' },
  ];

  constructor(private auth: AuthService) { }

  @HostListener('window:resize')
  onResize(): void {
    this.abierta = window.innerWidth >= 1200;
  }

  public alternar(): void {
    this.abierta = !this.abierta;
  }

  // Baja hasta la sección y, en el celular, cierra la barra.
  public ir(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (window.innerWidth < 1200) {
      this.abierta = false;
    }
  }

  public logout(): void {
    this.auth.logout();
  }
}
