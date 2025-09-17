// projects/container-app/src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { IframeRemoteComponent } from './iframe-remote.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },

  // direct dev preview route (full-screen iframe)
  { path: 'dev-remote/:remote', loadComponent: () => import('./iframe-remote.component').then(m => m.IframeRemoteComponent) },

  { path: '**', redirectTo: 'home' }
];
