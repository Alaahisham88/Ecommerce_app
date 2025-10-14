import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment.development';

@Component({
  selector: 'app-brand-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-products.component.html',
  styleUrl: './brand-products.component.scss',
})
export class BrandProductsComponent {
  @Input() brandId!: string;
  @Input() brandName!: string;
  @Output() ready = new EventEmitter<void>();

  products: any[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnChanges() {
    if (this.brandId) {
      this.loadProducts();
    }
  }

  loadProducts() {
    this.loading = true;
    this.http
      .get(environment.apiUrl + `products?brand=${this.brandId}`)
      .subscribe({
        next: (res: any) => {
          this.products = res.data;
          this.loading = false;
          queueMicrotask(() => this.ready.emit());
        },
        error: () => (this.loading = false),
      });
  }
}
