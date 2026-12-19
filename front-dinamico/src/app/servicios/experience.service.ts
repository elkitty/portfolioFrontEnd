import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Experience } from '../modelos/experience';


@Injectable({
  providedIn: 'root'
})
export class ExperienceService {
  private apiServerUrl=environment.apiBaseUrl;

  constructor(private http:HttpClient) { }

  public getExperience():Observable<Experience[]> {
    return this.http.get<Experience[]>(`${this.apiServerUrl}/experience/all`);
  }

  // POST /experience/add con el dato del formulario (experience, en minúscula).
  public addExperience(experience : Experience):Observable<Experience> {
    return this.http.post<Experience>(`${this.apiServerUrl}/experience/add`, experience);
  }

  // PUT /experience/{id}: el id va en la URL, así el back edita esa fila y no crea otra.
  public updateExperience(id : number, experience : Experience):Observable<Experience> {
    return this.http.put<Experience>(`${this.apiServerUrl}/experience/${id}`, experience);
  }

  public deleteExperience(id : number):Observable<void> {
    return this.http.delete<void>(`${this.apiServerUrl}/experience/${id}`);
  }
}
