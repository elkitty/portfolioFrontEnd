import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Education } from 'src/app/modelos/education';
import { AuthService } from 'src/app/servicios/auth.service';
import { EducationService } from 'src/app/servicios/education.service';
import { Campo } from '../item-editable/item-editable.component';

// Usa <app-item-editable>: acá solo quedan los campos, el back y la lista.
@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css'],
})
export class EducationComponent implements OnInit {
  public isLoggedIn$ = this.auth.isLoggedIn$;
  public educationList: Education[] = [];
  public adding = false;
  public nueva = this.vacia();

  public campos: Campo[] = [
    { clave: 'school', etiqueta: 'Institución', requerido: true, ancho: 'col-md-6', placeholder: 'Universidad de Buenos Aires' },
    { clave: 'title', etiqueta: 'Título', requerido: true, ancho: 'col-md-6' },
    { clave: 'start', etiqueta: 'Desde', tipo: 'number', requerido: true, ancho: 'col-md-2', placeholder: '2020' },
    { clave: 'end', etiqueta: 'Hasta', tipo: 'number', ancho: 'col-md-2', placeholder: 'vacío = actual' },
    { clave: 'urlImage', etiqueta: 'URL del logo (opcional)', ancho: 'col-md-8', placeholder: 'https://...' },
  ];

  constructor(private educationService: EducationService, private auth: AuthService) {}

  ngOnInit(): void {
    this.educationService.getEducation().subscribe({
      next: (lista: Education[]) => this.educationList = lista,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  public startAdd(): void {
    this.nueva = this.vacia();
    this.adding = true;
  }

  public crear(e: Education): void {
    this.educationService.addEducation(this.cuerpo(e)).subscribe({
      next: (creada: Education) => {
        this.educationList = [...this.educationList, creada];
        this.adding = false;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public actualizar(e: Education): void {
    this.educationService.updateEducation(e.id!, this.cuerpo(e)).subscribe({
      next: (nueva: Education) => this.educationList = this.educationList.map(x => x.id === nueva.id ? nueva : x),
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public eliminar(e: Education): void {
    this.educationService.deleteEducation(e.id!).subscribe({
      next: () => this.educationList = this.educationList.filter(x => x.id !== e.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  // "Hasta" vacío viaja como 0 y se muestra como "actualidad".
  private vacia(): Education {
    return new Education('', '', '', null as any, null as any);
  }

  // Solo los campos que el back espera; el id va en la URL.
  private cuerpo(e: Education): Education {
    return new Education(e.school, e.urlImage, e.title, e.start, e.end);
  }
}
