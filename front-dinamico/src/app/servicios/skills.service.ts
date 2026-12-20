import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Skills } from '../modelos/skills';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {
  private apiServerUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  public getSkills(): Observable<Skills[]> {
    return this.http.get<Skills[]>(`${this.apiServerUrl}/skills/all`);
  }

  public addSkill(skill: Skills): Observable<Skills> {
    return this.http.post<Skills>(`${this.apiServerUrl}/skills/add`, skill);
  }

  // PUT /skills/update/{id}: el id va en la URL, así el back edita esa fila y no crea otra.
  public updateSkill(id: number, skill: Skills): Observable<Skills> {
    return this.http.put<Skills>(`${this.apiServerUrl}/skills/update/${id}`, skill);
  }

  public deleteSkill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiServerUrl}/skills/delete/${id}`);
  }
}
