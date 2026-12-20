import { Component } from '@angular/core';
import { AuthService } from 'src/app/servicios/auth.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {
  public isLoggedIn$ = this.auth.isLoggedIn$;

  constructor(private auth: AuthService) { }

  public logout(): void {
    this.auth.logout();
  }
}
