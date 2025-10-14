import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { AuthService } from '../../../auth/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class CartServiceService {
  private cartData = new BehaviorSubject<any>(null);

  cartCounter: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  addProductToCart(productId: string): Observable<any> {
    return this.http.post(environment.apiUrl + 'cart', { productId });
  }

  UpdateQuantity(productId: string, count: number): Observable<any> {
    return this.http.put(environment.apiUrl + `cart/${productId}`, { count });
  }

  getLoggedUserCart(): Observable<any> {
    return this.http.get(environment.apiUrl + 'cart');
  }

  removeItem(productId: string): Observable<any> {
    return this.http.delete(environment.apiUrl + `cart/${productId}`);
  }

  clearCart(): Observable<any> {
    return this.http.delete(environment.apiUrl + 'cart');
  }

  // ✅ Setter لحفظ بيانات الكارت
  setCartData(data: any) {
    this.cartData.next(data);
  }

  // ✅ Getter تقدر تستدعيه في الشيك أوت
  getCartData() {
    return this.cartData.asObservable();
  }
}
