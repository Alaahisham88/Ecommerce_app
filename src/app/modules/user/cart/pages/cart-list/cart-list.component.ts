import { Component, inject, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartItemComponent } from '../../components/cart-item/cart-item.component';
import { OrderSummeryComponent } from '../../components/order-summery/order-summery.component';
import { Cart } from '../../models/cart.interface';
import { CartServiceService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-list',
  imports: [CartItemComponent, OrderSummeryComponent],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.scss',
})
export class CartListComponent implements OnInit {
  // cartDetails: Cart = { data: { products: [] as Product[] } } as Cart;
  cartDetails: Cart = {} as Cart;
  isLoaded: boolean = false;
  private readonly cartService = inject(CartServiceService);
  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    // Skip API calls during SSR
    if (typeof window === 'undefined') {
      return;
    }
    this.loadCartItem();
  }

  loadCartItem() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetails = res;
        this.isLoaded = true;
        this.cartService.cartCounter.next(res.numOfCartItems);
      },
    });
  }

  removeItem(productId: string) {
    this.cartService.removeItem(productId).subscribe({
      next: (res) => {
        this.toaster.info('product deleted');
        this.cartDetails = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      },
    });
  }

  updatedQuantity(productId: string, count: number) {
    this.cartService.UpdateQuantity(productId, count).subscribe({
      next: (res) => {
        this.toaster.info('product Updated');
        this.cartDetails = res;
        this.cartService.cartCounter.next(res.numOfCartItems);
      },
    });
  }

  clearCart() {
    this.cartService.clearCart().subscribe({
      next: (res) => {
        if (res.message == 'success') {
          this.loadCartItem();
        }
      },
    });
  }

  handleCheckout() {
    console.log('User pressed checkout!');
  }

  handleContinueShopping() {
    console.log('User wants to continue shopping.');
  }
}
