import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'customer-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- Only routes for Customer App -->
    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}
