// src/app/services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { User } from '../model/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://127.0.0.1:8000/api/users';

  constructor(private http: HttpClient, private auth: AuthService) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl, { headers: this.auth.getHeaders() });
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`, { headers: this.auth.getHeaders() });
  }

  create(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user, { headers: this.auth.getHeaders() });
  }

  update(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user, { headers: this.auth.getHeaders() });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.auth.getHeaders() });
  }


  toggleActif(id: number): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/${id}/toggle-actif`,
    {}, // body vide si ton endpoint n’en attend pas
    { headers: this.auth.getHeaders() }
  );
}

}
