import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AuthService } from '../servicios/auth.service';

// Agrega el token a cada petición al back. Si el back la rechaza por falta de
// permiso (401/403) con un token puesto, la sesión ya no sirve: se cierra y
// se vuelve al login.
@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private auth: AuthService, private router: Router) { }

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = this.auth.getToken();
    const isApi = req.url.startsWith(environment.apiBaseUrl);
    const isLogin = req.url === `${environment.apiBaseUrl}/login`;

    if (token && isApi && !isLogin) {
      req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
    }

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (isApi && !isLogin && (error.status === 401 || error.status === 403)) {
          this.auth.logout();
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      })
    );
  }
}
