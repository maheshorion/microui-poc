// projects/customer-app/src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // root -> remote entry component so iframe shows the grid by default
  {
    path: '',
    loadComponent: () => import('./remote-entry/entry.component').then(m => m.RemoteEntryComponent)
  },
  // keep any other routes if needed
];
