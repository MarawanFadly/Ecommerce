import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { loginService } from '../../core/service/auth/loginservice';
import { delay } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartLoader } from '../../shared/component/cartLoader/cart-loader/cart-loader';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, CommonModule, CartLoader],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private toastr: ToastrService) {}
  private _loginService = inject(loginService);
  private router = inject(Router);
  private CookieService = inject(CookieService);
  errorMsg: string = '';
  isLoading: boolean = false;

  LoginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [
      Validators.required,
      Validators.pattern(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
      ),
    ]),
  });

  SubmitData() {
    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;
    }, 3000);

    if (this.LoginForm.valid) {
      this._loginService.LoginForm(this.LoginForm.value).subscribe({
        next: (res) => {
          console.log(res);
          if (res.message === 'success') {
            //save token in local storage
            localStorage.setItem('token', res.token);

            this.CookieService.set('token', res.token);

            // decode user data
            this._loginService.decodedUserData();

            // navigate to home
            this.router.navigate(['/home']);
            console.log('Registration successful');
            this.toastr.success('Login Successful');
            this.isLoading = false;
          }
        },
        error: (error) => {
           this.isLoading = false;
          console.log(error.error.message);
          this.errorMsg = error.error.message;
          if (this.errorMsg ) {
            this.toastr.error(this.errorMsg, 'Login Failed');
           
          }
        },
      });
      console.log(this.LoginForm.value);
    } else {
      this.LoginForm.markAllAsTouched();
    }
  }
}
