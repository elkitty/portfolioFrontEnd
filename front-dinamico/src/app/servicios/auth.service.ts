import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

const TOKEN_KEY = 'portfolio_token';

// Guarda el token que devuelve POST /login y avisa si hay sesión o no.
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiServerUrl = environment.apiBaseUrl;
  private loggedIn = new BehaviorSubject<boolean>(this.hasValidToken());

  // Los componentes se suscriben para mostrar u ocultar los botones de editar.
  public readonly isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient) { }

  // El back responde 200 con el token en la cabecera Authorization ("Bearer ...").
  public login(email: string, password: string): Observable<void> {
    return this.http.post(`${this.apiServerUrl}/login`, { email, password }, { observe: 'response', responseType: 'text' })
      .pipe(map((res: HttpResponse<string>) => {
        const header = res.headers.get('Authorization');
        if (!header || !header.startsWith('Bearer ')) {
          throw new Error('El back no devolvió el token');
        }
        localStorage.setItem(TOKEN_KEY, header.substring('Bearer '.length));
        this.loggedIn.next(true);
      }));
  }

  public logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.loggedIn.next(false);
  }

  public getToken(): string | null {
    return this.hasValidToken() ? localStorage.getItem(TOKEN_KEY) : null;
  }

  public isLoggedIn(): boolean {
    return this.loggedIn.value;
  }

  // Un JWT vencido no sirve: el back lo ignora y responde 403.
  private hasValidToken(): boolean {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      return false;
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return !payload.exp || payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }
}
