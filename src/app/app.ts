import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
})
export class App {
  private router = inject(Router);

  hasLayout(): boolean {
    const authPages = ['/login', '/register', '/reset-password'];
    return !authPages.includes(this.router.url);
  }
}
