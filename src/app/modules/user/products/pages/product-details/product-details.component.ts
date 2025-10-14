import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent implements OnInit {
  id: any;
  product: Product = {} as Product;
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productService = inject(ProductsService);
  @Output() addToCart: EventEmitter<string> = new EventEmitter<string>();

  onAddToCart() {
    this.addToCart.emit(this.product._id);
  }

  ngOnInit(): void {
    this.getId();
    this.getProductById();
  }

  getId() {
    this.activatedRoute.paramMap.subscribe({
      next: (value) => {
        this.id = value.get('id');
      },
    });

    // console.log(this.activatedRoute.snapshot.params['id'])
  }

  getProductById() {
    this.productService.getProductById(this.id).subscribe({
      next: (res) => {
        console.log(res);
        this.product = res.data;
      },
    });
  }
}
