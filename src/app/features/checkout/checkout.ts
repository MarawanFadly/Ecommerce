import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {FormGroup, FormControl, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { loginService } from '../../core/service/auth/loginservice';
import { delay } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { RouterLink } from '@angular/router';
import { CheckoutService } from '../../core/service/checkout/checkout-service';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  constructor() {}
  private checkOut = inject(CheckoutService);
  private router = inject(Router);
  private CookieService = inject(CookieService);
  errorMsg: string = '';
  isLoading: boolean = false;

  checkOutForm = new FormGroup({
    details: new FormControl(null, [Validators.required]),
    phone: new FormControl(null, [Validators.required]),
    city: new FormControl(null, [Validators.required]),
  });


  SubmitForm() {
    this.isLoading = true;

    

    setTimeout(() => {
      this.isLoading = false;
    }, 3000);

    if (this.checkOutForm.valid) {
    } else {
      this.checkOutForm.markAllAsTouched();
    }
  }
}
