import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'order-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- Only routes for Order App -->
    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}
