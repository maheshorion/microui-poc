import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'container-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- Just render child routes, no welcome banner -->
    <router-outlet></router-outlet>
  `,
})
export class AppComponent {}
