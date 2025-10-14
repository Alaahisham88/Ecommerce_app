import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderSummaryService {
  private subtotalSource = new BehaviorSubject<number>(0);
  subtotal$ = this.subtotalSource.asObservable();

  setSubtotal(value: number) {
    this.subtotalSource.next(value);
  }

  getTax(value: number): number {
    return value * 0.14;
  }

  getTotal(value: number): number {
    return value + this.getTax(value);
  }
}
