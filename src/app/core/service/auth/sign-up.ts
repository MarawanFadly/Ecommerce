import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IRegister } from '../../interface/iregister';
@Injectable({
  providedIn: 'root',
})
export class SignUpService {
  private http = inject(HttpClient);

  RegisterForm(payload: IRegister | any): Observable<any> {
    return this.http.post(`${environment.baseUrl}/auth/signup`, payload);
  }
}
