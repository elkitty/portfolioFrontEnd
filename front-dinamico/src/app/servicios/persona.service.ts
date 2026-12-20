import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Persona } from 'src/app/modelos/persona';
import { environment } from 'src/environments/environment';
import { tap } from 'rxjs/operators';

// El portfolio es de una sola persona: la 1.
const PERSONA_ID = 1;

@Injectable({
  providedIn: 'root'
})
export class PersonaService {
  private apiServerUrl=environment.apiBaseUrl;

  private _refresh$ = new Subject<void>();

  constructor(private http:HttpClient) { }

  get refres$(){
    return this._refresh$;
  }

  obtenerDatosPersona(): Observable<Persona> {
    return this.http.get<Persona>(`${this.apiServerUrl}/persona/${PERSONA_ID}`);
  }

  editarDatosPersona(persona:Persona): Observable<any> {
    return this.http.put<Persona>(`${this.apiServerUrl}/persona/${PERSONA_ID}`, persona);
  }

  agregarPersona(persona:Persona): Observable<any> {
    return this.http.put<Persona>(`${this.apiServerUrl}/persona/${PERSONA_ID}`, persona)
    .pipe(
      tap(() => {
        this._refresh$.next();
      })
    )
  }

  obtenerDatosPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(`${this.apiServerUrl}/persona`);
  }

  public deletePersona(id : any):Observable<void> {
    return this.http.delete<void>(`${this.apiServerUrl}/persona/${id}`);
  }
}



