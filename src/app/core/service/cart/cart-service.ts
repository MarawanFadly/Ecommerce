import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CookieService } from 'ngx-cookie-service';
import { loginService } from '../auth/loginservice';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  cartNumber: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient, private cookie: CookieService, private Login:loginService) {
  
    if (this.Login.userData.getValue() !== null) {
      this.getCartProduct().subscribe({
        next: (res) => {
          this.cartNumber.next(res.numOfCartItems);
        },
      });
    }
  }

  // Add products to cart
  AddProductToCart(productId: string): Observable<any> {
    return this.http.post(
      `${environment.baseUrl}/cart`,
      { productId: productId },
      {
        headers: {
          token: this.cookie.get('token'),
        },
      }
    );
  }

  // Get cart products
  getCartProduct(): Observable<any> {
    return this.http.get(`${environment.baseUrl}/cart`, {
      headers: { token: this.cookie.get('token') },
    });
  }

  // update cart
  updateCart(count: number, productID: string): Observable<any> {
    return this.http.put(
      `${environment.baseUrl}/cart/${productID}`,
      {
        count: count,
      },

      {
        headers: {
          token: this.cookie.get('token'),
        },
      }
    );
  }

  //Delete cart
  deleteCart(productID: string): Observable<any> {
    return this.http.delete(`${environment.baseUrl}/cart/${productID}`, {
      headers: {
        token: this.cookie.get('token'),
      },
    });
  }

  // clear cart
  clearCart(): Observable<any> {
    return this.http.delete(`${environment.baseUrl}/cart`, {
      headers: {
        token: this.cookie.get('token'),
      },
    });
  }
}
