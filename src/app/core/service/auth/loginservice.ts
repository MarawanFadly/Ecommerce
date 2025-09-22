import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
// Update the import path to match your project's structure
import { environment } from '../../../../environments/environment';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { IRegister } from '../../interface/iregister';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class loginService {
  userData: BehaviorSubject<null | JwtPayload> =
    new BehaviorSubject<null | JwtPayload>(null);

  constructor(
    private Cookies: CookieService,
    private http: HttpClient,
    @Inject(PLATFORM_ID) private id: Object,
    private router: Router
  ) {
    // if (isPlatformBrowser(id)) {
    //   if (localStorage.getItem('token')) {
    //     this.decodedUserData();
    //   }
    // }
    if (this.Cookies.get('token')) {
      this.decodedUserData();
    }
  }

  LoginForm(payload: IRegister | any): Observable<any> {
    return this.http.post(`${environment.baseUrl}/auth/signin`, payload);
  }

  decodedUserData() {
    const token = this.Cookies.get('token')!;
    const decoded = jwtDecode(token);
    console.log(decoded);

    this.userData.next(decoded);
  }

  logOut() {
    this.Cookies.delete('token');
    localStorage.removeItem('token');
    this.userData.next(null);
    this.router.navigate(['/login']);
  }
}
