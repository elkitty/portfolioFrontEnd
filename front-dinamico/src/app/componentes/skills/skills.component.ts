import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Skills } from 'src/app/modelos/skills';
import { AuthService } from 'src/app/servicios/auth.service';
import { SkillsService } from 'src/app/servicios/skills.service';
import { Campo } from '../item-editable/item-editable.component';

// Skills ya no tiene su propia lógica de editar: usa <app-item-editable>.
// Acá solo queda qué campos tiene, cómo hablar con el back y la lista.
@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  public isLoggedIn$ = this.auth.isLoggedIn$;
  public skillsList: Skills[] = [];
  public adding = false;
  public nueva = new Skills('', '', 50);

  public campos: Campo[] = [
    { clave: 'nombre', etiqueta: 'Nombre', requerido: true, placeholder: 'Angular' },
    { clave: 'foto', etiqueta: 'URL del logo (opcional)', placeholder: 'https://...' },
    { clave: 'porcentaje', etiqueta: 'Nivel (%)', tipo: 'number', requerido: true, min: 0, max: 100 },
  ];

  constructor(private skillsService: SkillsService, private auth: AuthService) { }

  ngOnInit(): void {
    this.skillsService.getSkills().subscribe({
      next: (lista: Skills[]) => this.skillsList = lista,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  public startAdd(): void {
    this.nueva = new Skills('', '', 50);
    this.adding = true;
  }

  public crear(skill: Skills): void {
    this.skillsService.addSkill(this.cuerpo(skill)).subscribe({
      next: (creada: Skills) => {
        this.skillsList = [...this.skillsList, creada];
        this.adding = false;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public actualizar(skill: Skills): void {
    this.skillsService.updateSkill(skill.id!, this.cuerpo(skill)).subscribe({
      next: (nueva: Skills) => this.skillsList = this.skillsList.map(s => s.id === nueva.id ? nueva : s),
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public eliminar(skill: Skills): void {
    this.skillsService.deleteSkill(skill.id!).subscribe({
      next: () => this.skillsList = this.skillsList.filter(s => s.id !== skill.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  public width(skill: Skills): string {
    return Math.max(0, Math.min(100, Number(skill.porcentaje) || 0)) + '%';
  }

  // Solo los campos que el back espera; el id va en la URL.
  private cuerpo(s: Skills): Skills {
    return new Skills(s.nombre, s.foto, s.porcentaje);
  }
}
