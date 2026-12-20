import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Project } from 'src/app/modelos/project';
import { AuthService } from 'src/app/servicios/auth.service';
import { ProjectService } from 'src/app/servicios/project.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  // Los botones de editar se ven solo con sesión iniciada.
  public isLoggedIn$ = this.auth.isLoggedIn$;

  public projectList: Project[] = [];

  // Editar en el lugar: se edita una copia (borrador), no el original.
  public editingId: number | null = null;
  public draft: Project = this.empty();

  public adding = false;
  public newProject: Project = this.empty();

  constructor(private projectService: ProjectService, private auth: AuthService) { }

  ngOnInit(): void {
    this.getProjects();
  }

  public getProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (response: Project[]) => this.projectList = response,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  // Crear

  public startAdd(): void {
    this.newProject = this.empty();
    this.adding = true;
  }

  public cancelAdd(): void {
    this.adding = false;
  }

  public saveNew(): void {
    this.projectService.addProject(this.toBody(this.newProject)).subscribe({
      next: () => {
        this.adding = false;
        this.getProjects();
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  // Editar

  public startEdit(project: Project): void {
    this.editingId = project.id!;
    this.draft = { ...project };
  }

  public cancelEdit(): void {
    this.editingId = null;
  }

  public saveEdit(): void {
    const id = this.editingId!;
    this.projectService.updateProject(id, this.toBody(this.draft)).subscribe({
      next: (updated: Project) => {
        this.projectList = this.projectList.map(p => p.id === id ? updated : p);
        this.editingId = null;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  // Borrar

  public onDelete(project: Project): void {
    if (!confirm(`¿Borrar "${project.name}"?`)) {
      return;
    }
    this.projectService.deleteProject(project.id!).subscribe({
      next: () => this.projectList = this.projectList.filter(p => p.id !== project.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  public isValid(p: Project): boolean {
    return !!p.name?.trim();
  }

  private empty(): Project {
    return new Project('', '', null as any, '', '');
  }

  // Solo los campos que el back espera; el id va en la URL. Año vacío = 0.
  private toBody(p: Project): Project {
    return new Project(p.name, p.description, Number(p.year) || 0, p.url, p.urlImage);
  }
}
