import { Component, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/service/cart/cart-service';
import { IcartProduct } from '../../core/interface/cart/icart';
import { CurrencyPipe } from '@angular/common';
import { Checkout } from '../checkout/checkout';
import { RouterLinkActive } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-cart',
  imports: [ CurrencyPipe, RouterLink, ReactiveFormsModule, RouterLinkActive],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})

export class Cart {
  cartId!: string;
  productList: IcartProduct[] = [];
  totalPrice: number = 0;

  private cart = inject(CartService);
  private toastr = inject(ToastrService);

  getCart() {
    this.cart.getCartProduct().subscribe({
      next: (res) => {
        this.cartId = res.data._id;
        this.totalPrice = res.data.totalCartPrice;
        this.productList = res.data.products;
        this.cart.cartNumber.next(res.numOfCartItems);
      },
    });
  }

  // remove cart
  removeItem(id: string) {
    this.cart.deleteCart(id).subscribe({
      next: (res) => {
        this.toastr.success('Product removed from cart');
        this.getCart();
      },
      error(err) {
        console.log(err);
      },
    });
  }


  // Update Cart
  updateProduct(count: number, id: string) {
    this.cart.updateCart(count, id).subscribe({
      next: (res) => {
        console.log(res);
        this.getCart();
        this.toastr.success('product updated & added successfully to cart');
      },
      error: (err) => {
        console.log(err);
        this.toastr.error(err.error.message);
      },
    });
  }

  // clear Cart
  clearCart() {
    this.cart.clearCart().subscribe({
      next: (res) => {
        console.log(res);
        this.getCart();
        this.toastr.success('Cart cleared successfully');
      },
      error: (err) => {
        console.log(err);
        this.toastr.error(err.error.message);
      },
    });
  }

  ngOnInit(): void {
    this.getCart();
  }
}
