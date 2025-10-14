import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { OrderSummeryComponent } from '../../../cart/components/order-summery/order-summery.component';
import { CartServiceService } from '../../../cart/services/cart.service';
import { Cart } from '../../../cart/models/cart.interface';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../../../auth/services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, OrderSummeryComponent],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private cartService = inject(CartServiceService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly orderSirvice = inject(OrderService);

  cartDetails = signal<Cart | null>(null);
  isLoading = signal<boolean>(true);
  errorMsg = signal<string>('');
  successMsg = signal<string>('');
  cartId: string = '';
  checkoutForm!: any;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((res) => {
      this.cartId = res.get('id')!;
    });
    this.loadCartData();
    this.initForm();
  }

  initForm() {
    this.checkoutForm = this.fb.group({
      details: ['', [Validators.required, Validators.minLength(5)]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-]+$/)]],
      city: ['', Validators.required],
    });
  }

  loadCartData() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetails.set(res);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMsg.set('Failed to load cart data.');
        console.error(err);
        this.isLoading.set(false);
      },
    });
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.isLoading.set(true);
      this.successMsg.set('');
      this.errorMsg.set('');

      this.orderSirvice
        .createOrder(this.cartId, this.checkoutForm.value)
        .subscribe({
          next: (res) => {
            if (res.status == 'success') {
              this.isLoading.set(false);
              this.authService.saveToken(res.token);
              this.successMsg.set(' Your order has been placed successfully!');
              open(res.session.url, '_self');
              console.log(res);
            }
          },
          error: (error) => {
            this.isLoading.set(false);
            console.log(error);
            this.errorMsg.set(error.error?.message || 'Failed to place order.');
          },
        });
    } else {
      this.checkoutForm.markAllAsTouched();
      this.errorMsg.set('Please fill in all required fields correctly.');
    }
  }
}
