import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root', // One shared instance, no need to register anywhere
})
export class ApiService {
  private http = inject(HttpClient);

  // Backend base URL. CHECK YOUR TERMINAL: if it says port 3000, change 5000 to 3000.
  private baseUrl = 'http://localhost:5050/api'; //changed it from 5000 to 5050

  // POST /api/auth/register -> matches router.post("/register") in auth.js
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, data);
  }

  // POST /api/auth/login -> returns { token, user }
  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }
}
