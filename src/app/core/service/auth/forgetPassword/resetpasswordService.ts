import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { IPassword, IForgetPassword, IResetPassword } from '../../../interface/ipassword';
@Injectable({
  providedIn: 'root',
})
export class ResetPasswordService {
  constructor(private http: HttpClient) {}

  ForgetPassword(payload: IForgetPassword): Observable<any> {
    return this.http.post(
      `${environment.baseUrl}/auth/forgotPasswords`,
      payload
    );
  }
  ResetCode(payload: IResetPassword): Observable<any> {
    return this.http.post(
      `${environment.baseUrl}/auth/verifyResetCode`,
      payload
    );
  }
  ResetPassword(payload: IPassword): Observable<any> {
    return this.http.post(`${environment.baseUrl}/auth/resetPassword`, payload);
  }
}
