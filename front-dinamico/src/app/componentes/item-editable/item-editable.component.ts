import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

// Un campo del formulario de edición.
export interface Campo {
  clave: string;                          // nombre del campo en el objeto: 'nombre', 'porcentaje'…
  etiqueta: string;                       // lo que se ve en el label
  tipo?: 'text' | 'number' | 'textarea';  // por defecto 'text'
  requerido?: boolean;
  min?: number;
  max?: number;
  placeholder?: string;
  minLargo?: number;                      // mínimo de caracteres
  patron?: string;                        // expresión regular que tiene que cumplir
  mensajePatron?: string;                 // qué decir si no la cumple
  ancho?: string;                         // clase de Bootstrap, ej. 'col-md-6'; por defecto 'col-md'
}

// La "máquina de editar" que se escribe una sola vez:
// - @Input: qué ítem mostrar, qué campos tiene y si hay sesión.
// - <ng-content>: cómo se ve el ítem; lo decide cada sección.
// - @Output: avisa "guardaron esto" o "borraron esto". No llama al back.
@Component({
  selector: 'app-item-editable',
  templateUrl: './item-editable.component.html',
})
export class ItemEditableComponent implements OnInit {
  @Input() item: any;
  @Input() campos: Campo[] = [];
  @Input() puedeEditar: boolean | null = false;
  // Para "crear": el ítem vacío arranca directamente en el formulario.
  @Input() empezarEditando = false;
  // Texto para la confirmación de borrado, ej. el nombre de la skill.
  @Input() nombre = '';
  // Datos personales no se borran: ahí no se muestra el tacho.
  @Input() puedeBorrar = true;

  @Output() guardar = new EventEmitter<any>();
  @Output() borrar = new EventEmitter<any>();
  @Output() cancelado = new EventEmitter<void>();

  editando = false;
  borrador: any = {};
  // Campos que la persona ya tocó: recién ahí se muestra su error.
  tocados: { [clave: string]: boolean } = {};
  intentoGuardar = false;
  // Id único por instancia, para que los <label for> no choquen entre ítems.
  readonly uid = 'ie' + Math.random().toString(36).slice(2, 8);

  ngOnInit(): void {
    if (this.empezarEditando) {
      this.empezar();
    }
  }

  // Se edita una copia: si cancelás, el original queda como estaba.
  empezar(): void {
    this.borrador = { ...this.item };
    this.tocados = {};
    this.intentoGuardar = false;
    this.editando = true;
  }

  cancelar(): void {
    this.editando = false;
    this.cancelado.emit();
  }

  confirmar(): void {
    if (!this.esValido()) {
      // Mostrar todos los errores, no solo los de los campos tocados.
      this.intentoGuardar = true;
      return;
    }
    // Los campos numéricos viajan como número, no como texto.
    const valor = { ...this.borrador };
    for (const c of this.campos) {
      if (c.tipo === 'number') {
        valor[c.clave] = Number(valor[c.clave]) || 0;
      }
    }
    this.guardar.emit(valor);
    this.editando = false;
  }

  pedirBorrar(): void {
    if (confirm(`¿Borrar "${this.nombre}"?`)) {
      this.borrar.emit(this.item);
    }
  }

  esValido(): boolean {
    return this.campos.every(c => !this.error(c));
  }

  // El mensaje de lo que está mal en ese campo, o '' si está bien.
  error(c: Campo): string {
    const v = this.borrador[c.clave];
    const vacio = v === null || v === undefined || String(v).trim() === '';
    if (vacio) {
      return c.requerido ? 'Este campo es obligatorio.' : '';
    }
    if (c.tipo === 'number') {
      const n = Number(v);
      if (c.min !== undefined && n < c.min) {
        return `Tiene que ser ${c.min} o más.`;
      }
      if (c.max !== undefined && n > c.max) {
        return `Tiene que ser ${c.max} o menos.`;
      }
    }
    if (c.minLargo && String(v).trim().length < c.minLargo) {
      return `Tiene que tener al menos ${c.minLargo} caracteres.`;
    }
    if (c.patron && !new RegExp(c.patron).test(String(v))) {
      return c.mensajePatron || 'El formato no es válido.';
    }
    return '';
  }

  // Se muestra el error si ya tocaron el campo o si intentaron guardar.
  mostrarError(c: Campo): boolean {
    return (this.tocados[c.clave] || this.intentoGuardar) && !!this.error(c);
  }

}
