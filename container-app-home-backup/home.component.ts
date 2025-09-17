// projects/container-app/src/app/home.component.ts
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h1>Container (Shell)</h1>
    <nav style="display:flex; gap:12px; margin:12px 0">
      <a routerLink="/customer">Customer (Remote)</a>
      <a routerLink="/order">Order (Remote)</a>
    </nav>

    <!-- make sure this is a full element, not a self-closing tag -->
    <router-outlet></router-outlet>
  `
})
export class HomeComponent {}
