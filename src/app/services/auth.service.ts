// auth.service.ts
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Login } from '../model/login';
import { TokenResponse } from '../model/token-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  URL = "http://127.0.0.1:8000/api/auth";

  constructor(private httpClient: HttpClient) { }

  login(data: Login) {
    return this.httpClient.post<TokenResponse>(`${this.URL}/login`, data);
  }

  saveToken(token: string) { 
    localStorage.setItem('token', token); 
  } 

  getToken() { 
    return localStorage.getItem('token'); 
  } 

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // ---- USER ----
  saveUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getRole(): string {
    const user = this.getUser();
    return user ? user.role : '';
  }

  getHeaders() { 
    return { 
      Authorization: 'Bearer ' + this.getToken() 
    }; 
  } 
}
