import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../orders/services/order.service';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-orders.component.html',
  styleUrl: './user-orders.component.scss'
})
export class UserOrdersComponent implements OnInit {
  private readonly orderService = inject(OrderService);

  isLoading = signal<boolean>(true);
  errorMsg = signal<string>('');
  orders = signal<any[]>([]);

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    this.isLoading.set(true);
    this.errorMsg.set('');
    this.orderService.getUserOrders().subscribe({
      next: (res) => {
        console.log('getUserOrders response:', res);
        // handle common API shapes
        const list = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.orders)
          ? res.orders
          : Array.isArray(res?.results)
          ? res.results
          : [];
        this.orders.set(list);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMsg.set(err?.error?.message || 'Failed to load orders.');
        this.isLoading.set(false);
      },
    });
  }
}
