import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Persona } from 'src/app/modelos/persona';
import { PersonaService } from 'src/app/servicios/persona.service';
import { AuthService } from 'src/app/servicios/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  persona: any;
  form!: FormGroup;
  // Los botones de editar se ven solo con sesión iniciada.
  usuarioAutenticado$ = this.auth.isLoggedIn$;
  // Resumen de qué campos están mal, para mostrar arriba del botón Guardar.
  errorResumen = '';

  // Nombre de cada campo tal como se ve en el formulario.
  private readonly etiquetas: { [campo: string]: string } = {
    fullName: 'Nombre',
    position: 'Posición',
    location: 'Residencia',
    urlImage: 'URL foto de perfil',
    about: 'Acerca de mí',
  };

  constructor(private pServ: PersonaService, private fBuilder: FormBuilder, private auth: AuthService)
{
    this.form = this.fBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(5)]],
      position: ['', [Validators.required]],
      location: ['', [Validators.required]],
      urlImage: ['https://', [Validators.required, Validators.pattern('https?://.+')],],
      about: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.pServ.obtenerDatosPersona().subscribe((data) => {
      // console.log(data);
      this.persona = data;
    });
  }

  guardarEditPersona(): void {
    if (this.form.valid) {
      let fullName = this.form.controls['fullName'].value;
      let position = this.form.controls['position'].value;
      let location = this.form.controls['location'].value;
      let urlImage = this.form.controls['urlImage'].value;
      let about = this.form.controls['about'].value;

      let editarPersona = new Persona(fullName, position, location, urlImage, about);

      this.pServ.editarDatosPersona(this.form.value).subscribe((data) => {
          this.persona = editarPersona;
          this.errorResumen = '';
          this.form.reset();
          document.getElementById('cerrarEditPersona_Info')?.click();
        },
        (error) => {
          alert('Ups, no se puedo actualizar. Por favor intentá nuevamente');
        }
      );
    } else {
      this.form.markAllAsTouched();
      const malos = Object.keys(this.etiquetas).filter(c => this.form.get(c)?.invalid);
      this.errorResumen = 'Revisá: ' + malos.map(c => this.etiquetas[c]).join(', ') + '.';
    }
  }

  // true si el campo está mal y ya lo tocaron (o se intentó guardar).
  invalido(campo: string): boolean {
    const c = this.form.get(campo);
    return !!c && c.invalid && (c.dirty || c.touched);
  }

  // El mensaje concreto de lo que está mal en ese campo.
  mensajeError(campo: string): string {
    const errores = this.form.get(campo)?.errors;
    if (!errores) {
      return '';
    }
    if (errores['required']) {
      return 'Este campo es obligatorio.';
    }
    if (errores['minlength']) {
      return `Tiene que tener al menos ${errores['minlength'].requiredLength} caracteres.`;
    }
    if (errores['pattern'] && campo === 'urlImage') {
      return 'Tiene que ser una dirección web que empiece con http:// o https://';
    }
    return 'Revisá este campo.';
  }

  mostrarPlaceholderEditPersonaInfo() {
    this.errorResumen = '';
    this.form.markAsUntouched();
    this.form.get('fullName')?.setValue(this.persona.fullName);
    this.form.get('position')?.setValue(this.persona.position);
    this.form.get('location')?.setValue(this.persona.location);
    this.form.get('urlImage')?.setValue(this.persona.urlImage);
    this.form.get('about')?.setValue(this.persona.about);
  }

  get fullName() {
    return this.form.get('fullName');
  }
}
