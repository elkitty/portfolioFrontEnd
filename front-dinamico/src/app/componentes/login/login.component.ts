import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/servicios/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  public form: FormGroup;
  public error = '';
  public sending = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  public onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.error = '';
    this.sending = true;
    const { email, password } = this.form.value;
    this.auth.login(email, password).subscribe({
      next: () => {
        this.sending = false;
        this.router.navigate(['/']);
      },
      error: (err: HttpErrorResponse | Error) => {
        this.sending = false;
        // status 0: no hubo respuesta (back apagado o CORS). 401/403: datos incorrectos.
        this.error = err instanceof HttpErrorResponse && (err.status === 401 || err.status === 403)
          ? 'Email o contraseña incorrectos.'
          : 'No se pudo iniciar sesión. ¿Está corriendo el back?';
      },
    });
  }
}
