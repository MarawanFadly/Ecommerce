import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/service/cart/cart-service';
@Component({
  selector: 'app-card',
  imports: [RouterLink, UpperCasePipe, CurrencyPipe],
  templateUrl: './card.html',
  styleUrls: ['./card.scss'],
})
export class Card {
  @Input() productData: any;

  private cart = inject(CartService);
  private toastr = inject(ToastrService);

  addProduct(id: string) {
    this.cart.AddProductToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cart.cartNumber.next(res.numOfCartItems);
        this.toastr.success(res.message, 'Product added to cart');
      },
      error: (err) => {
        console.log(err);
        this.toastr.error(err.error.message, 'Product not added to cart');
      },
    });
  }
}
