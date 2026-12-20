import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from 'src/app/servicios/auth.service';
import { Component, OnInit } from '@angular/core';
import { Skills } from 'src/app/modelos/skills';
import { SkillsService } from 'src/app/servicios/skills.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  // Los botones de editar se ven solo con sesión iniciada.
  public isLoggedIn$ = this.auth.isLoggedIn$;
  public skillsList: Skills[] = [];

  // Editar en el lugar: se edita una copia (borrador), no el original.
  // Cancelar solo descarta el borrador; Guardar manda el borrador al back.
  public editingId: number | null = null;
  public draft: Skills = this.emptySkill();

  public adding = false;
  public newSkill: Skills = this.emptySkill();

  constructor(private skillsService: SkillsService, private auth: AuthService) { }

  ngOnInit(): void {
    this.getSkills();
  }

  public getSkills(): void {
    this.skillsService.getSkills().subscribe({
      next: (response: Skills[]) => this.skillsList = response,
      error: (error: HttpErrorResponse) => alert(error.message),
    });
  }

  // Ver

  public width(skill: Skills): string {
    const p = Math.max(0, Math.min(100, Number(skill.porcentaje) || 0));
    return p + '%';
  }

  // Crear

  public startAdd(): void {
    this.newSkill = this.emptySkill();
    this.adding = true;
  }

  public cancelAdd(): void {
    this.adding = false;
  }

  public saveNew(): void {
    this.skillsService.addSkill(this.toBody(this.newSkill)).subscribe({
      next: () => {
        this.adding = false;
        this.getSkills();
      },
      error: (error: HttpErrorResponse) => alert(error.message),
    });
  }

  // Editar

  public startEdit(skill: Skills): void {
    this.editingId = skill.id!;
    this.draft = { ...skill };
  }

  public cancelEdit(): void {
    this.editingId = null;
  }

  public saveEdit(): void {
    const id = this.editingId!;
    this.skillsService.updateSkill(id, this.toBody(this.draft)).subscribe({
      next: (updated: Skills) => {
        this.skillsList = this.skillsList.map(s => s.id === id ? updated : s);
        this.editingId = null;
      },
      error: (error: HttpErrorResponse) => alert(error.message),
    });
  }

  // Borrar

  public onDelete(skill: Skills): void {
    if (!confirm(`¿Borrar "${skill.nombre}"?`)) {
      return;
    }
    this.skillsService.deleteSkill(skill.id!).subscribe({
      next: () => this.skillsList = this.skillsList.filter(s => s.id !== skill.id),
      error: (error: HttpErrorResponse) => alert(error.message),
    });
  }

  // Los campos usan una plantilla compartida, así que la validación va acá.
  public isValid(skill: Skills): boolean {
    const p = Number(skill.porcentaje);
    return !!skill.nombre?.trim() && skill.porcentaje !== null && p >= 0 && p <= 100;
  }

  private emptySkill(): Skills {
    return new Skills('', '', 50);
  }

  // Solo los campos que el back espera; el id va en la URL.
  private toBody(skill: Skills): Skills {
    return new Skills(skill.nombre, skill.foto, Number(skill.porcentaje));
  }
}
