import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  _id = '';
  constructor(private http: HttpClient) {}

  getCategories(): Observable<any> {
    return this.http.get(environment.apiUrl + 'categories');
  }

  getSubCategories(): Observable<any> {
    return this.http.get(environment.apiUrl + 'subcategories');
  }
}
