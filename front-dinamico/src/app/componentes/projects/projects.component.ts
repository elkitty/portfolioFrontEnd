import { AuthService } from 'src/app/servicios/auth.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  // Los botones de editar se ven solo con sesión iniciada.
  public isLoggedIn$ = this.auth.isLoggedIn$;

  constructor(private auth: AuthService) { }

  ngOnInit(): void {
  }

}
