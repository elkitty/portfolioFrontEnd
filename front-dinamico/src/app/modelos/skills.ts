// Los nombres de los campos son los mismos que en el back (Skill.java).
export class Skills {
  id?: number;
  nombre: string;
  foto: string;
  porcentaje: number;

  constructor(nombre: string, foto: string, porcentaje: number, id?: number) {
    this.id = id;
    this.nombre = nombre;
    this.foto = foto;
    this.porcentaje = porcentaje;
  }
}
