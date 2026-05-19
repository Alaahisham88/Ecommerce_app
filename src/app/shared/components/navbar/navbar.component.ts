import { Component, inject, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AuthService } from '../../../modules/auth/services/auth.service';
import { CartServiceService } from '../../../modules/user/cart/services/cart.service';
import { WishListService } from '../../../modules/user/wishlist/services/wish-list.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  @Input() authType: string = '';
  cartCounter: number = 0;
  wishlistCounter: number = 0;
  isOpen = false;
  isLangMenuOpen = false;
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartServiceService);
  private readonly wishlistService = inject(WishListService);
  private translateService = inject(TranslateService);

  ngOnInit(): void {
    // Skip API calls during SSR
    if (typeof window === 'undefined') {
      return;
    }

    this.cartService.cartCounter.subscribe({
      next: (res) => {
        this.cartCounter = res;
      },
    });

    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartCounter = res.numOfCartItems;
      },
    });

    this.wishlistService.wishlistCounter.subscribe({
      next: (res) => {
        this.wishlistCounter = res;
      },
    });

    this.wishlistService.getLoggedUserWishList().subscribe({
      next: (res) => {
        this.wishlistCounter = res.count;
      },
    });
  }

  toggleLang(lang: string): void {
    console.log(lang);
    document.documentElement.dir = lang === 'AR' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang.toLowerCase();
    this.translateService.use(lang.toLowerCase());
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }

  logout() {
    this.authService.logout();
  }
}
