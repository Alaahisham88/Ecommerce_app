import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  authForm!: FormGroup;
  isLoading = false;
  successMsg = '';
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private _Router: Router,
    private authService: AuthService
  ) {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  getValue() {
    if (this.authForm.valid) {
      this.isLoading = true;
      this.successMsg = '';
      this.errorMsg = '';

      this.authService.login(this.authForm.value).subscribe({
        next: (res) => {
          if (res.message == 'success') {
            this.isLoading = false;
            this.authService.saveToken(res.token);
            this.successMsg = 'Login successful! Redirecting...';

            this._Router.navigate(['/home']);
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.log(error);
          this.errorMsg = error.error.message || 'Invalid email or password';
        },
      });
    } else {
      this.authForm.markAllAsTouched();
    }
  }
}
