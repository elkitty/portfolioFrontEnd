import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Education } from 'src/app/modelos/education';
import { AuthService } from 'src/app/servicios/auth.service';
import { EducationService } from 'src/app/servicios/education.service';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css'],
})
export class EducationComponent implements OnInit {
  // Los botones de editar se ven solo con sesión iniciada.
  public isLoggedIn$ = this.auth.isLoggedIn$;

  public educationList: Education[] = [];

  // Editar en el lugar: se edita una copia (borrador), no el original.
  public editingId: number | null = null;
  public draft: Education = this.empty();

  public adding = false;
  public newEducation: Education = this.empty();

  constructor(private educationService: EducationService, private auth: AuthService) {}

  ngOnInit(): void {
    this.getEducation();
  }

  public getEducation(): void {
    this.educationService.getEducation().subscribe({
      next: (response: Education[]) => this.educationList = response,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  // Crear

  public startAdd(): void {
    this.newEducation = this.empty();
    this.adding = true;
  }

  public cancelAdd(): void {
    this.adding = false;
  }

  public saveNew(): void {
    this.educationService.addEducation(this.toBody(this.newEducation)).subscribe({
      next: () => {
        this.adding = false;
        this.getEducation();
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  // Editar

  public startEdit(education: Education): void {
    this.editingId = education.id!;
    this.draft = { ...education };
  }

  public cancelEdit(): void {
    this.editingId = null;
  }

  public saveEdit(): void {
    const id = this.editingId!;
    this.educationService.updateEducation(id, this.toBody(this.draft)).subscribe({
      next: (updated: Education) => {
        this.educationList = this.educationList.map(e => e.id === id ? updated : e);
        this.editingId = null;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  // Borrar

  public onDelete(education: Education): void {
    if (!confirm(`¿Borrar "${education.title}" de ${education.school}?`)) {
      return;
    }
    this.educationService.deleteEducation(education.id!).subscribe({
      next: () => this.educationList = this.educationList.filter(e => e.id !== education.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  public isValid(e: Education): boolean {
    return !!e.school?.trim() && !!e.title?.trim() && !!e.start;
  }

  // "Hasta" vacío viaja como 0 y se muestra como "actualidad".
  private empty(): Education {
    return new Education('', '', '', null as any, null as any);
  }

  // Solo los campos que el back espera; el id va en la URL.
  private toBody(e: Education): Education {
    return new Education(e.school, e.urlImage, e.title, Number(e.start), Number(e.end) || 0);
  }
}
