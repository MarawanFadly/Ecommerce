import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { SignUpService } from '../../core/service/auth/sign-up';
import { Router } from '@angular/router';
import { IRegister } from '../../core/interface/iregister';
@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, CommonModule],
templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export class SignUp {
  private _signUpservice = inject(SignUpService);
  private router = inject(Router);
  errorMsg: string = '';
  isLoading: boolean = false;

  registerForm = new FormGroup(
    {
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/
        ),
      ]),
      rePassword: new FormControl('', [Validators.required]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern(/^01[0125][0-9]{8}$/),
      ]),
    },
    { validators: this.confirmPassword }
  );

  // CustomValidation
  // Check if password and rePassword match

  confirmPassword(group: AbstractControl) {
    let password = group.get('password')?.value;
    let rePassword = group.get('rePassword')?.value;

    if (password === rePassword) {
      return null;
    } else {
      return { mismatch: true };
    }
  }
  submitData() {
    this.isLoading = true;
    if (this.registerForm.valid) {
      this._signUpservice.RegisterForm(this.registerForm.value).subscribe({
        next: (res) => {
          console.log(res);
          if (res.message === 'success') {
            this.router.navigate(['/login']);
            console.log('Registration successful');
            this.isLoading = false;
          }
        },
        error: (error) => {
          console.log(error.error.message);
          this.errorMsg = error.error.message;
          this.isLoading = false;
        },
      });
      console.log(this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
