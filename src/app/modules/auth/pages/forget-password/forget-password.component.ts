import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss',
})
export class ForgetPasswordComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly toastr = inject(ToastrService);
  private readonly spinner = inject(NgxSpinnerService);

  verifyEmail!: FormGroup;
  verifyCode!: FormGroup;
  resetPassword!: FormGroup;
  step: number = 1;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.ititForm();
  }

  ititForm(): void {
    this.verifyEmail = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
    });

    this.verifyCode = this.fb.group({
      resetCode: [null, [Validators.required]],
    });

    this.resetPassword = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      newPassword: [
        null,
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/
          ),
        ],
      ],
    });
  }

  formStep1(): void {
    if (this.verifyEmail.valid) {
      this.isLoading = true;
      this.spinner.show();
      this.authService.submitVerifyEmail(this.verifyEmail.value).subscribe({
        next: (res: any) => {
          console.log(res);
          this.isLoading = false;
          this.spinner.hide();
          this.step = 2;
          this.toastr.success('Verification code sent to your email');
        },
        error: (err: any) => {
          console.error('Email verification error:', err);
          this.isLoading = false;
          this.spinner.hide();
          this.toastr.error(err.error?.message || 'Failed to send verification code');
        },
      });
    }
  }

  formStep2(): void {
    if (this.verifyCode.valid) {
      this.isLoading = true;
      this.spinner.show();
      this.authService.verifyCode(this.verifyCode.value).subscribe({
        next: (res: any) => {
          console.log(res);
          this.isLoading = false;
          this.spinner.hide();
          this.step = 3;
          this.toastr.success('Code verified successfully');
        },
        error: (err: any) => {
          console.error('Code verification error:', err);
          this.isLoading = false;
          this.spinner.hide();
          this.toastr.error(err.error?.message || 'Invalid verification code');
        },
      });
    }
  }

  formStep3(): void {
    if (this.resetPassword.valid) {
      this.isLoading = true;
      this.spinner.show();
      this.authService.submitResetPassword(this.resetPassword.value).subscribe({
        next: (res: any) => {
          console.log(res);
          this.isLoading = false;
          this.spinner.hide();
          this.authService.saveToken(res.token);
          this.toastr.success('Password reset successfully');
          this.router.navigate(['/login']);
        },
        error: (err: any) => {
          console.error('Password reset error:', err);
          this.isLoading = false;
          this.spinner.hide();
          this.toastr.error(err.error?.message || 'Failed to reset password');
        },
      });
    }
  }
}
