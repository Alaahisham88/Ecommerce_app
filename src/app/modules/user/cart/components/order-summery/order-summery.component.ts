import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../../models/cart.interface';

@Component({
  selector: 'app-order-summery',
  imports: [CommonModule, RouterLink],
  templateUrl: './order-summery.component.html',
  styleUrl: './order-summery.component.scss',
})
export class OrderSummeryComponent {
  @Input() cartDetails: Cart = {} as Cart;
  inCart: boolean = true;
  // 🆕 نضيف input علشان نعرف المكون في أنهي صفحة
  @Input() pageType: 'cart' | 'checkout' = 'cart';

  get subtotal() {
    return this.cartDetails?.data?.totalCartPrice ?? 0;
  }

  get tax() {
    return this.subtotal * 0.14;
  }

  get total() {
    return this.subtotal + this.tax;
  }
}
