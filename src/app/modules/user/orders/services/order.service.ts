import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly authService = inject(AuthService);
  constructor(private http: HttpClient) {}

  createOrder(
    cartId: string,
    shippingAddress: { details: string; phone: string; city: string }
  ): Observable<any> {
    const returnUrl = '?url=http://localhost:4200';

    return this.http.post(
      environment.apiUrl + 'orders/checkout-session/' + cartId + returnUrl,
      {
        shippingAddress,
      }
    );
  }

  getUserOrders(): Observable<any> {
    const token = this.authService.getToken() || '';
    return this.http.get(environment.apiUrl + 'orders', {
      headers: {
        token: token,
        Authorization: token ? `Bearer ${token}` : '',
      },
    });
  }
}
