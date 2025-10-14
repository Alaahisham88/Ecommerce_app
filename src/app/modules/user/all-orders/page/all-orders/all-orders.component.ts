import { Component } from '@angular/core';
import { UserOrdersComponent } from '../../components/user-orders/user-orders.component';

@Component({
  selector: 'app-all-orders',
  standalone: true,
  imports: [UserOrdersComponent],
  templateUrl: './all-orders.component.html',
  styleUrl: './all-orders.component.scss',
})
export class AllOrdersComponent {}
