import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { RouterLink } from '@angular/router';
import { Product } from '../../../products/models/product';

@Component({
  selector: 'app-wishlist-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist-item.component.html',
  styleUrl: './wishlist-item.component.scss',
})
export class WishlistItemComponent {
  @Input() product: Product = {} as Product;
  @Output() removeItem = new EventEmitter<string>();
  @Output() addToCart = new EventEmitter<string>();

  onRemoveItem() {
    this.removeItem.emit(this.product._id);
  }
}
