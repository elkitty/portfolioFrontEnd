import { Component, OnInit } from '@angular/core';
import { Persona } from 'src/app/modelos/persona';
import { PersonaService } from 'src/app/servicios/persona.service';

// Diseño iPortfolio (el de Burgos): barra lateral fija + secciones a la derecha.
// Como en el front de Burgos, el padre pide la persona una sola vez
// y se la pasa a la barra lateral y a la portada con @Input.
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  persona: Persona | null = null;

  constructor(private pServ: PersonaService) { }

  ngOnInit(): void {
    this.pServ.obtenerDatosPersona().subscribe((data) => this.persona = data);
  }
}
