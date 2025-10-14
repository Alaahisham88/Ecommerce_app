import { Routes } from '@angular/router';
import { UserLayoutComponent } from '../../layouts/user-layout/user-layout.component';
import { PRODUCT_ROUTES } from './products/product.routes';
import { CART_ROUTES } from './cart/cart.routes';
import { ORDER_ROUTES } from './orders/orders.routes';
import { HOME_ROUTES } from './home/home.routes';
import { CATEGORIES_ROUTES } from './categories/category.routes';
import { BRANDS_ROUTES } from './brands/brands.routes';
import { WISHLIST_ROUTES } from './wishlist/wishlist.routes';
import { ALLORDERS_ROUTES } from './all-orders/all-orders.routes';

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UserLayoutComponent,
    children: [
      ...HOME_ROUTES,
      ...PRODUCT_ROUTES,
      ...CATEGORIES_ROUTES,
      ...BRANDS_ROUTES,
      ...WISHLIST_ROUTES,
      ...CART_ROUTES,
      ...ORDER_ROUTES,
      ...ALLORDERS_ROUTES,
    ],
  },
];
