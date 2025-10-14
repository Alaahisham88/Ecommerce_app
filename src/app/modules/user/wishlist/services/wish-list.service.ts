import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class WishListService {
  wishlistCounter: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  addProductToWishList(productId: string): Observable<any> {
    return this.http.post(environment.apiUrl + 'wishlist', { productId });
  }

  getLoggedUserWishList(): Observable<any> {
    return this.http.get(environment.apiUrl + 'wishlist');
  }

  removeItemFromWishList(productId: string): Observable<any> {
    return this.http.delete(environment.apiUrl + `wishlist/${productId}`);
  }

  updateWishListCount(count: number) {
    this.wishlistCounter.next(count);
  }
}
