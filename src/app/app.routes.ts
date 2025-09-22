import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Products } from './features/products/products';
import { Login } from './features/login/login';
import { register } from 'module';
import { SignUp } from './features/sign-up/sign-up';
import { Categories } from './features/categories/categories';
import { Cart } from './features/cart/cart';
import { Brands } from './features/brands/brands';
import { Signout } from './features/signout/signout';
import { ProductDetails } from './features/product-details/product-details';
import { authGuard } from './core/service/guards/auth-guard';
import { LoggedInGuard } from './core/service/guards/logged-in-guard';
import { ForgetPassword } from './features/forget-password/forget-password';
import { Checkout } from './features/checkout/checkout';
import { Notfound } from './features/notfound/notfound';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'signUp', component: SignUp, canActivate: [LoggedInGuard] },
  { path: 'products', component: Products, canActivate: [authGuard] },
  {path: 'resetPassword', component: ForgetPassword, canActivate: [LoggedInGuard],
  },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'categories', component: Categories, canActivate: [authGuard] },
  { path: 'brands', component: Brands, canActivate: [authGuard] },
  { path: 'cart', component: Cart, canActivate: [authGuard] },
  { path: 'signout', component: Signout },
  { path: 'checkout', component: Checkout, canActivate: [authGuard] },
  { path: '**', component: Notfound },
];
