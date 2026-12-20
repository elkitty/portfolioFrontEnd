import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Persona } from 'src/app/modelos/persona';
import { AuthService } from 'src/app/servicios/auth.service';
import { PersonaService } from 'src/app/servicios/persona.service';
import { Campo } from '../item-editable/item-editable.component';

// Datos personales: se editan en el lugar con <app-item-editable>, igual que
// el resto del portfolio (antes era un modal de Bootstrap manejado con jQuery).
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  persona: Persona | null = null;
  usuarioAutenticado$ = this.auth.isLoggedIn$;

  campos: Campo[] = [
    { clave: 'fullName', etiqueta: 'Nombre', requerido: true, minLargo: 3, ancho: 'col-md-6' },
    { clave: 'position', etiqueta: 'Posición', requerido: true, ancho: 'col-md-6' },
    { clave: 'location', etiqueta: 'Residencia', requerido: true, ancho: 'col-md-6' },
    { clave: 'urlImage', etiqueta: 'URL foto de perfil', requerido: true, ancho: 'col-md-6', placeholder: 'https://...',
      patron: '^https?://.+', mensajePatron: 'Tiene que ser una dirección web que empiece con http:// o https://' },
    { clave: 'about', etiqueta: 'Acerca de mí', tipo: 'textarea', requerido: true, ancho: 'col-12' },
  ];

  constructor(private pServ: PersonaService, private auth: AuthService) {}

  ngOnInit(): void {
    this.pServ.obtenerDatosPersona().subscribe((data) => this.persona = data);
  }

  guardar(p: Persona): void {
    const datos = new Persona(p.fullName, p.position, p.location, p.urlImage, p.about);
    this.pServ.editarDatosPersona(datos).subscribe({
      next: () => this.persona = { ...this.persona!, ...datos },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }
}
