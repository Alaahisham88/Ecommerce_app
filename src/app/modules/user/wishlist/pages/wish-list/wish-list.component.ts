import { Component, inject, OnInit } from '@angular/core';
import { WishList } from '../../models/wish-list.interface';
import { WishListService } from '../../services/wish-list.service';
import { ToastrService } from 'ngx-toastr';
import { CartServiceService } from '../../../cart/services/cart.service';
import { WishlistItemComponent } from '../../components/wishlist-item/wishlist-item.component';

@Component({
  selector: 'app-wish-list',
  imports: [WishlistItemComponent],
  templateUrl: './wish-list.component.html',
  styleUrl: './wish-list.component.scss',
})
export class WishListComponent implements OnInit {
  wishlistDetails: WishList = {} as WishList;
  isLoaded: boolean = false;
  private readonly wishlistService = inject(WishListService);
  private readonly cartService = inject(CartServiceService);

  private readonly toaster = inject(ToastrService);

  ngOnInit(): void {
    // Skip API calls during SSR
    if (typeof window === 'undefined') {
      return;
    }
    this.loadWishlistItem();
  }

  loadWishlistItem() {
    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistDetails = res;
        this.isLoaded = true;
        this.wishlistService.wishlistCounter.next(res.count);
      },
    });
  }

  removeItem(productId: string) {
    this.wishlistService.removeItemFromWishList(productId).subscribe({
      next: (res) => {
        console.log(res);

        this.loadWishlistItem();
        this.toaster.info('Product removed from wishlist');
      },
      error: () => {
        this.toaster.error('Failed to remove product');
      },
    });
  }

  addToCart(id: string) {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.toaster.success('Product added to cart!');
          this.cartService.cartCounter.next(res.numOfCartItems);
        }
      },
    });
  }
}
