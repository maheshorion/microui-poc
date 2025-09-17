// projects/container-app/src/app/app.ts
import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, RouterOutlet],
  template: `
    <app-header *ngIf="headerVisible"></app-header>
    <div class="app-body" [class.fullscreen]="!headerVisible">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    `
      :host { display:block; min-height:100vh; }
      .app-body { margin-top:56px; margin-left:200px; } /* leave room for left nav */
      .app-body.fullscreen { margin-top:0; margin-left:0; }
      @media(max-width:800px) {
        .app-body { margin-left:0; }
      }
    `
  ]
})
export class App {
  private router = inject(Router);
  headerVisible = true;

  constructor() {
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        this.headerVisible = !e.urlAfterRedirects.startsWith('/dev-remote/');
      }
    });
    const url = this.router.url ?? '/';
    this.headerVisible = !url.startsWith('/dev-remote/');
  }
}
