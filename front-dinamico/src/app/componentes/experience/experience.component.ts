import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Experience } from 'src/app/modelos/experience';
import { AuthService } from 'src/app/servicios/auth.service';
import { ExperienceService } from 'src/app/servicios/experience.service';
import { Campo } from '../item-editable/item-editable.component';

// Usa <app-item-editable>: acá solo quedan los campos, el back y la lista.
// "Nueva experiencia" ya no es una página aparte: se crea en el lugar.
@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
})
export class ExperienceComponent implements OnInit {
  public isLoggedIn$ = this.auth.isLoggedIn$;
  public experienceList: Experience[] = [];
  public adding = false;
  public nueva = this.vacia();

  public campos: Campo[] = [
    { clave: 'position', etiqueta: 'Puesto', requerido: true, ancho: 'col-md-6' },
    { clave: 'mode', etiqueta: 'Modalidad', ancho: 'col-md-6', placeholder: 'Remoto, presencial, híbrido…' },
    { clave: 'start', etiqueta: 'Desde', tipo: 'number', requerido: true, ancho: 'col-md-2', placeholder: '2020' },
    { clave: 'end', etiqueta: 'Hasta', tipo: 'number', ancho: 'col-md-2', placeholder: 'vacío = actual' },
    { clave: 'urlImage', etiqueta: 'URL del logo (opcional)', ancho: 'col-md-8', placeholder: 'https://...' },
  ];

  constructor(private exS: ExperienceService, private auth: AuthService) {}

  ngOnInit(): void {
    this.exS.getExperience().subscribe({
      next: (lista: Experience[]) => this.experienceList = lista,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  public startAdd(): void {
    this.nueva = this.vacia();
    this.adding = true;
  }

  public crear(e: Experience): void {
    this.exS.addExperience(this.cuerpo(e)).subscribe({
      next: (creada: Experience) => {
        this.experienceList = [...this.experienceList, creada];
        this.adding = false;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public actualizar(e: Experience): void {
    this.exS.updateExperience(e.id!, this.cuerpo(e)).subscribe({
      next: (nueva: Experience) => this.experienceList = this.experienceList.map(x => x.id === nueva.id ? nueva : x),
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public eliminar(e: Experience): void {
    this.exS.deleteExperience(e.id!).subscribe({
      next: () => this.experienceList = this.experienceList.filter(x => x.id !== e.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  // "Hasta" vacío viaja como 0 y se muestra como "actualidad".
  private vacia(): Experience {
    return new Experience('', '', '', null as any, null as any);
  }

  // Solo los campos que el back espera; el id va en la URL.
  private cuerpo(e: Experience): Experience {
    return new Experience(e.urlImage, e.position, e.mode, e.start, e.end);
  }
}
