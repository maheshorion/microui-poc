// projects/order-app/src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./remote-entry/entry.component').then(m => m.RemoteOrderComponent)
  }
];
