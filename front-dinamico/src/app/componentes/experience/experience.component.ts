import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Experience } from 'src/app/modelos/experience';
import { AuthService } from 'src/app/servicios/auth.service';
import { ExperienceService } from 'src/app/servicios/experience.service';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
})
export class ExperienceComponent implements OnInit {
  // Los botones de editar se ven solo con sesión iniciada.
  public isLoggedIn$ = this.auth.isLoggedIn$;

  public experienceList: Experience[] = [];

  // Editar en el lugar: se edita una copia (borrador), no el original.
  public editingId: number | null = null;
  public draft: Experience = new Experience('', '', '', 0, 0);

  constructor(private exS: ExperienceService, private auth: AuthService) {}

  ngOnInit(): void {
    this.loadExperience();
  }

  public loadExperience(): void {
    this.exS.getExperience().subscribe({
      next: (data: Experience[]) => this.experienceList = data,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  // Editar

  public startEdit(experience: Experience): void {
    this.editingId = experience.id!;
    this.draft = { ...experience };
  }

  public cancelEdit(): void {
    this.editingId = null;
  }

  public saveEdit(): void {
    const id = this.editingId!;
    const d = this.draft;
    const body = new Experience(d.urlImage, d.position, d.mode, Number(d.start), Number(d.end) || 0);
    this.exS.updateExperience(id, body).subscribe({
      next: (updated: Experience) => {
        this.experienceList = this.experienceList.map(e => e.id === id ? updated : e);
        this.editingId = null;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public isValid(e: Experience): boolean {
    return !!e.position?.trim() && !!e.start;
  }

  // Borrar

  public onDelete(experience: Experience): void {
    if (!confirm(`¿Borrar "${experience.position}"?`)) {
      return;
    }
    this.exS.deleteExperience(experience.id!).subscribe({
      next: () => this.experienceList = this.experienceList.filter(e => e.id !== experience.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }
}
