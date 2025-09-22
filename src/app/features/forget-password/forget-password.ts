import { Component, inject } from '@angular/core';
import { ResetPasswordService } from '../../core/service/auth/forgetPassword/resetpasswordService';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-password.html',
  styleUrl: './forget-password.scss',
})
export class ForgetPassword {
  isLoading: boolean = false;
  errMsg: string = '';
  step: number = 1;
  private readonly _ResetPassword = inject(ResetPasswordService);
  private readonly router = inject(Router);

  forgetPasswordForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });
  ResetCodeForm: FormGroup = new FormGroup({
    resetCode: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{6}$'),
    ]),
  });
  ResetPasswordForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    newPassword: new FormControl('', [Validators.required]),
  });

  submitForgetForm() {
    this.isLoading = true;
    this._ResetPassword
      .ForgetPassword(this.forgetPasswordForm.value)
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log(response);
          if (response.statusMsg == 'success') {
            this.step = 2;
          }
        },
        error: (err) => {
          this.errMsg = err.error.message;
          this.isLoading = false;
          console.log(err);
        },
      });
  }

  submitCode() {
    this.isLoading = true;

    this._ResetPassword.ResetCode(this.ResetCodeForm.value).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log(response);
        if (response.status == 'success') {
          this.step = 3;
        }
      },
      error: (err) => {
        this.errMsg = err.error.message;
        this.isLoading = false;
        console.log(err);
      },
    });
  }

  submitNewPassword() {
    this.isLoading = true;

    this._ResetPassword.ResetCode(this.ResetPasswordForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        console.log(res);
        if (res.token) {
          this.router.navigate(['/login']);
        }
      },
      error: (err) => {
        this.errMsg = err.error.message;
        this.isLoading = false;
        console.log(err);
      },
    });
  }
}
