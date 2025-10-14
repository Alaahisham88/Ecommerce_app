import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  errorMsg: string = '';
  successMsg: string = '';
  isLoading: boolean = false;
  private readonly authService = inject(AuthService);
  private readonly _Router = inject(Router);
  private readonly fb = inject(FormBuilder);

  authForm = this.fb.group(
    {
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(20),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\+?[0-9\s\-\(\)]+$/),
          Validators.minLength(7),
          Validators.maxLength(15),
        ],
      ],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/
          ),
          Validators.minLength(8),
          Validators.maxLength(20),
        ],
      ],
      rePassword: ['', [Validators.required]],
    },
    { validators: this.checkPasswordValidators }
  );

  checkPasswordValidators(control: AbstractControl) {
    return control.get('password')?.value == control.get('rePassword')?.value
      ? null
      : {
          mismatch: true,
        };
  }

  getValue() {
    if (this.authForm.valid) {
      this.errorMsg = '';
      this.successMsg = '';
      this.isLoading = true;
      this.authService.register(this.authForm.value).subscribe({
        next: (res) => {
          console.log(res);

          if (res.message == 'success') {
            this.successMsg = 'Account created successfully!';
            this.isLoading = false;

            this._Router.navigate(['/login']);
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.log(error);

          this.errorMsg = error.error.message;
          if (error.error.message.includes('Duplicate field value')) {
            this.errorMsg =
              'This email is already registered. Please use another one.';
          }
        },
      });
    } else {
      this.authForm.markAllAsTouched();
    }
  }
}
