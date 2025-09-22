import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductsService 
{
  private Http = inject(HttpClient);

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<any> {
    return this.Http.get(`${environment.baseUrl}/products`);
  }

  getProductDetails(id: string |null): Observable<any> {
    return this.Http.get(`${environment.baseUrl}/products/${id}`);
  }

  getAllBrands(): Observable<any> {
    return this.Http.get(`${environment.baseUrl}/brands`);
  }
}
