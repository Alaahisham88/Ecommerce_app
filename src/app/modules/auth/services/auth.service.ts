import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userData: any = null;
  constructor(private http: HttpClient, private router: Router) {}

  register(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/signup', data);
  }
  login(data: any): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/signin', data);
  }

  submitVerifyEmail(data: object): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/forgotPasswords', data);
  }
  verifyCode(data: object): Observable<any> {
    return this.http.post(environment.apiUrl + 'auth/verifyResetCode', data);
  }

  submitResetPassword(data: object): Observable<any> {
    return this.http.put(environment.apiUrl + 'auth/resetPassword', data);
  }
  saveToken(token: string) {
    if (typeof window != 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  getToken() {
    if (typeof window != 'undefined') {
      return localStorage.getItem('token');
    } else {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    if (typeof window != 'undefined') {
      this.router.navigate(['/login']);
      localStorage.clear();
    }
  }

  // ✅ Save user data after login
  saveUserData(user: any) {
    this.userData = user;
    if (typeof window !== 'undefined') {
      localStorage.setItem('userData', JSON.stringify(user));
    }
  }

  // ✅ Get user data (used in checkout for phone, email, etc.)
  getUserData() {
    if (this.userData) return this.userData;

    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('userData');
      if (stored) {
        this.userData = JSON.parse(stored);
        return this.userData;
      }
    }
    return null;
  }
}
