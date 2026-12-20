import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Project } from 'src/app/modelos/project';
import { AuthService } from 'src/app/servicios/auth.service';
import { ProjectService } from 'src/app/servicios/project.service';
import { Campo } from '../item-editable/item-editable.component';

// Usa <app-item-editable>: acá solo quedan los campos, el back y la lista.
@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  public isLoggedIn$ = this.auth.isLoggedIn$;
  public projectList: Project[] = [];
  public adding = false;
  public nuevo = this.vacio();

  public campos: Campo[] = [
    { clave: 'name', etiqueta: 'Nombre', requerido: true, ancho: 'col-md-9' },
    { clave: 'year', etiqueta: 'Año', tipo: 'number', ancho: 'col-md-3', placeholder: '2026' },
    { clave: 'description', etiqueta: 'Descripción', tipo: 'textarea', ancho: 'col-12' },
    { clave: 'url', etiqueta: 'Link al repo o demo (opcional)', ancho: 'col-md-6', placeholder: 'https://github.com/...' },
    { clave: 'urlImage', etiqueta: 'URL de una imagen (opcional)', ancho: 'col-md-6', placeholder: 'https://...' },
  ];

  constructor(private projectService: ProjectService, private auth: AuthService) { }

  ngOnInit(): void {
    this.projectService.getProjects().subscribe({
      next: (lista: Project[]) => this.projectList = lista,
      error: (error: HttpErrorResponse) => console.error(error.message),
    });
  }

  public startAdd(): void {
    this.nuevo = this.vacio();
    this.adding = true;
  }

  public crear(p: Project): void {
    this.projectService.addProject(this.cuerpo(p)).subscribe({
      next: (creado: Project) => {
        this.projectList = [...this.projectList, creado];
        this.adding = false;
      },
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public actualizar(p: Project): void {
    this.projectService.updateProject(p.id!, this.cuerpo(p)).subscribe({
      next: (nuevo: Project) => this.projectList = this.projectList.map(x => x.id === nuevo.id ? nuevo : x),
      error: (error: HttpErrorResponse) => alert('No se pudo guardar: ' + error.message),
    });
  }

  public eliminar(p: Project): void {
    this.projectService.deleteProject(p.id!).subscribe({
      next: () => this.projectList = this.projectList.filter(x => x.id !== p.id),
      error: (error: HttpErrorResponse) => alert('No se pudo borrar: ' + error.message),
    });
  }

  private vacio(): Project {
    return new Project('', '', null as any, '', '');
  }

  // Solo los campos que el back espera; el id va en la URL.
  private cuerpo(p: Project): Project {
    return new Project(p.name, p.description, p.year, p.url, p.urlImage);
  }
}
