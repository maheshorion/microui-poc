// projects/customer-app/src/app/entry.routes.ts
import { Routes } from '@angular/router';
import { RemoteEntryComponent } from './remote-entry/entry.component';

export const routes: Routes = [
  {
    path: '',
    component: RemoteEntryComponent,
  },
];
