import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CartServiceService } from '../../../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishListService } from '../../../wishlist/services/wish-list.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  isLoading = true;
  wishlistIds: string[] = [];

  private readonly productService = inject(ProductsService);
  private readonly cartService = inject(CartServiceService);
  private readonly toastr = inject(ToastrService);
  private readonly wishListService = inject(WishListService);

  ngOnInit(): void {
    this.getAllProducts();
    this.loadWishlist();
  }

  getAllProducts() {
    this.isLoading = true;
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res.data;
        this.isLoading = false;
        this.filteredProducts = [...this.products];
      },
    });
  }

  onSearch() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter((p) =>
        p.title.toLowerCase().includes(term)
      );
    }
  }

  addToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          // this.cartService.cartCounter = res.data.numOfCartItems;
          this.cartService.cartCounter.next(res.numOfCartItems);
          this.toastr.success(res.message, '', {
            timeOut: 5000,
            progressBar: true,
            closeButton: true,
            tapToDismiss: true,
            positionClass: 'toast-top-right',
          });
        }
      },
    });
  }

  addToWishList(id: string) {
    const alreadyInWishlist = this.wishlistIds.includes(id);

    if (alreadyInWishlist) {
      // لو المنتج موجود نحذفه
      this.wishListService.removeItemFromWishList(id).subscribe({
        next: () => {
          this.wishlistIds = this.wishlistIds.filter((item) => item !== id);
          this.wishListService.updateWishListCount(this.wishlistIds.length);
          this.toastr.info('Removed from wishlist');
        },
      });
    } else {
      // لو مش موجود نضيفه
      this.wishListService.addProductToWishList(id).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.wishListService.wishlistCounter.next(res.count);
            this.wishlistIds.push(id);
            this.wishListService.updateWishListCount(this.wishlistIds.length);
            this.toastr.success('Added to wishlist');
          }
        },
      });
    }
  }

  loadWishlist() {
    this.wishListService.getLoggedUserWishList().subscribe({
      next: (res) => {
        this.wishlistIds = res.data.map((item: any) => item._id);
        this.wishListService.updateWishListCount(this.wishlistIds.length);
      },
    });
  }
}
