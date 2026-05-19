import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../modules/auth/services/auth.service';

export const authHeaderInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  // Skip token logic during SSR
  if (typeof window === 'undefined') {
    return next(req);
  }

  const token = authService.getToken();

  if (
    req.url.includes('cart') ||
    req.url.includes('order') ||
    req.url.includes('wishlist')
  ) {
    if (token) {
      req = req.clone({
        setHeaders: {
          token,
        },
      });
    }
  }

  return next(req);
};
