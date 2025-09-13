import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Promotion } from '../model/promotion';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PromotionService {
  private apiUrl = 'http://127.0.0.1:8000/api/promotions';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private mapPromotion(p: any): Promotion {
    return {
      ...p,
      valeur_reduction: parseFloat(p.valeur_reduction),
      actif: !!p.actif,
      produits: p.produits?.map((prod: any) => ({
        ...prod,
        prix: parseFloat(prod.prix)
      }))
    };
  }

  getAll(): Observable<Promotion[]> {
    return this.http.get<any[]>(this.apiUrl, {
      headers: this.auth.getHeaders()
    }).pipe(map(data => data.map(p => this.mapPromotion(p))));
  }

  getById(id: number): Observable<Promotion> {
    return this.http.get<any>(`${this.apiUrl}/${id}`, {
      headers: this.auth.getHeaders()
    }).pipe(map(p => this.mapPromotion(p)));
  }

  addPromotion(payload: any): Observable<Promotion> {
    return this.http.post<Promotion>(this.apiUrl, payload, {
      headers: this.auth.getHeaders()
    });
  }

  updatePromotion(id: number, payload: any): Observable<Promotion> {
    return this.http.put<Promotion>(`${this.apiUrl}/${id}`, payload, {
      headers: this.auth.getHeaders()
    });
  }

  deletePromotion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }

  getActives(): Observable<Promotion[]> {
    return this.http.get<any[]>(`${this.apiUrl}/actives`, {
      headers: this.auth.getHeaders()
    }).pipe(map(data => data.map(p => this.mapPromotion(p))));
  }
}
