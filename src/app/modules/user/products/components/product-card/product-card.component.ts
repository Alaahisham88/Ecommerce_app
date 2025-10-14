import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'product-card',
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
})
export class ProductCardComponent {
  @Input() product: Product = {} as Product;
  @Input() isInWishlist: boolean = false;

  @Output() addToCart: EventEmitter<string> = new EventEmitter<string>();
  @Output() addToWishList: EventEmitter<string> = new EventEmitter<string>();

  onAddToCart() {
    this.addToCart.emit(this.product._id);
  }

  onAddToWishList() {
    this.addToWishList.emit(this.product._id);
  }
}
