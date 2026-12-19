// Los nombres de los campos son los mismos que en el back (Experience.java).
// Si no coinciden, el back responde 200 pero Angular muestra todo vacío.
export class Experience {
  id?: number;
  urlImage: string;
  position: string;
  mode: string;
  start: number;
  end: number;

  constructor(urlImage: string, position: string, mode: string, start: number, end: number) {
    this.urlImage = urlImage;
    this.position = position;
    this.mode = mode;
    this.start = start;
    this.end = end;
  }
}
