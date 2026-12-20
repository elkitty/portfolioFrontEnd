// Los nombres de los campos son los mismos que en el back (Project.java).
export class Project {
  id?: number;
  name: string;
  description: string;
  year: number;
  url: string;
  urlImage: string;

  constructor(name: string, description: string, year: number, url: string, urlImage: string, id?: number) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.year = year;
    this.url = url;
    this.urlImage = urlImage;
  }
}
