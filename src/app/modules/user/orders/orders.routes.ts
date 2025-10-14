import { Routes } from '@angular/router';

export const ORDER_ROUTES: Routes = [
  {
    path: 'checkout/:id',
    loadComponent: () =>
      import('./pages/checkout/checkout.component').then(
        (c) => c.CheckoutComponent
      ),
    title: 'checkout',
  },
];
