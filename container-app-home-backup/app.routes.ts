import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () => import('./home.component').then(m => m.HomeComponent),
  },

  // Development helper: load a remote via an iframe (serve-original)
  // Usage: /dev-remote/customer  -> loads http://localhost:4201 inside an iframe
  //        /dev-remote/order     -> loads http://localhost:4202 inside an iframe
  // Requires the standalone iframe component + safe-url pipe:
  //   projects/container-app/src/app/iframe-remote.component.ts
  //   projects/container-app/src/app/safe-url.pipe.ts
  {
    path: 'dev-remote/:remote',
    loadComponent: () =>
      import('./iframe-remote.component').then(m => m.IframeRemoteComponent),
  },

  // Load by remoteName + exposed key (module federation in normal dev/production)
  {
    path: 'customer',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'customer-app',
        exposedModule: './routes',
      }).then((m) => m.routes),
  },
  {
    path: 'order',
    loadChildren: () =>
      loadRemoteModule({
        remoteName: 'order-app',
        exposedModule: './routes',
      }).then((m) => m.routes),
  },

  { path: '**', redirectTo: 'home' },
];
