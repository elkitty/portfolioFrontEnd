// Los nombres de los campos son los mismos que en el back (Education.java).
export class Education {
  id?: number;
  school: string;
  urlImage: string;
  title: string;
  start: number;
  end: number;

  constructor(school: string, urlImage: string, title: string, start: number, end: number, id?: number) {
    this.id = id;
    this.school = school;
    this.urlImage = urlImage;
    this.title = title;
    this.start = start;
    this.end = end;
  }
}
