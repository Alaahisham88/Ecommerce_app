import { Routes } from '@angular/router';

export const ALLORDERS_ROUTES: Routes = [
  {
    path: 'allorders',
    loadComponent: () =>
      import('./page/all-orders/all-orders.component').then(
        (c) => c.AllOrdersComponent
      ),
    title: 'All Orders',
  },
];
