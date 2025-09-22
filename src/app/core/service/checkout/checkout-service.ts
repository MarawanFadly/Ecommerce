import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CookieService } from 'ngx-cookie-service';
@Injectable({
  providedIn: 'root',
})


export class CheckoutService {
  constructor(private http: HttpClient, private cookie: CookieService) {}



  CheckoutSession(ShoppingAddress: any, cartId: string): Observable<any> {
    return this.http.post( `${environment.baseUrl}/orders/checkout-session/${cartId}?url=http://localhost:4200`,
      {
        shippingAddress: ShoppingAddress,
      },

      {
        headers: {
          token: this.cookie.get('token')},
      }
    );
  }

  PayCash(ShoppingAddress: any, cartId: string): Observable<any> {
    return this.http.post(
      `${environment.baseUrl}/orders/${cartId}`,
      {
        shippingAddress: ShoppingAddress,
      },
      {
        headers: {
          token: this.cookie.get('token'),
        },
      }
    );
  }
}
