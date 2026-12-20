import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Project } from '../modelos/project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private apiServerUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  public getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiServerUrl}/projects/all`);
  }

  public addProject(project: Project): Observable<Project> {
    return this.http.post<Project>(`${this.apiServerUrl}/projects/add`, project);
  }

  // PUT /projects/update/{id}: el id va en la URL, así el back edita esa fila y no crea otra.
  public updateProject(id: number, project: Project): Observable<Project> {
    return this.http.put<Project>(`${this.apiServerUrl}/projects/update/${id}`, project);
  }

  public deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiServerUrl}/projects/delete/${id}`);
  }
}
