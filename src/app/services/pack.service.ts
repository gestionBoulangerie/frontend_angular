import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Pack } from '../model/pack';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class PackService {
  private apiUrl = 'http://127.0.0.1:8000/api/packs';
  private URL_PUBLIC = "http://127.0.0.1:8000/api/packs-public";

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  // Mapping backend → frontend
  private mapPack(p: any): Pack {
    return {
      ...p,
      prix: parseFloat(p.prix),
      reduction: p.reduction ? parseFloat(p.reduction) : 0,
      detailPacks: p.detail_packs?.map((dp: any) => ({
        ...dp,
        prix_reference: parseFloat(dp.prix_reference),
        produit: dp.produit ? {
          ...dp.produit,
          prix: parseFloat(dp.produit.prix)
        } : undefined
      }))
    };
  }

  getAll(): Observable<Pack[]> {
    return this.http.get<any[]>(this.apiUrl, {
      headers: this.auth.getHeaders()
    }).pipe(
      map(data => data.map(p => this.mapPack(p)))
    );
  }

  

  getPacksPublic(): Observable<Pack[]> {
    return this.http.get<Pack[]>(this.URL_PUBLIC).pipe(
      map(data => data.map(p => this.mapPack(p)))
    );
  }


  getById(id: number): Observable<Pack> {
    return this.http.get<any>(`${this.apiUrl}/${id}`, {
      headers: this.auth.getHeaders()
    }).pipe(
      map(p => this.mapPack(p))
    );
  }

  addPack(payload: any): Observable<Pack> {
    return this.http.post<Pack>(this.apiUrl, payload, {
      headers: this.auth.getHeaders()
    });
  }

  updatePack(id: number, payload: any): Observable<Pack> {
    return this.http.put<Pack>(`${this.apiUrl}/${id}`, payload, {
      headers: this.auth.getHeaders()
    });
  }

  deletePack(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.auth.getHeaders()
    });
  }
}
