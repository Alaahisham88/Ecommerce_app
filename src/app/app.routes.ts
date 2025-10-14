import { Routes } from '@angular/router';
import { loggedInCheckGuard } from './core/guards/logged-in-check.guard';
import { isLoggedInGuard } from './core/guards/is-logged-in.guard';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./modules/auth/auth.routes').then((m) => m.AUTH_ROUTES),
    canActivate: [isLoggedInGuard],
  },
  {
    path: '',
    loadChildren: () =>
      import('./modules/user/users.routes').then((m) => m.USER_ROUTES),
    canActivate: [loggedInCheckGuard],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        (c) => c.NotFoundComponent
      ),
    title: 'Not Found',
  },
];
